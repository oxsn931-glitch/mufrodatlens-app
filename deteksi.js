// Deteksi benda di dalam browser (YOLOv8n ONNX + onnxruntime-web). Tidak ada data yang dikirim ke server.
const Deteksi = (() => {
  const MODEL = new URL('model/yolov8n-oiv7.onnx', document.currentScript.src).href;
  const AMBANG = 0.25; // naikkan jika sering salah tebak
  let memuat = null;
  const kanvas = document.createElement('canvas'); kanvas.width = kanvas.height = 640;
  const ctx = kanvas.getContext('2d', { willReadFrequently: true });

  function siap() {
    if (typeof ort === 'undefined') return Promise.reject(new Error('onnxruntime-web belum termuat'));
    if (!memuat) {
      ort.env.wasm.numThreads = 1;
      memuat = ort.InferenceSession.create(MODEL, { executionProviders: ['wasm'] });
      memuat.catch(() => { memuat = null; });
    }
    return memuat;
  }

  async function jalankan(sumber, w, h) {
    const sesi = await siap();
    const sk = 640 / Math.max(w, h), nw = Math.round(w * sk), nh = Math.round(h * sk);
    const dx = Math.floor((640 - nw) / 2), dy = Math.floor((640 - nh) / 2);
    ctx.fillStyle = 'rgb(114,114,114)'; ctx.fillRect(0, 0, 640, 640);
    ctx.drawImage(sumber, 0, 0, w, h, dx, dy, nw, nh);
    const px = ctx.getImageData(0, 0, 640, 640).data, n = 640 * 640, x = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) { x[i] = px[4 * i] / 255; x[n + i] = px[4 * i + 1] / 255; x[2 * n + i] = px[4 * i + 2] / 255; }
    const keluar = await sesi.run({ [sesi.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, 640, 640]) });
    const o = keluar[sesi.outputNames[0]], d = o.data, K = o.dims[2];
    const hasil = {};
    for (const idx in KELAS_KE_KUNCI) {
      const base = (4 + +idx) * K; let best = -1, bj = 0;
      for (let j = 0; j < K; j++) { const v = d[base + j]; if (v > best) { best = v; bj = j; } }
      const kunci = KELAS_KE_KUNCI[idx];
      if (best < AMBANG || (hasil[kunci] && hasil[kunci].skor >= best)) continue;
      const cx = d[bj], cy = d[K + bj], bw = d[2 * K + bj], bh = d[3 * K + bj];
      hasil[kunci] = { kunci, skor: best, kotak: [(cx - bw / 2 - dx) / nw, (cy - bh / 2 - dy) / nh, bw / nw, bh / nh] };
    }
    // Buang kotak yang menumpuk di benda yang sama (mis. 'kacamata' dan 'kacamata hitam'): sisakan yang skornya tertinggi
    const urut = Object.values(hasil).sort((a, b) => b.skor - a.skor), simpan = [];
    for (const d of urut) if (simpan.every((k) => iou(k.kotak, d.kotak) < 0.5)) simpan.push(d);
    return simpan.slice(0, 3);
  }
  function iou(a, b) {
    const x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1]);
    const x2 = Math.min(a[0] + a[2], b[0] + b[2]), y2 = Math.min(a[1] + a[3], b[1] + b[3]);
    const i = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
    return i / (a[2] * a[3] + b[2] * b[3] - i || 1);
  }
  return { siap, jalankan };
})();
