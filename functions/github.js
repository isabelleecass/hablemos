// Roda os lembretes pelo GitHub Actions, de graça (plano Spark).
// A chave da conta de serviço vem do segredo FIREBASE_SERVICE_ACCOUNT do repositório.
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const { enviarLembretes } = require('./envio');

const bruto = (process.env.FIREBASE_SERVICE_ACCOUNT || '').trim();
if (!bruto) {
  console.log('::warning::Falta o segredo FIREBASE_SERVICE_ACCOUNT. Veja "Lembrete diário" no LEIAME.md.');
  process.exit(0);
}
let conta;
try { conta = JSON.parse(bruto); } catch (_) {
  console.log('::error::O segredo FIREBASE_SERVICE_ACCOUNT não é um JSON válido. Cole o conteúdo inteiro do arquivo .json.');
  process.exit(1);
}
initializeApp({ credential: cert(conta), projectId: conta.project_id });
enviarLembretes({ db: getFirestore(), messaging: getMessaging() })
  .catch(e => { console.log('::error::' + (e && e.message || e)); process.exit(1); });
