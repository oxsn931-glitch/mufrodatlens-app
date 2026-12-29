"""Membangun situs dari ekspor Stitch.
Pemakaian:  python bangun/bangun.py                      (pakai bangun/halaman)
            python bangun/bangun.py C:\\path\\stitch_arabic_object_scanner_app   (desain baru dari Stitch)
"""
import json, re, shutil, sys, time
from pathlib import Path

BANGUN = Path(__file__).resolve().parent
RAIZ = BANGUN.parent
HALAMAN = {  # slug: (folder Stitch, nama file)
 "splash-loading": ("splash_loading", "SplashLoading"), "scan-kamera-utama": ("scan_kamera_utama", "ScanKameraUtama"),
 "kamus-mufrodat": ("kamus_mufrodat", "KamusMufrodat"), "riwayat-scan": ("riwayat_scan", "RiwayatScan"),
 "mufrodat-tersimpan": ("mufrodat_tersimpan", "MufrodatTersimpan"), "keluar-aplikasi": ("konfirmasi_keluar", "KeluarAplikasi"),
 "kuis-mufrodat": ("kuis_tebak_mufrodat", "KuisMufrodat"), "detail-mufrodat": ("detail_mufrodat_tunggal", "DetailMufrodat"),
 "detail-mufrodat-tunggal": ("detail_mufrodat_tunggal", "DetailMufrodatTunggal"),
 "detail-mufrodat-jamak": ("detail_mufrodat_jamak", "DetailMufrodatJamak")}
ORT = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/ort.min.js"

sumber = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else BANGUN / "halaman"
if sumber != BANGUN / "halaman":
    shutil.rmtree(BANGUN / "halaman", ignore_errors=True)
    shutil.copytree(sumber, BANGUN / "halaman")
sumber = BANGUN / "halaman"

nama = json.loads((BANGUN / "nama_kelas.json").read_text(encoding="utf-8"))
peta = json.loads((BANGUN / "peta.json").read_text(encoding="utf-8"))
kelas = {i: peta[n] for i, n in nama.items() if n in peta}
(RAIZ / "kelas.js").write_text("const KELAS_KE_KUNCI = " + json.dumps(kelas) + ";\n", encoding="utf-8")
kamera = (BANGUN / "kamera_pwa.js").read_text(encoding="utf-8")

HEAD = ('<link rel="manifest" href="../manifest.webmanifest"><meta name="theme-color" content="#0F766E">'
        '<link rel="apple-touch-icon" href="../ikon/ikon-192.png"><meta name="mobile-web-app-capable" content="yes">'
        '<meta name="apple-mobile-web-app-capable" content="yes">')
SW = ("<script>if('serviceWorker' in navigator)addEventListener('load',()=>"
      "navigator.serviceWorker.register('../sw.js').catch(()=>{}))</script>")
inti = ["./", "index.html", "manifest.webmanifest", "deteksi.js", "kelas.js", "ikon/ikon-192.png", "ikon/ikon-512.png",
        "model/yolov8n-oiv7.onnx", "scan-kamera-utama/images/image_1.png"]

for slug, (folder, berkas) in HALAMAN.items():
    html = (sumber / folder / "code.html").read_text(encoding="utf-8")
    html = html.replace("min-h-[884px]", "min-h-[100dvh]")
    kepala = HEAD
    if slug == "scan-kamera-utama":
        kepala += f'<script src="{ORT}"></script><script src="../kelas.js"></script><script src="../deteksi.js"></script>'
        for lama, baru in [("function captureObject() {", "function captureObjectDemo() {"),
                           ("function setSearchingState(searching) {", "function setSearchingState(searching) {\n if (searching) hapusKotak();"),
                           ("function renderVocab() {", "function renderVocab() {\n perbaruiTautan();")]:
            assert lama in html, lama
            html = html.replace(lama, baru, 1)
        html, n = re.subn(r"(\n\s*setSearchingState\(true\);\s*startLiveCamera\(\);\s*\}\)\(\);)",
                          lambda m: "\n" + kamera + m.group(1), html, count=1)
        assert n == 1, "titik sisip kamera tidak ditemukan"
        (RAIZ / slug / "images").mkdir(parents=True, exist_ok=True)
        shutil.copy(sumber / folder / "images" / "image_1.png", RAIZ / slug / "images" / "image_1.png")
    html = html.replace("</head>", kepala + "</head>", 1).replace("</body>", SW + "</body>", 1)
    (RAIZ / slug).mkdir(exist_ok=True)
    (RAIZ / slug / f"{berkas}.html").write_text(html, encoding="utf-8")
    inti.append(f"{slug}/{berkas}.html")

sw = (BANGUN / "sw_templat.js").read_text(encoding="utf-8")
sw = sw.replace("__VERSI__", time.strftime("%Y%m%d%H%M%S")).replace("__INTI__", json.dumps(inti))
(RAIZ / "sw.js").write_text(sw, encoding="utf-8")
print("Selesai:", len(HALAMAN), "halaman dibangun.")
