// Decide quem recebe o lembrete agora. Sem dependências do Firebase, para dar para testar.

const JANELA_MIN = 60; // envia até 1 hora depois do horário escolhido (a função roda a cada 15 min)

// Data (AAAA-MM-DD) e minutos do dia no fuso do aparelho
function agoraEm(tz, agora) {
  let partes;
  try {
    partes = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(agora);
  } catch (_) {
    return agoraEm('America/Sao_Paulo', agora);
  }
  const v = Object.fromEntries(partes.map(p => [p.type, p.value]));
  return { dia: `${v.year}-${v.month}-${v.day}`, min: Number(v.hour) * 60 + Number(v.minute) };
}

const pendentesAte = (revisoes, dia) =>
  Object.entries(revisoes || {}).reduce((n, [d, x]) => (d <= dia ? n + (Number(x) || 0) : n), 0);

function texto(nome, n) {
  const title = `¡Hola, ${nome}!`;
  const body = n > 0
    ? `Você ainda não estudou hoje e tem ${n} ${n === 1 ? 'revisão pendente' : 'revisões pendentes'}. ¡Vamos!`
    : 'Você ainda não estudou hoje. Nenhuma revisão pendente: que tal uma lição nova?';
  return { title, body };
}

// docs: [{ id, perfil, nome, token, hora, tz, estudouEm, revisoes, ultimoEnvio, upd(ms) }]
function decidir(docs, agora = new Date()) {
  // O mesmo perfil pode estar em mais de um aparelho: vale o estudo mais recente
  // e as revisões do aparelho que sincronizou por último.
  const porPerfil = new Map();
  for (const d of docs) {
    const g = porPerfil.get(d.perfil) || { estudouEm: '', revisoes: {}, upd: -1 };
    if ((d.estudouEm || '') > g.estudouEm) g.estudouEm = d.estudouEm;
    if ((d.upd || 0) > g.upd) { g.upd = d.upd || 0; g.revisoes = d.revisoes || {}; }
    porPerfil.set(d.perfil, g);
  }
  const envios = [];
  for (const d of docs) {
    const m = /^(\d\d):(\d\d)$/.exec(d.hora || '');
    if (!m || !d.token) continue;
    const { dia, min } = agoraEm(d.tz || 'America/Sao_Paulo', agora);
    const alvo = Number(m[1]) * 60 + Number(m[2]);
    if (min < alvo || min - alvo >= JANELA_MIN) continue; // fora do horário
    if (d.ultimoEnvio === dia) continue;                   // já avisou hoje
    const g = porPerfil.get(d.perfil);
    if (g.estudouEm >= dia) continue;                       // já estudou hoje
    const n = pendentesAte(g.revisoes, dia);
    envios.push({ id: d.id, token: d.token, perfil: d.perfil, dia, pendentes: n, ...texto(d.nome || 'tudo bem', n) });
  }
  return envios;
}

module.exports = { decidir, agoraEm, pendentesAte, texto, JANELA_MIN };
