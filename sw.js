const CACHE = 'hablemos-v15';
const AUD_CACHE = 'hablemos-audio-v1'; // separado: não é apagado quando o app atualiza
const ASSETS = ['./', './index.html', './manifest.webmanifest', './firebase-config.js','./paises.js','./ilustracoes.js','./nivelamento.js','./dialogos.js','./novela.js','./novela_t2.js','./musica.js','./escrita.js', './audio/lista.json', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/icon.svg'];

// Também guardados na instalação, mas sem travar se falharem (são de outros sites)
const FBV = '13.4.0';
const EXTRAS = [
  'https://fonts.googleapis.com/css2?family=Rubik:wght@500;700&family=Nunito+Sans:wght@400;600;700;800&display=swap',
  ...['app', 'auth', 'firestore'].map(m => `https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}.js`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(ASSETS);
    await Promise.all(EXTRAS.map(u => c.match(u).then(hit => hit || c.add(u)).catch(() => {})));
    // as fontes em si (woff2) que o CSS pede
    try {
      const css = await (await c.match(EXTRAS[0])).text();
      const fontes = [...css.matchAll(/url\((https:[^)]+\.woff2)\)/g)].map(m => m[1]);
      await Promise.all(fontes.map(u => c.match(u).then(hit => hit || c.add(u)).catch(() => {})));
    } catch (_) {}
  }).then(() => self.skipWaiting()));
});

// Página: tenta a rede por até 3 s (para pegar atualizações); se não der, usa a cópia guardada
function paginaComPrazo(req) {
  return new Promise(resolve => {
    let feito = false;
    const doCache = () => caches.match('./index.html').then(r => r || fetch(req));
    const t = setTimeout(() => { if (!feito) { feito = true; resolve(doCache()); } }, 3000);
    fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); }
      if (!feito) { feito = true; clearTimeout(t); resolve(r); }
    }).catch(() => { if (!feito) { feito = true; clearTimeout(t); resolve(doCache()); } });
  });
}

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hablemos-') && k !== CACHE && k !== AUD_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Páginas: rede primeiro, cache se offline
  if (req.mode === 'navigate') {
    e.respondWith(paginaComPrazo(req));
    return;
  }
  // Áudios: do cache (baixados em segundo plano); se faltar, da rede e guarda
  if (url.origin === location.origin && url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    e.respondWith(audio(req));
    return;
  }
  // Arquivos locais, fontes e o SDK do Firebase (versão fixa): cache primeiro, para abrir sem internet
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});

// Lembrete diário: a função agendada manda uma mensagem do Firebase Cloud Messaging
self.addEventListener('push', e => {
  let j = {};
  try { j = e.data ? e.data.json() : {}; } catch (_) { j = { data: { body: e.data && e.data.text() } }; }
  const d = j.data || {}, n = j.notification || {};
  const perfil = d.perfil || '';
  e.waitUntil(self.registration.showNotification(n.title || d.title || 'Hablemos', {
    body: n.body || d.body || 'Hora de praticar espanhol!',
    icon: new URL('icons/icon-192.png', self.registration.scope).href,
    tag: 'lembrete-' + perfil,
    renotify: true,
    data: { perfil, url: new URL(perfil ? './?perfil=' + encodeURIComponent(perfil) : './', self.registration.scope).href }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const { perfil, url } = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ tipo: 'abrir', perfil }); return c.focus(); }
    return self.clients.openWindow(url || self.registration.scope);
  }));
});

// O iPhone pede áudio em pedaços (cabeçalho Range): responde com o pedaço certo (206)
async function audio(req) {
  const semRange = new Request(req.url);
  let r = await caches.match(semRange);
  if (!r) {
    r = await fetch(semRange);
    if (r.ok) { const c = r.clone(); caches.open(AUD_CACHE).then(x => x.put(semRange, c)); }
    else return r;
  }
  const range = req.headers.get('range');
  if (!range) return r;
  const buf = await r.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range);
  const ini = m && m[1] ? Number(m[1]) : 0, fim = m && m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(ini, fim + 1), {
    status: 206,
    headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${ini}-${fim}/${buf.byteLength}`, 'Content-Length': String(fim - ini + 1), 'Accept-Ranges': 'bytes' }
  });
}
