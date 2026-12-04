// Lista todos os textos que o app fala, para gerar os áudios.
// Uso: node ferramentas/textos_falados.mjs > textos.json
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = html.match(/<script>\n\{([\s\S]*?)\n\}\n<\/script>/)[1];
// o conteúdo (frases, leituras, gramática...) vem antes da seção ESTADO e não depende da página
const conteudo = js.slice(0, js.indexOf('/* ================= ESTADO'));
const { ALL, ART, GR } = new Function(conteudo + '\nreturn {ALL,ART,GR};')();
// a voz gravada (Daniela, es-AR) só é usada para a Argentina; os outros países usam a voz do aparelho
const AR = new Function(readFileSync(new URL('../paises.js', import.meta.url), 'utf8') + '\nreturn PAISES;')().find(p => p.id === 'argentina');
const o = [], add = (x, c) => { if (x && String(x).trim()) o.push([String(x).trim(), c]); };
ALL.forEach(a => { add(a.es, a.v ? 'palavra' : 'frase'); add(a.ex, 'exemplo'); });
ART.forEach(a => { (a.p || []).forEach(x => add(x[0], 'leitura')); (a.g || []).forEach(x => add(x[0], 'glossario')); });
add(AR.intro[0], 'argentina'); add(AR.cap.intro[0], 'argentina');
AR.hist.forEach(x => add(x[1], 'argentina')); AR.cur.forEach(x => add(x[0], 'argentina'));
AR.habla.forEach(x => add(x[0], 'argentina')); [...AR.cap.lugares, ...AR.dest].forEach(x => add(x[3], 'argentina'));
// diálogo da Argentina: falas do personagem, reações, abertura, fim e vocabulário
const DLG = new Function(readFileSync(new URL('../dialogos.js', import.meta.url), 'utf8') + '\nreturn DIALOGOS;')();
DLG.filter(d => d.pais === 'argentina').forEach(d => {
  add(d.intro[0], 'dialogo'); add(d.fim[0], 'dialogo');
  Object.values(d.reacoes).forEach(r => add(r[0], 'dialogo'));
  d.passos.forEach(ps => { add(ps.fala[0], 'dialogo'); ps.ops.forEach(o => o.reacao && add(o.reacao[0], 'dialogo')); });
  d.vocab.forEach(v => add(v[0], 'dialogo'));
});
// novela: capítulos na Argentina (parágrafos, palavras novas e a frase de exemplo de cada palavra)
const NOV = new Function(readFileSync(new URL('../novela.js', import.meta.url), 'utf8') + '\nreturn NOVELA;')();
const fraseNov = (c, w) => { for (const [es] of c.paragrafos) { const m = es.match(new RegExp('[^.!?«»]*(?<![\\p{L}])' + w + '(?![\\p{L}])[^.!?]*[.!?]?', 'iu')); if (m) { const f = m[0].trim(); return (f.split('«').length === f.split('»').length ? f : f.replace(/[«»]/g, '')).trim(); } } return ''; };
NOV.filter(c => c.pais === 'argentina').forEach(c => { c.paragrafos.forEach(x => add(x[0], 'novela')); c.palavras.forEach(([w]) => { add(w, 'novela'); add(fraseNov(c, w), 'novela'); }); });
// música da Argentina: explicações dos gêneros e frases dos artistas
const MUS = new Function(readFileSync(new URL('../musica.js', import.meta.url), 'utf8') + '\nreturn MUSICA;')();
MUS.argentina.generos.forEach(g => add(g[2], 'musica')); MUS.argentina.artistas.forEach(a => add(a[2], 'musica'));
GR.forEach(g => { g.exp.forEach(e => { if (e[0] === 'ex') add(e[1], 'gramatica'); }); g.ex.forEach(e => add(e[0].replace('___', e[2]), 'gramatica')); });
const m = new Map(); o.forEach(([t, c]) => { if (!m.has(t)) m.set(t, c); });
console.log(JSON.stringify([...m].map(([texto, cat]) => ({ texto, cat }))));
