KOMPONEN.push(
  {
    nama: "Alert yang bisa ditutup",
    kategori: "Umpan balik",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk menampilkan informasi penting atau peringatan sementara yang dapat disingkirkan pengguna setelah dibaca.",
    butuh: [
      "Ikon SVG inline 20x20px untuk tiap tingkat pesan (info, peringatan, galat) dengan stroke 1.75px",
      "Judul pesan maksimal 6 kata dan uraian 1-2 kalimat agar tidak membengkak di layar sempit",
      "Aturan warna kontras minimal 4.5:1 untuk teks dan ikon di tiap variasi status",
      "Dukungan CSS modern (:focus-visible, :checked, transition) yang sudah tersedia di semua peramban utama"
    ],
    prompt: "Buat komponen alert yang bisa ditutup untuk menyampaikan pesan status penting di atas halaman. Susun kartu alert berisi aksen garis kiri, ikon SVG, judul, ringkasan satu kalimat, dan tombol tutup 40px dengan label aksesibel serta opsi tampilkan kembali saat seluruh pesan ditutup. Saat ditutup, kartu memudar dari opacity 1 ke 0 sambil bergeser translateY(-8px) dan scale(0.97) selama 260ms dengan easing cubic-bezier(0.22, 1, 0.36, 1). Gunakan SVG inline tanpa aset luar. Di layar HP, tumpuk teks penuh lebar dengan jarak aman. Hormati prefers-reduced-motion dengan memutus transisi gerak, dan karena komponen tidak bergantung pada animation-timeline, tampilkan keadaan statis yang terbaca sebagai cadangan.",
    html: `<div class="layar">
  <div class="wadah">
    <p class="label-bagian">Pesan sistem</p>
    <div class="tumpuk">
      <input class="cek-tutup" type="checkbox" id="al-1">
      <div class="item">
        <div class="kartu info" role="status">
          <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>
            <path d="M12 10.5v5.5M12 7.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div class="teks">
            <strong class="judul">Pemeliharaan terjadwal</strong>
            <p class="isi">Layanan arsip diperbarui Minggu pukul 02.00 WIB selama 15 menit.</p>
          </div>
          <label class="tutup" for="al-1" aria-label="Tutup pesan pemeliharaan">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </label>
        </div>
        <label class="pulih" for="al-1">Tampilkan pesan pemeliharaan</label>
      </div>
      <input class="cek-tutup" type="checkbox" id="al-2">
      <div class="item">
        <div class="kartu awas" role="alert">
          <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3.5L21 19.5H3L12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M12 9.5v4.5M12 16.8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div class="teks">
            <strong class="judul">Ruang simpan hampir penuh</strong>
            <p class="isi">Tersisa 12 persen kapasitas. Bersihkan berkas lama sebelum mengunggah.</p>
          </div>
          <label class="tutup" for="al-2" aria-label="Tutup peringatan kapasitas">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </label>
        </div>
        <label class="pulih" for="al-2">Tampilkan peringatan kapasitas</label>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: radial-gradient(circle at 12% 10%, #efeae0 0%, #f7f5f0 58%, #f1eee7 100%);
  color: #1c1b18;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 32px);
  overflow-y: auto;
  overflow-x: hidden;
}
.wadah {
  width: min(100%, 540px);
  display: grid;
  gap: clamp(10px, 2.6cqh, 18px);
}
.label-bagian {
  font-size: clamp(11px, 2.2cqmin, 13px);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #5c574d;
  font-weight: 600;
}
.tumpuk {
  display: grid;
  gap: clamp(10px, 2.4cqh, 16px);
}
.cek-tutup {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.item {
  position: relative;
  display: grid;
}
.kartu {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: start;
  gap: clamp(10px, 2.5cqw, 14px);
  padding: clamp(12px, 3cqmin, 18px);
  border-radius: clamp(12px, 2.5cqmin, 16px);
  background: #ffffff;
  border: 1px solid #e2ddd2;
  border-left: 4px solid #1f6f54;
  box-shadow: 0 8px 24px rgba(28, 27, 24, 0.06);
  transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kartu.awas {
  border-left-color: #9a5b13;
  background: #fffdf8;
}
.ikon {
  width: 22px;
  height: 22px;
  margin-top: 2px;
  color: #1f6f54;
}
.kartu.awas .ikon {
  color: #9a5b13;
}
.teks {
  display: grid;
  gap: 4px;
}
.judul {
  font-size: clamp(14px, 3.2cqmin, 16px);
  font-weight: 650;
  color: #181714;
}
.isi {
  font-size: clamp(12.5px, 2.8cqmin, 14px);
  line-height: 1.45;
  color: #4a463d;
}
.tutup {
  min-width: 40px;
  min-height: 40px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #5c574d;
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
}
.tutup svg {
  width: 18px;
  height: 18px;
}
.tutup:hover {
  background: #f0ece2;
  color: #181714;
}
.tutup:active {
  transform: scale(0.94);
}
.pulih {
  grid-area: 1 / 1;
  align-self: center;
  justify-self: start;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px dashed #bfb7a7;
  background: #f7f4ec;
  color: #3d3930;
  font-size: clamp(12.5px, 2.8cqmin, 13.5px);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
  transition: opacity 240ms ease, transform 240ms ease, background-color 180ms ease;
}
.pulih:hover {
  background: #ece7db;
}
.cek-tutup:checked + .item .kartu {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
  pointer-events: none;
}
.cek-tutup:checked + .item .pulih {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.cek-tutup:focus-visible + .item .tutup,
.cek-tutup:checked:focus-visible + .item .pulih {
  outline: 2px solid #1f6f54;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .kartu,
  .pulih,
  .tutup {
    transition: none;
  }
}`
  },
  {
    nama: "Snackbar dengan urungkan",
    kategori: "Umpan balik",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai setelah aksi destruktif ringan seperti menghapus draf atau mengarsipkan catatan agar pengguna bisa membatalkan seketika.",
    butuh: [
      "Teks notifikasi singkat maksimal 5 kata agar muat satu baris bersama tombol Urungkan",
      "Status sementara di memori atau antrean tunda API selama 4-5 detik sebelum penghapusan permanen",
      "Wilayah aria-live polite agar pembaca layar mengumumkan pesan tanpa memutus fokus",
      "JavaScript kecil untuk mengelola pengatur waktu, tombol Escape, dan pemulihan baris"
    ],
    prompt: "Buat komponen snackbar dengan tombol Urungkan untuk aksi hapus pada daftar catatan. Susun daftar tiga item dengan tombol hapus minimal 40px dan bilah snackbar melayang di bagian bawah wadah berlatar gelap, tombol Urungkan kontras tinggi, tombol tutup, serta garis hitung mundur. Saat item dihapus, snackbar naik 16px dari opacity 0 ke 1 selama 240ms cubic-bezier(0.22, 1, 0.36, 1) dan bilah waktu menyusut dengan scaleX dari 1 ke 0 selama 4500ms linear; tombol Urungkan memulihkan item dan Escape menutup bilah. Tanpa aset luar. Di HP, bilah melebar penuh dengan jarak tepi 12px. Hormati prefers-reduced-motion dan tidak bergantung pada animation-timeline sehingga aman di semua peramban.",
    html: `<div class="layar">
  <div class="wadah">
    <div class="kepala">
      <div>
        <p class="label">Draf tersimpan</p>
        <h2 class="judul">Catatan kerja</h2>
      </div>
      <button class="pulih-semua" type="button" hidden>Pulihkan semua</button>
    </div>
    <ul class="daftar">
      <li class="baris" data-id="1">
        <div class="info">
          <span class="nama">Ringkasan rapat triwulan</span>
          <span class="meta">Diubah 12 menit lalu</span>
        </div>
        <button class="hapus" type="button" aria-label="Hapus Ringkasan rapat triwulan">Hapus</button>
      </li>
      <li class="baris" data-id="2">
        <div class="info">
          <span class="nama">Draf proposal desain</span>
          <span class="meta">Diubah 2 jam lalu</span>
        </div>
        <button class="hapus" type="button" aria-label="Hapus Draf proposal desain">Hapus</button>
      </li>
      <li class="baris" data-id="3">
        <div class="info">
          <span class="nama">Daftar periksa rilis</span>
          <span class="meta">Diubah kemarin</span>
        </div>
        <button class="hapus" type="button" aria-label="Hapus Daftar periksa rilis">Hapus</button>
      </li>
    </ul>
    <p class="kosong" hidden>Semua draf telah disingkirkan.</p>
  </div>
  <div class="snack" role="status" aria-live="polite" aria-hidden="true">
    <span class="pesan"></span>
    <div class="aksi">
      <button class="urung" type="button">Urungkan</button>
      <button class="tutup" type="button" aria-label="Tutup pemberitahuan">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>
    </div>
    <span class="waktu" aria-hidden="true"></span>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  position: relative;
  height: 100%;
  background: linear-gradient(160deg, #f3f5f8 0%, #e9edf3 100%);
  color: #0f172a;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 30px);
  overflow-y: auto;
  overflow-x: hidden;
}
.wadah {
  width: min(100%, 480px);
  background: #ffffff;
  border: 1px solid #dde3ec;
  border-radius: clamp(14px, 3cqmin, 20px);
  padding: clamp(14px, 3.5cqmin, 24px);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  display: grid;
  gap: clamp(10px, 2.4cqh, 16px);
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.label {
  font-size: clamp(11px, 2.2cqmin, 12px);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #475569;
  font-weight: 600;
}
.judul {
  font-size: clamp(17px, 4cqmin, 22px);
  font-weight: 700;
  color: #0f172a;
}
.daftar {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
}
.baris {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: clamp(8px, 2cqmin, 12px) clamp(10px, 2.5cqmin, 14px);
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  transition: opacity 200ms ease, transform 200ms ease;
}
.baris.keluar {
  opacity: 0;
  transform: translateX(-14px);
}
.baris[hidden] {
  display: none;
}
.info {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.nama {
  font-size: clamp(13px, 3cqmin, 15px);
  font-weight: 600;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.meta {
  font-size: clamp(11.5px, 2.4cqmin, 13px);
  color: #475569;
}
.hapus,
.pulih-semua {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #1e293b;
  font-size: clamp(12px, 2.6cqmin, 13.5px);
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 160ms ease, border-color 160ms ease, transform 160ms ease;
}
.hapus:hover,
.pulih-semua:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}
.hapus:active,
.pulih-semua:active {
  transform: scale(0.96);
}
.kosong {
  text-align: center;
  padding: 18px 8px;
  color: #475569;
  font-size: clamp(13px, 3cqmin, 14.5px);
}
.snack {
  position: absolute;
  left: 50%;
  bottom: clamp(12px, 3.5cqh, 24px);
  width: min(calc(100% - 24px), 440px);
  background: #111827;
  color: #f8fafc;
  border-radius: 14px;
  padding: 8px 10px 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.28);
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 16px);
  transition: opacity 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.snack.aktif {
  opacity: 1;
  pointer-events: auto;
  transform: translate(-50%, 0);
}
.pesan {
  font-size: clamp(12.5px, 2.8cqmin, 14px);
  font-weight: 500;
}
.aksi {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.urung {
  min-height: 40px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #f5c451;
  font-size: clamp(12.5px, 2.8cqmin, 14px);
  font-weight: 700;
  cursor: pointer;
}
.urung:hover {
  background: rgba(245, 196, 81, 0.14);
}
.tutup {
  min-width: 40px;
  min-height: 40px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #cbd5e1;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.tutup svg {
  width: 16px;
  height: 16px;
}
.tutup:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}
.waktu {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: #f5c451;
  transform-origin: left;
  transform: scaleX(0);
}
.snack.aktif .waktu {
  animation: surut 4500ms linear forwards;
}
@keyframes surut {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
button:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
.snack button:focus-visible {
  outline-color: #f5c451;
}
@media (prefers-reduced-motion: reduce) {
  .baris,
  .snack,
  .hapus,
  .pulih-semua {
    transition: none;
  }
}`,
    js: `const barisList = Array.from(akar.querySelectorAll('.baris'));
const snack = akar.querySelector('.snack');
const pesan = akar.querySelector('.pesan');
const tombolUrung = akar.querySelector('.urung');
const tombolTutup = akar.querySelector('.tutup');
const tombolPulih = akar.querySelector('.pulih-semua');
const kosong = akar.querySelector('.kosong');
const waktuEl = akar.querySelector('.waktu');
let terakhir = null;
let pengatur = null;

function perbaruiKeadaan() {
  const tersisa = barisList.filter((b) => !b.hidden).length;
  kosong.hidden = tersisa > 0;
  tombolPulih.hidden = tersisa === barisList.length;
}

function tutupSnack() {
  clearTimeout(pengatur);
  snack.classList.remove('aktif');
  snack.setAttribute('aria-hidden', 'true');
  terakhir = null;
}

function tampilSnack(item) {
  clearTimeout(pengatur);
  terakhir = item;
  pesan.textContent = item.querySelector('.nama').textContent + ' dihapus';
  snack.classList.remove('aktif');
  void waktuEl.offsetWidth;
  snack.classList.add('aktif');
  snack.setAttribute('aria-hidden', 'false');
  pengatur = setTimeout(tutupSnack, 4500);
}

barisList.forEach((baris) => {
  baris.querySelector('.hapus').addEventListener('click', () => {
    baris.classList.add('keluar');
    setTimeout(() => {
      baris.hidden = true;
      baris.classList.remove('keluar');
      perbaruiKeadaan();
    }, 180);
    tampilSnack(baris);
  });
});

tombolUrung.addEventListener('click', () => {
  if (terakhir) {
    terakhir.hidden = false;
    perbaruiKeadaan();
  }
  tutupSnack();
});

tombolTutup.addEventListener('click', tutupSnack);

tombolPulih.addEventListener('click', () => {
  barisList.forEach((b) => {
    b.hidden = false;
  });
  perbaruiKeadaan();
  tutupSnack();
});

akar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && snack.classList.contains('aktif')) {
    tutupSnack();
  }
});`
  },
  {
    nama: "Progress unggahan",
    kategori: "Umpan balik",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai saat pengguna mengunggah berkas berukuran besar agar kemajuan, kecepatan, dan kontrol jeda terlihat jelas.",
    butuh: [
      "Ikon jenis berkas SVG 36x36px dan metadata nama serta ukuran berkas nyata dari objek File",
      "Event progress dari XMLHttpRequest atau stream unggahan untuk memperbarui nilai 0-100 persen",
      "Atribut role progressbar dengan aria-valuemin, aria-valuemax, dan aria-valuenow yang diperbarui",
      "Tombol jeda atau batal dengan ukuran sentuh minimal 40px"
    ],
    prompt: "Buat komponen progress unggahan berkas yang bereaksi pada klik pengguna. Susun kartu berisi ikon berkas SVG, nama berkas, ukuran, persentase numerik, batang kemajuan horizontal dengan role progressbar, dan tombol Mulai unggah, Jeda, serta Ulangi minimal 40px. Saat tombol diklik, batang terisi halus dengan transform scaleX dari 0 ke 1 selama sekitar 3200ms memakai requestAnimationFrame, disertai kilau bergerak translateX dari -100% ke 200% setiap 1400ms, lalu berubah hijau saat 100%. Tanpa aset luar. Di layar HP, tombol tersusun penuh tanpa terpotong. Hormati prefers-reduced-motion dengan mematikan kilau, dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="kartu">
    <div class="atas">
      <div class="ikon-berkas" aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <path d="M8 5h13l7 7v19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" fill="#e0e7ff" stroke="#1d4ed8" stroke-width="1.6"/>
          <path d="M21 5v7h7" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M12 19h12M12 24h8" stroke="#1d4ed8" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="detail">
        <strong class="berkas">Laporan-Tahunan-2026.pdf</strong>
        <span class="sub">18,4 MB · <span class="ket">Siap diunggah</span></span>
      </div>
      <span class="persen" aria-live="polite">0%</span>
    </div>
    <div class="rel" role="progressbar" aria-label="Kemajuan unggahan" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <div class="isi">
        <span class="kilau"></span>
      </div>
    </div>
    <div class="bawah">
      <button class="utama" type="button">Mulai unggah</button>
      <button class="batal" type="button" hidden>Batal</button>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: radial-gradient(circle at 85% 15%, #e6eefc 0%, #f8fafc 55%, #f1f5f9 100%);
  color: #0f172a;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 30px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #dbe4f0;
  border-radius: clamp(16px, 3.2cqmin, 22px);
  padding: clamp(16px, 4cqmin, 26px);
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
  display: grid;
  gap: clamp(14px, 3cqh, 20px);
}
.atas {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: clamp(10px, 2.6cqw, 14px);
}
.ikon-berkas {
  width: clamp(40px, 9cqmin, 48px);
  height: clamp(40px, 9cqmin, 48px);
  border-radius: 12px;
  background: #eff6ff;
  display: grid;
  place-items: center;
}
.ikon-berkas svg {
  width: 72%;
  height: 72%;
}
.detail {
  display: grid;
  gap: 3px;
  min-width: 0;
}
.berkas {
  font-size: clamp(13.5px, 3.2cqmin, 16px);
  font-weight: 650;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sub {
  font-size: clamp(12px, 2.6cqmin, 13.5px);
  color: #475569;
}
.persen {
  font-size: clamp(16px, 4cqmin, 22px);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  color: #1d4ed8;
}
.kartu.selesai .persen {
  color: #047857;
}
.rel {
  height: 10px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}
.isi {
  position: relative;
  height: 100%;
  width: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #2563eb, #1d4ed8);
  transform-origin: left;
  transform: scaleX(0);
  overflow: hidden;
}
.kartu.selesai .isi {
  background: linear-gradient(90deg, #10b981, #047857);
}
.kilau {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: translateX(-100%);
  opacity: 0;
}
.kartu.jalan .kilau {
  opacity: 1;
  animation: sapu 1400ms linear infinite;
}
@keyframes sapu {
  from { transform: translateX(-100%); }
  to { transform: translateX(200%); }
}
.bawah {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.utama,
.batal {
  min-height: 42px;
  padding: 0 18px;
  border-radius: 12px;
  font-size: clamp(13px, 2.8cqmin, 14.5px);
  font-weight: 650;
  cursor: pointer;
  transition: transform 160ms ease, background-color 180ms ease;
}
.utama {
  flex: 1 1 150px;
  border: 0;
  background: #1d4ed8;
  color: #ffffff;
}
.utama:hover {
  background: #1e40af;
}
.kartu.selesai .utama {
  background: #047857;
}
.kartu.selesai .utama:hover {
  background: #065f46;
}
.batal {
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
}
.batal:hover {
  background: #f1f5f9;
}
.utama:active,
.batal:active {
  transform: scale(0.97);
}
button:focus-visible {
  outline: 2px solid #1d4ed8;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .kartu.jalan .kilau {
    animation: none;
    opacity: 0;
  }
  .utama,
  .batal {
    transition: none;
  }
}`,
    js: `const kartu = akar.querySelector('.kartu');
const rel = akar.querySelector('.rel');
const isi = akar.querySelector('.isi');
const persen = akar.querySelector('.persen');
const ket = akar.querySelector('.ket');
const utama = akar.querySelector('.utama');
const batal = akar.querySelector('.batal');
let nilai = 0;
let status = 'diam';
let frame = 0;
let waktuLalu = 0;

function gambar() {
  const bulat = Math.round(nilai);
  isi.style.transform = 'scaleX(' + (nilai / 100) + ')';
  persen.textContent = bulat + '%';
  rel.setAttribute('aria-valuenow', String(bulat));
}

function langkah(waktu) {
  if (status !== 'jalan') return;
  if (!waktuLalu) waktuLalu = waktu;
  const delta = Math.min(waktu - waktuLalu, 80);
  waktuLalu = waktu;
  nilai = Math.min(100, nilai + delta * 0.031);
  gambar();
  if (nilai >= 100) {
    status = 'selesai';
    kartu.classList.remove('jalan');
    kartu.classList.add('selesai');
    ket.textContent = 'Unggahan selesai';
    utama.textContent = 'Unggah ulang';
    batal.hidden = true;
    return;
  }
  frame = requestAnimationFrame(langkah);
}

utama.addEventListener('click', () => {
  if (status === 'diam' || status === 'selesai') {
    nilai = 0;
    gambar();
    status = 'jalan';
    waktuLalu = 0;
    kartu.classList.remove('selesai');
    kartu.classList.add('jalan');
    ket.textContent = 'Mengunggah ke server...';
    utama.textContent = 'Jeda';
    batal.hidden = false;
    frame = requestAnimationFrame(langkah);
  } else if (status === 'jalan') {
    status = 'jeda';
    cancelAnimationFrame(frame);
    kartu.classList.remove('jalan');
    ket.textContent = 'Dijeda';
    utama.textContent = 'Lanjutkan';
  } else if (status === 'jeda') {
    status = 'jalan';
    waktuLalu = 0;
    kartu.classList.add('jalan');
    ket.textContent = 'Mengunggah ke server...';
    utama.textContent = 'Jeda';
    frame = requestAnimationFrame(langkah);
  }
});

batal.addEventListener('click', () => {
  cancelAnimationFrame(frame);
  status = 'diam';
  nilai = 0;
  gambar();
  kartu.classList.remove('jalan', 'selesai');
  ket.textContent = 'Dibatalkan';
  utama.textContent = 'Mulai unggah';
  batal.hidden = true;
});`
  },
  {
    nama: "Tombol memuat dan selesai",
    kategori: "Umpan balik",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada tombol kirim formulir atau simpan pengaturan untuk mencegah klik ganda sekaligus memberi konfirmasi visual langsung.",
    butuh: [
      "Ikon spinner dan centang SVG inline 20x20px dengan stroke-dasharray terukur",
      "Lebar minimum tombol agar tata letak tidak melonjak saat label berubah antar status",
      "Atribut aria-busy dan wilayah aria-live polite untuk mengumumkan perubahan status ke pembaca layar",
      "Penanganan janji asinkron nyata dari permintaan simpan sebelum beralih ke status selesai"
    ],
    prompt: "Buat tombol aksi dengan tiga status: siap, memuat, dan selesai. Susun kartu gelap berestetika editorial dengan judul singkat, tombol utama minimal tinggi 48px yang memuat lapisan label, spinner SVG, dan ikon centang SVG, serta status aria-live di bawahnya. Saat diklik, tombol masuk status memuat dengan spinner berputar 360deg setiap 750ms linear selama 1300ms, lalu berubah hijau dengan centang tergambar lewat stroke-dashoffset selama 320ms cubic-bezier(0.22, 1, 0.36, 1) sebelum kembali siap setelah 2000ms. Tanpa aset luar. Di HP, tombol tetap selebar wadah dengan target sentuh lega. Hormati prefers-reduced-motion dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="label">Publikasi revisi</p>
    <h2 class="judul">Siap menerapkan perubahan?</h2>
    <p class="desc">Konfigurasi tema dan tata letak akan langsung aktif di seluruh halaman.</p>
    <button class="tombol" type="button" data-status="siap" aria-busy="false">
      <span class="lapis siap">Simpan perubahan</span>
      <span class="lapis muat" aria-hidden="true">
        <svg class="putar" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="40 20" stroke-linecap="round"/></svg>
        Menyimpan...
      </span>
      <span class="lapis selesai" aria-hidden="true">
        <svg class="centang" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Tersimpan
      </span>
    </button>
    <p class="kabar" aria-live="polite">Klik tombol untuk mencoba alur simpan.</p>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: radial-gradient(circle at 20% 15%, #23201c 0%, #141210 65%, #0e0d0b 100%);
  color: #f5f1ea;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 32px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, 420px);
  background: #1c1916;
  border: 1px solid #302b25;
  border-radius: clamp(16px, 3.5cqmin, 24px);
  padding: clamp(18px, 4.5cqmin, 30px);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45);
  display: grid;
  gap: clamp(10px, 2.5cqh, 16px);
}
.label {
  font-size: clamp(11px, 2.2cqmin, 12px);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #c8b89d;
  font-weight: 600;
}
.judul {
  font-size: clamp(19px, 4.6cqmin, 25px);
  font-weight: 700;
  line-height: 1.2;
}
.desc {
  font-size: clamp(13px, 2.9cqmin, 14.5px);
  line-height: 1.5;
  color: #bfb7aa;
}
.tombol {
  position: relative;
  min-height: 50px;
  border: 0;
  border-radius: 14px;
  background: #f5f1ea;
  color: #141210;
  font-size: clamp(14px, 3.2cqmin, 15.5px);
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
  display: grid;
  place-items: center;
  transition: background-color 260ms ease, color 260ms ease, transform 160ms ease;
}
.tombol:hover:not(:disabled) {
  background: #ffffff;
}
.tombol:active:not(:disabled) {
  transform: scale(0.98);
}
.tombol[data-status="muat"] {
  background: #d9d0c1;
  cursor: progress;
}
.tombol[data-status="selesai"] {
  background: #14532d;
  color: #ffffff;
}
.lapis {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tombol[data-status="siap"] .lapis.siap,
.tombol[data-status="muat"] .lapis.muat,
.tombol[data-status="selesai"] .lapis.selesai {
  opacity: 1;
  transform: translateY(0);
}
.putar,
.centang {
  width: 20px;
  height: 20px;
}
.tombol[data-status="muat"] .putar {
  animation: putar 750ms linear infinite;
}
.centang path {
  stroke-dasharray: 28;
  stroke-dashoffset: 28;
}
.tombol[data-status="selesai"] .centang path {
  animation: lukis 320ms cubic-bezier(0.22, 1, 0.36, 1) 80ms forwards;
}
@keyframes putar {
  to { transform: rotate(360deg); }
}
@keyframes lukis {
  to { stroke-dashoffset: 0; }
}
.kabar {
  font-size: clamp(12px, 2.6cqmin, 13px);
  color: #a89f91;
  min-height: 1.4em;
}
.tombol:focus-visible {
  outline: 2px solid #f5f1ea;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .tombol,
  .lapis {
    transition: none;
  }
  .tombol[data-status="muat"] .putar,
  .tombol[data-status="selesai"] .centang path {
    animation: none;
    stroke-dashoffset: 0;
  }
}`,
    js: `const tombol = akar.querySelector('.tombol');
const kabar = akar.querySelector('.kabar');
let t1 = null;
let t2 = null;

tombol.addEventListener('click', () => {
  if (tombol.dataset.status !== 'siap') return;
  clearTimeout(t1);
  clearTimeout(t2);
  tombol.dataset.status = 'muat';
  tombol.disabled = true;
  tombol.setAttribute('aria-busy', 'true');
  kabar.textContent = 'Sedang mengirim perubahan ke server...';

  t1 = setTimeout(() => {
    tombol.dataset.status = 'selesai';
    tombol.setAttribute('aria-busy', 'false');
    kabar.textContent = 'Perubahan berhasil disimpan.';

    t2 = setTimeout(() => {
      tombol.dataset.status = 'siap';
      tombol.disabled = false;
      kabar.textContent = 'Siap untuk pembaruan berikutnya.';
    }, 2000);
  }, 1300);
});`
  },
  {
    nama: "Tarik untuk memuat ulang",
    kategori: "Umpan balik",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai pada umpan berita, kotak masuk, atau daftar transaksi di perangkat sentuh agar pengguna dapat menyegarkan data secara alami.",
    butuh: [
      "Endpoint data yang ringan agar pembaruan selesai di bawah 1-2 detik",
      "Pointer events dengan setPointerCapture dan touch-action yang tepat agar tidak bentrok dengan gulir vertikal",
      "Tombol Muat ulang alternatif minimal 40px untuk pengguna papan ketik dan desktop",
      "Wilayah aria-live polite untuk mengumumkan waktu pembaruan terakhir"
    ],
    prompt: "Buat komponen tarik untuk memuat ulang pada daftar ringkasan aktivitas. Susun bingkai daftar dengan kepala berisi judul serta tombol Muat ulang 40px sebagai alternatif papan ketik, indikator tarik di belakang daftar berupa panah SVG yang berputar hingga 180deg sesuai jarak tarik, dan kartu daftar yang dapat diseret ke bawah dengan pointer events serta setPointerCapture. Gunakan tahanan lembut hingga batas 72px dan ambang lepas 48px; saat dilepas, daftar menahan di 52px dengan spinner berputar 700ms linear selama 1000ms lalu kembali ke translateY(0) selama 260ms cubic-bezier(0.22, 1, 0.36, 1). Tanpa aset luar. Di HP, area tarik responsif terhadap sentuhan. Hormati prefers-reduced-motion dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="bingkai">
    <div class="kepala">
      <div>
        <p class="label">Pembaruan langsung</p>
        <h2 class="judul">Linimasa proyek</h2>
      </div>
      <button class="segar" type="button" aria-label="Muat ulang daftar">Muat ulang</button>
    </div>
    <div class="area">
      <div class="indikator" aria-live="polite">
        <svg class="panah" viewBox="0 0 24 24" aria-hidden="true">
          <path class="garis-panah" d="M12 5v13M7 13l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle class="lingkar-muat" cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="36 16" stroke-linecap="round"/>
        </svg>
        <span class="status">Tarik ke bawah untuk menyegarkan</span>
      </div>
      <div class="permukaan">
        <p class="petunjuk">Seret kartu ke bawah atau klik Muat ulang</p>
        <ul class="daftar">
          <li class="kartu-item">
            <span class="titik"></span>
            <div class="isi">
              <strong>Revisi halaman beranda disetujui</strong>
              <span class="jam">2 menit lalu</span>
            </div>
          </li>
          <li class="kartu-item">
            <span class="titik"></span>
            <div class="isi">
              <strong>Komentar baru pada sistem warna</strong>
              <span class="jam">14 menit lalu</span>
            </div>
          </li>
          <li class="kartu-item">
            <span class="titik"></span>
            <div class="isi">
              <strong>Ekspor ikon vektor selesai</strong>
              <span class="jam">31 menit lalu</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: linear-gradient(155deg, #e7efeb 0%, #f2f5f3 100%);
  color: #13201b;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.bingkai {
  width: min(100%, 440px);
  background: #ffffff;
  border: 1px solid #d5e0da;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  box-shadow: 0 14px 36px rgba(19, 32, 27, 0.08);
  overflow: hidden;
  display: grid;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: clamp(12px, 3cqmin, 18px) clamp(14px, 3.5cqmin, 20px);
  border-bottom: 1px solid #e6ede9;
  background: #fafcfb;
}
.label {
  font-size: clamp(10.5px, 2.1cqmin, 11.5px);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #3d5a4e;
  font-weight: 650;
}
.judul {
  font-size: clamp(16px, 3.8cqmin, 20px);
  font-weight: 700;
}
.segar {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #bfd1c7;
  background: #ffffff;
  color: #1b5e43;
  font-size: clamp(12px, 2.6cqmin, 13.5px);
  font-weight: 650;
  cursor: pointer;
  flex-shrink: 0;
}
.segar:hover {
  background: #eef5f1;
}
.area {
  position: relative;
  overflow: hidden;
  background: #eef3f0;
}
.indikator {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #1b5e43;
  font-size: clamp(12px, 2.6cqmin, 13px);
  font-weight: 600;
}
.panah {
  width: 20px;
  height: 20px;
  transition: transform 120ms ease;
}
.lingkar-muat {
  opacity: 0;
}
.area.memuat .garis-panah {
  opacity: 0;
}
.area.memuat .lingkar-muat {
  opacity: 1;
}
.area.memuat .panah {
  animation: putar 700ms linear infinite;
}
@keyframes putar {
  to { transform: rotate(360deg); }
}
.permukaan {
  position: relative;
  background: #ffffff;
  padding: clamp(12px, 3cqmin, 18px);
  display: grid;
  gap: 10px;
  touch-action: none;
  user-select: none;
  cursor: grab;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.permukaan.seret {
  cursor: grabbing;
  transition: none;
}
.petunjuk {
  font-size: clamp(11.5px, 2.4cqmin, 12.5px);
  color: #51665d;
  text-align: center;
}
.daftar {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
}
.kartu-item {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #f6f9f7;
  border: 1px solid #e2ebe6;
}
.titik {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1b5e43;
  margin-top: 6px;
}
.isi {
  display: grid;
  gap: 2px;
}
.isi strong {
  font-size: clamp(13px, 2.9cqmin, 14.5px);
  font-weight: 600;
}
.jam {
  font-size: clamp(11.5px, 2.4cqmin, 12.5px);
  color: #4f645b;
}
.segar:focus-visible {
  outline: 2px solid #1b5e43;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .permukaan,
  .panah {
    transition: none;
  }
  .area.memuat .panah {
    animation: none;
  }
}`,
    js: `const area = akar.querySelector('.area');
const permukaan = akar.querySelector('.permukaan');
const panah = akar.querySelector('.panah');
const statusEl = akar.querySelector('.status');
const segar = akar.querySelector('.segar');
const daftar = akar.querySelector('.daftar');
let mulaiY = 0;
let jarak = 0;
let aktifSeret = false;
let sedangMuat = false;
let hitungan = 0;

function muatUlang() {
  if (sedangMuat) return;
  sedangMuat = true;
  area.classList.add('memuat');
  permukaan.classList.remove('seret');
  permukaan.style.transform = 'translateY(52px)';
  statusEl.textContent = 'Menyegarkan data...';
  setTimeout(() => {
    hitungan += 1;
    const itemBaru = document.createElement('li');
    itemBaru.className = 'kartu-item';
    itemBaru.innerHTML = '<span class="titik"></span><div class="isi"><strong>Sinkronisasi #' + hitungan + ' selesai</strong><span class="jam">Baru saja</span></div>';
    daftar.prepend(itemBaru);
    if (daftar.children.length > 3) {
      daftar.lastElementChild.remove();
    }
    area.classList.remove('memuat');
    permukaan.style.transform = 'translateY(0)';
    panah.style.transform = 'rotate(0deg)';
    statusEl.textContent = 'Tarik ke bawah untuk menyegarkan';
    sedangMuat = false;
  }, 1000);
}

permukaan.addEventListener('pointerdown', (e) => {
  if (sedangMuat) return;
  aktifSeret = true;
  mulaiY = e.clientY;
  jarak = 0;
  permukaan.classList.add('seret');
  permukaan.setPointerCapture(e.pointerId);
});

permukaan.addEventListener('pointermove', (e) => {
  if (!aktifSeret) return;
  const selisih = Math.max(0, e.clientY - mulaiY);
  jarak = Math.min(72, selisih * 0.55);
  permukaan.style.transform = 'translateY(' + jarak + 'px)';
  const sudut = Math.min(180, (jarak / 48) * 180);
  panah.style.transform = 'rotate(' + sudut + 'deg)';
  statusEl.textContent = jarak >= 48 ? 'Lepas untuk memuat ulang' : 'Tarik ke bawah untuk menyegarkan';
});

function selesaiSeret() {
  if (!aktifSeret) return;
  aktifSeret = false;
  permukaan.classList.remove('seret');
  if (jarak >= 48) {
    muatUlang();
  } else {
    permukaan.style.transform = 'translateY(0)';
    panah.style.transform = 'rotate(0deg)';
    statusEl.textContent = 'Tarik ke bawah untuk menyegarkan';
  }
}

permukaan.addEventListener('pointerup', selesaiSeret);
permukaan.addEventListener('pointercancel', selesaiSeret);
segar.addEventListener('click', muatUlang);`
  },
  {
    nama: "Pusat notifikasi",
    kategori: "Umpan balik",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di bilah atas aplikasi untuk menampung daftar pemberitahuan terbaru tanpa mengganggu area kerja utama.",
    butuh: [
      "Ikon lonceng SVG 20x20px dan angka lencana belum dibaca yang disinkronkan dari server",
      "Daftar notifikasi ringkas maksimal 2 baris per item dengan penanda waktu relatif",
      "Manajemen fokus saat panel dibuka dan ditutup termasuk tombol Escape serta klik di luar",
      "Aksi tandai dibaca per item maupun sekaligus agar lencana selalu akurat"
    ],
    prompt: "Buat komponen pusat notifikasi yang tampil tertutup di atas potongan halaman kerja dengan tombol lonceng 40px berlencana jumlah belum dibaca. Saat tombol diklik, panel melayang dengan position absolute muncul dari opacity 0, translateY(-8px), dan scale(0.97) ke kondisi penuh selama 220ms cubic-bezier(0.22, 1, 0.36, 1). Di dalam panel terdapat tombol Tandai semua dibaca serta daftar tiga notifikasi yang bisa diklik satu per satu untuk dibaca. Escape dan klik latar menutup panel sambil mengembalikan fokus ke tombol lonceng. Tanpa aset luar. Di HP, panel menyesuaikan lebar wadah tanpa terpotong. Hormati prefers-reduced-motion dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="halaman">
    <header class="bilah">
      <div class="merek">
        <span class="tanda" aria-hidden="true"></span>
        <span class="judul-app">Ruang Arsip</span>
      </div>
      <button class="lonceng" type="button" aria-expanded="false" aria-controls="panel-notif" aria-label="Buka pusat notifikasi, 3 belum dibaca">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4a5.5 5.5 0 0 0-5.5 5.5v3.2L5 15.5h14l-1.5-2.8V9.5A5.5 5.5 0 0 0 12 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M9.8 18.5a2.4 2.4 0 0 0 4.4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        <span class="lencana">3</span>
      </button>
    </header>
    <main class="konten">
      <p class="sapa">Ringkasan hari ini</p>
      <div class="kisi">
        <div class="ringkas">
          <span class="angka">14</span>
          <span class="ket-angka">Dokumen aktif</span>
        </div>
        <div class="ringkas">
          <span class="angka">4</span>
          <span class="ket-angka">Menunggu tinjauan</span>
        </div>
      </div>
      <p class="catatan-kecil">Klik ikon lonceng di kanan atas untuk membuka pusat notifikasi.</p>
    </main>
  </div>
  <div class="tirai" hidden></div>
  <section class="panel" id="panel-notif" role="region" aria-label="Daftar notifikasi" aria-hidden="true">
    <div class="kepala-panel">
      <strong>Notifikasi</strong>
      <button class="baca-semua" type="button">Tandai dibaca</button>
    </div>
    <ul class="daftar">
      <li>
        <button class="notif baru" type="button">
          <span class="noktah" aria-hidden="true"></span>
          <span class="teks">
            <strong>Raka mengomentari rancangan</strong>
            <span>Bagian tipografi sudah jauh lebih lega · 4 mnt</span>
          </span>
        </button>
      </li>
      <li>
        <button class="notif baru" type="button">
          <span class="noktah" aria-hidden="true"></span>
          <span class="teks">
            <strong>Cadangan harian berhasil</strong>
            <span>Seluruh 128 berkas aman tersimpan · 1 jam</span>
          </span>
        </button>
      </li>
      <li>
        <button class="notif baru" type="button">
          <span class="noktah" aria-hidden="true"></span>
          <span class="teks">
            <strong>Akses tim baru ditambahkan</strong>
            <span>Sinta bergabung sebagai penyunting · 3 jam</span>
          </span>
        </button>
      </li>
    </ul>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  position: relative;
  height: 100%;
  background: #f5f2eb;
  color: #18181b;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.halaman {
  width: min(100%, 520px);
  background: #ffffff;
  border: 1px solid #e4dfd4;
  border-radius: clamp(16px, 3.2cqmin, 22px);
  box-shadow: 0 14px 34px rgba(24, 24, 27, 0.06);
  overflow: hidden;
}
.bilah {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(10px, 2.5cqmin, 16px) clamp(14px, 3.5cqmin, 20px);
  border-bottom: 1px solid #ede9e0;
}
.merek {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tanda {
  width: 12px;
  height: 12px;
  border-radius: 4px;
  background: #c2410c;
}
.judul-app {
  font-size: clamp(14px, 3.2cqmin, 16px);
  font-weight: 700;
}
.lonceng {
  position: relative;
  min-width: 42px;
  min-height: 42px;
  border-radius: 12px;
  border: 1px solid #e2ddd2;
  background: #faf8f4;
  color: #18181b;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.lonceng svg {
  width: 20px;
  height: 20px;
}
.lonceng:hover {
  background: #f1ede4;
}
.lencana {
  position: absolute;
  top: 4px;
  right: 4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: #c2410c;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.lencana[hidden] {
  display: none;
}
.konten {
  padding: clamp(16px, 4cqmin, 24px);
  display: grid;
  gap: clamp(12px, 2.8cqh, 18px);
}
.sapa {
  font-size: clamp(12px, 2.5cqmin, 13px);
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: #57534e;
  font-weight: 650;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(10px, 2.5cqw, 14px);
}
.ringkas {
  padding: clamp(12px, 3cqmin, 16px);
  border-radius: 14px;
  background: #faf8f4;
  border: 1px solid #ebe6dc;
  display: grid;
  gap: 4px;
}
.angka {
  font-size: clamp(22px, 5.5cqmin, 30px);
  font-weight: 750;
}
.ket-angka {
  font-size: clamp(12px, 2.6cqmin, 13.5px);
  color: #57534e;
}
.catatan-kecil {
  font-size: clamp(12px, 2.6cqmin, 13px);
  color: #57534e;
}
.tirai {
  position: absolute;
  inset: 0;
  background: rgba(24, 24, 27, 0.16);
}
.panel {
  position: absolute;
  top: clamp(54px, 14cqh, 82px);
  right: clamp(12px, 4cqw, 32px);
  width: min(calc(100% - 24px), 340px);
  background: #ffffff;
  border: 1px solid #dfd9cd;
  border-radius: 16px;
  box-shadow: 0 20px 44px rgba(24, 24, 27, 0.18);
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-8px) scale(0.97);
  transform-origin: top right;
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.panel.buka {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}
.kepala-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 10px 16px;
  border-bottom: 1px solid #eeeae2;
}
.baca-semua {
  min-height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #c2410c;
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
}
.baca-semua:hover {
  background: #fff3ed;
}
.daftar {
  list-style: none;
  padding: 6px;
  display: grid;
  gap: 4px;
}
.notif {
  width: 100%;
  min-height: 44px;
  text-align: left;
  border: 0;
  border-radius: 10px;
  background: transparent;
  padding: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 10px;
  cursor: pointer;
  color: #18181b;
}
.notif:hover {
  background: #f7f4ee;
}
.noktah {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  background: #c2410c;
  transition: opacity 180ms ease, transform 180ms ease;
}
.notif:not(.baru) .noktah {
  opacity: 0;
  transform: scale(0.4);
}
.teks {
  display: grid;
  gap: 2px;
}
.teks strong {
  font-size: 13px;
  font-weight: 650;
}
.teks span {
  font-size: 12px;
  color: #57534e;
}
button:focus-visible {
  outline: 2px solid #c2410c;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .panel,
  .noktah {
    transition: none;
  }
}`,
    js: `const lonceng = akar.querySelector('.lonceng');
const panel = akar.querySelector('.panel');
const tirai = akar.querySelector('.tirai');
const lencana = akar.querySelector('.lencana');
const bacaSemua = akar.querySelector('.baca-semua');
const daftarNotif = Array.from(akar.querySelectorAll('.notif'));

function perbaruiJumlah() {
  const jumlah = daftarNotif.filter((n) => n.classList.contains('baru')).length;
  lencana.textContent = String(jumlah);
  lencana.hidden = jumlah === 0;
  lonceng.setAttribute('aria-label', jumlah > 0 ? 'Buka pusat notifikasi, ' + jumlah + ' belum dibaca' : 'Buka pusat notifikasi');
}

function aturPanel(buka) {
  panel.classList.toggle('buka', buka);
  panel.setAttribute('aria-hidden', String(!buka));
  lonceng.setAttribute('aria-expanded', String(buka));
  tirai.hidden = !buka;
  if (!buka) lonceng.focus();
}

lonceng.addEventListener('click', () => {
  aturPanel(!panel.classList.contains('buka'));
});

tirai.addEventListener('click', () => aturPanel(false));

bacaSemua.addEventListener('click', () => {
  daftarNotif.forEach((n) => n.classList.remove('baru'));
  perbaruiJumlah();
});

daftarNotif.forEach((n) => {
  n.addEventListener('click', () => {
    n.classList.remove('baru');
    perbaruiJumlah();
  });
});

akar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && panel.classList.contains('buka')) {
    aturPanel(false);
  }
});`
  },
  {
    nama: "Gelembung chat dan mengetik",
    kategori: "Umpan balik",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada layanan bantuan pelanggan, obrolan tim, atau asisten percakapan untuk memberi rasa responsif saat lawan bicara mengetik.",
    butuh: [
      "Avatar inisial atau foto profil 36x36px dengan kontras jelas",
      "Status kehadiran daring dan peristiwa sedang mengetik dari koneksi WebSocket atau polling",
      "Batas lebar gelembung sekitar 75-82 persen agar baris teks tetap nyaman dibaca",
      "Animasi titik mengetik berbasis transform dan opacity agar hemat daya di perangkat seluler"
    ],
    prompt: "Buat komponen gelembung chat dengan indikator sedang mengetik yang langsung hidup dan memiliki tombol balas cepat. Susun bingkai percakapan berisi kepala kontak dengan titik aktif berdenyut, gelembung masuk berlatar terang, gelembung keluar berwarna teal gelap, gelembung indikator mengetik berisi tiga titik, dan tombol balas cepat 40px berbasis checkbox yang memunculkan balasan baru. Ketiga titik memantul bergantian dengan translateY(-4px) dan opacity 0.35 ke 1 selama 1200ms berulang dengan jeda 160ms tiap titik. Tanpa aset luar. Di layar HP, gelembung menyesuaikan lebar hingga 82%. Hormati prefers-reduced-motion dengan menonaktifkan pantulan titik, dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="bingkai">
    <div class="kepala">
      <div class="avatar" aria-hidden="true">NR</div>
      <div class="identitas">
        <strong class="nama">Nadia Rahma</strong>
        <span class="status"><span class="aktif" aria-hidden="true"></span>Aktif sekarang</span>
      </div>
    </div>
    <div class="percakapan" role="log" aria-live="polite">
      <div class="gelembung masuk">
        <p>Halo, berkas revisi terakhir sudah bisa ditinjau?</p>
        <span class="waktu">09.41</span>
      </div>
      <div class="gelembung keluar">
        <p>Sudah siap, saya kirimkan tautannya sebentar lagi.</p>
        <span class="waktu">09.42</span>
      </div>
      <input class="cek-balas" type="checkbox" id="kirim-cepat">
      <div class="gelembung keluar tambahan">
        <p>Tautan sudah masuk ke folder bersama, silakan dicek.</p>
        <span class="waktu">09.43</span>
      </div>
      <div class="gelembung mengetik" aria-label="Nadia sedang mengetik">
        <span class="titik"></span>
        <span class="titik"></span>
        <span class="titik"></span>
      </div>
    </div>
    <div class="kaki">
      <label class="balas" for="kirim-cepat">
        <span class="teks-kirim">Kirim balasan cepat</span>
        <span class="teks-tarik">Tarik balasan cepat</span>
      </label>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: linear-gradient(155deg, #efeae1 0%, #f7f4ee 100%);
  color: #1a1d1f;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.bingkai {
  width: min(100%, 440px);
  background: #ffffff;
  border: 1px solid #e2dcd0;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  box-shadow: 0 14px 36px rgba(26, 29, 31, 0.08);
  overflow: hidden;
  display: grid;
}
.kepala {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: clamp(10px, 2.5cqmin, 16px) clamp(14px, 3.5cqmin, 18px);
  border-bottom: 1px solid #eee9df;
  background: #fbfaf7;
}
.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #0f5c5c;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.identitas {
  display: grid;
  gap: 2px;
}
.nama {
  font-size: clamp(14px, 3.1cqmin, 15.5px);
  font-weight: 700;
}
.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: clamp(11.5px, 2.4cqmin, 12.5px);
  color: #4b5563;
}
.aktif {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #15803d;
}
.percakapan {
  padding: clamp(12px, 3cqmin, 18px);
  background: #f6f3ec;
  display: grid;
  gap: 10px;
}
.gelembung {
  max-width: 82%;
  padding: 10px 13px;
  border-radius: 16px;
  font-size: clamp(12.5px, 2.8cqmin, 14px);
  line-height: 1.45;
  display: grid;
  gap: 4px;
}
.masuk {
  justify-self: start;
  background: #ffffff;
  color: #1a1d1f;
  border: 1px solid #e5dfd3;
  border-bottom-left-radius: 5px;
}
.keluar {
  justify-self: end;
  background: #0f5c5c;
  color: #f8fafc;
  border-bottom-right-radius: 5px;
}
.waktu {
  font-size: 10.5px;
  opacity: 0.72;
  justify-self: end;
}
.cek-balas {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.tambahan {
  display: none;
}
.cek-balas:checked + .tambahan {
  display: grid;
  animation: masuk-pesan 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes masuk-pesan {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.mengetik {
  justify-self: start;
  background: #ffffff;
  border: 1px solid #e5dfd3;
  border-bottom-left-radius: 5px;
  padding: 12px 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.titik {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #0f5c5c;
  animation: ketik 1200ms ease-in-out infinite;
}
.titik:nth-child(2) {
  animation-delay: 160ms;
}
.titik:nth-child(3) {
  animation-delay: 320ms;
}
@keyframes ketik {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.35;
  }
  30% {
    transform: translateY(-4px);
    opacity: 1;
  }
}
.kaki {
  padding: 10px 14px;
  border-top: 1px solid #eee9df;
  background: #ffffff;
  display: flex;
  justify-content: flex-end;
}
.balas {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  background: #0f5c5c;
  color: #ffffff;
  font-size: clamp(12.5px, 2.7cqmin, 13.5px);
  font-weight: 650;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.balas:hover {
  background: #0c4a4a;
}
.teks-tarik {
  display: none;
}
.bingkai:has(.cek-balas:checked) .teks-kirim {
  display: none;
}
.bingkai:has(.cek-balas:checked) .teks-tarik {
  display: inline;
}
.bingkai:has(.cek-balas:focus-visible) .balas {
  outline: 2px solid #0f5c5c;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .titik,
  .cek-balas:checked + .tambahan {
    animation: none;
  }
}`
  },
  {
    nama: "Geser untuk menghapus",
    kategori: "Umpan balik",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai pada daftar pesan, tugas, atau keranjang belanja di layar sentuh agar pengguna bisa menghapus item cepat dengan gestur geser.",
    butuh: [
      "Pointer events dengan setPointerCapture dan touch-action pan-y agar gulir vertikal tetap lancar",
      "Tombol Hapus eksplisit minimal 40px di setiap baris sebagai alternatif papan ketik dan mouse",
      "Ambang jarak geser yang jelas sekitar 72px agar sentuhan tak sengaja tidak menghapus data",
      "Mekanisme pemulihan atau konfirmasi ringan bila item terhapus"
    ],
    prompt: "Buat komponen daftar geser untuk menghapus yang bekerja dengan sentuhan, mouse, dan papan ketik. Susun tiga baris item dengan latar aksi merah tua bertuliskan Hapus di belakang kartu depan yang memiliki touch-action pan-y, tombol Hapus alternatif 40px di sisi kanan, serta tombol Pulihkan di kepala daftar. Saat kartu diseret ke kiri dengan pointer events dan setPointerCapture melampaui 72px atau tombol Hapus diklik, baris bergeser translateX(-100%) dan memudar ke opacity 0 selama 240ms cubic-bezier(0.22, 1, 0.36, 1) lalu menghilang; jika kurang dari ambang, kartu kembali ke 0. Tanpa aset luar. Di HP, gestur geser terasa ringan. Hormati prefers-reduced-motion dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="wadah">
    <div class="kepala">
      <div>
        <p class="label">Kotak masuk</p>
        <h2 class="judul">Geser ke kiri untuk hapus</h2>
      </div>
      <button class="pulih" type="button" hidden>Pulihkan</button>
    </div>
    <ul class="daftar">
      <li class="baris">
        <div class="belakang" aria-hidden="true">Hapus item</div>
        <div class="depan">
          <div class="info">
            <strong>Faktur layanan awan</strong>
            <span>Jatuh tempo 28 Desember</span>
          </div>
          <button class="hapus" type="button" aria-label="Hapus Faktur layanan awan">Hapus</button>
        </div>
      </li>
      <li class="baris">
        <div class="belakang" aria-hidden="true">Hapus item</div>
        <div class="depan">
          <div class="info">
            <strong>Undangan tinjauan desain</strong>
            <span>Kamis pukul 14.00 WIB</span>
          </div>
          <button class="hapus" type="button" aria-label="Hapus Undangan tinjauan desain">Hapus</button>
        </div>
      </li>
      <li class="baris">
        <div class="belakang" aria-hidden="true">Hapus item</div>
        <div class="depan">
          <div class="info">
            <strong>Pengingat perpanjangan domain</strong>
            <span>Aktif otomatis dalam 5 hari</span>
          </div>
          <button class="hapus" type="button" aria-label="Hapus Pengingat perpanjangan domain">Hapus</button>
        </div>
      </li>
    </ul>
    <p class="kosong" hidden>Semua item telah dihapus. Klik Pulihkan untuk mengembalikan.</p>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: linear-gradient(155deg, #f1f3f7 0%, #e7ebf2 100%);
  color: #14181f;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.wadah {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #dce1ea;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  padding: clamp(14px, 3.5cqmin, 22px);
  box-shadow: 0 14px 34px rgba(20, 24, 31, 0.07);
  display: grid;
  gap: 12px;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.label {
  font-size: clamp(10.5px, 2.2cqmin, 12px);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #525b6a;
  font-weight: 650;
}
.judul {
  font-size: clamp(15.5px, 3.6cqmin, 19px);
  font-weight: 700;
}
.pulih {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #14181f;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
}
.pulih:hover {
  background: #f1f5f9;
}
.daftar {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
}
.baris {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  transition: opacity 220ms ease;
}
.baris[hidden] {
  display: none;
}
.belakang {
  position: absolute;
  inset: 0;
  background: #b91c1c;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 18px;
}
.depan {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease;
}
.depan.seret {
  cursor: grabbing;
  transition: none;
}
.depan.buang {
  transform: translateX(-100%);
  opacity: 0;
}
.info {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.info strong {
  font-size: clamp(13px, 2.9cqmin, 14.5px);
  font-weight: 650;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.info span {
  font-size: clamp(11.5px, 2.4cqmin, 12.5px);
  color: #525b6a;
}
.hapus {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 9px;
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
  flex-shrink: 0;
}
.hapus:hover {
  background: #fee2e2;
}
.kosong {
  text-align: center;
  padding: 16px 8px;
  font-size: 13px;
  color: #525b6a;
}
button:focus-visible {
  outline: 2px solid #b91c1c;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .baris,
  .depan {
    transition: none;
  }
}`,
    js: `const barisList = Array.from(akar.querySelectorAll('.baris'));
const tombolPulih = akar.querySelector('.pulih');
const kosong = akar.querySelector('.kosong');

function perbarui() {
  const sisa = barisList.filter((b) => !b.hidden).length;
  tombolPulih.hidden = sisa === barisList.length;
  kosong.hidden = sisa > 0;
}

function singkirkan(baris, depan) {
  depan.classList.remove('seret');
  depan.style.transform = '';
  depan.classList.add('buang');
  setTimeout(() => {
    baris.hidden = true;
    depan.classList.remove('buang');
    perbarui();
  }, 240);
}

barisList.forEach((baris) => {
  const depan = baris.querySelector('.depan');
  const hapus = baris.querySelector('.hapus');
  let mulaiX = 0;
  let geserX = 0;
  let aktif = false;

  hapus.addEventListener('click', (e) => {
    e.stopPropagation();
    singkirkan(baris, depan);
  });

  depan.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    aktif = true;
    mulaiX = e.clientX;
    geserX = 0;
    depan.classList.add('seret');
    depan.setPointerCapture(e.pointerId);
  });

  depan.addEventListener('pointermove', (e) => {
    if (!aktif) return;
    geserX = Math.min(0, Math.max(-130, e.clientX - mulaiX));
    depan.style.transform = 'translateX(' + geserX + 'px)';
  });

  function lepas() {
    if (!aktif) return;
    aktif = false;
    depan.classList.remove('seret');
    if (geserX <= -72) {
      singkirkan(baris, depan);
    } else {
      depan.style.transform = 'translateX(0)';
    }
  }

  depan.addEventListener('pointerup', lepas);
  depan.addEventListener('pointercancel', lepas);
});

tombolPulih.addEventListener('click', () => {
  barisList.forEach((b) => {
    b.hidden = false;
    b.querySelector('.depan').style.transform = 'translateX(0)';
  });
  perbarui();
});`
  },
  {
    nama: "Validasi form langsung",
    kategori: "Umpan balik",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada formulir pendaftaran, pembayaran, atau pengaturan akun agar kesalahan isian diketahui sebelum dikirim.",
    butuh: [
      "Aturan validasi jelas di sisi klien yang selaras dengan validasi server",
      "Atribut aria-invalid dan aria-describedby yang menghubungkan input dengan pesan bantu",
      "Pesan galat spesifik dalam satu kalimat pendek agar pengguna langsung tahu perbaikannya",
      "Warna status valid dan galat disertai ikon atau teks sehingga tidak hanya bergantung pada warna"
    ],
    prompt: "Buat komponen formulir dengan validasi langsung untuk bidang surel dan kata sandi. Susun kartu formulir bersih berisi input dengan tinggi minimal 42px, pesan status per bidang terhubung via aria-describedby, tombol kirim 44px, serta spanduk konfirmasi sukses. Saat pengguna mengetik atau keluar fokus, status valid diperbarui seketika; bila dikirim dalam keadaan salah, bidang bermasalah bergetar horizontal translateX(-5px ke 5px) selama 280ms dan fokus otomatis diarahkan ke bidang pertama yang keliru. Tanpa aset luar. Di HP, bidang penuh lebar dengan jarak ketuk nyaman. Hormati prefers-reduced-motion dengan mematikan getaran, dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <form class="formulir" novalidate>
    <div class="kepala">
      <p class="label">Keamanan akun</p>
      <h2 class="judul">Masuk ruang kerja</h2>
    </div>
    <div class="bidang" data-status="">
      <label class="nama-bidang" for="f-email">Alamat surel</label>
      <input class="masukan" id="f-email" name="email" type="email" autocomplete="email" placeholder="nama@contoh.id" aria-describedby="p-email" aria-invalid="false">
      <p class="pesan" id="p-email">Gunakan surel kantor yang aktif.</p>
    </div>
    <div class="bidang" data-status="">
      <label class="nama-bidang" for="f-sandi">Kata sandi</label>
      <input class="masukan" id="f-sandi" name="sandi" type="password" autocomplete="current-password" placeholder="Minimal 8 karakter dan 1 angka" aria-describedby="p-sandi" aria-invalid="false">
      <p class="pesan" id="p-sandi">Minimal 8 karakter dan memuat satu angka.</p>
    </div>
    <button class="kirim" type="submit">Lanjutkan</button>
    <p class="hasil" role="status" aria-live="polite" hidden></p>
  </form>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: linear-gradient(155deg, #f8f6f1 0%, #efece4 100%);
  color: #171923;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.formulir {
  width: min(100%, 420px);
  background: #ffffff;
  border: 1px solid #e2ddd2;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  padding: clamp(16px, 4cqmin, 26px);
  box-shadow: 0 14px 36px rgba(23, 25, 35, 0.07);
  display: grid;
  gap: clamp(10px, 2.4cqh, 16px);
}
.kepala {
  display: grid;
  gap: 2px;
}
.label {
  font-size: clamp(10.5px, 2.1cqmin, 12px);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #525866;
  font-weight: 650;
}
.judul {
  font-size: clamp(17px, 4cqmin, 22px);
  font-weight: 700;
}
.bidang {
  display: grid;
  gap: 5px;
}
.nama-bidang {
  font-size: clamp(12.5px, 2.7cqmin, 13.5px);
  font-weight: 650;
  color: #1f2430;
}
.masukan {
  min-height: 42px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1.5px solid #cbd2df;
  background: #ffffff;
  color: #171923;
  font-size: clamp(13.5px, 3cqmin, 14.5px);
  font-family: inherit;
  transition: border-color 180ms ease, background-color 180ms ease;
}
.masukan:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
  border-color: #1e3a8a;
}
.bidang[data-status="salah"] .masukan {
  border-color: #b91c1c;
  background: #fef7f7;
}
.bidang[data-status="benar"] .masukan {
  border-color: #166534;
  background: #f5fbf7;
}
.pesan {
  font-size: clamp(11.5px, 2.4cqmin, 12.5px);
  color: #525866;
}
.bidang[data-status="salah"] .pesan {
  color: #b91c1c;
  font-weight: 600;
}
.bidang[data-status="benar"] .pesan {
  color: #166534;
  font-weight: 600;
}
.bidang.getar {
  animation: getar 280ms ease;
}
@keyframes getar {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-3px); }
}
.kirim {
  min-height: 44px;
  border: 0;
  border-radius: 12px;
  background: #1e3a8a;
  color: #ffffff;
  font-size: clamp(13.5px, 3cqmin, 15px);
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}
.kirim:hover {
  background: #172e6e;
}
.kirim:active {
  transform: scale(0.98);
}
.kirim:focus-visible {
  outline: 2px solid #1e3a8a;
  outline-offset: 2px;
}
.hasil {
  padding: 10px 12px;
  border-radius: 10px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #166534;
  font-size: 13px;
  font-weight: 650;
}
@media (prefers-reduced-motion: reduce) {
  .masukan,
  .kirim {
    transition: none;
  }
  .bidang.getar {
    animation: none;
  }
}`,
    js: `const formulir = akar.querySelector('.formulir');
const email = akar.querySelector('#f-email');
const sandi = akar.querySelector('#f-sandi');
const hasil = akar.querySelector('.hasil');

function aturBidang(input, benar, teks) {
  const bidang = input.closest('.bidang');
  const pesan = bidang.querySelector('.pesan');
  bidang.dataset.status = benar ? 'benar' : 'salah';
  input.setAttribute('aria-invalid', String(!benar));
  pesan.textContent = teks;
  return benar;
}

function cekEmail() {
  const nilai = email.value.trim();
  const sah = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(nilai);
  return aturBidang(email, sah, sah ? 'Format surel valid.' : 'Masukkan surel yang benar, misal nama@contoh.id.');
}

function cekSandi() {
  const nilai = sandi.value;
  const sah = nilai.length >= 8 && /\\d/.test(nilai);
  return aturBidang(sandi, sah, sah ? 'Kata sandi memenuhi syarat.' : 'Minimal 8 karakter dan memuat sedikitnya 1 angka.');
}

email.addEventListener('input', () => {
  if (email.closest('.bidang').dataset.status || email.value.includes('@')) cekEmail();
});
email.addEventListener('blur', cekEmail);

sandi.addEventListener('input', () => {
  if (sandi.closest('.bidang').dataset.status || sandi.value.length >= 4) cekSandi();
});
sandi.addEventListener('blur', cekSandi);

formulir.addEventListener('submit', (e) => {
  e.preventDefault();
  const okEmail = cekEmail();
  const okSandi = cekSandi();
  if (okEmail && okSandi) {
    hasil.hidden = false;
    hasil.textContent = 'Semua isian valid dan siap dikirim.';
    return;
  }
  hasil.hidden = true;
  [email, sandi].forEach((el) => {
    const b = el.closest('.bidang');
    if (b.dataset.status === 'salah') {
      b.classList.remove('getar');
      void b.offsetWidth;
      b.classList.add('getar');
    }
  });
  (okEmail ? sandi : email).focus();
});`
  },
  {
    nama: "Survei kepuasan wajah SVG",
    kategori: "Umpan balik",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai setelah pengguna menyelesaikan transaksi, dukungan pelanggan, atau alur penting untuk menangkap skor kepuasan secara cepat.",
    butuh: [
      "Lima ikon wajah SVG inline 40x40px dengan ekspresi mulut dan alis yang jelas terbedakan",
      "Kelompok input radio asli dalam fieldset agar dapat dinavigasi dengan tombol panah",
      "Label teks deskriptif yang selalu terlihat untuk setiap pilihan skor",
      "Dukungan CSS :has() atau selektor saudara untuk memperbarui teks ringkasan tanpa skrip"
    ],
    prompt: "Buat komponen survei kepuasan lima tingkat menggunakan wajah SVG ekspresif tanpa JavaScript. Susun kartu bernuansa hangat berisi pertanyaan singkat, fieldset dengan lima input radio dan label wajah SVG minimal 44x44px dari Sangat kecewa hingga Sangat puas, serta teks keterangan dinamis di bawahnya. Saat dipilih, wajah membesar ke scale(1.14) selama 240ms cubic-bezier(0.34, 1.56, 0.64, 1) dengan cincin sorotan tegas, sementara pilihan lain sedikit meredup ke opacity 0.68. Gunakan SVG inline saja. Di layar HP, kelima wajah tersusun rapi satu baris dengan jarak proporsional. Hormati prefers-reduced-motion dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="label">Umpan balik singkat</p>
    <h2 class="judul">Bagaimana pengalaman Anda hari ini?</h2>
    <fieldset class="pilihan">
      <legend class="sr">Pilih tingkat kepuasan</legend>
      <input class="rad" type="radio" name="puas" id="p-1">
      <label class="wajah w1" for="p-1" aria-label="Sangat kecewa">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="#fde8e8" stroke="#b91c1c" stroke-width="2"/>
          <path d="M13 16l4 2M31 16l-4 2" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/>
          <circle cx="16" cy="20" r="1.8" fill="#991b1b"/>
          <circle cx="28" cy="20" r="1.8" fill="#991b1b"/>
          <path d="M14 31c2.5-3.8 13.5-3.8 16 0" fill="none" stroke="#991b1b" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </label>
      <input class="rad" type="radio" name="puas" id="p-2">
      <label class="wajah w2" for="p-2" aria-label="Kurang puas">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
          <circle cx="16" cy="19" r="1.8" fill="#9a3412"/>
          <circle cx="28" cy="19" r="1.8" fill="#9a3412"/>
          <path d="M15 30c2.5-2 11.5-2 14 0" fill="none" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </label>
      <input class="rad" type="radio" name="puas" id="p-3">
      <label class="wajah w3" for="p-3" aria-label="Cukup">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>
          <circle cx="16" cy="19" r="1.8" fill="#854d0e"/>
          <circle cx="28" cy="19" r="1.8" fill="#854d0e"/>
          <path d="M15 28h14" stroke="#854d0e" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </label>
      <input class="rad" type="radio" name="puas" id="p-4" checked>
      <label class="wajah w4" for="p-4" aria-label="Puas">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <circle cx="16" cy="18.5" r="1.9" fill="#166534"/>
          <circle cx="28" cy="18.5" r="1.9" fill="#166534"/>
          <path d="M14.5 26.5c2.2 3.4 12.8 3.4 15 0" fill="none" stroke="#166534" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </label>
      <input class="rad" type="radio" name="puas" id="p-5">
      <label class="wajah w5" for="p-5" aria-label="Sangat puas">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
          <path d="M13 18.5c1.2-1.8 4.2-1.8 5.4 0M25.6 18.5c1.2-1.8 4.2-1.8 5.4 0" fill="none" stroke="#115e59" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M13.5 25.5c2.2 5 14.8 5 17 0Z" fill="#115e59"/>
        </svg>
      </label>
    </fieldset>
    <div class="keterangan" aria-live="polite">
      <span class="ket k1">Sangat kecewa — beri tahu kami apa yang perlu diperbaiki.</span>
      <span class="ket k2">Kurang puas — ada beberapa hal yang terasa kurang mulus.</span>
      <span class="ket k3">Cukup — berjalan baik, masih ada ruang penyempurnaan.</span>
      <span class="ket k4">Puas — alur kerja terasa cepat dan mudah dipahami.</span>
      <span class="ket k5">Sangat puas — semua berjalan lancar melampaui harapan.</span>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  height: 100%;
  background: radial-gradient(circle at 20% 10%, #fdf2e3 0%, #fbf7f0 60%, #f3ece0 100%);
  color: #231f1a;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 30px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #e7dfd1;
  border-radius: clamp(16px, 3.5cqmin, 24px);
  padding: clamp(18px, 4.5cqmin, 28px);
  box-shadow: 0 16px 40px rgba(35, 31, 26, 0.08);
  display: grid;
  gap: clamp(12px, 3cqh, 20px);
  text-align: center;
}
.label {
  font-size: clamp(10.5px, 2.2cqmin, 12px);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6b5f50;
  font-weight: 650;
}
.judul {
  font-size: clamp(17px, 4.2cqmin, 22px);
  font-weight: 700;
  line-height: 1.25;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.pilihan {
  border: 0;
  padding: 6px 0;
  display: flex;
  justify-content: space-between;
  gap: clamp(4px, 2cqw, 12px);
}
.rad {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.wajah {
  flex: 1 1 0;
  max-width: 62px;
  min-width: 44px;
  min-height: 44px;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  opacity: 0.68;
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 180ms ease, filter 180ms ease;
}
.wajah svg {
  width: 90%;
  height: 90%;
}
.wajah:hover {
  opacity: 0.95;
  transform: translateY(-3px) scale(1.06);
}
.rad:checked + .wajah {
  opacity: 1;
  transform: scale(1.14);
  filter: drop-shadow(0 8px 14px rgba(35, 31, 26, 0.16));
}
.rad:focus-visible + .wajah {
  outline: 2.5px solid #231f1a;
  outline-offset: 3px;
}
.keterangan {
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #faf6ef;
  border: 1px solid #ece3d5;
  display: grid;
  place-items: center;
}
.ket {
  display: none;
  font-size: clamp(12.5px, 2.8cqmin, 14px);
  font-weight: 600;
  color: #3a332a;
}
.kartu:has(#p-1:checked) .k1,
.kartu:has(#p-2:checked) .k2,
.kartu:has(#p-3:checked) .k3,
.kartu:has(#p-4:checked) .k4,
.kartu:has(#p-5:checked) .k5 {
  display: block;
}
@media (prefers-reduced-motion: reduce) {
  .wajah {
    transition: none;
  }
}`
  },
  {
    nama: "Pemuatan halaman penuh",
    kategori: "Umpan balik",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai saat aplikasi pertama kali memuat data inti atau berpindah ruang kerja agar transisi terasa tenang dan terarah.",
    butuh: [
      "Monogram atau tanda merek SVG sederhana berukuran ringan di bawah 4KB",
      "Batas waktu tampil minimum sekitar 300ms agar layar tidak berkedip saat koneksi cepat",
      "Pesan status singkat dengan role status agar pengguna tahu aplikasi sedang menyiapkan data",
      "Cadangan transisi halus ke halaman utama segera setelah data siap"
    ],
    prompt: "Buat komponen pemuatan halaman penuh di atas potongan halaman kerja dengan tombol pengalih untuk meninjau kondisi sebelum dan sesudah selesai memuat. Susun lapisan pemuatan position absolute inset 0 berlatar gelap elegan dengan cincin orbital SVG berputar 360deg selama 1600ms linear, monogram tengah, teks Menyiapkan ruang kerja, batang sapuan tak tentu translateX(-100% ke 220%) selama 1500ms, dan tombol Lihat halaman 40px. Saat ditutup, lapisan memudar ke opacity 0 dan scale(1.03) selama 320ms cubic-bezier(0.22, 1, 0.36, 1) menampakkan halaman di bawahnya. Tanpa aset luar. Di HP, komposisi tetap terpusat lega. Hormati prefers-reduced-motion dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <input class="cek-muat" type="checkbox" id="muat-cek">
  <div class="halaman">
    <div class="atas">
      <div>
        <p class="label-h">Ruang kerja siap</p>
        <h2 class="judul-h">Ringkasan kuartal</h2>
      </div>
      <label class="tombol-ulang" for="muat-cek">Pratinjau muat</label>
    </div>
    <div class="grid-h">
      <div class="kotak">
        <span class="nilai">98,4%</span>
        <span class="sub-h">Ketersediaan sistem</span>
      </div>
      <div class="kotak">
        <span class="nilai">24</span>
        <span class="sub-h">Rilis selesai</span>
      </div>
    </div>
  </div>
  <div class="penutup" role="status" aria-live="polite">
    <div class="inti">
      <div class="orbit" aria-hidden="true">
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(240,236,227,0.14)" stroke-width="2.5"/>
          <circle class="cincin" cx="40" cy="40" r="32" fill="none" stroke="#d4a373" stroke-width="2.8" stroke-dasharray="62 140" stroke-linecap="round"/>
        </svg>
        <span class="tengah"></span>
      </div>
      <div class="teks-muat">
        <strong class="judul-muat">Menyiapkan ruang kerja</strong>
        <span class="ket-muat">Menyelaraskan dokumen dan pengaturan terakhir</span>
      </div>
      <div class="rel" aria-hidden="true"><span class="sapu"></span></div>
      <label class="lewati" for="muat-cek">Lihat halaman</label>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  position: relative;
  height: 100%;
  background: #f5f2eb;
  color: #181715;
  font-family: system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 4cqmin, 30px);
  overflow: hidden;
}
.cek-muat {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.halaman {
  width: min(100%, 480px);
  background: #ffffff;
  border: 1px solid #e4dfd4;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  padding: clamp(16px, 4cqmin, 26px);
  display: grid;
  gap: 16px;
}
.atas {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.label-h {
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #5c564c;
  font-weight: 650;
}
.judul-h {
  font-size: clamp(18px, 4.2cqmin, 22px);
  font-weight: 700;
}
.tombol-ulang {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #d6cfc2;
  background: #faf8f4;
  color: #181715;
  font-size: 13px;
  font-weight: 650;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.tombol-ulang:hover {
  background: #eee9de;
}
.grid-h {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.kotak {
  padding: 14px;
  border-radius: 14px;
  background: #faf8f4;
  border: 1px solid #ebe6dc;
  display: grid;
  gap: 4px;
}
.nilai {
  font-size: clamp(22px, 5.5cqmin, 28px);
  font-weight: 750;
}
.sub-h {
  font-size: 12.5px;
  color: #5c564c;
}
.penutup {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 25%, #19212c 0%, #0d1117 75%);
  color: #f0ece3;
  display: grid;
  place-items: center;
  padding: clamp(16px, 4cqmin, 32px);
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.cek-muat:checked ~ .penutup {
  opacity: 0;
  transform: scale(1.03);
  pointer-events: none;
}
.inti {
  width: min(100%, 320px);
  display: grid;
  justify-items: center;
  text-align: center;
  gap: clamp(12px, 3cqh, 18px);
}
.orbit {
  position: relative;
  width: clamp(58px, 14cqmin, 74px);
  height: clamp(58px, 14cqmin, 74px);
  display: grid;
  place-items: center;
}
.orbit svg {
  width: 100%;
  height: 100%;
  animation: orbit 1600ms linear infinite;
}
.tengah {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 4px;
  background: #d4a373;
  animation: denyut 1600ms ease-in-out infinite;
}
@keyframes orbit {
  to { transform: rotate(360deg); }
}
@keyframes denyut {
  0%, 100% { transform: scale(0.85); opacity: 0.7; }
  50% { transform: scale(1.15); opacity: 1; }
}
.teks-muat {
  display: grid;
  gap: 4px;
}
.judul-muat {
  font-size: clamp(16px, 4cqmin, 20px);
  font-weight: 700;
}
.ket-muat {
  font-size: clamp(12px, 2.7cqmin, 13.5px);
  color: #b8c0cc;
}
.rel {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(240, 236, 227, 0.14);
  overflow: hidden;
}
.sapu {
  display: block;
  width: 45%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, #d4a373, transparent);
  animation: sapu 1500ms ease-in-out infinite;
}
@keyframes sapu {
  from { transform: translateX(-100%); }
  to { transform: translateX(220%); }
}
.lewati {
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(240, 236, 227, 0.28);
  color: #f0ece3;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.lewati:hover {
  background: rgba(240, 236, 227, 0.1);
}
.cek-muat:focus-visible ~ .penutup .lewati,
.cek-muat:checked:focus-visible ~ .halaman .tombol-ulang {
  outline: 2px solid #d4a373;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .penutup {
    transition: none;
  }
  .orbit svg,
  .tengah,
  .sapu {
    animation: none;
  }
}`
  },
  {
    nama: "Pemberitahuan koneksi terputus",
    kategori: "Umpan balik",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di aplikasi penyuntingan atau dasbor waktu nyata agar pengguna segera tahu saat jaringan terputus dan kembali tersambung.",
    butuh: [
      "Listener event online dan offline pada window serta pemeriksaan ping ringan bila diperlukan",
      "Dua pesan status yang jelas: kondisi luring dengan penyimpanan lokal dan konfirmasi tersambung kembali",
      "Atribut role alert untuk pemberitahuan putus dan role status untuk pemulihan jaringan",
      "Ikon sinyal SVG inline 18x18px agar status mudah dikenali sekilas"
    ],
    prompt: "Buat komponen pemberitahuan koneksi terputus di bagian atas ruang kerja dokumen tanpa JavaScript. Susun bilah status melayang yang berganti antara kondisi luring berwarna kuning gelap dengan titik sinyal berdenyut setiap 1600ms dan kondisi tersambung kembali berwarna hijau, dikendalikan oleh tombol pengalih 40px berbasis checkbox di dalam halaman. Saat status berubah, kedua bilah bertukar halus dengan opacity dan translateY(-10px ke 0) selama 260ms cubic-bezier(0.22, 1, 0.36, 1). Tanpa aset luar. Di HP, bilah status membungkus teks rapi tanpa menutupi tombol aksi. Hormati prefers-reduced-motion dan tidak memakai animation-timeline.",
    html: `<div class="layar">
  <input class="cek-jaringan" type="checkbox" id="konek-cek">
  <div class="pita-wadah">
    <div class="pita luring" role="alert">
      <span class="sinyal" aria-hidden="true"></span>
      <span class="teks-pita"><strong>Koneksi terputus.</strong> Perubahan disimpan lokal hingga daring.</span>
    </div>
    <div class="pita daring" role="status">
      <svg class="cek-ikon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5L15.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="teks-pita"><strong>Tersambung kembali.</strong> Semua perubahan telah disinkronkan.</span>
    </div>
  </div>
  <div class="dokumen">
    <div class="bar-dok">
      <span class="nama-dok">Rencana-Produk-Q3.md</span>
      <label class="ubah" for="konek-cek">
        <span class="ke-daring">Sambungkan kembali</span>
        <span class="ke-luring">Simulasikan putus</span>
      </label>
    </div>
    <h2 class="judul">Catatan rilis triwulan</h2>
    <p class="paragraf">Pembaruan mesin sinkronisasi luring memastikan setiap suntingan tetap aman tersimpan di peramban saat jaringan tidak stabil.</p>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}
.layar {
  position: relative;
  height: 100%;
  background: linear-gradient(160deg, #eff2f6 0%, #e5e9f0 100%);
  color: #16191d;
  font-family: system-ui, sans-serif;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: clamp(12px, 3cqh, 20px);
  padding: clamp(12px, 3.5cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.cek-jaringan {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.pita-wadah {
  width: min(100%, 480px);
  display: grid;
}
.pita {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: clamp(12px, 2.7cqmin, 13.5px);
  line-height: 1.4;
  box-shadow: 0 10px 26px rgba(22, 25, 29, 0.08);
  transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.luring {
  background: #fffbeb;
  border: 1px solid #f59e0b;
  color: #78350f;
}
.daring {
  background: #ecfdf5;
  border: 1px solid #34d399;
  color: #065f46;
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
}
.cek-jaringan:checked ~ .pita-wadah .luring {
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
}
.cek-jaringan:checked ~ .pita-wadah .daring {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.sinyal {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #d97706;
  flex-shrink: 0;
  animation: kedip 1600ms ease-in-out infinite;
}
@keyframes kedip {
  0%, 100% { transform: scale(0.85); opacity: 0.45; }
  50% { transform: scale(1.2); opacity: 1; }
}
.cek-ikon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
.dokumen {
  width: min(100%, 480px);
  background: #ffffff;
  border: 1px solid #d9dfe8;
  border-radius: clamp(16px, 3.5cqmin, 22px);
  padding: clamp(14px, 3.8cqmin, 24px);
  box-shadow: 0 12px 30px rgba(22, 25, 29, 0.06);
  display: grid;
  gap: 10px;
}
.bar-dok {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeff5;
}
.nama-dok {
  font-size: 12.5px;
  font-weight: 650;
  color: #4b5563;
}
.ubah {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  background: #16191d;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 650;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.ubah:hover {
  background: #2b313a;
}
.ke-luring {
  display: none;
}
.cek-jaringan:checked ~ .dokumen .ke-daring {
  display: none;
}
.cek-jaringan:checked ~ .dokumen .ke-luring {
  display: inline;
}
.cek-jaringan:focus-visible ~ .dokumen .ubah {
  outline: 2px solid #d97706;
  outline-offset: 2px;
}
.judul {
  font-size: clamp(16px, 3.8cqmin, 20px);
  font-weight: 700;
}
.paragraf {
  font-size: clamp(13px, 2.9cqmin, 14.5px);
  line-height: 1.55;
  color: #4b5563;
}
@media (prefers-reduced-motion: reduce) {
  .pita {
    transition: none;
  }
  .sinyal {
    animation: none;
  }
}`
  }
);
