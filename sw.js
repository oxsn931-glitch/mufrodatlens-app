const VERSI = 'mufrodat-20261229041301';
const INTI = ["./", "index.html", "manifest.webmanifest", "deteksi.js", "kelas.js", "ikon/ikon-192.png", "ikon/ikon-512.png", "model/yolov8n-oiv7.onnx", "scan-kamera-utama/images/image_1.png", "splash-loading/SplashLoading.html", "scan-kamera-utama/ScanKameraUtama.html", "kamus-mufrodat/KamusMufrodat.html", "riwayat-scan/RiwayatScan.html", "mufrodat-tersimpan/MufrodatTersimpan.html", "keluar-aplikasi/KeluarAplikasi.html", "kuis-mufrodat/KuisMufrodat.html", "detail-mufrodat/DetailMufrodat.html", "detail-mufrodat-tunggal/DetailMufrodatTunggal.html", "detail-mufrodat-jamak/DetailMufrodatJamak.html"];
const LUAR = ['cdn.jsdelivr.net', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== VERSI).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), sama = u.origin === location.origin;
  if (!sama && !LUAR.includes(u.hostname)) return;
  if (sama && (r.mode === 'navigate' || u.pathname.endsWith('.html'))) {
    e.respondWith(fetch(r).then((res) => { const cp = res.clone(); caches.open(VERSI).then((c) => c.put(r, cp)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(r, sama ? { ignoreSearch: true } : undefined).then((hit) => hit || fetch(r).then((res) => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(VERSI).then((c) => c.put(r, cp)); }
    return res;
  })));
});
