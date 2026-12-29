// Disisipkan ke halaman Scan oleh app.py. Memakai kamera bawaan desain (liveVideo).
var kotakAktif = [];
targets.forEach((el) => el.remove());
const wadah = liveVideo.parentElement;
const pilih = document.createElement('input');
pilih.type = 'file'; pilih.accept = 'image/*'; pilih.hidden = true;
document.body.append(pilih);

function pesan(teks) { if (statusLabel) statusLabel.textContent = teks; }
function hapusKotak() { (kotakAktif || []).forEach((k) => k.remove()); kotakAktif = []; }
function perbaruiTautan() {
  const tautan = document.getElementById('detail-link-btn');
  if (!tautan || !currentObjectKey) return;
  const hal = currentForm === 'jamak' ? 'detail-mufrodat-jamak/DetailMufrodatJamak' : 'detail-mufrodat-tunggal/DetailMufrodatTunggal';
  tautan.href = '../' + hal + '.html?word=' + encodeURIComponent(currentObjectKey);
}

function gambarKotak(daftar, sumber, lebar, tinggi) {
  hapusKotak();
  const cw = sumber.clientWidth, ch = sumber.clientHeight;
  const s = Math.max(cw / lebar, ch / tinggi);
  const ox = (cw - lebar * s) / 2, oy = (ch - tinggi * s) / 2;
  const cermin = sumber.classList.contains('scale-x-[-1]');
  kotakAktif = daftar.map((d) => {
    const [x, y, w, h] = d.kotak;
    const kiri = ox + x * lebar * s, lb = w * lebar * s;
    const b = document.createElement('button');
    b.style.cssText = `position:absolute;z-index:15;border:2px solid #7ee2c0;border-radius:8px;left:${cermin ? cw - kiri - lb : kiri}px;top:${oy + y * tinggi * s}px;width:${lb}px;height:${h * tinggi * s}px`;
    b.innerHTML = `<span style="position:absolute;left:0;top:0;background:#00604a;color:#fff;font-size:12px;padding:2px 6px;white-space:nowrap">${vocabData[d.kunci].shortName} ${Math.round(d.skor * 100)}%</span>`;
    b.onclick = () => tampilkan(d);
    wadah.append(b);
    return b;
  });
}

function tampilkan(d) {
  currentObjectKey = d.kunci;
  currentForm = 'mufrad';
  vocabData[d.kunci].confidence = Math.round(d.skor * 100) + '%';
  recordScan(d.kunci); renderVocab(); syncSaveUI();
  setSearchingState(false);
}

async function kirim(sumber, lebar, tinggi) {
  pesan('Memproses...');
  try {
    const hasil = (await Deteksi.jalankan(sumber, lebar, tinggi)).filter((d) => vocabData[d.kunci]);
    if (!hasil.length) { setSearchingState(true); pesan('Benda belum dikenali'); if (sumber === liveVideo) liveVideo.play().catch(() => {}); return; }
    tampilkan(hasil[0]);
    gambarKotak(hasil, sumber, lebar, tinggi);
  } catch (_) { setSearchingState(true); pesan('Model belum siap, coba lagi'); if (sumber === liveVideo) liveVideo.play().catch(() => {}); }
}

function captureObject() {
  if (liveVideo && !liveVideo.hidden && liveVideo.videoWidth) {
    if (liveVideo.paused) { setSearchingState(true); liveVideo.play().catch(() => {}); return; }
    liveVideo.pause();
    kirim(liveVideo, liveVideo.videoWidth, liveVideo.videoHeight);
  } else { pilih.click(); }
}

pilih.onchange = () => {
  const f = pilih.files[0]; if (!f) return;
  fallbackImg.onload = () => {
    liveVideo.hidden = true; fallbackImg.hidden = false;
    fallbackImg.classList.remove('scale-x-[-1]');
    if (guidanceOverlay) guidanceOverlay.hidden = true;
    kirim(fallbackImg, fallbackImg.naturalWidth, fallbackImg.naturalHeight);
  };
  fallbackImg.src = URL.createObjectURL(f); pilih.value = '';
};

// Muat model di latar belakang agar scan pertama cepat (dan tersimpan untuk mode offline)
setTimeout(() => {
  pesan('Memuat model...');
  Deteksi.siap().then(() => { if (isSearching) pesan('Mencari Objek...'); }).catch(() => { if (isSearching) pesan('Model gagal dimuat (perlu internet)'); });
}, 400);
