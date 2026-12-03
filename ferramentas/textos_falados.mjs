// Lista todos os textos que o app fala, para gerar os áudios.
// Uso: node ferramentas/textos_falados.mjs > textos.json
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = html.match(/<script>\n\{([\s\S]*?)\n\}\n<\/script>/)[1];
// o conteúdo (frases, leituras, gramática...) vem antes da seção ESTADO e não depende da página
const conteudo = js.slice(0, js.indexOf('/* ================= ESTADO'));
const { ALL, ART, AR, GR } = new Function(conteudo + '\nreturn {ALL,ART,AR,GR};')();
const o = [], add = (x, c) => { if (x && String(x).trim()) o.push([String(x).trim(), c]); };
ALL.forEach(a => { add(a.es, a.v ? 'palavra' : 'frase'); add(a.ex, 'exemplo'); });
ART.forEach(a => { (a.p || []).forEach(x => add(x[0], 'leitura')); (a.g || []).forEach(x => add(x[0], 'glossario')); });
add(AR.intro[0], 'argentina'); add(AR.baIntro[0], 'argentina');
AR.hist.forEach(x => add(x[1], 'argentina')); AR.cur.forEach(x => add(x[0], 'argentina'));
AR.habla.forEach(x => add(x[0], 'argentina')); [...AR.ba, ...AR.dest].forEach(x => add(x[3], 'argentina'));
GR.forEach(g => { g.exp.forEach(e => { if (e[0] === 'ex') add(e[1], 'gramatica'); }); g.ex.forEach(e => add(e[0].replace('___', e[2]), 'gramatica')); });
const m = new Map(); o.forEach(([t, c]) => { if (!m.has(t)) m.set(t, c); });
console.log(JSON.stringify([...m].map(([texto, cat]) => ({ texto, cat }))));
