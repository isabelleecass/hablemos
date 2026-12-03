// Versão para o plano Blaze (função agendada do Firebase). Hoje os lembretes rodam de graça
// pelo GitHub Actions (.github/workflows/lembretes.yml + github.js); veja LEIAME.md.
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { logger } = require('firebase-functions');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const { enviarLembretes } = require('./envio');

initializeApp();

exports.lembreteDiario = onSchedule({
  schedule: 'every 15 minutes',
  timeZone: 'America/Sao_Paulo',
  region: 'southamerica-east1',
  memory: '256MiB',
  retryCount: 0
}, () => enviarLembretes({ db: getFirestore(), messaging: getMessaging(), log: logger }));
