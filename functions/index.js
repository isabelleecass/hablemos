const { onSchedule } = require('firebase-functions/v2/scheduler');
const { logger } = require('firebase-functions');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const { decidir } = require('./lembrete');

initializeApp();

// Erros que significam "este aparelho não recebe mais": apaga o cadastro
const TOKEN_MORTO = new Set([
  'messaging/registration-token-not-registered',
  'messaging/invalid-registration-token',
  'messaging/invalid-argument'
]);

exports.lembreteDiario = onSchedule({
  schedule: 'every 15 minutes',
  timeZone: 'America/Sao_Paulo',
  region: 'southamerica-east1',
  memory: '256MiB',
  retryCount: 0
}, async () => {
  const db = getFirestore();
  const snap = await db.collection('lembretes').get();
  const docs = snap.docs.map(d => {
    const x = d.data();
    return { ...x, id: d.id, upd: x.upd && x.upd.toMillis ? x.upd.toMillis() : 0 };
  });
  const envios = decidir(docs, new Date());
  if (!envios.length) return;

  const res = await getMessaging().sendEach(envios.map(e => ({
    token: e.token,
    data: { title: e.title, body: e.body, perfil: e.perfil },
    webpush: { headers: { Urgency: 'high', TTL: '3600' } }
  })));

  const lote = db.batch();
  res.responses.forEach((r, i) => {
    const e = envios[i], ref = db.collection('lembretes').doc(e.id);
    if (r.success) lote.update(ref, { ultimoEnvio: e.dia });
    else if (TOKEN_MORTO.has(r.error && r.error.code)) lote.delete(ref);
    else logger.warn('Falha ao enviar lembrete', e.id, r.error && r.error.code);
  });
  await lote.commit();
  logger.info(`Lembretes: ${res.successCount} enviados, ${res.failureCount} falharam`);
});
