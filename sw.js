// APP "4a primaria" — service worker (v14.62, 31/12/2026: nuovo numero per la pagina 14.62 (animazione del meteo a velocità costante). Prima v14.59, 31/12/2026: nuovo numero per la pagina 14.59 (meteo di Google, fuochi di Capodanno). Prima v14.52, 30/12/2026: nuovo numero per la pagina 14.52 (il «?» delle notifiche, testi delle schermate). Prima v14.50, 30/12/2026: nuovo numero per la pagina 14.50 (Gestione accessi, ordine per ultimo accesso). Prima v14.48, 30/12/2026: nuovo numero per la pagina 14.48 (entrata e uscita con i gradi). Prima v14.46, 30/12/2026: nuovo numero per la pagina 14.46 (poco e molto nuvoloso). Prima v14.44, 30/12/2026: nuovo numero per la pagina 14.44 (il sole velato). Prima v14.42, 30/12/2026: nuovo numero per la pagina 14.42 (il pulsante del meteo). Prima v14.39, 30/12/2026: nuovo numero per la pagina 14.39 (la scena nella Settimana). Prima v14.36, 29/12/2026: nuovo numero per la pagina 14.36 (pioggia, feste e gite). Prima v14.34, 29/12/2026: nuovo numero per la pagina 14.34 (il cortile com'è davvero). Prima v14.32, 28/12/2026: nuovo numero per la pagina 14.32 (linguette in una fascia sola). Prima v14.30, 28/12/2026: nuovo numero per la pagina 14.30 (scritte vicine all'animazione). Prima v14.29, 28/12/2026: nuovo numero per la pagina 14.29. Prima v14.26, 28/12/2026: nuovo numero per la pagina 14.26. Prima v14.24, 28/12/2026: nuovo numero per la pagina 14.24. Prima v14.23, 27/12/2026: nuovo numero per la pagina 14.23 (menu, impostazioni, volume, novità, notifiche della rappresentante). Prima v14.16, 26/12/2026: nuovo numero per la pagina 14.16 (tappe del campo scuola, fogli che girano, pioggia bassa). Prima v14.14, 26/12/2026: nuovo numero per la pagina 14.14 (zoom del Ricevimento). Prima v14.13, 26/12/2026: nuovo numero per la pagina 14.13 (studiare sul libro e il «?»). Prima v14.12, 26/12/2026: nuovo numero per la pagina 14.12 (schermate che si accartocciano). Prima v14.08, 26/12/2026: nuovo numero per la pagina 14.08 (testo sopra l'animazione nelle schermate). Prima v14.00, 25/12/2026: nuovo numero per la pagina 14.00 (schermate del calendario nuovo). Prima v13.99, 25/12/2026: nuovo numero per la pagina 13.99 (calendario unico). Prima v13.97, 25/12/2026: nuovo numero per la pagina 13.97 (icone animate accanto ai titoli). Prima v13.92, 25/12/2026: nuovo numero per la pagina 13.92 (una fascia sola per le feste). Prima v13.90, 25/12/2026: nuovo numero per la pagina 13.90 (la scuola viva) e copia nuova delle immagini (tre icone cambiate). Prima v13.54, 23/12/2026: nuovo numero per la pagina 13.54 (tre giochini nuovi e due forzieri in Presepe Ville). Prima v13.53, 23/12/2026: nuovo numero per la pagina 13.53 (Home più bassa con le illustrazioni in piccolo, urgenze in rosso, etichette oro); tra le illustrazioni «sondaggi-mini». Prima v13.52, 23/12/2026: nuovo numero per la pagina 13.52 («Segna tutti come letti» in oro). Prima v13.48, 22/12/2026: nuovo numero per la pagina 13.48 (note del calendario intere). Prima v13.46, 22/12/2026: nuovo numero per la pagina 13.46 (Presepe Ville si apre subito). Prima v13.39, 21/12/2026: nuovo numero per la pagina 13.39 (Presepe Ville in Visualizza come). Prima v13.38, 21/12/2026: nuovo numero per la pagina 13.38 (link nel calendario). Prima v13.37, 21/12/2026: nuovo numero per la pagina 13.37 (Presepe Ville per tutti i profili). Prima v13.35, 21/12/2026: nuovo numero per la pagina 13.35 (statistiche di Presepe Ville). Prima v13.30, 20/12/2026: nuovo numero per la pagina 13.30 (inviti ai tavoli). Prima v13.29.1, 20/12/2026: nuovo numero per la pagina 13.29.1 (Arcade). Prima v13.29, 20/12/2026: pagina 13.29, immagini nelle cartelle; presepe.html e sala.html non prendono il posto della copia di index.html; la musica va dalla rete. Prima v13.17.1, 20/12/2026: nuovo numero per la pagina 13.17.1 (link negli avvisi). Prima v13.17, 15/12/2026: nuovo numero per la pagina 13.17. Prima v13.16, 15/12/2026: nuovo numero per la pagina 13.16 (sondaggi, «Vota per una famiglia»). Prima v13.11, 6/12/2026: nuovo numero per la pagina 13.11 (icone delle feste). Prima v13.10, 5/12/2026: nuovo numero per la pagina 13.10. Prima v13.9: pagina 13.9 (compleanni). Prima v13.8: pagina 13.8 (icone delle stagioni). Prima v13.7: nuovo numero per la pagina 13.7. Prima v13.6, 3/12/2026: nuovo numero per la pagina 13.6. Prima v13.4, 30/11/2026: nuovo numero per la pagina 13.4. Prima v13.0, 30/11/2026: release 13.0 della classe; nuovo numero = nuova copia della pagina sul telefono;
// tra le illustrazioni salvate anche «moduli». Prima: v12.19, 15/11/2026: le illustrazioni e le immagini della pagina (.webp, .png, .jpg) si
// salvano sul telefono: si mostrano subito dalla copia e intanto si scarica quella nuova, così un'immagine cambiata su GitHub arriva
// all'apertura dopo. Pagina, dati e video come prima. Prima: v12.2: cambiano il numero e la copia salvata; le notifiche dei sondaggi programmati aprono il messaggio pronto; prima v11.12 e v10.16). v11.12: mostra le notifiche dei colloqui (Firebase) e al tocco apre Ricevimento o la videochiamata.
// Serve a far installare l'app su Android ("Scarica l'app")
// e ad aprire la pagina anche con poca connessione. Strategia: prima la rete, la copia salvata solo se manca internet.
// I dati (script Google) e il video NON passano di qui: arrivano sempre dalla rete.
const CACHE = 'app4a-v14.64';
const CACHE_IMG = 'app4a-img-2';                                     // v12.19: non cambia nome a ogni versione (le immagini restano)
const ILL_HOME = ['documenti', 'sondaggi', 'megafono', 'cassa', 'calendario', 'libri', 'orario', 'colloqui', 'afterschool', 'divise', 'teatro', 'home', 'moduli', 'sondaggi-mini'].map(n => 'img/sezioni/' + n + '.webp');   // v13.0: + moduli
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png', 'icona-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FILE.map(f => fetch(new Request(f, { cache: 'reload' })).then(r => r.ok ? c.put(f, r) : null).catch(() => null))))
    .then(() => caches.open(CACHE_IMG)).then(c => Promise.all(ILL_HOME.map(f => fetch(f).then(r => r.ok ? c.put(f, r) : null).catch(() => null))))   // v12.19
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== CACHE && x !== CACHE_IMG).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                                   // le chiamate allo script sono POST
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;                         // script Google, font, ecc.: direttamente dalla rete
  if (url.pathname.indexOf('/video/') !== -1 || /\.mp3$/i.test(url.pathname)) return;                 // il video va dalla rete (Safari)
  if (/\.(webp|png|jpe?g)$/i.test(url.pathname)) {                   // v12.19: immagini subito dalla copia, aggiornate in sottofondo
    e.respondWith(caches.open(CACHE_IMG).then(c => c.match(req, { ignoreSearch: true }).then(salvata => {
      const nuova = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; });
      if (salvata) { e.waitUntil(nuova.catch(() => null)); return salvata; }
      return nuova;
    })));
    return;
  }
  const guscio = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);   // v13.29: solo la pagina dell'app, non presepe.html e sala.html
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok && (guscio || FILE.some(f => url.pathname.endsWith('/' + f.replace('./', ''))))) {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(guscio ? 'index.html' : req, copia));
      }
      return r;
    }).catch(() => caches.match(req).then(x => x || (guscio ? caches.match('index.html').then(y => y || Response.error()) : Response.error())))
  );
});

// ---------- v11.12: notifiche dei colloqui ----------
// Firebase manda solo dati (titolo, testo, url, id): la notifica la mostra sempre questo service worker (su iPhone è obbligatorio).
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { p = { data: { testo: e.data ? e.data.text() : '' } }; }
  const d = p.data || {}, n = p.notification || {};
  e.waitUntil(self.registration.showNotification(d.titolo || n.title || '4a primaria', {
    body: d.testo || n.body || '',
    icon: 'icona-192.png',
    badge: 'badge-4a.png',
    tag: d.id || undefined,
    vibrate: [200, 100, 200],
    data: { url: d.url || './#ricevimento' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#ricevimento', self.registration.scope).href;
  e.waitUntil((async () => {
    if (new URL(url).origin !== location.origin) return self.clients.openWindow(url);      // la videochiamata
    const aperte = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = aperte.find(c => c.url.indexOf(self.registration.scope) === 0);
    if (app) { await app.focus(); app.postMessage({ tipo: 'apri', url: url }); return; }
    return self.clients.openWindow(url);
  })());
});
