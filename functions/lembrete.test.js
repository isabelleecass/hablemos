const test = require('node:test');
const assert = require('node:assert');
const { decidir, agoraEm } = require('./lembrete');

// 03/12/2026 19:05 em São Paulo (UTC-3) = 22:05 UTC
const AGORA = new Date('2026-12-03T22:05:00Z');
const base = { id: 'u1_ana', perfil: 'ana', nome: 'Ana', token: 't1', hora: '19:00', tz: 'America/Sao_Paulo',
  estudouEm: '2026-12-02', revisoes: { '2026-12-03': 4, '2026-12-05': 9 }, upd: 1 };

test('fuso horário', () => {
  assert.deepStrictEqual(agoraEm('America/Sao_Paulo', AGORA), { dia: '2026-12-03', min: 19 * 60 + 5 });
  assert.deepStrictEqual(agoraEm('Europe/Madrid', AGORA), { dia: '2026-12-03', min: 23 * 60 + 5 });
  assert.deepStrictEqual(agoraEm('Fuso/Invalido', AGORA), agoraEm('America/Sao_Paulo', AGORA));
});

test('avisa quem não estudou, com as revisões vencidas', () => {
  const [e] = decidir([base], AGORA);
  assert.strictEqual(e.pendentes, 4);
  assert.match(e.body, /4 revisões pendentes/);
  assert.strictEqual(e.dia, '2026-12-03');
});

test('singular e zero revisões', () => {
  assert.match(decidir([{ ...base, revisoes: { '2026-11-30': 1 } }], AGORA)[0].body, /1 revisão pendente/);
  assert.match(decidir([{ ...base, revisoes: {} }], AGORA)[0].body, /Nenhuma revisão pendente/);
});

test('não avisa quem já estudou hoje', () => {
  assert.strictEqual(decidir([{ ...base, estudouEm: '2026-12-03' }], AGORA).length, 0);
});

test('estudo em outro aparelho do mesmo perfil conta', () => {
  const outro = { ...base, id: 'u2_ana', token: 't2', estudouEm: '2026-12-03', upd: 2 };
  assert.strictEqual(decidir([base, outro], AGORA).length, 0);
});

test('respeita o horário e a janela de 1 hora', () => {
  assert.strictEqual(decidir([{ ...base, hora: '19:30' }], AGORA).length, 0);
  assert.strictEqual(decidir([{ ...base, hora: '18:06' }], AGORA).length, 1);
  assert.strictEqual(decidir([{ ...base, hora: '18:05' }], AGORA).length, 0);
});

test('só uma vez por dia', () => {
  assert.strictEqual(decidir([{ ...base, ultimoEnvio: '2026-12-03' }], AGORA).length, 0);
  assert.strictEqual(decidir([{ ...base, ultimoEnvio: '2026-12-02' }], AGORA).length, 1);
});

test('cada perfil no seu horário', () => {
  const isa = { ...base, id: 'u1_isa', perfil: 'isa', nome: 'Isabelle', hora: '21:00' };
  const r = decidir([base, isa], AGORA);
  assert.deepStrictEqual(r.map(e => e.perfil), ['ana']);
});

// envio.js com Firestore e Messaging de mentira
test('enviarLembretes envia, anota o dia e apaga aparelho que não existe mais', async () => {
  const { enviarLembretes } = require('./envio');
  const agora = new Date('2026-12-03T22:05:00Z'); // 19:05 em São Paulo
  const base = { hora: '19:00', tz: 'America/Sao_Paulo', estudouEm: '2026-12-02', revisoes: { '2026-12-03': 2 } };
  const dados = { a: { ...base, perfil: 'ana', nome: 'Ana', token: 'ta' }, b: { ...base, perfil: 'bia', nome: 'Bia', token: 'tb' } };
  const ops = [];
  const db = {
    collection: () => ({
      get: async () => ({ docs: Object.entries(dados).map(([id, x]) => ({ id, data: () => x })) }),
      doc: id => id
    }),
    batch: () => ({ update: (r, v) => ops.push(['update', r, v]), delete: r => ops.push(['delete', r]), commit: async () => ops.push(['commit']) })
  };
  const enviados = [];
  const messaging = { sendEach: async ms => { enviados.push(...ms); return { successCount: 1, failureCount: 1, responses: [{ success: true }, { success: false, error: { code: 'messaging/registration-token-not-registered' } }] }; } };
  const log = { info() {}, warn() {} };
  const r = await enviarLembretes({ db, messaging, log, agora });
  assert.deepStrictEqual(r, { enviados: 1, falhas: 1 });
  assert.strictEqual(enviados[0].data.title, '¡Hola, Ana!');
  assert.match(enviados[0].data.body, /2 revisões pendentes/);
  assert.deepStrictEqual(ops, [['update', 'a', { ultimoEnvio: '2026-12-03' }], ['delete', 'b'], ['commit']]);
});
