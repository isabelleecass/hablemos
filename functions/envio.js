// Lê os lembretes, envia os avisos e anota o envio. Usado pelo GitHub Actions (github.js)
// e, se um dia o projeto for para o plano Blaze, pela função agendada (index.js).
const { decidir } = require('./lembrete');

// Erros que significam "este aparelho não recebe mais": apaga o cadastro
const TOKEN_MORTO = new Set([
  'messaging/registration-token-not-registered',
  'messaging/invalid-registration-token',
  'messaging/invalid-argument'
]);

async function enviarLembretes({ db, messaging, log = console, agora = new Date() }) {
  const snap = await db.collection('lembretes').get();
  const docs = snap.docs.map(d => {
    const x = d.data();
    return { ...x, id: d.id, upd: x.upd && x.upd.toMillis ? x.upd.toMillis() : 0 };
  });
  const envios = decidir(docs, agora);
  if (!envios.length) { log.info(`Lembretes: ${docs.length} cadastrados, nenhum para enviar agora`); return { enviados: 0, falhas: 0 }; }

  const res = await messaging.sendEach(envios.map(e => ({
    token: e.token,
    data: { title: e.title, body: e.body, perfil: e.perfil },
    webpush: { headers: { Urgency: 'high', TTL: '3600' } }
  })));

  const lote = db.batch();
  res.responses.forEach((r, i) => {
    const e = envios[i], ref = db.collection('lembretes').doc(e.id);
    if (r.success) lote.update(ref, { ultimoEnvio: e.dia });
    else if (TOKEN_MORTO.has(r.error && r.error.code)) lote.delete(ref);
    else log.warn('Falha ao enviar lembrete', e.id, r.error && r.error.code);
  });
  await lote.commit();
  log.info(`Lembretes: ${res.successCount} enviados, ${res.failureCount} falharam`);
  return { enviados: res.successCount, falhas: res.failureCount };
}

module.exports = { enviarLembretes, TOKEN_MORTO };
