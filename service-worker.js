const CACHE = 'carnet-lineas-v194';
const ASSETS = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./gd/A1.png','./gd/A10.png','./gd/A2.png','./gd/A3.png','./gd/A4.png','./gd/A5.png','./gd/A6.png','./gd/A7.png','./gd/A8.png','./gd/A9.png','./gd/B1.1.png','./gd/B1.2.png','./gd/B1.3.png','./gd/B1.4.png','./gd/B2.1.png','./gd/B2.2.png','./gd/B2.3.png','./gd/B2.4.png','./gd/C1.png','./gd/C2.png','./gd/C3.png','./gd/C4.png','./gd/C5.png','./gd/C6.png','./gd/D1.png','./gd/D2.png','./gd/G1.png','./gd/G2.png','./gd/I1.png','./gd/I2.png','./gd/I3.png','./gd/I4.png','./gd/I5.png','./gd/I6.png','./gd/I7.png','./gd/K1.png','./gd/K2.png','./gd/K3.png','./gd/M1.png','./gd/M2.png','./gd/N1.1.png','./gd/N1.2.png','./gd/N1.3.png','./gd/N1.4.png','./gd/N2.1.png','./gd/N2.2.png','./gd/N2.3.png','./gd/O1.png','./gd/O2.png','./gd/Q1.png','./gd/Q2.png','./gd/Q3.png','./gd/R1.png','./gd/R10.png','./gd/R11.png','./gd/R12.png','./gd/R13.png','./gd/R14.png','./gd/R15.png','./gd/R16.png','./gd/R17.png','./gd/R18.png','./gd/R19.png','./gd/R2.png','./gd/R20.png','./gd/R21.png','./gd/R22.png','./gd/R23.png','./gd/R24.png','./gd/R3.png','./gd/R4.png','./gd/R5.png','./gd/R6.png','./gd/R7.png','./gd/R8.png','./gd/R9.png','./gd/S1.png','./gd/S2.png','./gd/S3.png','./gd/T1.png','./gd/T2.png','./gd/U1.png','./gd/V1.png','./gd/V2.png','./gd/V3.png','./gd/V4.png','./gd/V5.png','./gd/V6.png','./gd/W1.png','./gd/W2.png','./gd/W3.png','./gd/W4.png','./gd/W5.png','./gd/W6.png','./gd/X1.png','./gd/X10.png','./gd/X11.png','./gd/X12.png','./gd/X2.png','./gd/X3.png','./gd/X4.png','./gd/X5.png','./gd/X6.png','./gd/X7.png','./gd/X8.png','./gd/X9.png','./gd/Y1.png','./gd/Y2.png','./gd/Y3.png','./gd/Y4.png','./gd/Y5.png','./gd/Y6.png','./gd/Z1.1.png','./gd/Z1.2.png','./gd/Z1.3.png','./gd/Z1.4.png','./gd/Z1.5.png','./gd/Z1.6.png','./gd/Z2.1.png','./gd/Z2.2.png','./gd/Z2.3.png','./gd/Z2.4.png','./gd/Z2.5.png','./gd/Z3.png','./gd/Z4.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('carnet-lineas-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Réseau d'abord (les mises à jour arrivent tout de suite), cache en secours hors ligne
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if(r && (r.ok || r.type === 'opaque')){ const c = r.clone(); caches.open(CACHE).then(ch => ch.put(e.request, c)).catch(()=>{}); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
