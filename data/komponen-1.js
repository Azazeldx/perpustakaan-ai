KOMPONEN.push(
  {
    nama: "Drawer Bawah Seret",
    kategori: "Lapisan",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Cocok untuk panel detail, pemilih tiket, atau filter di layar sentuh yang bisa ditarik penuh maupun ditutup cepat.",
    butuh: [
      "Pegangan seret selebar minimal 40px dengan touch-action: none agar tidak bentrok dengan gulir halaman.",
      "Konten ringkas 1-3 bagian yang tetap terbaca pada tinggi 50% dan bisa digulung saat penuh.",
      "Tombol alternatif perluas dan tutup untuk pengguna keyboard serta pembaca layar.",
      "Dukungan Pointer Events modern (Chrome, Safari, Firefox) tanpa library tambahan."
    ],
    prompt: "Buat komponen drawer bawah yang dapat diseret penuh dan ditutup dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari tombol pemicu di halaman, latar gelap penutup, dan panel bawah berisi gagang seret, tombol perluas, tombol tutup, serta daftar pilihan. Saat dibuka, panel meluncur dari translateY(100%) ke posisi setengah 38% dalam 320ms dengan easing cubic-bezier(0.22, 1, 0.36, 1). Gagang memakai pointer events dengan setPointerCapture agar mengikuti jari secara langsung lalu menempel ke penuh 0%, setengah 38%, atau tertutup 100%. Tanpa aset gambar luar, gunakan gradien CSS dan ikon SVG inline. Di HP, panel mengisi lebar penuh dengan area sentuh minimal 40px. Hormati prefers-reduced-motion dengan mematikan transisi, dan sediakan tampilan statis tanpa backdrop-filter atau animation-timeline bila browser tidak mendukung.",
    html: `<div class="layar">
  <div class="halaman">
    <div class="kartu">
      <div class="visual" aria-hidden="true"></div>
      <div class="isi">
        <span class="label">Pameran Arsitektur</span>
        <h2 class="judul">Ruang Cahaya Nusantara</h2>
        <p class="teks">Galeri Pusat, 14-28 Mei. Pilih sesi kunjungan yang sesuai.</p>
        <div class="bawah">
          <span class="status" aria-live="polite">Belum memilih tiket</span>
          <button type="button" class="pemicu" aria-expanded="false" aria-controls="panel-tiket">Pilih Tiket</button>
        </div>
      </div>
    </div>
  </div>
  <div class="tirai" hidden></div>
  <section id="panel-tiket" class="laci" role="dialog" aria-modal="true" aria-labelledby="judul-laci" aria-hidden="true">
    <div class="gagang" role="presentation"><span class="garis"></span></div>
    <div class="kepala">
      <h3 id="judul-laci">Pilih Sesi Kunjungan</h3>
      <div class="aksi">
        <button type="button" class="tombol-kecil penuh">Perluas</button>
        <button type="button" class="tombol-kecil tutup" aria-label="Tutup panel">Tutup</button>
      </div>
    </div>
    <div class="badan">
      <button type="button" class="opsi" data-pilih="Sesi Pagi (09.00)">
        <span><strong>Sesi Pagi</strong><small>09.00 - 12.00 WIB</small></span>
        <span class="harga">Rp45.000</span>
      </button>
      <button type="button" class="opsi" data-pilih="Sesi Siang (13.00)">
        <span><strong>Sesi Siang</strong><small>13.00 - 16.00 WIB</small></span>
        <span class="harga">Rp55.000</span>
      </button>
      <button type="button" class="opsi" data-pilih="Tur Kurator (17.00)">
        <span><strong>Tur Kurator</strong><small>17.00 - 19.00 WIB</small></span>
        <span class="harga">Rp95.000</span>
      </button>
    </div>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f6f2eb;
  color: #1c1917;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
}
.halaman {
  width: min(100%, 440px);
}
.kartu {
  background: #ffffff;
  border: 1px solid #e7e0d5;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(28, 25, 23, 0.08);
}
.visual {
  height: clamp(72px, 24cqh, 130px);
  background:
    radial-gradient(circle at 78% 28%, #f59e0b 0, #f59e0b 14%, transparent 15%),
    linear-gradient(155deg, #292524 0%, #57534e 52%, #b45309 100%);
}
.isi {
  padding: clamp(12px, 3.5cqmin, 20px);
}
.label {
  font-size: clamp(11px, 2.6cqmin, 12px);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9a3412;
  font-weight: 700;
}
.judul {
  margin: 4px 0 6px;
  font-size: clamp(18px, 4.8cqmin, 24px);
  line-height: 1.2;
}
.teks {
  margin: 0 0 12px;
  font-size: clamp(12px, 3cqmin, 14px);
  color: #57534e;
  line-height: 1.45;
}
.bawah {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.status {
  font-size: clamp(12px, 2.8cqmin, 13px);
  color: #44403c;
  font-weight: 600;
}
.pemicu {
  min-height: 40px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: #1c1917;
  color: #fafaf9;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 180ms ease, background 180ms ease;
}
.pemicu:hover {
  background: #9a3412;
}
.pemicu:active {
  transform: scale(0.97);
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(28, 25, 23, 0.45);
  opacity: 0;
  transition: opacity 260ms ease;
}
.tirai.tampil {
  opacity: 1;
}
.laci {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 88cqh;
  background: #ffffff;
  border-radius: 20px 20px 0 0;
  box-shadow: 0 -14px 40px rgba(28, 25, 23, 0.22);
  display: flex;
  flex-direction: column;
  transform: translateY(105%);
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.laci.setengah {
  transform: translateY(36%);
  pointer-events: auto;
}
.laci.penuh {
  transform: translateY(0%);
  pointer-events: auto;
}
.laci.seret {
  transition: none;
}
.gagang {
  min-height: 40px;
  display: grid;
  place-items: center;
  cursor: grab;
  touch-action: none;
}
.gagang:active {
  cursor: grabbing;
}
.garis {
  width: 44px;
  height: 5px;
  border-radius: 999px;
  background: #d6d3d1;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 16px 10px;
  border-bottom: 1px solid #f0ebe3;
}
.kepala h3 {
  margin: 0;
  font-size: clamp(15px, 3.8cqmin, 18px);
}
.aksi {
  display: flex;
  gap: 6px;
}
.tombol-kecil {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid #d6d3d1;
  background: #fafaf9;
  color: #1c1917;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.tombol-kecil:hover {
  background: #f5f0e6;
}
.badan {
  padding: 12px 16px 20px;
  overflow-y: auto;
  display: grid;
  gap: 8px;
}
.opsi {
  min-height: 48px;
  padding: 10px 14px;
  border: 1px solid #e7e0d5;
  border-radius: 12px;
  background: #fcfaf7;
  color: #1c1917;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  transition: transform 160ms ease, border-color 160ms ease;
}
.opsi:hover {
  border-color: #9a3412;
  transform: translateY(-1px);
}
.opsi strong {
  display: block;
  font-size: 14px;
}
.opsi small {
  color: #57534e;
  font-size: 12px;
}
.harga {
  font-weight: 700;
  color: #9a3412;
  font-size: 14px;
}
button:focus-visible {
  outline: 3px solid #b45309;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .pemicu, .tirai, .laci, .opsi {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const tirai = akar.querySelector('.tirai');
const laci = akar.querySelector('.laci');
const gagang = akar.querySelector('.gagang');
const btnPenuh = akar.querySelector('.penuh');
const btnTutup = akar.querySelector('.tutup');
const status = akar.querySelector('.status');
const daftarOpsi = akar.querySelectorAll('.opsi');
let mode = 'tutup';
let mulaiY = 0;
let dasarPx = 0;
let aktifSeret = false;

const aturMode = (baru) => {
  mode = baru;
  laci.style.transform = '';
  laci.classList.remove('setengah', 'penuh', 'seret');
  if (baru === 'tutup') {
    tirai.classList.remove('tampil');
    tirai.hidden = true;
    laci.setAttribute('aria-hidden', 'true');
    pemicu.setAttribute('aria-expanded', 'false');
    pemicu.focus();
  } else {
    tirai.hidden = false;
    tirai.classList.add('tampil');
    laci.classList.add(baru);
    laci.setAttribute('aria-hidden', 'false');
    pemicu.setAttribute('aria-expanded', 'true');
    btnPenuh.textContent = baru === 'penuh' ? 'Ringkas' : 'Perluas';
  }
};

pemicu.addEventListener('click', () => {
  aturMode('setengah');
  btnTutup.focus();
});
btnTutup.addEventListener('click', () => aturMode('tutup'));
tirai.addEventListener('click', () => aturMode('tutup'));
btnPenuh.addEventListener('click', () => aturMode(mode === 'penuh' ? 'setengah' : 'penuh'));

daftarOpsi.forEach((btn) => {
  btn.addEventListener('click', () => {
    status.textContent = 'Dipilih: ' + btn.dataset.pilih;
    aturMode('tutup');
  });
});

gagang.addEventListener('pointerdown', (e) => {
  if (mode === 'tutup') return;
  aktifSeret = true;
  mulaiY = e.clientY;
  dasarPx = mode === 'penuh' ? 0 : laci.offsetHeight * 0.36;
  laci.classList.add('seret');
  gagang.setPointerCapture(e.pointerId);
});

gagang.addEventListener('pointermove', (e) => {
  if (!aktifSeret) return;
  const geser = Math.max(0, dasarPx + (e.clientY - mulaiY));
  laci.style.transform = 'translateY(' + geser + 'px)';
});

const selesaiSeret = (e) => {
  if (!aktifSeret) return;
  aktifSeret = false;
  laci.classList.remove('seret');
  const tinggi = Math.max(1, laci.offsetHeight);
  const akhir = Math.max(0, dasarPx + (e.clientY - mulaiY));
  const rasio = akhir / tinggi;
  if (rasio > 0.62) aturMode('tutup');
  else if (rasio < 0.2) aturMode('penuh');
  else aturMode('setengah');
};

gagang.addEventListener('pointerup', selesaiSeret);
gagang.addEventListener('pointercancel', selesaiSeret);

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mode !== 'tutup') aturMode('tutup');
});`
  },
  {
    nama: "Drawer Samping",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Ideal untuk navigasi sekunder, keranjang belanja, atau panel filter yang meluncur dari tepi samping.",
    butuh: [
      "Daftar navigasi 4-7 tautan singkat agar tidak sesak di layar kecil.",
      "Tombol pemicu dengan aria-expanded dan fokus kembali saat panel ditutup.",
      "Lebar panel responsif sekitar 260-360px dengan gulir internal bila isi panjang.",
      "Tidak memerlukan library tambahan; cukup CSS transform dan sedikit JavaScript untuk Escape."
    ],
    prompt: "Buat komponen drawer samping responsif yang meluncur dari tepi kanan dengan HTML, CSS, dan JavaScript ringan. Struktur meliputi bilah atas halaman dengan tombol Menu, tirai penutup gelap, dan panel samping berisi judul, tombol tutup, serta daftar navigasi. Panel berpindah dari translateX(100%) ke translateX(0) selama 300ms memakai cubic-bezier(0.22, 1, 0.36, 1), sementara tirai memudar opacity 0 ke 1 selama 240ms. Gunakan tipografi system-ui dan ikon garis SVG inline tanpa aset luar. Di HP, panel mengisi hingga 82% lebar layar dengan setiap tombol minimal 40px. Hormati prefers-reduced-motion dengan meniadakan transisi dan pastikan panel tetap berfungsi tanpa fitur animation-timeline maupun backdrop-filter.",
    html: `<div class="layar">
  <header class="bilah">
    <span class="merek">Studio Aksara</span>
    <button type="button" class="pemicu" aria-expanded="false" aria-controls="panel-nav">Menu</button>
  </header>
  <main class="utama">
    <span class="kecil">Edisi Arsip 2026</span>
    <h2 class="judul">Desain Editorial dan Sistem Tata Letak</h2>
    <p class="ringkas">Halaman aktif: <strong class="aktif">Beranda</strong></p>
  </main>
  <div class="tirai" hidden></div>
  <aside id="panel-nav" class="laci" role="dialog" aria-modal="true" aria-labelledby="judul-nav" aria-hidden="true">
    <div class="kepala">
      <h3 id="judul-nav">Navigasi</h3>
      <button type="button" class="tutup" aria-label="Tutup menu">Tutup</button>
    </div>
    <nav class="daftar" aria-label="Menu utama">
      <button type="button" class="tautan terpilih" data-halaman="Beranda">Beranda</button>
      <button type="button" class="tautan" data-halaman="Karya Pilihan">Karya Pilihan</button>
      <button type="button" class="tautan" data-halaman="Jurnal Riset">Jurnal Riset</button>
      <button type="button" class="tautan" data-halaman="Tentang Studio">Tentang Studio</button>
    </nav>
  </aside>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, sans-serif;
  display: flex;
  flex-direction: column;
}
.bilah {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(10px, 3cqmin, 18px) clamp(14px, 4cqmin, 26px);
  border-bottom: 1px solid #e2e8f0;
  background: #ffffff;
}
.merek {
  font-weight: 800;
  font-size: clamp(14px, 3.6cqmin, 17px);
  letter-spacing: -0.02em;
}
.pemicu {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #0f172a;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.pemicu:hover {
  background: #1d4ed8;
}
.utama {
  flex: 1;
  padding: clamp(18px, 6cqmin, 44px) clamp(16px, 5cqmin, 36px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}
.kecil {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #1d4ed8;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 6cqmin, 38px);
  line-height: 1.12;
  max-width: 18ch;
}
.ringkas {
  margin: 6px 0 0;
  font-size: clamp(13px, 3.2cqmin, 15px);
  color: #475569;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.42);
  opacity: 0;
  transition: opacity 240ms ease;
}
.tirai.tampil {
  opacity: 1;
}
.laci {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(82cqw, 300px);
  background: #ffffff;
  border-left: 1px solid #e2e8f0;
  box-shadow: -14px 0 36px rgba(15, 23, 42, 0.18);
  display: flex;
  flex-direction: column;
  transform: translateX(102%);
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.laci.buka {
  transform: translateX(0);
  pointer-events: auto;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
}
.kepala h3 {
  margin: 0;
  font-size: 16px;
}
.tutup {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
}
.daftar {
  padding: 12px;
  display: grid;
  gap: 6px;
  overflow-y: auto;
}
.tautan {
  min-height: 44px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #1e293b;
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;
}
.tautan:hover {
  background: #eff6ff;
  color: #1d4ed8;
  transform: translateX(3px);
}
.tautan.terpilih {
  background: #dbeafe;
  color: #1e40af;
}
button:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .tirai, .laci, .tautan {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const tirai = akar.querySelector('.tirai');
const laci = akar.querySelector('.laci');
const tutup = akar.querySelector('.tutup');
const aktif = akar.querySelector('.aktif');
const tautan = akar.querySelectorAll('.tautan');

const buka = () => {
  tirai.hidden = false;
  tirai.classList.add('tampil');
  laci.classList.add('buka');
  laci.setAttribute('aria-hidden', 'false');
  pemicu.setAttribute('aria-expanded', 'true');
  tutup.focus();
};

const tutupLaci = () => {
  tirai.classList.remove('tampil');
  tirai.hidden = true;
  laci.classList.remove('buka');
  laci.setAttribute('aria-hidden', 'true');
  pemicu.setAttribute('aria-expanded', 'false');
  pemicu.focus();
};

pemicu.addEventListener('click', buka);
tutup.addEventListener('click', tutupLaci);
tirai.addEventListener('click', tutupLaci);

tautan.forEach((btn) => {
  btn.addEventListener('click', () => {
    tautan.forEach((b) => b.classList.remove('terpilih'));
    btn.classList.add('terpilih');
    aktif.textContent = btn.dataset.halaman;
    tutupLaci();
  });
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && laci.classList.contains('buka')) tutupLaci();
});`
  },
  {
    nama: "Dialog Konfirmasi",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai sebelum aksi berisiko seperti menghapus data atau membatalkan perubahan penting agar pengguna tidak salah klik.",
    butuh: [
      "Judul singkat maksimal 6 kata dan penjelasan dampak 1-2 kalimat yang jelas.",
      "Label tombol aksi spesifik (misalnya 'Ya, Hapus') bukan sekadar 'OK'.",
      "Atribut role='alertdialog', aria-modal='true', serta penutupan lewat tombol Escape.",
      "Tanpa library luar; cukup CSS transisi scale dan opacity."
    ],
    prompt: "Buat dialog konfirmasi terpusat untuk aksi berisiko dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari kartu item di halaman dengan tombol Hapus, latar penutup gelap, dan kotak dialog berisi judul peringatan, penjelasan singkat, tombol Batal, serta tombol konfirmasi berwarna merah. Saat dibuka, kotak dialog membesar dari scale(0.93) dan opacity 0 ke scale(1) dan opacity 1 dalam 220ms dengan easing cubic-bezier(0.22, 1, 0.36, 1). Tanpa gambar eksternal, gunakan tipografi tegas dan kontras tinggi. Di HP, lebar dialog maksimal 92% layar dengan tombol minimal 40px yang tersusun rapi. Hormati prefers-reduced-motion dan pastikan dialog tetap terbaca tanpa dukungan animation-timeline atau backdrop-filter.",
    html: `<div class="layar">
  <section class="kartu">
    <div class="info">
      <span class="tag">Berkas Proyek</span>
      <h2 class="judul">Laporan Tahunan 2025</h2>
      <p class="ket">Diperbarui 2 jam lalu · 18 lampiran</p>
      <p class="status" aria-live="polite">Status: Tersimpan aman</p>
    </div>
    <button type="button" class="hapus" aria-expanded="false" aria-controls="kotak-dialog">Hapus Berkas</button>
  </section>
  <div class="tirai" hidden>
    <div id="kotak-dialog" class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="judul-dlg" aria-describedby="isi-dlg">
      <h3 id="judul-dlg">Hapus Laporan Tahunan 2025?</h3>
      <p id="isi-dlg">Berkas beserta 18 lampiran akan dipindahkan ke arsip hapus dan tidak lagi tampil di ruang kerja.</p>
      <div class="aksi">
        <button type="button" class="batal">Batal</button>
        <button type="button" class="konfirmasi">Ya, Hapus</button>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f5f5f4;
  color: #18181b;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.kartu {
  width: min(100%, 420px);
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 24px);
  display: grid;
  gap: 14px;
  box-shadow: 0 10px 28px rgba(24, 24, 27, 0.06);
}
.tag {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #52525b;
}
.judul {
  margin: 4px 0;
  font-size: clamp(18px, 4.6cqmin, 22px);
}
.ket {
  margin: 0;
  font-size: 13px;
  color: #52525b;
}
.status {
  margin: 10px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: #27272a;
}
.hapus {
  min-height: 42px;
  padding: 0 18px;
  justify-self: start;
  border-radius: 10px;
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
.hapus:hover {
  background: #fee2e2;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(24, 24, 27, 0.5);
  display: grid;
  place-items: center;
  padding: 16px;
  opacity: 0;
  transition: opacity 200ms ease;
}
.tirai[hidden] {
  display: none;
}
.tirai.tampil {
  opacity: 1;
}
.dialog {
  width: min(100%, 360px);
  background: #ffffff;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 22px);
  box-shadow: 0 22px 48px rgba(24, 24, 27, 0.28);
  transform: scale(0.93) translateY(8px);
  opacity: 0;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.tirai.tampil .dialog {
  transform: scale(1) translateY(0);
  opacity: 1;
}
.dialog h3 {
  margin: 0 0 8px;
  font-size: clamp(16px, 4cqmin, 18px);
}
.dialog p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.5;
  color: #52525b;
}
.aksi {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}
.batal, .konfirmasi {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.batal {
  border: 1px solid #d4d4d8;
  background: #ffffff;
  color: #18181b;
}
.batal:hover {
  background: #f4f4f5;
}
.konfirmasi {
  border: 0;
  background: #b91c1c;
  color: #ffffff;
}
.konfirmasi:hover {
  background: #991b1b;
}
button:focus-visible {
  outline: 3px solid #18181b;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .tirai, .dialog {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const hapus = akar.querySelector('.hapus');
const tirai = akar.querySelector('.tirai');
const batal = akar.querySelector('.batal');
const konfirmasi = akar.querySelector('.konfirmasi');
const status = akar.querySelector('.status');

const buka = () => {
  tirai.hidden = false;
  requestAnimationFrame(() => tirai.classList.add('tampil'));
  hapus.setAttribute('aria-expanded', 'true');
  batal.focus();
};

const tutup = () => {
  tirai.classList.remove('tampil');
  tirai.hidden = true;
  hapus.setAttribute('aria-expanded', 'false');
  hapus.focus();
};

hapus.addEventListener('click', buka);
batal.addEventListener('click', tutup);
tirai.addEventListener('click', (e) => {
  if (e.target === tirai) tutup();
});
konfirmasi.addEventListener('click', () => {
  status.textContent = 'Status: Berkas berhasil dipindahkan ke arsip hapus';
  tutup();
});
layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !tirai.hidden) tutup();
});`
  },
  {
    nama: "Menu Popover",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Berguna untuk daftar tindakan ringkas yang menempel di dekat tombol pemicu tanpa memenuhi seluruh layar.",
    butuh: [
      "Daftar 3-6 aksi pendek yang bisa dipicu satu klik atau tombol panah keyboard.",
      "Kontainer pemicu berposisi relative agar menu menempel presisi dan tidak terpotong.",
      "Atribut aria-haspopup='menu', aria-expanded, dan role='menuitem' untuk aksesibilitas.",
      "Tanpa library luar; untuk proyek besar bisa dipadukan dengan CSS Anchor Positioning bila didukung."
    ],
    prompt: "Buat komponen menu popover yang muncul tepat di bawah tombol pemicu dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari bilah judul dokumen dengan tombol Tindakan dan panel menu berisikan empat item peran menuitem. Saat dibuka, menu mengembang dari transform-origin top right dengan scale(0.92) dan translateY(-6px) menuju scale(1) dan opacity 1 dalam 180ms memakai ease-out. Dukung navigasi tombol Panah Atas, Panah Bawah, Enter, klik luar, serta Escape untuk menutup. Tanpa gambar eksternal, cukup tipografi rapi dan batas halus. Di HP, setiap item menu memiliki tinggi minimal 40px. Hormati prefers-reduced-motion dan gunakan posisi absolute standar sebagai cadangan jika CSS anchor positioning atau animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="dokumen">
    <div class="atas">
      <div>
        <span class="sub">Naskah Redaksi</span>
        <h2 class="judul">Panduan Tipografi Web</h2>
      </div>
      <div class="bungkus">
        <button type="button" class="pemicu" aria-haspopup="menu" aria-expanded="false" aria-controls="menu-aksi">Tindakan</button>
        <div id="menu-aksi" class="menu" role="menu" hidden>
          <button type="button" class="item" role="menuitem" data-aksi="Naskah digandakan">Gandakan Naskah</button>
          <button type="button" class="item" role="menuitem" data-aksi="Tautan disalin">Salin Tautan</button>
          <button type="button" class="item" role="menuitem" data-aksi="Diekspor ke PDF">Ekspor PDF</button>
          <button type="button" class="item bahaya" role="menuitem" data-aksi="Dipindahkan ke arsip">Arsipkan</button>
        </div>
      </div>
    </div>
    <p class="isi">Ketelitian spasi, ukuran huruf, dan kontras menentukan kenyamanan membaca di berbagai ukuran layar.</p>
    <p class="status" aria-live="polite">Pilih tombol Tindakan untuk melihat opsi.</p>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: auto;
  background: #f6f4ee;
  color: #14261c;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.dokumen {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #dfe5de;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 24px);
  box-shadow: 0 12px 30px rgba(20, 38, 28, 0.06);
}
.atas {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.sub {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #15803d;
}
.judul {
  margin: 4px 0 0;
  font-size: clamp(18px, 4.6cqmin, 22px);
}
.bungkus {
  position: relative;
}
.pemicu {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #bbf7d0;
  background: #f0fdf4;
  color: #14532d;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
.pemicu:hover {
  background: #dcfce7;
}
.menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 200px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid #d7e0d7;
  background: #ffffff;
  box-shadow: 0 16px 36px rgba(20, 38, 28, 0.16);
  display: grid;
  gap: 2px;
  transform-origin: top right;
  transform: scale(0.92) translateY(-6px);
  opacity: 0;
  transition: transform 180ms ease-out, opacity 180ms ease-out;
  z-index: 10;
}
.menu[hidden] {
  display: none;
}
.menu.buka {
  transform: scale(1) translateY(0);
  opacity: 1;
}
.item {
  min-height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #14261c;
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}
.item:hover, .item:focus-visible {
  background: #f0fdf4;
  color: #14532d;
}
.item.bahaya {
  color: #b91c1c;
}
.item.bahaya:hover, .item.bahaya:focus-visible {
  background: #fef2f2;
  color: #991b1b;
}
.isi {
  margin: 14px 0 12px;
  font-size: 14px;
  line-height: 1.5;
  color: #425449;
}
.status {
  margin: 0;
  padding-top: 10px;
  border-top: 1px solid #eef2ee;
  font-size: 13px;
  font-weight: 600;
  color: #14532d;
}
button:focus-visible {
  outline: 3px solid #15803d;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .menu {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const menu = akar.querySelector('.menu');
const items = Array.from(akar.querySelectorAll('.item'));
const status = akar.querySelector('.status');

const tutup = (kembaliFokus) => {
  menu.classList.remove('buka');
  menu.hidden = true;
  pemicu.setAttribute('aria-expanded', 'false');
  if (kembaliFokus) pemicu.focus();
};

const buka = () => {
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('buka'));
  pemicu.setAttribute('aria-expanded', 'true');
  items[0].focus();
};

pemicu.addEventListener('click', (e) => {
  e.stopPropagation();
  if (menu.hidden) buka();
  else tutup(true);
});

items.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    status.textContent = 'Hasil: ' + btn.dataset.aksi;
    tutup(true);
  });
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(i + 1) % items.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(i - 1 + items.length) % items.length].focus();
    }
  });
});

layar.addEventListener('click', (e) => {
  if (!menu.hidden && !menu.contains(e.target) && e.target !== pemicu) tutup(false);
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) tutup(true);
});`
  },
  {
    nama: "Tooltip Berpanah",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk keterangan singkat pelengkap tombol atau istilah teknis saat diarahkan kursor, difokus, atau disentuh.",
    butuh: [
      "Teks keterangan singkat 5-14 kata tanpa tautan atau tombol di dalam balon tooltip.",
      "Pemicu berupa elemen button asli dengan aria-describedby menunjuk ke elemen role='tooltip'.",
      "Ruang aman di atas tombol sekitar 56px agar balon tidak terpotong tepi kontainer.",
      "Tidak membutuhkan library eksternal; cukup CSS hover, focus-within, dan Escape ringan."
    ],
    prompt: "Buat komponen tooltip berpanah yang muncul saat hover, fokus keyboard, atau ketuk pada tombol info menggunakan HTML, CSS, dan sedikit JavaScript untuk tombol Escape. Struktur berupa kartu fitur berisi tiga tombol berlabel jelas yang masing-masing terhubung ke elemen role='tooltip' melalui aria-describedby. Saat aktif, balon gelap berpanah segitiga muncul dari translateY(6px) dan opacity 0 menuju translateY(0) dan opacity 1 dalam 180ms dengan easing cubic-bezier(0.22, 1, 0.36, 1). Tanpa gambar luar, panah dibuat dengan elemen semu CSS berotasi 45 derajat. Di HP, tombol memiliki tinggi minimal 40px dan bisa diketuk untuk membuka atau menutup. Hormati prefers-reduced-motion dan tampilkan balon langsung tanpa animasi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="panel">
    <span class="kecil">Spesifikasi Paket</span>
    <h2 class="judul">Arahkan atau pilih fitur</h2>
    <div class="baris">
      <div class="bungkus">
        <button type="button" class="pemicu" aria-describedby="tip-1">Kuota Arsip</button>
        <span id="tip-1" class="tip" role="tooltip">Ruang 200 GB untuk dokumen dan aset desain beresolusi penuh.</span>
      </div>
      <div class="bungkus">
        <button type="button" class="pemicu" aria-describedby="tip-2">Sinkronisasi</button>
        <span id="tip-2" class="tip" role="tooltip">Pembaruan otomatis lintas perangkat kurang dari dua detik.</span>
      </div>
      <div class="bungkus">
        <button type="button" class="pemicu" aria-describedby="tip-3">Enkripsi</button>
        <span id="tip-3" class="tip" role="tooltip">Perlindungan kunci lokal sebelum berkas dikirim ke server.</span>
      </div>
    </div>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #edf1f7;
  color: #0f172a;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.panel {
  width: min(100%, 480px);
  background: #ffffff;
  border: 1px solid #d8e0ec;
  border-radius: 16px;
  padding: clamp(20px, 5cqmin, 30px) clamp(16px, 4cqmin, 24px);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
  text-align: center;
}
.kecil {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #b45309;
}
.judul {
  margin: 4px 0 22px;
  font-size: clamp(18px, 4.6cqmin, 23px);
}
.baris {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.bungkus {
  position: relative;
}
.pemicu {
  min-height: 42px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #0f172a;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 160ms ease, border-color 160ms ease;
}
.pemicu:hover, .pemicu:focus-visible {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}
.tip {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 12px);
  width: min(64cqw, 210px);
  padding: 9px 12px;
  border-radius: 10px;
  background: #0f172a;
  color: #f8fafc;
  font-size: 12px;
  line-height: 1.45;
  text-align: left;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.24);
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, 6px);
  transition: opacity 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 5;
}
.tip::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 100%;
  width: 10px;
  height: 10px;
  background: #0f172a;
  transform: translate(-50%, -50%) rotate(45deg);
}
.bungkus:hover .tip,
.bungkus:focus-within .tip,
.bungkus.aktif .tip {
  opacity: 1;
  transform: translate(-50%, 0);
}
button:focus-visible {
  outline: 3px solid #d97706;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .pemicu, .tip {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const bungkus = akar.querySelectorAll('.bungkus');

bungkus.forEach((b) => {
  const btn = b.querySelector('.pemicu');
  btn.addEventListener('click', () => {
    const sedang = b.classList.contains('aktif');
    bungkus.forEach((x) => x.classList.remove('aktif'));
    if (!sedang) b.classList.add('aktif');
  });
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    bungkus.forEach((x) => x.classList.remove('aktif'));
    if (akar.activeElement) akar.activeElement.blur();
  }
});`
  },
  {
    nama: "Toast Bertumpuk",
    kategori: "Lapisan",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Cocok untuk umpan balik instan yang tidak menghalangi alur kerja saat beberapa peristiwa terjadi berdekatan.",
    butuh: [
      "Pesan singkat 1-2 baris dengan batas tumpukan 3-4 notifikasi agar layar tidak penuh.",
      "Wilayah aria-live='polite' untuk sukses/info dan tombol tutup manual di tiap kartu.",
      "Durasi hilang otomatis 4-5 detik yang berhenti atau tetap bisa ditutup manual dengan Escape.",
      "Tanpa library tambahan; cukup DOM dinamis dan transisi transform serta opacity."
    ],
    prompt: "Buat sistem toast notifikasi bertumpuk dengan HTML, CSS, dan JavaScript murni. Struktur berisi bilah aksi di halaman dengan tiga tombol pemicu (Simpan, Peringatan, Galat) dan wadah tumpukan di kanan bawah dengan aria-live='polite'. Saat dipicu, kartu toast masuk dari translateY(16px) dan scale(0.95) ke posisi normal dalam 260ms memakai cubic-bezier(0.22, 1, 0.36, 1), maksimal empat kartu aktif sekaligus, lalu hilang otomatis setelah 4500ms atau lewat tombol tutup dan Escape. Tanpa gambar luar, bedakan jenis pesan lewat strip warna tegas berkontras tinggi. Di HP, tumpukan mengisi lebar penuh dengan tombol tutup minimal 40px. Hormati prefers-reduced-motion dan tampilkan tanpa animasi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="ruang">
    <span class="kecil">Panel Notifikasi</span>
    <h2 class="judul">Uji Tumpukan Pesan</h2>
    <p class="teks">Tekan beberapa tombol beruntun untuk melihat kartu toast menumpuk rapi.</p>
    <div class="tombol-grup">
      <button type="button" class="picu sukses" data-jenis="sukses" data-pesan="Perubahan naskah berhasil disimpan.">Simpan Draf</button>
      <button type="button" class="picu ingat" data-jenis="ingat" data-pesan="Koneksi melambat, mencoba menyelaraskan.">Peringatan</button>
      <button type="button" class="picu galat" data-jenis="galat" data-pesan="Gagal mengunggah berkas melebihi batas.">Simulasi Galat</button>
    </div>
  </section>
  <div class="tumpukan" aria-live="polite" aria-label="Daftar notifikasi"></div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f4f6f8;
  color: #0f172a;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.ruang {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 26px);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
}
.kecil {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #0f766e;
}
.judul {
  margin: 4px 0 8px;
  font-size: clamp(18px, 4.8cqmin, 24px);
}
.teks {
  margin: 0 0 16px;
  font-size: 14px;
  color: #475569;
  line-height: 1.45;
}
.tombol-grup {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.picu {
  min-height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.picu.sukses {
  background: #0f766e;
}
.picu.ingat {
  background: #b45309;
}
.picu.galat {
  background: #be123c;
}
.tumpukan {
  position: absolute;
  right: clamp(10px, 3cqmin, 20px);
  bottom: clamp(10px, 3cqmin, 20px);
  width: min(calc(100% - 20px), 320px);
  display: flex;
  flex-direction: column-reverse;
  gap: 8px;
  pointer-events: none;
}
.toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 8px 8px 14px;
  border-radius: 12px;
  background: #0f172a;
  color: #f8fafc;
  border-left: 4px solid #14b8a6;
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.24);
  font-size: 13px;
  line-height: 1.4;
  transform: translateY(16px) scale(0.95);
  opacity: 0;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.toast.tampil {
  transform: translateY(0) scale(1);
  opacity: 1;
}
.toast.keluar {
  transform: translateX(24px) scale(0.96);
  opacity: 0;
}
.toast.ingat {
  border-left-color: #f59e0b;
}
.toast.galat {
  border-left-color: #fb7185;
}
.tutup {
  min-width: 40px;
  min-height: 40px;
  border: 0;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}
.tutup:hover {
  background: rgba(255, 255, 255, 0.24);
}
button:focus-visible {
  outline: 3px solid #0f766e;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .toast {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const tumpukan = akar.querySelector('.tumpukan');
const tombol = akar.querySelectorAll('.picu');
let urut = 0;

const buang = (el) => {
  if (!el || !el.parentNode) return;
  el.classList.add('keluar');
  setTimeout(() => el.remove(), 220);
};

const tambah = (jenis, pesan) => {
  urut += 1;
  while (tumpukan.children.length >= 4) {
    tumpukan.firstElementChild.remove();
  }
  const item = document.createElement('div');
  item.className = 'toast ' + jenis;
  item.setAttribute('role', 'status');
  const teks = document.createElement('span');
  teks.textContent = '#' + urut + ' ' + pesan;
  const tutup = document.createElement('button');
  tutup.type = 'button';
  tutup.className = 'tutup';
  tutup.setAttribute('aria-label', 'Tutup notifikasi');
  tutup.textContent = 'X';
  item.append(teks, tutup);
  tumpukan.append(item);
  requestAnimationFrame(() => item.classList.add('tampil'));
  const timer = setTimeout(() => buang(item), 4500);
  tutup.addEventListener('click', () => {
    clearTimeout(timer);
    buang(item);
  });
};

tombol.forEach((btn) => {
  btn.addEventListener('click', () => tambah(btn.dataset.jenis, btn.dataset.pesan));
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && tumpukan.lastElementChild) {
    buang(tumpukan.lastElementChild);
  }
});`
  },
  {
    nama: "Lightbox Foto",
    kategori: "Lapisan",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di galeri portofolio atau katalog produk untuk memperbesar gambar penuh lengkap dengan navigasi antar bingkai.",
    butuh: [
      "Sepasang aset per item: thumbnail 400px untuk kisi dan gambar penuh 1600px WebP untuk pratinjau.",
      "Teks alt dan keterangan singkat di bawah gambar untuk konteks serta aksesibilitas.",
      "Navigasi keyboard Panah Kiri, Panah Kanan, dan Escape serta pengembalian fokus ke kartu asal.",
      "Tanpa library luar; gunakan preload ringan untuk foto berikutnya agar perpindahan mulus."
    ],
    prompt: "Buat komponen lightbox foto interaktif di atas kisi galeri tiga karya menggunakan HTML, CSS, dan JavaScript murni. Struktur terdiri dari tiga tombol kartu galeri yang membuka lapisan modal gelap berisi pratinjau besar, keterangan, penghitung halaman, tombol Sebelumnya, Berikutnya, dan Tutup. Saat dibuka, bingkai membesar dari scale(0.92) dan opacity 0 ke scale(1) dan opacity 1 dalam 240ms dengan cubic-bezier(0.22, 1, 0.36, 1). Gunakan ilustrasi pemandangan SVG inline berlapis sebagai pengganti foto luar agar tajam di semua ukuran. Dukung tombol Panah Kiri, Panah Kanan, dan Escape. Di HP, tombol navigasi tetap minimal 40px dengan ruang lapang. Hormati prefers-reduced-motion dan tampilkan langsung tanpa transisi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="galeri">
    <div class="atas">
      <span class="kecil">Arsip Visual</span>
      <h2 class="judul">Pilih karya untuk diperbesar</h2>
    </div>
    <div class="kisi">
      <button type="button" class="kartu" data-indeks="0" aria-label="Buka karya Senja di Lembah">
        <svg viewBox="0 0 240 150" aria-hidden="true">
          <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="60%" stop-color="#b45309"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>
          <rect width="240" height="150" fill="url(#g1)"/>
          <circle cx="176" cy="48" r="20" fill="#fef3c7"/>
          <path d="M0 112 L68 62 L134 104 L190 70 L240 108 L240 150 L0 150 Z" fill="#1c1917"/>
          <path d="M0 128 L88 92 L164 124 L240 102 L240 150 L0 150 Z" fill="#0c0a09"/>
        </svg>
        <span class="nama">Senja di Lembah</span>
      </button>
      <button type="button" class="kartu" data-indeks="1" aria-label="Buka karya Paviliun Batu">
        <svg viewBox="0 0 240 150" aria-hidden="true">
          <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>
          <rect width="240" height="150" fill="url(#g2)"/>
          <rect x="34" y="54" width="172" height="16" fill="#e2e8f0"/>
          <rect x="52" y="70" width="18" height="62" fill="#cbd5e1"/>
          <rect x="111" y="70" width="18" height="62" fill="#cbd5e1"/>
          <rect x="170" y="70" width="18" height="62" fill="#cbd5e1"/>
          <rect x="0" y="132" width="240" height="18" fill="#020617"/>
        </svg>
        <span class="nama">Paviliun Batu</span>
      </button>
      <button type="button" class="kartu" data-indeks="2" aria-label="Buka karya Mercusuar Utara">
        <svg viewBox="0 0 240 150" aria-hidden="true">
          <defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>
          <rect width="240" height="150" fill="url(#g3)"/>
          <polygon points="114,34 126,34 134,118 106,118" fill="#f8fafc"/>
          <rect x="110" y="24" width="20" height="10" fill="#fbbf24"/>
          <polygon points="130,29 240,12 240,48" fill="rgba(254,243,199,0.28)"/>
          <path d="M0 118 Q60 106 120 118 T240 118 L240 150 L0 150 Z" fill="#022c22"/>
        </svg>
        <span class="nama">Mercusuar Utara</span>
      </button>
    </div>
  </section>
  <div class="tirai" role="dialog" aria-modal="true" aria-labelledby="ket-foto" hidden>
    <div class="bingkai">
      <div class="kepala">
        <span class="hitung">1 / 3</span>
        <button type="button" class="tutup" aria-label="Tutup lightbox">Tutup</button>
      </div>
      <div class="kanvas"></div>
      <div class="bawah">
        <span id="ket-foto" class="keterangan"></span>
        <div class="nav">
          <button type="button" class="geser prev" aria-label="Foto sebelumnya">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
          </button>
          <button type="button" class="geser next" aria-label="Foto berikutnya">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: auto;
  background: #121316;
  color: #f4f4f5;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 26px);
}
.galeri {
  width: min(100%, 640px);
}
.kecil {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #f59e0b;
}
.judul {
  margin: 4px 0 14px;
  font-size: clamp(18px, 4.6cqmin, 24px);
}
.kisi {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(8px, 2.4cqmin, 14px);
}
.kartu {
  padding: 0;
  border: 1px solid #27272a;
  border-radius: 12px;
  overflow: hidden;
  background: #1c1d22;
  color: #f4f4f5;
  text-align: left;
  cursor: pointer;
  transition: transform 200ms ease, border-color 200ms ease;
}
.kartu:hover {
  transform: translateY(-3px);
  border-color: #f59e0b;
}
.kartu svg {
  display: block;
  width: 100%;
  height: auto;
}
.nama {
  display: block;
  padding: 8px 10px;
  font-size: clamp(11px, 2.8cqmin, 13px);
  font-weight: 600;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(9, 10, 12, 0.88);
  display: grid;
  place-items: center;
  padding: clamp(10px, 3cqmin, 20px);
  opacity: 0;
  transition: opacity 220ms ease;
}
.tirai[hidden] {
  display: none;
}
.tirai.tampil {
  opacity: 1;
}
.bingkai {
  width: min(100%, 520px);
  max-height: 94cqh;
  background: #18191e;
  border: 1px solid #30323a;
  border-radius: 14px;
  padding: 12px;
  display: grid;
  gap: 10px;
  transform: scale(0.92);
  opacity: 0;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease;
}
.tirai.tampil .bingkai {
  transform: scale(1);
  opacity: 1;
}
.kepala, .bawah {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.hitung {
  font-size: 13px;
  color: #d4d4d8;
  font-weight: 600;
}
.kanvas svg {
  display: block;
  width: 100%;
  max-height: 52cqh;
  border-radius: 10px;
}
.keterangan {
  font-size: 14px;
  font-weight: 600;
}
.nav {
  display: flex;
  gap: 6px;
}
.tutup, .geser {
  min-height: 40px;
  min-width: 44px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #3f3f46;
  background: #27272a;
  color: #fafafa;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.geser {
  display: grid;
  place-items: center;
}
.tutup:hover, .geser:hover {
  background: #3f3f46;
}
button:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .kartu, .tirai, .bingkai {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const kartu = Array.from(akar.querySelectorAll('.kartu'));
const tirai = akar.querySelector('.tirai');
const kanvas = akar.querySelector('.kanvas');
const hitung = akar.querySelector('.hitung');
const keterangan = akar.querySelector('.keterangan');
const tutup = akar.querySelector('.tutup');
const prev = akar.querySelector('.prev');
const next = akar.querySelector('.next');
let aktif = 0;

const tampilkan = (idx) => {
  aktif = (idx + kartu.length) % kartu.length;
  const k = kartu[aktif];
  kanvas.innerHTML = k.querySelector('svg').outerHTML;
  keterangan.textContent = k.querySelector('.nama').textContent;
  hitung.textContent = (aktif + 1) + ' / ' + kartu.length;
};

const buka = (idx) => {
  tampilkan(idx);
  tirai.hidden = false;
  requestAnimationFrame(() => tirai.classList.add('tampil'));
  tutup.focus();
};

const tutupBox = () => {
  tirai.classList.remove('tampil');
  tirai.hidden = true;
  kartu[aktif].focus();
};

kartu.forEach((btn, i) => btn.addEventListener('click', () => buka(i)));
tutup.addEventListener('click', tutupBox);
prev.addEventListener('click', () => tampilkan(aktif - 1));
next.addEventListener('click', () => tampilkan(aktif + 1));
tirai.addEventListener('click', (e) => {
  if (e.target === tirai) tutupBox();
});

layar.addEventListener('keydown', (e) => {
  if (tirai.hidden) return;
  if (e.key === 'Escape') tutupBox();
  else if (e.key === 'ArrowLeft') tampilkan(aktif - 1);
  else if (e.key === 'ArrowRight') tampilkan(aktif + 1);
});`
  },
  {
    nama: "Command Palette Pencarian",
    kategori: "Lapisan",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Mempercepat navigasi dan eksekusi perintah di aplikasi produktivitas melalui pencarian instan dan keyboard.",
    butuh: [
      "Daftar perintah terstruktur (label, kategori, kata kunci) antara 8-50 item untuk pencarian lokal.",
      "Dukungan pintasan keyboard Ctrl+K / Cmd+K, Panah Atas/Bawah, Enter, dan Escape.",
      "Atribut role='listbox' dan aria-selected pada item aktif agar ramah pembaca layar.",
      "Tanpa library wajib; untuk pencarian fuzzy ratusan item bisa memakai Fuse.js."
    ],
    prompt: "Buat komponen command palette pencarian instan dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari bilah dasbor dengan tombol pemicu Cari Perintah dan lapisan modal berisi kolom input pencarian, daftar opsi dengan role='listbox' dan aria-selected, serta tombol Tutup. Saat dibuka, panel turun dari translateY(-10px) dan scale(0.96) ke posisi normal dalam 200ms memakai cubic-bezier(0.22, 1, 0.36, 1). Ketikan langsung menyaring daftar secara real-time, Panah Atas dan Bawah memindahkan sorotan, Enter menjalankan perintah, dan Escape menutup. Tanpa aset gambar luar, gunakan palet gelap berkontras tinggi. Di HP, lebar panel 94% dengan daftar dapat digulung dan tinggi tiap opsi minimal 40px. Hormati prefers-reduced-motion serta tampilkan instan tanpa animation-timeline atau backdrop-filter.",
    html: `<div class="layar">
  <div class="dasbor">
    <div class="kepala">
      <span class="merek">Ruang Kerja</span>
      <button type="button" class="pemicu" aria-expanded="false" aria-controls="palet">Cari perintah... <kbd>Ctrl K</kbd></button>
    </div>
    <p class="status" aria-live="polite">Perintah terakhir: Belum ada</p>
  </div>
  <div class="tirai" hidden>
    <div id="palet" class="palet" role="dialog" aria-modal="true" aria-label="Pencarian perintah">
      <div class="bar-cari">
        <input type="search" class="cari" placeholder="Ketik perintah atau halaman..." aria-label="Cari perintah">
        <button type="button" class="tutup">Tutup</button>
      </div>
      <div class="daftar" role="listbox" aria-label="Hasil perintah">
        <button type="button" class="opsi" role="option" aria-selected="true" data-kata="buat proyek baru"><span>Buat Proyek Baru</span><small>Aksi</small></button>
        <button type="button" class="opsi" role="option" aria-selected="false" data-kata="buka arsip desain"><span>Buka Arsip Desain</span><small>Navigasi</small></button>
        <button type="button" class="opsi" role="option" aria-selected="false" data-kata="undang anggota tim"><span>Undang Anggota Tim</span><small>Tim</small></button>
        <button type="button" class="opsi" role="option" aria-selected="false" data-kata="ekspor laporan pdf"><span>Ekspor Laporan PDF</span><small>Berkas</small></button>
        <button type="button" class="opsi" role="option" aria-selected="false" data-kata="pengaturan tema warna"><span>Pengaturan Tema</span><small>Sistem</small></button>
      </div>
      <p class="kosong" hidden>Tidak ada perintah yang cocok.</p>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #0b0f19;
  color: #f1f5f9;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.dasbor {
  width: min(100%, 480px);
  background: #131a29;
  border: 1px solid #243047;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 24px);
  display: grid;
  gap: 16px;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.merek {
  font-weight: 800;
  font-size: 16px;
}
.pemicu {
  min-height: 42px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #e2e8f0;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.pemicu:hover {
  border-color: #38bdf8;
}
.pemicu kbd {
  padding: 2px 6px;
  border-radius: 6px;
  background: #1e293b;
  color: #7dd3fc;
  font-family: system-ui, sans-serif;
  font-size: 11px;
  font-weight: 700;
}
.status {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(2, 6, 23, 0.72);
  display: grid;
  align-items: start;
  justify-items: center;
  padding: clamp(12px, 5cqh, 36px) 12px;
  opacity: 0;
  transition: opacity 180ms ease;
}
.tirai[hidden] {
  display: none;
}
.tirai.tampil {
  opacity: 1;
}
.palet {
  width: min(100%, 440px);
  max-height: 86cqh;
  background: #131a29;
  border: 1px solid #334155;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  transform: translateY(-10px) scale(0.96);
  opacity: 0;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
.tirai.tampil .palet {
  transform: translateY(0) scale(1);
  opacity: 1;
}
.bar-cari {
  display: flex;
  gap: 8px;
  padding: 10px;
  border-bottom: 1px solid #243047;
}
.cari {
  flex: 1;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0b0f19;
  color: #f8fafc;
  font-size: 14px;
}
.tutup {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #f8fafc;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.daftar {
  padding: 6px;
  overflow-y: auto;
  display: grid;
  gap: 4px;
}
.opsi {
  min-height: 42px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  cursor: pointer;
}
.opsi small {
  color: #94a3b8;
  font-size: 12px;
}
.opsi[aria-selected="true"], .opsi:hover {
  background: #1e3a5f;
  color: #ffffff;
}
.opsi[aria-selected="true"] small {
  color: #bae6fd;
}
.kosong {
  margin: 0;
  padding: 16px;
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
}
button:focus-visible, input:focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .tirai, .palet {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const tirai = akar.querySelector('.tirai');
const cari = akar.querySelector('.cari');
const tutup = akar.querySelector('.tutup');
const semuaOpsi = Array.from(akar.querySelectorAll('.opsi'));
const kosong = akar.querySelector('.kosong');
const status = akar.querySelector('.status');
let indeks = 0;

const terlihat = () => semuaOpsi.filter((o) => !o.hidden);

const sorot = (baru) => {
  const daftar = terlihat();
  semuaOpsi.forEach((o) => o.setAttribute('aria-selected', 'false'));
  if (!daftar.length) return;
  indeks = (baru + daftar.length) % daftar.length;
  daftar[indeks].setAttribute('aria-selected', 'true');
};

const saring = () => {
  const q = cari.value.trim().toLowerCase();
  semuaOpsi.forEach((o) => {
    o.hidden = q !== '' && !o.dataset.kata.includes(q);
  });
  kosong.hidden = terlihat().length > 0;
  sorot(0);
};

const buka = () => {
  cari.value = '';
  saring();
  tirai.hidden = false;
  requestAnimationFrame(() => tirai.classList.add('tampil'));
  pemicu.setAttribute('aria-expanded', 'true');
  cari.focus();
};

const tutupPalet = () => {
  tirai.classList.remove('tampil');
  tirai.hidden = true;
  pemicu.setAttribute('aria-expanded', 'false');
  pemicu.focus();
};

const jalankan = (el) => {
  if (!el) return;
  status.textContent = 'Perintah terakhir: ' + el.querySelector('span').textContent;
  tutupPalet();
};

pemicu.addEventListener('click', buka);
tutup.addEventListener('click', tutupPalet);
tirai.addEventListener('click', (e) => {
  if (e.target === tirai) tutupPalet();
});
cari.addEventListener('input', saring);

semuaOpsi.forEach((o) => {
  o.addEventListener('click', () => jalankan(o));
});

layar.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (tirai.hidden) buka();
    else tutupPalet();
    return;
  }
  if (tirai.hidden) return;
  if (e.key === 'Escape') tutupPalet();
  else if (e.key === 'ArrowDown') {
    e.preventDefault();
    sorot(indeks + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    sorot(indeks - 1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    jalankan(terlihat()[indeks]);
  }
});`
  },
  {
    nama: "Menu Klik Kanan",
    kategori: "Lapisan",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Menyediakan menu konteks cepat pada area kanvas atau daftar berkas sambil tetap menyediakan tombol opsi untuk sentuh.",
    butuh: [
      "Perhitungan batas tepi kontainer agar menu tidak terpotong di kanan atau bawah layar.",
      "Tombol alternatif Opsi pada tiap kartu supaya pengguna layar sentuh dan keyboard tetap bisa membuka menu.",
      "Daftar 3-5 aksi kontekstual yang jelas dengan pemisah sebelum aksi hapus.",
      "Tanpa library tambahan; cukup event contextmenu dan koordinat pointer relatif."
    ],
    prompt: "Buat komponen menu klik kanan kontekstual di atas area berkas menggunakan HTML, CSS, dan JavaScript murni. Struktur berisi dua kartu berkas yang bereaksi pada event contextmenu dan masing-masing memiliki tombol Opsi sebagai alternatif sentuh serta keyboard. Saat dibuka, menu konteks diposisikan pada koordinat klik yang dijepit agar tetap berada di dalam batas layar, lalu muncul dari scale(0.92) dan opacity 0 ke scale(1) dan opacity 1 dalam 160ms dengan ease-out. Tanpa gambar luar, gunakan ikon berkas CSS dan tipografi bersih. Di HP, tombol Opsi minimal 40px membuka menu yang sama dan Escape atau klik luar langsung menutup. Hormati prefers-reduced-motion dan gunakan posisi absolute standar tanpa ketergantungan animation-timeline.",
    html: `<div class="layar">
  <section class="kanvas">
    <span class="kecil">Klik kanan kartu atau tekan Opsi</span>
    <div class="daftar-berkas">
      <div class="berkas" data-berkas="Poster Pameran.svg">
        <div>
          <strong>Poster Pameran.svg</strong>
          <small>Vektor · 420 KB</small>
        </div>
        <button type="button" class="tombol-opsi" aria-haspopup="menu" aria-label="Opsi Poster Pameran">Opsi</button>
      </div>
      <div class="berkas" data-berkas="Katalog Cetak.pdf">
        <div>
          <strong>Katalog Cetak.pdf</strong>
          <small>Dokumen · 2,4 MB</small>
        </div>
        <button type="button" class="tombol-opsi" aria-haspopup="menu" aria-label="Opsi Katalog Cetak">Opsi</button>
      </div>
    </div>
    <p class="status" aria-live="polite">Belum ada tindakan dipilih.</p>
  </section>
  <div class="menu" role="menu" hidden>
    <button type="button" class="item" role="menuitem" data-aksi="Membuka">Buka Berkas</button>
    <button type="button" class="item" role="menuitem" data-aksi="Mengganti nama">Ganti Nama</button>
    <button type="button" class="item" role="menuitem" data-aksi="Menggandakan">Gandakan</button>
    <button type="button" class="item bahaya" role="menuitem" data-aksi="Menghapus">Hapus</button>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f5f4ef;
  color: #1f2937;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.kanvas {
  width: min(100%, 450px);
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 16px;
  padding: clamp(14px, 4cqmin, 22px);
  display: grid;
  gap: 12px;
}
.kecil {
  font-size: 12px;
  font-weight: 700;
  color: #4338ca;
}
.daftar-berkas {
  display: grid;
  gap: 8px;
}
.berkas {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: #fafafa;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.berkas strong {
  display: block;
  font-size: 14px;
}
.berkas small {
  color: #6b7280;
  font-size: 12px;
}
.tombol-opsi {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #1f2937;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.tombol-opsi:hover {
  border-color: #4338ca;
  color: #4338ca;
}
.status {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}
.menu {
  position: absolute;
  top: 0;
  left: 0;
  width: 176px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  box-shadow: 0 16px 36px rgba(17, 24, 39, 0.18);
  display: grid;
  gap: 2px;
  transform-origin: top left;
  opacity: 0;
  transition: opacity 150ms ease-out;
  z-index: 10;
}
.menu[hidden] {
  display: none;
}
.menu.buka {
  opacity: 1;
}
.item {
  min-height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #1f2937;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.item:hover, .item:focus-visible {
  background: #eef2ff;
  color: #3730a3;
}
.item.bahaya {
  color: #b91c1c;
}
.item.bahaya:hover, .item.bahaya:focus-visible {
  background: #fef2f2;
  color: #991b1b;
}
button:focus-visible {
  outline: 3px solid #4338ca;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .menu {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const berkasList = akar.querySelectorAll('.berkas');
const menu = akar.querySelector('.menu');
const items = Array.from(akar.querySelectorAll('.item'));
const status = akar.querySelector('.status');
let targetNama = '';
let pemicuAkhir = null;

const tutup = (fokusBalik) => {
  menu.classList.remove('buka');
  menu.hidden = true;
  if (fokusBalik && pemicuAkhir) pemicuAkhir.focus();
};

const bukaDi = (x, y, nama, asal) => {
  targetNama = nama;
  pemicuAkhir = asal;
  menu.hidden = false;
  const kotak = layar.getBoundingClientRect();
  const lebar = menu.offsetWidth || 176;
  const tinggi = menu.offsetHeight || 176;
  const kiri = Math.max(8, Math.min(x - kotak.left, kotak.width - lebar - 8));
  const atas = Math.max(8, Math.min(y - kotak.top, kotak.height - tinggi - 8));
  menu.style.transform = 'translate(' + kiri + 'px, ' + atas + 'px)';
  requestAnimationFrame(() => menu.classList.add('buka'));
  items[0].focus();
};

berkasList.forEach((b) => {
  const nama = b.dataset.berkas;
  const btn = b.querySelector('.tombol-opsi');
  b.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    bukaDi(e.clientX, e.clientY, nama, btn);
  });
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const r = btn.getBoundingClientRect();
    bukaDi(r.left, r.bottom + 4, nama, btn);
  });
});

items.forEach((it) => {
  it.addEventListener('click', () => {
    status.textContent = it.dataset.aksi + ': ' + targetNama;
    tutup(true);
  });
});

layar.addEventListener('click', (e) => {
  if (!menu.hidden && !menu.contains(e.target)) tutup(false);
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) tutup(true);
});`
  },
  {
    nama: "Banner Persetujuan Cookie",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk meminta persetujuan privasi secara transparan tanpa memblokir seluruh konten halaman.",
    butuh: [
      "Ringkasan kebijakan 1-2 kalimat dengan pilihan setara antara Hanya Esensial dan Terima Semua.",
      "Penyimpanan pilihan di localStorage atau cookie agar banner tidak muncul berulang.",
      "Tombol preferensi di footer agar pengguna dapat mengubah persetujuan kapan saja.",
      "Tanpa library tambahan; cukup panel bawah dengan transisi translateY."
    ],
    prompt: "Buat banner persetujuan cookie yang muncul dari bawah layar dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari potongan halaman artikel dengan tombol Preferensi Cookie serta banner bawah berisi penjelasan singkat, kotak centang Analitik opsional, tombol Hanya Esensial, dan tombol Terima Semua. Saat dibuka, banner meluncur dari translateY(105%) ke translateY(0) dalam 280ms memakai cubic-bezier(0.22, 1, 0.36, 1). Tanpa gambar luar, gunakan palet hijau lembut berkontras tinggi. Di HP, tombol tersusun rapi dengan tinggi minimal 40px agar mudah diketuk. Hormati prefers-reduced-motion dengan mematikan transisi dan pastikan banner tetap tampil normal tanpa fitur animation-timeline maupun backdrop-filter.",
    html: `<div class="layar">
  <article class="artikel">
    <span class="kecil">Jurnal Digital</span>
    <h2 class="judul">Menata Ruang Baca Tanpa Gangguan</h2>
    <p class="teks">Privasi pengunjung dijaga dengan pilihan cookie yang jelas dan dapat diubah kapan saja.</p>
    <div class="bawah">
      <span class="status" aria-live="polite">Status: Belum diatur</span>
      <button type="button" class="pemicu" aria-expanded="false" aria-controls="banner-cookie">Preferensi Cookie</button>
    </div>
  </article>
  <aside id="banner-cookie" class="banner" role="region" aria-label="Persetujuan cookie" aria-hidden="true">
    <div class="isi">
      <p class="pesan"><strong>Pengaturan Cookie</strong> — Kami memakai cookie esensial untuk fungsi situs dan analitik opsional untuk peningkatan layanan.</p>
      <label class="cek">
        <input type="checkbox" class="analitik" checked>
        <span>Izinkan cookie analitik</span>
      </label>
    </div>
    <div class="aksi">
      <button type="button" class="esensial">Hanya Esensial</button>
      <button type="button" class="terima">Simpan Pilihan</button>
    </div>
  </aside>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f1f5f1;
  color: #132a1e;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.artikel {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #d8e3d8;
  border-radius: 16px;
  padding: clamp(16px, 4cqmin, 24px);
  box-shadow: 0 10px 26px rgba(19, 42, 30, 0.06);
}
.kecil {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #2d6a4f;
}
.judul {
  margin: 6px 0 8px;
  font-size: clamp(18px, 4.8cqmin, 24px);
  line-height: 1.2;
}
.teks {
  margin: 0 0 16px;
  font-size: 14px;
  color: #3f574a;
  line-height: 1.5;
}
.bawah {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.status {
  font-size: 13px;
  font-weight: 600;
  color: #1b4332;
}
.pemicu {
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #1b4332;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.pemicu:hover {
  background: #2d6a4f;
}
.banner {
  position: absolute;
  left: clamp(10px, 3cqmin, 20px);
  right: clamp(10px, 3cqmin, 20px);
  bottom: clamp(10px, 3cqmin, 20px);
  background: #ffffff;
  border: 1px solid #b7d0bf;
  border-radius: 16px;
  padding: clamp(12px, 3.2cqmin, 18px);
  box-shadow: 0 18px 40px rgba(19, 42, 30, 0.22);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  transform: translateY(120%);
  opacity: 0;
  pointer-events: none;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}
.banner.buka {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}
.isi {
  flex: 1 1 220px;
  display: grid;
  gap: 8px;
}
.pesan {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: #243b2e;
}
.cek {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.aksi {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.esensial, .terima {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.esensial {
  border: 1px solid #b7d0bf;
  background: #f1f5f1;
  color: #132a1e;
}
.terima {
  border: 0;
  background: #1b4332;
  color: #ffffff;
}
button:focus-visible, input:focus-visible {
  outline: 3px solid #2d6a4f;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .banner {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const banner = akar.querySelector('.banner');
const analitik = akar.querySelector('.analitik');
const esensial = akar.querySelector('.esensial');
const terima = akar.querySelector('.terima');
const status = akar.querySelector('.status');

const buka = () => {
  banner.classList.add('buka');
  banner.setAttribute('aria-hidden', 'false');
  pemicu.setAttribute('aria-expanded', 'true');
  terima.focus();
};

const tutup = () => {
  banner.classList.remove('buka');
  banner.setAttribute('aria-hidden', 'true');
  pemicu.setAttribute('aria-expanded', 'false');
  pemicu.focus();
};

pemicu.addEventListener('click', () => {
  if (banner.classList.contains('buka')) tutup();
  else buka();
});

esensial.addEventListener('click', () => {
  analitik.checked = false;
  status.textContent = 'Status: Hanya cookie esensial aktif';
  tutup();
});

terima.addEventListener('click', () => {
  status.textContent = analitik.checked ? 'Status: Esensial dan analitik aktif' : 'Status: Hanya cookie esensial aktif';
  tutup();
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && banner.classList.contains('buka')) tutup();
});`
  },
  {
    nama: "Action Sheet Ponsel",
    kategori: "Lapisan",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Cocok untuk menyajikan 2-4 pilihan aksi terkait satu item di tampilan seluler dengan tombol Batal terpisah di bawah.",
    butuh: [
      "Daftar 2-4 tindakan singkat dengan satu aksi destruktif berwarna merah bila ada.",
      "Tombol Batal terpisah secara visual di bawah grup aksi agar tidak salah sentuh.",
      "Target sentuh minimal 44px pada seluruh tombol agar nyaman dioperasikan dengan ibu jari.",
      "Tanpa library eksternal; cukup transisi translateY dan penanganan tombol Escape."
    ],
    prompt: "Buat komponen action sheet gaya ponsel yang muncul dari bawah layar dengan HTML, CSS, dan JavaScript murni. Struktur terdiri dari kartu berkas dengan tombol Bagikan atau Kelola, tirai gelap, grup kartu aksi (Salin Tautan, Unduh Salinan, Hapus Rekaman), serta tombol Batal yang terpisah di bawahnya. Saat dibuka, lembaran naik dari translateY(105%) ke translateY(0) dalam 280ms dengan easing cubic-bezier(0.22, 1, 0.36, 1). Tanpa gambar luar, gunakan komposisi kartu bersih dan kontras tinggi. Di HP, lebar maksimal 96% dengan setiap tombol setinggi minimal 44px, serta dukungan tutup lewat tirai dan Escape. Hormati prefers-reduced-motion dan tampilkan tanpa animasi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="kartu">
    <div class="ikon" aria-hidden="true">04</div>
    <div class="info">
      <h2 class="judul">Rekaman Wawancara 04</h2>
      <p class="sub">Audio · 14 menit · 18 MB</p>
      <p class="status" aria-live="polite">Pilih tombol di bawah untuk mengelola berkas.</p>
    </div>
    <button type="button" class="pemicu" aria-expanded="false" aria-controls="lembar-aksi">Kelola Berkas</button>
  </section>
  <div class="tirai" hidden></div>
  <div id="lembar-aksi" class="lembar" role="dialog" aria-modal="true" aria-label="Pilihan tindakan berkas" aria-hidden="true">
    <div class="grup">
      <div class="judul-grup">Rekaman Wawancara 04</div>
      <button type="button" class="aksi" data-hasil="Tautan rekaman disalin">Salin Tautan</button>
      <button type="button" class="aksi" data-hasil="Mengunduh salinan audio">Unduh Salinan</button>
      <button type="button" class="aksi bahaya" data-hasil="Rekaman dipindahkan ke sampah">Hapus Rekaman</button>
    </div>
    <button type="button" class="batal">Batal</button>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f3f4f6;
  color: #111827;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 28px);
}
.kartu {
  width: min(100%, 400px);
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: clamp(16px, 4cqmin, 24px);
  display: grid;
  gap: 12px;
  box-shadow: 0 10px 28px rgba(17, 24, 39, 0.06);
}
.ikon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1d4ed8, #3b82f6);
  color: #ffffff;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 15px;
}
.judul {
  margin: 0;
  font-size: clamp(17px, 4.4cqmin, 21px);
}
.sub {
  margin: 4px 0 0;
  font-size: 13px;
  color: #6b7280;
}
.status {
  margin: 8px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: #1d4ed8;
}
.pemicu {
  min-height: 42px;
  padding: 0 16px;
  border: 0;
  border-radius: 12px;
  background: #111827;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.pemicu:hover {
  background: #1d4ed8;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(17, 24, 39, 0.45);
  opacity: 0;
  transition: opacity 220ms ease;
}
.tirai.tampil {
  opacity: 1;
}
.lembar {
  position: absolute;
  left: 50%;
  bottom: clamp(10px, 3cqmin, 18px);
  width: min(calc(100% - 20px), 360px);
  display: grid;
  gap: 8px;
  transform: translate(-50%, 115%);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}
.lembar.buka {
  transform: translate(-50%, 0);
  pointer-events: auto;
}
.grup {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  display: grid;
  box-shadow: 0 16px 36px rgba(17, 24, 39, 0.22);
}
.judul-grup {
  padding: 10px 14px;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  border-bottom: 1px solid #f3f4f6;
}
.aksi {
  min-height: 44px;
  border: 0;
  border-bottom: 1px solid #f3f4f6;
  background: #ffffff;
  color: #1d4ed8;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.aksi:last-child {
  border-bottom: 0;
}
.aksi:hover {
  background: #f9fafb;
}
.aksi.bahaya {
  color: #b91c1c;
}
.batal {
  min-height: 46px;
  border: 0;
  border-radius: 14px;
  background: #ffffff;
  color: #111827;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(17, 24, 39, 0.18);
}
.batal:hover {
  background: #f9fafb;
}
button:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: -3px;
}
@media (prefers-reduced-motion: reduce) {
  .tirai, .lembar {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const tirai = akar.querySelector('.tirai');
const lembar = akar.querySelector('.lembar');
const batal = akar.querySelector('.batal');
const aksi = akar.querySelectorAll('.aksi');
const status = akar.querySelector('.status');

const buka = () => {
  tirai.hidden = false;
  requestAnimationFrame(() => tirai.classList.add('tampil'));
  lembar.classList.add('buka');
  lembar.setAttribute('aria-hidden', 'false');
  pemicu.setAttribute('aria-expanded', 'true');
  aksi[0].focus();
};

const tutup = () => {
  tirai.classList.remove('tampil');
  tirai.hidden = true;
  lembar.classList.remove('buka');
  lembar.setAttribute('aria-hidden', 'true');
  pemicu.setAttribute('aria-expanded', 'false');
  pemicu.focus();
};

pemicu.addEventListener('click', buka);
batal.addEventListener('click', tutup);
tirai.addEventListener('click', tutup);

aksi.forEach((btn) => {
  btn.addEventListener('click', () => {
    status.textContent = 'Hasil: ' + btn.dataset.hasil;
    tutup();
  });
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lembar.classList.contains('buka')) tutup();
});`
  }
);
