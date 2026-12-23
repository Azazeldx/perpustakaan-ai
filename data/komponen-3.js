KOMPONEN.push(
  {
    nama: "Select Kustom Keyboard",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai saat pilihan dropdown butuh tampilan konsisten lintas browser sambil menjaga navigasi keyboard penuh.",
    butuh: [
      "Daftar opsi terstruktur berisi nilai, label utama, dan keterangan singkat (5-12 item ideal tanpa pencarian)",
      "Ikon panah dan centang SVG inline berukuran 16-20px agar tajam di layar kerapatan tinggi",
      "Label teks yang jelas serta nilai bawaan agar form selalu punya konteks saat pertama dimuat",
      "Dukungan ARIA listbox di pembaca layar modern (Chrome, Firefox, Safari, Edge)"
    ],
    prompt: "Buat komponen select kustom untuk pengaturan zona waktu laporan dengan tombol pemicu dan daftar opsi mengambang berposisi absolut. Struktur terdiri dari label, tombol aria-haspopup listbox, ikon panah SVG inline, dan daftar role listbox berisi lima opsi. Saat dibuka, panel meluncur turun 6px sambil membesar dari skala 0.98 ke 1 dalam 180ms cubic-bezier(0.2, 0.8, 0.2, 1), sedangkan panah berputar 180deg. Dukung panah atas-bawah, Home, End, Enter, Spasi, dan Escape untuk menutup lalu mengembalikan fokus. Di layar HP, tinggi tiap opsi minimal 44px dan daftar bisa digulir. Hormati prefers-reduced-motion dengan transisi 0ms, serta sediakan cadangan tampil langsung tanpa animasi bila fitur animasi modern tidak didukung.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="subjudul">Pengaturan Ruang Kerja</p>
    <h2 class="judul">Laporan Harian</h2>
    <div class="bidang">
      <span class="label" id="lbl-zona">Zona waktu pengiriman</span>
      <div class="bungkus-pilih">
        <button type="button" class="pemicu" id="btn-zona" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="lbl-zona teks-zona">
          <span class="teks-pilih" id="teks-zona">WIB — Jakarta (UTC+7)</span>
          <svg class="panah" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 7.5L10 12.5L15 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <ul class="daftar" role="listbox" tabindex="-1" aria-labelledby="lbl-zona">
          <li class="opsi" role="option" data-nilai="wib" aria-selected="true">
            <span class="opsi-nama">WIB — Jakarta (UTC+7)</span>
            <svg class="centang" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.5 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </li>
          <li class="opsi" role="option" data-nilai="wita" aria-selected="false">
            <span class="opsi-nama">WITA — Makassar (UTC+8)</span>
            <svg class="centang" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.5 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </li>
          <li class="opsi" role="option" data-nilai="wit" aria-selected="false">
            <span class="opsi-nama">WIT — Jayapura (UTC+9)</span>
            <svg class="centang" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.5 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </li>
          <li class="opsi" role="option" data-nilai="sg" aria-selected="false">
            <span class="opsi-nama">SGT — Singapura (UTC+8)</span>
            <svg class="centang" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.5 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </li>
          <li class="opsi" role="option" data-nilai="utc" aria-selected="false">
            <span class="opsi-nama">UTC — Waktu Universal (UTC+0)</span>
            <svg class="centang" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.5 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </li>
        </ul>
      </div>
      <p class="bantuan">Gunakan tombol panah, Enter, atau Escape untuk memilih.</p>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: radial-gradient(circle at 15% 15%, #fbf9f4 0%, #ede9df 100%);
  color: #17261f;
  display: grid;
  place-items: start center;
  padding: clamp(14px, 5cqh, 36px) clamp(12px, 4cqw, 28px);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
}
.kartu {
  width: min(100%, clamp(300px, 68cqw, 440px));
  background: #ffffff;
  border: 1px solid #d8d3c8;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 4cqmin, 28px);
  box-shadow: 0 clamp(8px, 2cqmin, 18px) clamp(20px, 4cqmin, 36px) rgba(23, 38, 31, 0.08);
  box-sizing: border-box;
}
.subjudul {
  margin: 0 0 clamp(2px, 0.8cqmin, 6px);
  font-size: clamp(11px, 1.8cqmin, 12px);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1d6b4c;
}
.judul {
  margin: 0 0 clamp(12px, 2.6cqmin, 20px);
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.label {
  display: block;
  margin-bottom: clamp(6px, 1.2cqmin, 8px);
  font-size: clamp(13px, 2cqmin, 14px);
  font-weight: 600;
  color: #2c3e35;
}
.bungkus-pilih {
  position: relative;
}
.pemicu {
  width: 100%;
  min-height: clamp(44px, 6.5cqmin, 48px);
  padding: clamp(8px, 1.4cqmin, 12px) clamp(12px, 2cqmin, 16px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #c9c3b6;
  background: #fcfbf8;
  color: #17261f;
  font: inherit;
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 1.4cqmin, 12px);
  cursor: pointer;
  text-align: left;
  transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
}
.pemicu:hover {
  border-color: #1d6b4c;
  background: #ffffff;
}
.pemicu:focus-visible {
  outline: 2.5px solid #1d6b4c;
  outline-offset: 2px;
}
.panah {
  width: clamp(18px, 2.6cqmin, 20px);
  height: clamp(18px, 2.6cqmin, 20px);
  flex-shrink: 0;
  color: #465950;
  transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.pemicu[aria-expanded="true"] {
  border-color: #1d6b4c;
  background: #ffffff;
}
.pemicu[aria-expanded="true"] .panah {
  transform: rotate(180deg);
}
.daftar {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + clamp(6px, 1cqmin, 8px));
  margin: 0;
  padding: clamp(4px, 0.9cqmin, 6px);
  list-style: none;
  background: #ffffff;
  border: 1px solid #d2cdc0;
  border-radius: clamp(12px, 1.8cqmin, 14px);
  box-shadow: 0 clamp(12px, 2.6cqmin, 22px) clamp(24px, 5cqmin, 40px) rgba(23, 38, 31, 0.14);
  max-height: clamp(150px, 44cqh, 240px);
  overflow-y: auto;
  z-index: 10;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px) scale(0.98);
  transform-origin: top center;
  transition: opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.daftar.terbuka {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}
.daftar:focus-visible {
  outline: 2px solid #1d6b4c;
  outline-offset: 2px;
}
.opsi {
  min-height: clamp(40px, 5.8cqmin, 44px);
  padding: clamp(6px, 1.2cqmin, 10px) clamp(10px, 1.8cqmin, 12px);
  border-radius: clamp(8px, 1.2cqmin, 10px);
  font-size: clamp(13px, 2cqmin, 14px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 1.2cqmin, 10px);
  cursor: pointer;
  color: #17261f;
  transition: background-color 120ms ease;
}
.opsi.aktif,
.opsi:hover {
  background: #e9f3ee;
}
.opsi[aria-selected="true"] {
  font-weight: 600;
  color: #135239;
}
.centang {
  width: clamp(16px, 2.2cqmin, 18px);
  height: clamp(16px, 2.2cqmin, 18px);
  color: #1d6b4c;
  opacity: 0;
  transform: scale(0.7);
  transition: opacity 140ms ease, transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.opsi[aria-selected="true"] .centang {
  opacity: 1;
  transform: scale(1);
}
.bantuan {
  margin: clamp(8px, 1.6cqmin, 12px) 0 0;
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #506158;
}
@media (prefers-reduced-motion: reduce) {
  .pemicu, .panah, .daftar, .opsi, .centang {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const teks = akar.querySelector('#teks-zona');
const daftar = akar.querySelector('.daftar');
const opsi = Array.from(akar.querySelectorAll('.opsi'));
let terbuka = false;
let indeksAktif = 0;

function sorot(i) {
  indeksAktif = (i + opsi.length) % opsi.length;
  opsi.forEach(function(el, idx) {
    el.classList.toggle('aktif', idx === indeksAktif);
  });
  opsi[indeksAktif].scrollIntoView({ block: 'nearest' });
}

function buka() {
  terbuka = true;
  pemicu.setAttribute('aria-expanded', 'true');
  daftar.classList.add('terbuka');
  const terpilih = opsi.findIndex(function(el) { return el.getAttribute('aria-selected') === 'true'; });
  sorot(terpilih >= 0 ? terpilih : 0);
  daftar.focus();
}

function tutup(kembalikanFokus) {
  if (!terbuka) return;
  terbuka = false;
  pemicu.setAttribute('aria-expanded', 'false');
  daftar.classList.remove('terbuka');
  if (kembalikanFokus) pemicu.focus();
}

function pilih(idx) {
  opsi.forEach(function(el, i) {
    el.setAttribute('aria-selected', i === idx ? 'true' : 'false');
  });
  teks.textContent = opsi[idx].querySelector('.opsi-nama').textContent;
  tutup(true);
}

pemicu.addEventListener('click', function() {
  if (terbuka) tutup(true);
  else buka();
});

pemicu.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    buka();
  }
});

daftar.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    sorot(indeksAktif + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    sorot(indeksAktif - 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    sorot(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    sorot(opsi.length - 1);
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    pilih(indeksAktif);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    tutup(true);
  }
});

opsi.forEach(function(el, idx) {
  el.addEventListener('pointerenter', function() { sorot(idx); });
  el.addEventListener('click', function() { pilih(idx); });
});

layar.addEventListener('pointerdown', function(e) {
  if (terbuka && !akar.querySelector('.bungkus-pilih').contains(e.target)) {
    tutup(false);
  }
});`
  },
  {
    nama: "Combobox Pencarian Cepat",
    kategori: "Form",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai ketika daftar opsi cukup panjang sehingga pengguna lebih cepat mengetik kata kunci daripada menggulir.",
    butuh: [
      "Dataset opsi berisi nama utama dan kata kunci tambahan (misalnya provinsi atau kode kota) minimal 8-50 item",
      "Strategi pencocokan huruf kecil tanpa peka kapital serta pesan kosong yang jelas",
      "Ikon kaca pembesar dan tombol hapus SVG inline berukuran 16-20px",
      "Dukungan ARIA combobox dan aria-activedescendant pada browser modern"
    ],
    prompt: "Buat komponen combobox dengan pencarian langsung untuk memilih kota tujuan pengiriman. Struktur mencakup label, input teks ber-role combobox, tombol hapus 40px, dan daftar saran mengambang berposisi absolut berisi delapan kota beserta provinsi. Saat input fokus atau diketik, daftar tersaring seketika dan muncul dengan pergeseran 5px serta opasitas 0 ke 1 selama 160ms ease-out. Dukung panah atas-bawah untuk menyorot hasil terlihat, Enter untuk memilih, dan Escape untuk menutup daftar. Di layar HP, input dan tiap saran memiliki tinggi sentuh minimal 44px agar nyaman diketuk. Hormati prefers-reduced-motion dengan mematikan transisi, dan tampilkan panel langsung tanpa efek gerak bila fitur animasi modern tidak didukung.",
    html: `<div class="layar">
  <div class="panel">
    <p class="etiket">Pengiriman Antar Kota</p>
    <h2 class="judul">Pilih Kota Tujuan</h2>
    <label class="label" for="cari-kota">Cari nama kota atau provinsi</label>
    <div class="kotak-combo">
      <svg class="ikon-cari" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <path d="M13.5 13.5L17 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      <input id="cari-kota" class="masukan" type="text" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="daftar-kota" placeholder="Ketik misal Bandung atau Bali">
      <button type="button" class="hapus" aria-label="Hapus pencarian" hidden>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6L14 14M14 6L6 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <ul id="daftar-kota" class="saran" role="listbox">
        <li class="item" id="k-0" role="option" data-kota="Bandung" data-wilayah="Jawa Barat" aria-selected="false">
          <span class="kota">Bandung</span><span class="wilayah">Jawa Barat</span>
        </li>
        <li class="item" id="k-1" role="option" data-kota="Yogyakarta" data-wilayah="DI Yogyakarta" aria-selected="false">
          <span class="kota">Yogyakarta</span><span class="wilayah">DI Yogyakarta</span>
        </li>
        <li class="item" id="k-2" role="option" data-kota="Surabaya" data-wilayah="Jawa Timur" aria-selected="false">
          <span class="kota">Surabaya</span><span class="wilayah">Jawa Timur</span>
        </li>
        <li class="item" id="k-3" role="option" data-kota="Semarang" data-wilayah="Jawa Tengah" aria-selected="false">
          <span class="kota">Semarang</span><span class="wilayah">Jawa Tengah</span>
        </li>
        <li class="item" id="k-4" role="option" data-kota="Denpasar" data-wilayah="Bali" aria-selected="false">
          <span class="kota">Denpasar</span><span class="wilayah">Bali</span>
        </li>
        <li class="item" id="k-5" role="option" data-kota="Makassar" data-wilayah="Sulawesi Selatan" aria-selected="false">
          <span class="kota">Makassar</span><span class="wilayah">Sulawesi Selatan</span>
        </li>
        <li class="item" id="k-6" role="option" data-kota="Medan" data-wilayah="Sumatera Utara" aria-selected="false">
          <span class="kota">Medan</span><span class="wilayah">Sumatera Utara</span>
        </li>
        <li class="item" id="k-7" role="option" data-kota="Balikpapan" data-wilayah="Kalimantan Timur" aria-selected="false">
          <span class="kota">Balikpapan</span><span class="wilayah">Kalimantan Timur</span>
        </li>
        <li class="kosong" hidden>Kota tidak ditemukan</li>
      </ul>
    </div>
    <p class="status" aria-live="polite">Belum ada kota dipilih.</p>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(150deg, #eef2f8 0%, #dfe7f2 100%);
  color: #111c2d;
  display: grid;
  place-items: start center;
  padding: clamp(14px, 5cqh, 36px) clamp(12px, 4cqw, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.panel {
  width: min(100%, clamp(300px, 70cqw, 450px));
  background: #ffffff;
  border: 1px solid #cfd9e8;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 4cqmin, 28px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 20px) clamp(24px, 5cqmin, 40px) rgba(17, 28, 45, 0.09);
  box-sizing: border-box;
}
.etiket {
  margin: 0 0 clamp(2px, 0.6cqmin, 6px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2355c4;
}
.judul {
  margin: 0 0 clamp(12px, 2.4cqmin, 18px);
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.label {
  display: block;
  margin-bottom: clamp(6px, 1.2cqmin, 8px);
  font-size: clamp(13px, 2cqmin, 14px);
  font-weight: 600;
  color: #2c3a52;
}
.kotak-combo {
  position: relative;
  display: flex;
  align-items: center;
}
.ikon-cari {
  position: absolute;
  left: clamp(12px, 2cqmin, 14px);
  width: clamp(18px, 2.5cqmin, 20px);
  height: clamp(18px, 2.5cqmin, 20px);
  color: #53647f;
  pointer-events: none;
}
.masukan {
  width: 100%;
  min-height: clamp(44px, 6.5cqmin, 48px);
  padding: clamp(8px, 1.4cqmin, 10px) clamp(44px, 6.5cqmin, 48px) clamp(8px, 1.4cqmin, 10px) clamp(38px, 5.5cqmin, 42px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #c3d0e3;
  background: #f8fafd;
  color: #111c2d;
  font: inherit;
  font-size: clamp(14px, 2.1cqmin, 15px);
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.masukan:focus-visible {
  outline: 2.5px solid #2355c4;
  outline-offset: 2px;
  border-color: #2355c4;
  background: #ffffff;
}
.hapus {
  position: absolute;
  right: clamp(2px, 0.5cqmin, 4px);
  width: clamp(40px, 5.8cqmin, 44px);
  height: clamp(40px, 5.8cqmin, 44px);
  border: none;
  background: transparent;
  color: #4b5d78;
  border-radius: clamp(8px, 1.4cqmin, 10px);
  display: grid;
  place-items: center;
  cursor: pointer;
}
.hapus[hidden] {
  display: none;
}
.hapus svg {
  width: clamp(16px, 2.3cqmin, 18px);
  height: clamp(16px, 2.3cqmin, 18px);
}
.hapus:hover {
  background: #e8effa;
  color: #111c2d;
}
.hapus:focus-visible {
  outline: 2px solid #2355c4;
}
.saran {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + clamp(6px, 1cqmin, 8px));
  margin: 0;
  padding: clamp(4px, 0.9cqmin, 6px);
  list-style: none;
  background: #ffffff;
  border: 1px solid #c8d5e8;
  border-radius: clamp(12px, 1.8cqmin, 14px);
  box-shadow: 0 clamp(12px, 2.8cqmin, 24px) clamp(24px, 5cqmin, 40px) rgba(17, 28, 45, 0.16);
  max-height: clamp(145px, 42cqh, 230px);
  overflow-y: auto;
  z-index: 12;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-5px) scale(0.985);
  transform-origin: top center;
  transition: opacity 160ms ease-out, transform 160ms ease-out;
}
.saran.terbuka {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}
.item {
  min-height: clamp(42px, 6cqmin, 44px);
  padding: clamp(6px, 1.2cqmin, 9px) clamp(10px, 1.8cqmin, 12px);
  border-radius: clamp(8px, 1.2cqmin, 10px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 1.4cqmin, 12px);
  cursor: pointer;
  transition: background-color 120ms ease;
}
.item[hidden] {
  display: none;
}
.item.aktif,
.item:hover {
  background: #eaf1ff;
}
.item[aria-selected="true"] .kota {
  color: #1a44a8;
  font-weight: 700;
}
.kota {
  font-size: clamp(14px, 2cqmin, 15px);
  font-weight: 500;
}
.wilayah {
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #51637e;
}
.kosong {
  padding: clamp(12px, 2cqmin, 16px);
  text-align: center;
  font-size: clamp(13px, 1.9cqmin, 14px);
  color: #51637e;
}
.status {
  margin: clamp(10px, 1.8cqmin, 14px) 0 0;
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #364a66;
}
@media (prefers-reduced-motion: reduce) {
  .masukan, .saran, .item {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const masukan = akar.querySelector('.masukan');
const hapus = akar.querySelector('.hapus');
const saran = akar.querySelector('.saran');
const semuaItem = Array.from(akar.querySelectorAll('.item'));
const kosong = akar.querySelector('.kosong');
const status = akar.querySelector('.status');
let terbuka = false;
let terlihat = semuaItem.slice();
let indeks = -1;

function sorot(i) {
  semuaItem.forEach(function(el) { el.classList.remove('aktif'); });
  if (!terlihat.length) {
    indeks = -1;
    masukan.removeAttribute('aria-activedescendant');
    return;
  }
  indeks = (i + terlihat.length) % terlihat.length;
  terlihat[indeks].classList.add('aktif');
  masukan.setAttribute('aria-activedescendant', terlihat[indeks].id);
  terlihat[indeks].scrollIntoView({ block: 'nearest' });
}

function saring() {
  const q = masukan.value.trim().toLowerCase();
  hapus.hidden = q.length === 0;
  terlihat = [];
  semuaItem.forEach(function(el) {
    const cocok = (el.dataset.kota + ' ' + el.dataset.wilayah).toLowerCase().indexOf(q) !== -1;
    el.hidden = !cocok;
    if (cocok) terlihat.push(el);
  });
  kosong.hidden = terlihat.length > 0;
  sorot(terlihat.length ? 0 : -1);
}

function buka() {
  saring();
  terbuka = true;
  masukan.setAttribute('aria-expanded', 'true');
  saran.classList.add('terbuka');
}

function tutup() {
  terbuka = false;
  masukan.setAttribute('aria-expanded', 'false');
  saran.classList.remove('terbuka');
  masukan.removeAttribute('aria-activedescendant');
}

function pilih(el) {
  semuaItem.forEach(function(it) { it.setAttribute('aria-selected', it === el ? 'true' : 'false'); });
  masukan.value = el.dataset.kota;
  hapus.hidden = false;
  status.textContent = 'Tujuan terpilih: ' + el.dataset.kota + ', ' + el.dataset.wilayah + '.';
  tutup();
}

masukan.addEventListener('focus', buka);
masukan.addEventListener('input', function() {
  if (!terbuka) buka();
  else saring();
});

masukan.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (!terbuka) buka();
    else sorot(indeks + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (!terbuka) buka();
    else sorot(indeks - 1);
  } else if (e.key === 'Enter' && terbuka && indeks >= 0 && terlihat[indeks]) {
    e.preventDefault();
    pilih(terlihat[indeks]);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    tutup();
  }
});

semuaItem.forEach(function(el) {
  el.addEventListener('pointerdown', function(e) { e.preventDefault(); });
  el.addEventListener('click', function() { pilih(el); });
});

hapus.addEventListener('click', function() {
  masukan.value = '';
  semuaItem.forEach(function(it) { it.setAttribute('aria-selected', 'false'); });
  status.textContent = 'Belum ada kota dipilih.';
  masukan.focus();
  buka();
});

layar.addEventListener('pointerdown', function(e) {
  if (terbuka && !akar.querySelector('.kotak-combo').contains(e.target)) {
    tutup();
  }
});`
  },
  {
    nama: "Checkbox Status Sebagian",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk daftar pilihan bertingkat yang butuh tombol pilih semua dengan indikator sebagian terpilih.",
    butuh: [
      "Struktur kelompok induk dan 3-8 item anak yang jelas hubungannya",
      "Ikon centang dan garis datar SVG inline untuk membedakan status penuh dan sebagian",
      "Atribut indeterminate di JavaScript serta aria-checked mixed untuk pembaca layar",
      "Kompatibel penuh di semua browser modern tanpa library tambahan"
    ],
    prompt: "Buat komponen checkbox bertingkat dengan status sebagian untuk pengaturan izin akses tim. Struktur terdiri dari checkbox induk pilih semua dan empat checkbox anak di dalam kartu hangat beraksen terakota, dilengkapi lencana penghitung jumlah terpilih. Gunakan input checkbox asli yang diberi kotak kustom dengan ikon centang dan garis datar SVG inline. Saat berubah, ikon muncul dengan transisi skala 0.6 ke 1 dalam 160ms cubic-bezier(0.2, 0.9, 0.3, 1.1) dan warna kotak berganti halus. Sinkronkan status indeterminate dan aria-checked mixed antara induk dan anak. Di layar HP, tiap baris berlabel memiliki tinggi minimal 44px. Hormati prefers-reduced-motion dengan mematikan transisi, dan pastikan status centang tetap terbaca tanpa animasi.",
    html: `<div class="layar">
  <div class="kartu">
    <div class="kepala">
      <div>
        <p class="etiket">Peran Editor</p>
        <h2 class="judul">Izin Akses Tim</h2>
      </div>
      <span class="lencana" aria-live="polite">2 dari 4</span>
    </div>
    <label class="baris induk">
      <input type="checkbox" class="cek-induk" aria-checked="mixed">
      <span class="kotak" aria-hidden="true">
        <svg class="ikon-centang" viewBox="0 0 18 18"><path d="M4 9.5L7.4 12.8L14 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <svg class="ikon-garis" viewBox="0 0 18 18"><path d="M4.5 9H13.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
      </span>
      <span class="teks-utama">Pilih semua izin</span>
    </label>
    <div class="anak-grup" role="group" aria-label="Daftar izin anak">
      <label class="baris">
        <input type="checkbox" class="cek-anak" checked>
        <span class="kotak" aria-hidden="true">
          <svg class="ikon-centang" viewBox="0 0 18 18"><path d="M4 9.5L7.4 12.8L14 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="teks">Baca dokumen proyek</span>
      </label>
      <label class="baris">
        <input type="checkbox" class="cek-anak" checked>
        <span class="kotak" aria-hidden="true">
          <svg class="ikon-centang" viewBox="0 0 18 18"><path d="M4 9.5L7.4 12.8L14 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="teks">Sunting draf tulisan</span>
      </label>
      <label class="baris">
        <input type="checkbox" class="cek-anak">
        <span class="kotak" aria-hidden="true">
          <svg class="ikon-centang" viewBox="0 0 18 18"><path d="M4 9.5L7.4 12.8L14 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="teks">Terbitkan halaman baru</span>
      </label>
      <label class="baris">
        <input type="checkbox" class="cek-anak">
        <span class="kotak" aria-hidden="true">
          <svg class="ikon-centang" viewBox="0 0 18 18"><path d="M4 9.5L7.4 12.8L14 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="teks">Kelola anggota ruang</span>
      </label>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(160deg, #f8f4ee 0%, #ede4d8 100%);
  color: #231b15;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 66cqw, 420px));
  background: #ffffff;
  border: 1px solid #dfd5c8;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.6cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(35, 27, 21, 0.08);
  box-sizing: border-box;
}
.kepala {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: clamp(8px, 1.5cqmin, 12px);
  margin-bottom: clamp(10px, 2cqmin, 16px);
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b84a27;
}
.judul {
  margin: 0;
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.lencana {
  padding: clamp(4px, 0.8cqmin, 6px) clamp(10px, 1.8cqmin, 12px);
  border-radius: 999px;
  background: #f9ebe5;
  color: #96391b;
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 700;
  white-space: nowrap;
}
.baris {
  position: relative;
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.8cqmin, 14px);
  min-height: clamp(42px, 6cqmin, 44px);
  padding: clamp(4px, 0.8cqmin, 6px) clamp(8px, 1.4cqmin, 10px);
  border-radius: clamp(8px, 1.4cqmin, 10px);
  cursor: pointer;
  user-select: none;
  transition: background-color 140ms ease;
}
.baris:hover {
  background: #faf5ef;
}
.induk {
  border-bottom: 1px solid #ece4da;
  border-radius: clamp(8px, 1.4cqmin, 10px) clamp(8px, 1.4cqmin, 10px) 0 0;
  margin-bottom: clamp(4px, 0.8cqmin, 6px);
}
.anak-grup {
  padding-left: clamp(14px, 3cqmin, 22px);
  display: grid;
  gap: clamp(2px, 0.4cqmin, 4px);
}
.baris input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
}
.kotak {
  width: clamp(22px, 3.2cqmin, 24px);
  height: clamp(22px, 3.2cqmin, 24px);
  flex-shrink: 0;
  border-radius: clamp(6px, 1cqmin, 7px);
  border: 2px solid #bcae9f;
  background: #ffffff;
  color: #ffffff;
  display: grid;
  place-items: center;
  position: relative;
  transition: background-color 160ms ease, border-color 160ms ease, transform 140ms ease;
}
.kotak svg {
  position: absolute;
  width: clamp(15px, 2.2cqmin, 17px);
  height: clamp(15px, 2.2cqmin, 17px);
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 140ms ease, transform 160ms cubic-bezier(0.2, 0.9, 0.3, 1.1);
}
.baris input:checked + .kotak,
.baris input:indeterminate + .kotak {
  background: #b84a27;
  border-color: #b84a27;
}
.baris input:checked + .kotak .ikon-centang {
  opacity: 1;
  transform: scale(1);
}
.baris input:indeterminate + .kotak .ikon-garis {
  opacity: 1;
  transform: scale(1);
}
.baris input:focus-visible + .kotak {
  outline: 2.5px solid #b84a27;
  outline-offset: 2px;
}
.teks-utama {
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 700;
}
.teks {
  font-size: clamp(13px, 2cqmin, 14px);
  color: #3a2e25;
}
@media (prefers-reduced-motion: reduce) {
  .baris, .kotak, .kotak svg {
    transition: none;
  }
}`,
    js: `const induk = akar.querySelector('.cek-induk');
const anak = Array.from(akar.querySelectorAll('.cek-anak'));
const lencana = akar.querySelector('.lencana');

function perbarui() {
  const jumlah = anak.filter(function(el) { return el.checked; }).length;
  lencana.textContent = jumlah + ' dari ' + anak.length;
  if (jumlah === 0) {
    induk.checked = false;
    induk.indeterminate = false;
    induk.setAttribute('aria-checked', 'false');
  } else if (jumlah === anak.length) {
    induk.checked = true;
    induk.indeterminate = false;
    induk.setAttribute('aria-checked', 'true');
  } else {
    induk.checked = false;
    induk.indeterminate = true;
    induk.setAttribute('aria-checked', 'mixed');
  }
}

induk.addEventListener('change', function() {
  const target = induk.checked;
  anak.forEach(function(el) { el.checked = target; });
  perbarui();
});

anak.forEach(function(el) {
  el.addEventListener('change', perbarui);
});

perbarui();`
  },
  {
    nama: "Radio Kartu Pilihan",
    kategori: "Form",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai saat tiap pilihan tunggal butuh deskripsi dan harga singkat agar mudah dibandingkan sekilas.",
    butuh: [
      "Teks judul singkat (2-4 kata), keterangan 1 baris, dan label harga atau estimasi untuk 2-4 opsi",
      "Grup input radio asli dengan atribut name sama agar navigasi panah keyboard bekerja otomatis",
      "Kontras tinggi antara kartu aktif dan tidak aktif tanpa bergantung pada warna saja"
    ],
    prompt: "Buat komponen radio berbentuk kartu untuk memilih metode pengiriman tanpa JavaScript. Struktur memakai fieldset, legend, dan tiga kartu berlabel yang masing-masing membungkus input radio asli, indikator bulat kustom, judul layanan, estimasi waktu, dan harga. Gunakan palet gelap arang dengan aksen kuning keemasan berkontras tinggi. Saat dipilih, kartu terangkat 2px dengan batas menyala dan titik radio membesar dari skala 0 ke 1 selama 180ms cubic-bezier(0.2, 0.9, 0.3, 1.1). Di layar HP, kartu tersusun vertikal dengan tinggi sentuh minimal 64px. Hormati prefers-reduced-motion dengan meniadakan transisi, dan pastikan status terpilih tetap jelas lewat batas tebal serta indikator titik bila efek gerak tidak aktif.",
    html: `<div class="layar">
  <fieldset class="grup">
    <legend class="judul">Metode Pengiriman</legend>
    <p class="ket">Pilih kecepatan kirim untuk pesanan Anda.</p>
    <div class="daftar-kartu">
      <label class="opsi">
        <input type="radio" name="kirim" value="reguler" checked>
        <span class="kartu">
          <span class="bulat" aria-hidden="true"><span class="titik"></span></span>
          <span class="isi">
            <span class="nama">Reguler Hemat</span>
            <span class="desc">Estimasi tiba 3-4 hari kerja</span>
          </span>
          <span class="harga">Rp18.000</span>
        </span>
      </label>
      <label class="opsi">
        <input type="radio" name="kirim" value="kilat">
        <span class="kartu">
          <span class="bulat" aria-hidden="true"><span class="titik"></span></span>
          <span class="isi">
            <span class="nama">Kilat Besok Tiba</span>
            <span class="desc">Prioritas kurir sebelum pukul 17.00</span>
          </span>
          <span class="harga">Rp35.000</span>
        </span>
      </label>
      <label class="opsi">
        <input type="radio" name="kirim" value="gerai">
        <span class="kartu">
          <span class="bulat" aria-hidden="true"><span class="titik"></span></span>
          <span class="isi">
            <span class="nama">Ambil di Gerai</span>
            <span class="desc">Siap diambil dalam 2 jam</span>
          </span>
          <span class="harga gratis">Gratis</span>
        </span>
      </label>
    </div>
  </fieldset>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: radial-gradient(circle at 80% 10%, #232832 0%, #111419 100%);
  color: #f3f5f8;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.grup {
  width: min(100%, clamp(300px, 72cqw, 460px));
  border: none;
  margin: 0;
  padding: 0;
}
.judul {
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: clamp(4px, 0.8cqmin, 6px);
  padding: 0;
}
.ket {
  margin: 0 0 clamp(12px, 2.4cqmin, 18px);
  font-size: clamp(13px, 1.9cqmin, 14px);
  color: #aeb7c4;
}
.daftar-kartu {
  display: grid;
  gap: clamp(8px, 1.8cqmin, 12px);
}
.opsi {
  position: relative;
  display: block;
  cursor: pointer;
}
.opsi input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
}
.kartu {
  display: flex;
  align-items: center;
  gap: clamp(10px, 2cqmin, 14px);
  min-height: clamp(60px, 9cqmin, 72px);
  padding: clamp(10px, 2cqmin, 16px);
  border-radius: clamp(12px, 2cqmin, 16px);
  border: 1.5px solid #2c3340;
  background: #191d24;
  box-sizing: border-box;
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 160ms ease, background-color 160ms ease, box-shadow 180ms ease;
}
.opsi:hover .kartu {
  border-color: #4b5568;
  background: #1e232c;
}
.bulat {
  width: clamp(20px, 3cqmin, 22px);
  height: clamp(20px, 3cqmin, 22px);
  border-radius: 50%;
  border: 2px solid #6b768a;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: border-color 160ms ease;
}
.titik {
  width: clamp(10px, 1.5cqmin, 11px);
  height: clamp(10px, 1.5cqmin, 11px);
  border-radius: 50%;
  background: #f0b441;
  transform: scale(0);
  transition: transform 180ms cubic-bezier(0.2, 0.9, 0.3, 1.1);
}
.isi {
  display: grid;
  gap: clamp(2px, 0.4cqmin, 3px);
  flex: 1;
}
.nama {
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 600;
  color: #f3f5f8;
}
.desc {
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #a6b0bf;
}
.harga {
  font-size: clamp(13px, 2cqmin, 15px);
  font-weight: 700;
  color: #f3f5f8;
  white-space: nowrap;
}
.gratis {
  color: #6ee7b7;
}
.opsi input:checked + .kartu {
  border-color: #f0b441;
  background: #22262f;
  transform: translateY(-2px);
  box-shadow: 0 clamp(8px, 1.8cqmin, 14px) clamp(18px, 3.6cqmin, 28px) rgba(0, 0, 0, 0.32);
}
.opsi input:checked + .kartu .bulat {
  border-color: #f0b441;
}
.opsi input:checked + .kartu .titik {
  transform: scale(1);
}
.opsi input:focus-visible + .kartu {
  outline: 2.5px solid #f0b441;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .kartu, .bulat, .titik {
    transition: none;
  }
}`
  },
  {
    nama: "Sakelar Geser Halus",
    kategori: "Form",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk pengaturan nyala-mati yang langsung berlaku tanpa tombol simpan terpisah.",
    butuh: [
      "Label singkat yang menjelaskan status saat aktif (hindari kalimat negatif agar tidak membingungkan)",
      "Input checkbox asli dengan role switch agar mendukung keyboard Spasi dan pembaca layar",
      "Tidak membutuhkan JavaScript maupun aset eksternal"
    ],
    prompt: "Buat komponen sakelar geser murni HTML dan CSS untuk preferensi notifikasi berisi tiga baris pengaturan. Setiap baris berupa label fleksibel dengan judul, keterangan singkat, dan input checkbox ber-role switch yang ditata sebagai jalur kapsul. Saat aktif, tombol bulat bergeser 22px ke kanan memakai transform translateX selama 220ms cubic-bezier(0.3, 1.15, 0.4, 1) sambil latar berubah dari abu-abu sejuk ke hijau teal berkontras tinggi. Di layar HP, seluruh baris dapat diketuk dengan tinggi minimal 52px dan fokus keyboard terlihat jelas. Hormati prefers-reduced-motion dengan mematikan transisi, serta pastikan posisi tombol tetap berubah seketika jika animasi tidak didukung.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="etiket">Preferensi Akun</p>
    <h2 class="judul">Pengaturan Notifikasi</h2>
    <div class="daftar">
      <label class="baris">
        <span class="info">
          <span class="nama">Ringkasan Harian</span>
          <span class="ket">Kirim laporan aktivitas setiap pukul 08.00</span>
        </span>
        <input type="checkbox" role="switch" class="sakelar" checked>
      </label>
      <label class="baris">
        <span class="info">
          <span class="nama">Peringatan Keamanan</span>
          <span class="ket">Beri tahu bila ada masuk dari perangkat baru</span>
        </span>
        <input type="checkbox" role="switch" class="sakelar" checked>
      </label>
      <label class="baris">
        <span class="info">
          <span class="nama">Mode Senyap Malam</span>
          <span class="ket">Tunda suara notifikasi pukul 22.00 hingga 06.00</span>
        </span>
        <input type="checkbox" role="switch" class="sakelar">
      </label>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(145deg, #eff6f4 0%, #dfece8 100%);
  color: #102620;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 70cqw, 440px));
  background: #ffffff;
  border: 1px solid #cde0da;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.6cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(16, 38, 32, 0.08);
  box-sizing: border-box;
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0f766e;
}
.judul {
  margin: 0 0 clamp(12px, 2.2cqmin, 18px);
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.daftar {
  display: grid;
  gap: clamp(6px, 1.2cqmin, 10px);
}
.baris {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(12px, 2cqmin, 16px);
  min-height: clamp(52px, 8cqmin, 60px);
  padding: clamp(8px, 1.4cqmin, 10px) clamp(10px, 1.6cqmin, 12px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  cursor: pointer;
  transition: background-color 140ms ease;
}
.baris:hover {
  background: #f3f9f7;
}
.info {
  display: grid;
  gap: clamp(2px, 0.4cqmin, 3px);
}
.nama {
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 600;
  color: #102620;
}
.ket {
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #466159;
}
.sakelar {
  appearance: none;
  margin: 0;
  width: clamp(50px, 7.6cqmin, 54px);
  height: clamp(28px, 4.4cqmin, 30px);
  border-radius: 999px;
  background: #b9cbc5;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 200ms ease;
}
.sakelar::before {
  content: "";
  position: absolute;
  top: clamp(3px, 0.45cqmin, 3px);
  left: clamp(3px, 0.45cqmin, 3px);
  width: clamp(22px, 3.5cqmin, 24px);
  height: clamp(22px, 3.5cqmin, 24px);
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 5px rgba(16, 38, 32, 0.25);
  transform: translateX(0);
  transition: transform 220ms cubic-bezier(0.3, 1.15, 0.4, 1);
}
.sakelar:checked {
  background: #0f766e;
}
.sakelar:checked::before {
  transform: translateX(clamp(22px, 3.2cqmin, 24px));
}
.sakelar:focus-visible {
  outline: 2.5px solid #0f766e;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .baris, .sakelar, .sakelar::before {
    transition: none;
  }
}`
  },
  {
    nama: "Slider Rentang Dua Ujung",
    kategori: "Form",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai untuk menyaring rentang nilai seperti harga, durasi, atau tahun dengan batas bawah dan atas sekaligus.",
    butuh: [
      "Nilai batas minimum, maksimum, dan langkah kelipatan yang masuk akal untuk data pengguna",
      "Format tampilan angka (misalnya Rupiah atau satuan lain) yang jelas di atas jalur slider",
      "Pointer Events dengan setPointerCapture dan touch-action none agar seret mulus di layar sentuh",
      "Tombol tambah-kurang sebagai alternatif aksesibel selain seret dan tombol panah"
    ],
    prompt: "Buat slider rentang dua ujung untuk menyaring anggaran bulanan dari Rp100.000 hingga Rp2.000.000 dengan kelipatan Rp50.000. Struktur terdiri dari lencana rentang aktif, jalur latar, bilah isi aktif yang digerakkan dengan transform translateX dan scaleX, dua pegangan ber-role slider dengan area sentuh 40px, serta tombol kurang-tambah untuk batas bawah dan atas. Seret memakai pointer events dengan setPointerCapture dan touch-action none, serta mendukung panah kiri-kanan, Home, dan End. Saat pegangan disentuh atau fokus, skalanya naik ke 1.12 dalam 140ms ease-out. Di layar HP, tombol langkah memudahkan penyesuaian presisi. Hormati prefers-reduced-motion dan jaga nilai selalu terbaca tanpa animasi.",
    html: `<div class="layar">
  <div class="kartu">
    <div class="kepala">
      <div>
        <p class="etiket">Filter Katalog</p>
        <h2 class="judul">Rentang Anggaran</h2>
      </div>
      <output class="hasil" aria-live="polite">Rp400 rb – Rp1.400 rb</output>
    </div>
    <div class="area-slider">
      <div class="jalur">
        <div class="isi-jalur"></div>
      </div>
      <button type="button" class="pegangan pegangan-min" role="slider" aria-label="Batas minimum" aria-valuemin="100" aria-valuemax="2000" aria-valuenow="400" aria-valuetext="Rp400 ribu">
        <span class="bulatan"></span>
      </button>
      <button type="button" class="pegangan pegangan-maks" role="slider" aria-label="Batas maksimum" aria-valuemin="100" aria-valuemax="2000" aria-valuenow="1400" aria-valuetext="Rp1.400 ribu">
        <span class="bulatan"></span>
      </button>
    </div>
    <div class="skala">
      <span>Rp100 rb</span>
      <span>Rp1.050 rb</span>
      <span>Rp2.000 rb</span>
    </div>
    <div class="kontrol">
      <div class="grup-btn">
        <span class="lbl-kecil">Minimum</span>
        <div class="pasangan">
          <button type="button" class="btn-step" data-target="min" data-arah="-1" aria-label="Kurangi minimum">−</button>
          <button type="button" class="btn-step" data-target="min" data-arah="1" aria-label="Tambah minimum">+</button>
        </div>
      </div>
      <div class="grup-btn">
        <span class="lbl-kecil">Maksimum</span>
        <div class="pasangan">
          <button type="button" class="btn-step" data-target="maks" data-arah="-1" aria-label="Kurangi maksimum">−</button>
          <button type="button" class="btn-step" data-target="maks" data-arah="1" aria-label="Tambah maksimum">+</button>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #f9f7f3 0%, #eae8f2 100%);
  color: #191d32;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 74cqw, 470px));
  background: #ffffff;
  border: 1px solid #dadce8;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.8cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(25, 29, 50, 0.08);
  box-sizing: border-box;
}
.kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: clamp(8px, 1.5cqmin, 12px);
  margin-bottom: clamp(16px, 3.2cqmin, 24px);
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #3b49df;
}
.judul {
  margin: 0;
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hasil {
  padding: clamp(5px, 1cqmin, 7px) clamp(10px, 1.8cqmin, 12px);
  border-radius: 999px;
  background: #eef0ff;
  color: #2935b8;
  font-size: clamp(12px, 1.9cqmin, 14px);
  font-weight: 700;
}
.area-slider {
  position: relative;
  height: clamp(42px, 6cqmin, 44px);
  display: flex;
  align-items: center;
  touch-action: none;
  margin: 0 clamp(10px, 1.8cqmin, 12px);
}
.jalur {
  position: relative;
  width: 100%;
  height: clamp(6px, 1cqmin, 8px);
  border-radius: 999px;
  background: #dfe2ee;
  overflow: hidden;
}
.isi-jalur {
  position: absolute;
  inset: 0;
  background: #3b49df;
  transform-origin: left center;
}
.pegangan {
  position: absolute;
  left: 0;
  top: 50%;
  width: clamp(40px, 5.8cqmin, 44px);
  height: clamp(40px, 5.8cqmin, 44px);
  margin-left: calc(clamp(40px, 5.8cqmin, 44px) / -2);
  margin-top: calc(clamp(40px, 5.8cqmin, 44px) / -2);
  border: none;
  background: transparent;
  display: grid;
  place-items: center;
  cursor: grab;
  touch-action: none;
  padding: 0;
}
.pegangan:active {
  cursor: grabbing;
}
.bulatan {
  width: clamp(22px, 3.2cqmin, 24px);
  height: clamp(22px, 3.2cqmin, 24px);
  border-radius: 50%;
  background: #ffffff;
  border: 3px solid #3b49df;
  box-shadow: 0 3px 10px rgba(25, 29, 50, 0.22);
  transition: transform 140ms ease-out, box-shadow 140ms ease-out;
}
.pegangan:hover .bulatan,
.pegangan:active .bulatan {
  transform: scale(1.12);
}
.pegangan:focus-visible {
  outline: none;
}
.pegangan:focus-visible .bulatan {
  outline: 3px solid #3b49df;
  outline-offset: 3px;
  transform: scale(1.12);
}
.skala {
  display: flex;
  justify-content: space-between;
  font-size: clamp(11px, 1.7cqmin, 12px);
  color: #5a607a;
  margin-top: clamp(2px, 0.5cqmin, 4px);
}
.kontrol {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: clamp(10px, 2cqmin, 16px);
  margin-top: clamp(14px, 2.6cqmin, 20px);
  padding-top: clamp(12px, 2cqmin, 16px);
  border-top: 1px solid #eceef6;
}
.grup-btn {
  display: grid;
  gap: clamp(6px, 1.2cqmin, 10px);
}
.lbl-kecil {
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 600;
  color: #414763;
}
.pasangan {
  display: flex;
  gap: clamp(4px, 0.8cqmin, 6px);
}
.btn-step {
  width: clamp(40px, 5.5cqmin, 40px);
  height: clamp(40px, 5.5cqmin, 40px);
  border-radius: clamp(8px, 1.4cqmin, 10px);
  border: 1.5px solid #cfd3e4;
  background: #f7f8fc;
  color: #191d32;
  font: inherit;
  font-size: clamp(16px, 2.6cqmin, 18px);
  font-weight: 700;
  cursor: pointer;
  display: grid;
  place-items: center;
}
.btn-step:hover {
  border-color: #3b49df;
  background: #eef0ff;
}
.btn-step:focus-visible {
  outline: 2.5px solid #3b49df;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .bulatan {
    transition: none;
  }
}`,
    js: `const area = akar.querySelector('.area-slider');
const isi = akar.querySelector('.isi-jalur');
const pMin = akar.querySelector('.pegangan-min');
const pMaks = akar.querySelector('.pegangan-maks');
const hasil = akar.querySelector('.hasil');
const tombolStep = Array.from(akar.querySelectorAll('.btn-step'));
const batasMin = 100;
const batasMaks = 2000;
const langkah = 50;
let nilaiMin = 400;
let nilaiMaks = 1400;

function formatRp(n) {
  return 'Rp' + n.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + ' rb';
}

function render() {
  const r = batasMaks - batasMin;
  const fMin = (nilaiMin - batasMin) / r;
  const fMaks = (nilaiMaks - batasMin) / r;
  const lebar = area.clientWidth || 1;
  pMin.style.transform = 'translateX(' + (fMin * lebar) + 'px)';
  pMaks.style.transform = 'translateX(' + (fMaks * lebar) + 'px)';
  isi.style.transform = 'translateX(' + (fMin * 100) + '%) scaleX(' + (fMaks - fMin) + ')';
  pMin.setAttribute('aria-valuenow', String(nilaiMin));
  pMin.setAttribute('aria-valuetext', formatRp(nilaiMin));
  pMaks.setAttribute('aria-valuenow', String(nilaiMaks));
  pMaks.setAttribute('aria-valuetext', formatRp(nilaiMaks));
  hasil.textContent = formatRp(nilaiMin) + ' – ' + formatRp(nilaiMaks);
}

function atur(jenis, baru) {
  const dibulatkan = Math.round(baru / langkah) * langkah;
  if (jenis === 'min') {
    nilaiMin = Math.max(batasMin, Math.min(dibulatkan, nilaiMaks - langkah));
  } else {
    nilaiMaks = Math.min(batasMaks, Math.max(dibulatkan, nilaiMin + langkah));
  }
  render();
}

function pasangSeret(el, jenis) {
  let aktif = false;
  el.addEventListener('pointerdown', function(e) {
    aktif = true;
    el.setPointerCapture(e.pointerId);
    el.focus();
  });
  el.addEventListener('pointermove', function(e) {
    if (!aktif) return;
    const rect = area.getBoundingClientRect();
    const rasio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    atur(jenis, batasMin + rasio * (batasMaks - batasMin));
  });
  el.addEventListener('pointerup', function() { aktif = false; });
  el.addEventListener('pointercancel', function() { aktif = false; });
  el.addEventListener('keydown', function(e) {
    const sekarang = jenis === 'min' ? nilaiMin : nilaiMaks;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); atur(jenis, sekarang + langkah); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); atur(jenis, sekarang - langkah); }
    else if (e.key === 'Home') { e.preventDefault(); atur(jenis, batasMin); }
    else if (e.key === 'End') { e.preventDefault(); atur(jenis, batasMaks); }
  });
}

pasangSeret(pMin, 'min');
pasangSeret(pMaks, 'maks');

tombolStep.forEach(function(btn) {
  btn.addEventListener('click', function() {
    const jenis = btn.dataset.target;
    const arah = Number(btn.dataset.arah);
    atur(jenis, (jenis === 'min' ? nilaiMin : nilaiMaks) + arah * langkah);
  });
});

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(render).observe(area);
}
render();`
  },
  {
    nama: "Unggah File Seret Lepas",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada formulir lampiran dokumen atau gambar agar pengguna bisa menyeret file atau memilih langsung.",
    butuh: [
      "Aturan tipe file yang diterima (misal PDF, PNG, JPG) dan batas ukuran maksimum yang jelas",
      "Input file asli di balik tombol pilih agar tetap bisa diakses lewat keyboard dan perangkat sentuh",
      "Ikon awan unggah dan tombol hapus SVG inline berukuran 20-28px",
      "Validasi ukuran dan ekstensi di sisi klien sebelum dikirim ke server"
    ],
    prompt: "Buat komponen unggah file dengan area seret lepas untuk melampirkan dokumen proposal. Struktur terdiri dari zona berbingkai putus-putus, ikon unggah SVG inline, tombol pilih file 44px terhubung ke input file asli, tombol tambah contoh file untuk pengujian cepat, dan daftar file terpilih dengan tombol hapus 40px. Saat file diseret ke atas zona, bingkai berubah biru cerah dan zona membesar ke skala 1.015 selama 160ms ease-out. Item baru muncul dengan transisi opasitas dan geser 6px. Di layar HP, tombol pilih file tetap utama karena seret file jarang dipakai. Hormati prefers-reduced-motion dengan mematikan transisi dan pastikan daftar tetap jelas tanpa animasi.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="etiket">Lampiran Proposal</p>
    <h2 class="judul">Unggah Dokumen</h2>
    <div class="zona" tabindex="0" role="region" aria-label="Area seret lepas file">
      <input type="file" class="asli" multiple accept=".pdf,.png,.jpg,.jpeg">
      <div class="ikon-bulat" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 16V6M12 6L8 10M12 6L16 10M5 17.5C5 18.9 6.1 20 7.5 20H16.5C17.9 20 19 18.9 19 17.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <p class="petunjuk">Seret file ke sini atau pilih dari perangkat</p>
      <p class="aturan">PDF, PNG, atau JPG maksimal 5 MB per file</p>
      <div class="aksi">
        <button type="button" class="btn-pilih">Pilih File</button>
        <button type="button" class="btn-contoh">Coba Contoh File</button>
      </div>
    </div>
    <p class="pesan" aria-live="polite"></p>
    <ul class="daftar-file" aria-label="Daftar file terunggah"></ul>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #f3f6fb 0%, #e4ecf8 100%);
  color: #162032;
  display: grid;
  place-items: start center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 74cqw, 470px));
  background: #ffffff;
  border: 1px solid #d3deef;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.6cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(22, 32, 50, 0.08);
  box-sizing: border-box;
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1d63dc;
}
.judul {
  margin: 0 0 clamp(12px, 2.2cqmin, 16px);
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.zona {
  position: relative;
  border: 2px dashed #b9cae4;
  border-radius: clamp(12px, 2cqmin, 16px);
  background: #f8fbff;
  padding: clamp(14px, 3cqmin, 22px) clamp(12px, 2.4cqmin, 18px);
  text-align: center;
  transition: transform 160ms ease-out, border-color 160ms ease, background-color 160ms ease;
}
.zona.seret {
  border-color: #1d63dc;
  background: #ebf3ff;
  transform: scale(1.015);
}
.zona:focus-visible {
  outline: 2.5px solid #1d63dc;
  outline-offset: 2px;
}
.asli {
  display: none;
}
.ikon-bulat {
  width: clamp(42px, 6.4cqmin, 48px);
  height: clamp(42px, 6.4cqmin, 48px);
  margin: 0 auto clamp(8px, 1.4cqmin, 10px);
  border-radius: 50%;
  background: #e2edff;
  color: #1d63dc;
  display: grid;
  place-items: center;
}
.ikon-bulat svg {
  width: clamp(22px, 3.2cqmin, 24px);
  height: clamp(22px, 3.2cqmin, 24px);
}
.petunjuk {
  margin: 0 0 clamp(2px, 0.6cqmin, 4px);
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 600;
}
.aturan {
  margin: 0 0 clamp(12px, 2.2cqmin, 16px);
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #4f607d;
}
.aksi {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: clamp(8px, 1.4cqmin, 10px);
}
.btn-pilih,
.btn-contoh {
  min-height: clamp(40px, 5.8cqmin, 44px);
  padding: 0 clamp(14px, 2.4cqmin, 18px);
  border-radius: clamp(9px, 1.5cqmin, 11px);
  font: inherit;
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
  cursor: pointer;
  transition: transform 140ms ease, background-color 140ms ease;
}
.btn-pilih {
  border: none;
  background: #1d63dc;
  color: #ffffff;
}
.btn-pilih:hover {
  background: #1752ba;
}
.btn-contoh {
  border: 1.5px solid #c3d2e9;
  background: #ffffff;
  color: #162032;
}
.btn-contoh:hover {
  background: #eef4fd;
}
.btn-pilih:focus-visible,
.btn-contoh:focus-visible {
  outline: 2.5px solid #1d63dc;
  outline-offset: 2px;
}
.pesan {
  margin: clamp(8px, 1.4cqmin, 10px) 0 0;
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #b42318;
  min-height: 1.2em;
}
.daftar-file {
  list-style: none;
  margin: clamp(8px, 1.4cqmin, 10px) 0 0;
  padding: 0;
  display: grid;
  gap: clamp(6px, 1.2cqmin, 8px);
}
.baris-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 1.4cqmin, 10px);
  padding: clamp(6px, 1.2cqmin, 8px) clamp(10px, 1.8cqmin, 12px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  background: #f4f7fc;
  border: 1px solid #d9e3f2;
  animation: masuk 180ms ease-out both;
}
@keyframes masuk {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.meta {
  min-width: 0;
  display: grid;
}
.nama-file {
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ukuran-file {
  font-size: clamp(11px, 1.7cqmin, 12px);
  color: #4f607d;
}
.btn-buang {
  min-width: clamp(40px, 5.5cqmin, 40px);
  min-height: clamp(40px, 5.5cqmin, 40px);
  border: none;
  border-radius: clamp(8px, 1.2cqmin, 10px);
  background: transparent;
  color: #4f607d;
  font: inherit;
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 600;
  cursor: pointer;
  padding: 0 clamp(8px, 1.2cqmin, 10px);
}
.btn-buang:hover {
  background: #fdecec;
  color: #b42318;
}
.btn-buang:focus-visible {
  outline: 2px solid #1d63dc;
}
@media (prefers-reduced-motion: reduce) {
  .zona, .btn-pilih, .btn-contoh {
    transition: none;
  }
  .baris-file {
    animation: none;
  }
}`,
    js: `const zona = akar.querySelector('.zona');
const asli = akar.querySelector('.asli');
const btnPilih = akar.querySelector('.btn-pilih');
const btnContoh = akar.querySelector('.btn-contoh');
const pesan = akar.querySelector('.pesan');
const daftar = akar.querySelector('.daftar-file');
const contohDaftar = [
  { name: 'Proposal-Q3-2026.pdf', size: 1420000 },
  { name: 'Ringkasan-Anggaran.pdf', size: 680000 },
  { name: 'Pratinjau-Desain.png', size: 2150000 }
];
let urutanContoh = 0;
const berkas = [];

function formatUkuran(b) {
  if (b >= 1048576) return (b / 1048576).toFixed(1) + ' MB';
  return Math.max(1, Math.round(b / 1024)) + ' KB';
}

function gambarDaftar() {
  daftar.innerHTML = '';
  berkas.forEach(function(item, idx) {
    const li = document.createElement('li');
    li.className = 'baris-file';
    const meta = document.createElement('div');
    meta.className = 'meta';
    const nm = document.createElement('span');
    nm.className = 'nama-file';
    nm.textContent = item.name;
    const uk = document.createElement('span');
    uk.className = 'ukuran-file';
    uk.textContent = formatUkuran(item.size);
    meta.appendChild(nm);
    meta.appendChild(uk);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-buang';
    btn.textContent = 'Hapus';
    btn.setAttribute('aria-label', 'Hapus ' + item.name);
    btn.addEventListener('click', function() {
      berkas.splice(idx, 1);
      pesan.textContent = '';
      gambarDaftar();
    });
    li.appendChild(meta);
    li.appendChild(btn);
    daftar.appendChild(li);
  });
}

function tambah(list) {
  pesan.textContent = '';
  Array.from(list).forEach(function(f) {
    if (f.size > 5 * 1048576) {
      pesan.textContent = f.name + ' melebihi batas 5 MB.';
      return;
    }
    if (!/\\.(pdf|png|jpe?g)$/i.test(f.name)) {
      pesan.textContent = 'Format ' + f.name + ' tidak didukung.';
      return;
    }
    if (berkas.length >= 4) {
      pesan.textContent = 'Maksimal 4 file dalam satu unggahan.';
      return;
    }
    berkas.push({ name: f.name, size: f.size });
  });
  gambarDaftar();
}

btnPilih.addEventListener('click', function() { asli.click(); });
asli.addEventListener('change', function() {
  if (asli.files.length) tambah(asli.files);
  asli.value = '';
});
btnContoh.addEventListener('click', function() {
  tambah([contohDaftar[urutanContoh % contohDaftar.length]]);
  urutanContoh += 1;
});

zona.addEventListener('dragover', function(e) {
  e.preventDefault();
  zona.classList.add('seret');
});
zona.addEventListener('dragleave', function() {
  zona.classList.remove('seret');
});
zona.addEventListener('drop', function(e) {
  e.preventDefault();
  zona.classList.remove('seret');
  if (e.dataTransfer && e.dataTransfer.files.length) tambah(e.dataTransfer.files);
});`
  },
  {
    nama: "Input Kode OTP Enam Digit",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk verifikasi sekali pakai lewat SMS atau surel agar pengetikan dan tempel kode berjalan mulus.",
    butuh: [
      "Enam input angka terpisah dengan inputmode numeric dan autocomplete one-time-code di kotak pertama",
      "Penanganan paste sekaligus 6 digit agar pengguna tidak perlu mengisi satu per satu",
      "Umpan balik status verifikasi (berhasil atau keliru) lewat wilayah aria-live"
    ],
    prompt: "Buat komponen input kode OTP enam digit untuk verifikasi masuk berlatar biru malam dengan aksen biru langit cerah. Struktur berisi enam kotak input angka berukuran minimal 42px, tombol isi contoh kode 482910, dan tombol verifikasi. Saat digit diketik, fokus berpindah otomatis ke kotak berikutnya dan kotak memantul halus ke skala 1.05 selama 140ms ease-out. Dukung tempel enam angka sekaligus, Backspace untuk mundur, serta panah kiri-kanan. Jika kode belum lengkap saat diverifikasi, barisan kotak bergetar horizontal 6px selama 280ms. Di layar HP, inputmode numeric memunculkan papan angka otomatis. Hormati prefers-reduced-motion dengan mematikan getaran dan transisi, sambil tetap menampilkan pesan status dengan jelas.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="etiket">Keamanan Akun</p>
    <h2 class="judul">Masukkan Kode OTP</h2>
    <p class="ket">Ketik atau tempel 6 digit kode dari pesan Anda.</p>
    <div class="baris-otp" role="group" aria-label="Kode verifikasi enam digit">
      <input class="kotak" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 1">
      <input class="kotak" type="text" inputmode="numeric" maxlength="1" aria-label="Digit 2">
      <input class="kotak" type="text" inputmode="numeric" maxlength="1" aria-label="Digit 3">
      <input class="kotak" type="text" inputmode="numeric" maxlength="1" aria-label="Digit 4">
      <input class="kotak" type="text" inputmode="numeric" maxlength="1" aria-label="Digit 5">
      <input class="kotak" type="text" inputmode="numeric" maxlength="1" aria-label="Digit 6">
    </div>
    <div class="aksi">
      <button type="button" class="btn-utama">Verifikasi</button>
      <button type="button" class="btn-isi">Isi Contoh</button>
    </div>
    <p class="status" aria-live="polite">Kode contoh: 482910</p>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: radial-gradient(circle at 20% 10%, #1c2b48 0%, #0d1526 100%);
  color: #f1f5f9;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 74cqw, 440px));
  background: #162136;
  border: 1px solid #2b3c5c;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.8cqmin, 26px);
  box-shadow: 0 clamp(12px, 2.6cqmin, 22px) clamp(26px, 5cqmin, 42px) rgba(0, 0, 0, 0.35);
  box-sizing: border-box;
  text-align: center;
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #56ccf2;
}
.judul {
  margin: 0 0 clamp(4px, 0.8cqmin, 6px);
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.ket {
  margin: 0 0 clamp(14px, 2.8cqmin, 20px);
  font-size: clamp(13px, 1.9cqmin, 14px);
  color: #a9b9d1;
}
.baris-otp {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: clamp(6px, 1.4cqmin, 10px);
  margin-bottom: clamp(14px, 2.8cqmin, 20px);
}
.baris-otp.getar {
  animation: getar 280ms ease-in-out;
}
@keyframes getar {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-4px); }
}
.kotak {
  width: 100%;
  min-height: clamp(44px, 7.2cqmin, 54px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #35496d;
  background: #0f1829;
  color: #ffffff;
  text-align: center;
  font: inherit;
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  box-sizing: border-box;
  transition: transform 140ms ease-out, border-color 140ms ease, background-color 140ms ease;
}
.kotak:focus-visible {
  outline: 2.5px solid #56ccf2;
  outline-offset: 2px;
  border-color: #56ccf2;
  background: #132038;
  transform: scale(1.05);
}
.kotak.terisi {
  border-color: #56ccf2;
}
.aksi {
  display: flex;
  gap: clamp(8px, 1.4cqmin, 10px);
}
.btn-utama,
.btn-isi {
  min-height: clamp(42px, 6cqmin, 44px);
  border-radius: clamp(10px, 1.5cqmin, 12px);
  font: inherit;
  font-size: clamp(13px, 2cqmin, 14px);
  font-weight: 600;
  cursor: pointer;
  padding: 0 clamp(12px, 2cqmin, 16px);
}
.btn-utama {
  flex: 1;
  border: none;
  background: #56ccf2;
  color: #0b1628;
}
.btn-utama:hover {
  background: #77d8f7;
}
.btn-isi {
  border: 1.5px solid #394e73;
  background: transparent;
  color: #dbe6f5;
}
.btn-isi:hover {
  background: #1e2d48;
}
.btn-utama:focus-visible,
.btn-isi:focus-visible {
  outline: 2.5px solid #56ccf2;
  outline-offset: 2px;
}
.status {
  margin: clamp(10px, 2cqmin, 14px) 0 0;
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #b4c4dc;
  min-height: 1.3em;
}
.status.sukses {
  color: #6ee7b7;
}
.status.galat {
  color: #fca5a5;
}
@media (prefers-reduced-motion: reduce) {
  .kotak { transition: none; }
  .baris-otp.getar { animation: none; }
}`,
    js: `const baris = akar.querySelector('.baris-otp');
const kotak = Array.from(akar.querySelectorAll('.kotak'));
const btnUtama = akar.querySelector('.btn-utama');
const btnIsi = akar.querySelector('.btn-isi');
const status = akar.querySelector('.status');

function segarkan() {
  kotak.forEach(function(el) {
    el.classList.toggle('terisi', el.value.length === 1);
  });
}

function isiDariTeks(teks, mulai) {
  const angka = teks.replace(/\\D/g, '').slice(0, kotak.length - mulai);
  for (let i = 0; i < angka.length; i += 1) {
    kotak[mulai + i].value = angka[i];
  }
  segarkan();
  const fokusKe = Math.min(kotak.length - 1, mulai + angka.length);
  kotak[fokusKe].focus();
}

kotak.forEach(function(el, idx) {
  el.addEventListener('input', function() {
    const bersih = el.value.replace(/\\D/g, '');
    if (bersih.length > 1) {
      isiDariTeks(bersih, idx);
      return;
    }
    el.value = bersih;
    segarkan();
    if (bersih && idx < kotak.length - 1) kotak[idx + 1].focus();
  });

  el.addEventListener('keydown', function(e) {
    if (e.key === 'Backspace' && !el.value && idx > 0) {
      kotak[idx - 1].value = '';
      segarkan();
      kotak[idx - 1].focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      kotak[idx - 1].focus();
    } else if (e.key === 'ArrowRight' && idx < kotak.length - 1) {
      e.preventDefault();
      kotak[idx + 1].focus();
    }
  });

  el.addEventListener('paste', function(e) {
    e.preventDefault();
    const data = (e.clipboardData || window.clipboardData).getData('text');
    isiDariTeks(data, idx);
  });
});

btnIsi.addEventListener('click', function() {
  isiDariTeks('482910', 0);
  status.className = 'status';
  status.textContent = 'Contoh kode terisi. Tekan Verifikasi.';
});

btnUtama.addEventListener('click', function() {
  const kode = kotak.map(function(el) { return el.value; }).join('');
  if (kode.length < 6) {
    status.className = 'status galat';
    status.textContent = 'Lengkapi seluruh 6 digit terlebih dahulu.';
    baris.classList.remove('getar');
    void baris.offsetWidth;
    baris.classList.add('getar');
    return;
  }
  status.className = 'status sukses';
  status.textContent = 'Kode ' + kode + ' berhasil diverifikasi.';
});`
  },
  {
    nama: "Sandi Pengukur Kekuatan",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai saat pendaftaran atau ganti sandi agar pengguna tahu syarat keamanan terpenuhi secara langsung.",
    butuh: [
      "Daftar 4 kriteria sandi yang jelas (panjang minimal, huruf kapital, angka, dan simbol)",
      "Tombol tampil-sembunyikan sandi dengan aria-pressed dan ikon mata SVG inline",
      "Empat warna status berkontras cukup disertai label teks agar tidak mengandalkan warna semata"
    ],
    prompt: "Buat komponen input kata sandi dengan pengukur kekuatan empat tingkat untuk formulir pendaftaran. Struktur terdiri dari input password asli, tombol tampil-sembunyikan 40px dengan ikon mata SVG inline, bilah kekuatan empat segmen yang terisi lewat transform scaleX selama 200ms cubic-bezier(0.2, 0.8, 0.2, 1), label tingkat kekuatan ber-aria-live, dan daftar empat syarat keamanan. Saat syarat terpenuhi, indikator titik menyala dan teks menebal halus. Di layar HP, seluruh kontrol tersusun vertikal tanpa terpotong. Hormati prefers-reduced-motion dengan mematikan transisi skala, dan pastikan label teks kekuatan serta daftar syarat selalu terbaca tanpa animasi.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="etiket">Buat Akun</p>
    <h2 class="judul">Kata Sandi Baru</h2>
    <label class="label" for="sandi">Kata sandi</label>
    <div class="kotak-sandi">
      <input id="sandi" class="masukan" type="password" autocomplete="new-password" placeholder="Ketik kata sandi Anda">
      <button type="button" class="toggle-mata" aria-label="Tampilkan kata sandi" aria-pressed="false">
        <svg class="mata" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.5 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.5 12Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/>
        </svg>
      </button>
    </div>
    <div class="pengukur" data-tingkat="0">
      <div class="segmen"><span class="isi-seg"></span></div>
      <div class="segmen"><span class="isi-seg"></span></div>
      <div class="segmen"><span class="isi-seg"></span></div>
      <div class="segmen"><span class="isi-seg"></span></div>
    </div>
    <p class="tingkat" aria-live="polite">Kekuatan: Belum diisi</p>
    <ul class="syarat">
      <li data-cek="panjang"><span class="titik"></span>Minimal 8 karakter</li>
      <li data-cek="besar"><span class="titik"></span>Mengandung huruf besar</li>
      <li data-cek="angka"><span class="titik"></span>Mengandung angka</li>
      <li data-cek="simbol"><span class="titik"></span>Mengandung simbol (!@#$)</li>
    </ul>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #fbf7f6 0%, #efe6e8 100%);
  color: #241920;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 70cqw, 430px));
  background: #ffffff;
  border: 1px solid #e4d8dc;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.6cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(36, 25, 32, 0.08);
  box-sizing: border-box;
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #9b3556;
}
.judul {
  margin: 0 0 clamp(12px, 2.2cqmin, 16px);
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.label {
  display: block;
  margin-bottom: clamp(6px, 1.2cqmin, 8px);
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
}
.kotak-sandi {
  position: relative;
  display: flex;
  align-items: center;
}
.masukan {
  width: 100%;
  min-height: clamp(44px, 6.5cqmin, 48px);
  padding: clamp(8px, 1.4cqmin, 10px) clamp(46px, 6.8cqmin, 50px) clamp(8px, 1.4cqmin, 10px) clamp(12px, 2cqmin, 14px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #d5c5cb;
  background: #fcfafb;
  color: #241920;
  font: inherit;
  font-size: clamp(14px, 2.1cqmin, 15px);
  box-sizing: border-box;
}
.masukan:focus-visible {
  outline: 2.5px solid #9b3556;
  outline-offset: 2px;
  border-color: #9b3556;
  background: #ffffff;
}
.toggle-mata {
  position: absolute;
  right: clamp(2px, 0.5cqmin, 4px);
  width: clamp(40px, 5.8cqmin, 42px);
  height: clamp(40px, 5.8cqmin, 42px);
  border: none;
  border-radius: clamp(8px, 1.4cqmin, 10px);
  background: transparent;
  color: #5d4954;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.toggle-mata:hover {
  background: #f5ebef;
  color: #241920;
}
.toggle-mata:focus-visible {
  outline: 2px solid #9b3556;
}
.mata {
  width: clamp(20px, 2.8cqmin, 22px);
  height: clamp(20px, 2.8cqmin, 22px);
}
.pengukur {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(5px, 1cqmin, 8px);
  margin-top: clamp(10px, 2cqmin, 14px);
}
.segmen {
  height: clamp(6px, 1cqmin, 8px);
  border-radius: 999px;
  background: #ece3e6;
  overflow: hidden;
}
.isi-seg {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: #c83737;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms ease;
}
.pengukur[data-tingkat="1"] .segmen:nth-child(1) .isi-seg { transform: scaleX(1); background: #c83737; }
.pengukur[data-tingkat="2"] .segmen:nth-child(-n+2) .isi-seg { transform: scaleX(1); background: #c97a16; }
.pengukur[data-tingkat="3"] .segmen:nth-child(-n+3) .isi-seg { transform: scaleX(1); background: #2e7d52; }
.pengukur[data-tingkat="4"] .segmen .isi-seg { transform: scaleX(1); background: #166534; }
.tingkat {
  margin: clamp(6px, 1.2cqmin, 8px) 0 clamp(10px, 2cqmin, 14px);
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 600;
  color: #53404b;
}
.syarat {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  gap: clamp(6px, 1.2cqmin, 8px);
}
.syarat li {
  display: flex;
  align-items: center;
  gap: clamp(6px, 1.2cqmin, 8px);
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #63515b;
  transition: color 150ms ease;
}
.syarat li.penuh {
  color: #166534;
  font-weight: 600;
}
.titik {
  width: clamp(8px, 1.3cqmin, 10px);
  height: clamp(8px, 1.3cqmin, 10px);
  border-radius: 50%;
  background: #d5c5cb;
  flex-shrink: 0;
  transition: background-color 160ms ease, transform 160ms ease;
}
.syarat li.penuh .titik {
  background: #166534;
  transform: scale(1.15);
}
@media (prefers-reduced-motion: reduce) {
  .isi-seg, .syarat li, .titik {
    transition: none;
  }
}`,
    js: `const masukan = akar.querySelector('.masukan');
const toggle = akar.querySelector('.toggle-mata');
const pengukur = akar.querySelector('.pengukur');
const tingkat = akar.querySelector('.tingkat');
const itemSyarat = {
  panjang: akar.querySelector('[data-cek="panjang"]'),
  besar: akar.querySelector('[data-cek="besar"]'),
  angka: akar.querySelector('[data-cek="angka"]'),
  simbol: akar.querySelector('[data-cek="simbol"]')
};
const labelSkor = ['Belum diisi', 'Lemah', 'Cukup', 'Kuat', 'Sangat kuat'];

function nilai() {
  const v = masukan.value;
  const hasil = {
    panjang: v.length >= 8,
    besar: /[A-Z]/.test(v),
    angka: /[0-9]/.test(v),
    simbol: /[^A-Za-z0-9]/.test(v)
  };
  let skor = 0;
  Object.keys(hasil).forEach(function(k) {
    itemSyarat[k].classList.toggle('penuh', hasil[k]);
    if (hasil[k]) skor += 1;
  });
  pengukur.setAttribute('data-tingkat', String(v.length ? Math.max(1, skor) : 0));
  tingkat.textContent = 'Kekuatan: ' + labelSkor[v.length ? Math.max(1, skor) : 0];
}

masukan.addEventListener('input', nilai);

toggle.addEventListener('click', function() {
  const tampil = masukan.type === 'password';
  masukan.type = tampil ? 'text' : 'password';
  toggle.setAttribute('aria-pressed', tampil ? 'true' : 'false');
  toggle.setAttribute('aria-label', tampil ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
});`
  },
  {
    nama: "Pemilih Tanggal Ringkas",
    kategori: "Form",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai untuk penjadwalan acara atau pemesanan yang butuh kalender konsisten di semua sistem operasi.",
    butuh: [
      "Nama bulan dan hari dalam bahasa Indonesia serta aturan hari pertama pekan (Senin)",
      "Format tampilan tanggal yang ramah dibaca pengguna sekaligus nilai ISO di balik layar",
      "Ikon kalender dan panah bulan SVG inline berukuran 18-20px",
      "Navigasi keyboard antar tanggal serta Escape untuk menutup lapisan kalender"
    ],
    prompt: "Buat pemilih tanggal ringkas untuk jadwal kunjungan studio dengan tombol pemicu dan panel kalender mengambang berposisi absolut. Panel awalnya tertutup, lalu saat tombol diklik muncul dengan geser 6px dan skala 0.98 ke 1 selama 180ms cubic-bezier(0.2, 0.8, 0.2, 1). Di dalam panel terdapat navigasi bulan sebelumnya-berikutnya berukuran 40px, tajuk bulan tahun, dan kisi tujuh kolom Senin hingga Minggu dengan tombol tanggal minimal 36-40px. Dukung panah kiri-kanan-atas-bawah untuk berpindah hari, Enter untuk memilih, dan Escape untuk menutup serta mengembalikan fokus ke pemicu. Di layar HP, panel menyesuaikan lebar panggung tanpa terpotong. Hormati prefers-reduced-motion dan tampilkan panel langsung bila animasi tidak didukung.",
    html: `<div class="layar">
  <div class="kartu">
    <p class="etiket">Reservasi Ruang</p>
    <h2 class="judul">Jadwal Kunjungan</h2>
    <span class="label" id="lbl-tgl">Tanggal kunjungan</span>
    <div class="bungkus-tgl">
      <button type="button" class="pemicu" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="lbl-tgl teks-tgl">
        <span id="teks-tgl">14 Mei 2026</span>
        <svg class="ikon-kal" viewBox="0 0 20 20" aria-hidden="true">
          <rect x="3" y="4.5" width="14" height="12.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path d="M6.5 2.5V5.5M13.5 2.5V5.5M3 8.5H17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="panel-kal" role="dialog" aria-label="Pilih tanggal">
        <div class="nav-bulan">
          <button type="button" class="btn-nav" data-geser="-1" aria-label="Bulan sebelumnya">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 5L7.5 10L12.5 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <span class="judul-bulan" aria-live="polite"></span>
          <button type="button" class="btn-nav" data-geser="1" aria-label="Bulan berikutnya">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 5L12.5 10L7.5 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <div class="hari-pekan" aria-hidden="true">
          <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
        </div>
        <div class="kisi-hari" role="grid"></div>
      </div>
    </div>
    <p class="bantuan">Tekan tombol untuk membuka kalender atau Escape untuk menutup.</p>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #f5f2eb 0%, #e7e1d4 100%);
  color: #1e1e1c;
  display: grid;
  place-items: start center;
  padding: clamp(12px, 4cqh, 30px) clamp(12px, 4cqw, 26px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 68cqw, 420px));
  background: #ffffff;
  border: 1px solid #d9d3c5;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(14px, 3.4cqmin, 24px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(30, 30, 28, 0.08);
  box-sizing: border-box;
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #4a6741;
}
.judul {
  margin: 0 0 clamp(10px, 2cqmin, 16px);
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.label {
  display: block;
  margin-bottom: clamp(6px, 1cqmin, 8px);
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
}
.bungkus-tgl {
  position: relative;
}
.pemicu {
  width: 100%;
  min-height: clamp(44px, 6.5cqmin, 48px);
  padding: clamp(8px, 1.4cqmin, 10px) clamp(12px, 2cqmin, 14px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #cbc4b5;
  background: #faf8f3;
  color: #1e1e1c;
  font: inherit;
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.pemicu:hover {
  border-color: #4a6741;
  background: #ffffff;
}
.pemicu:focus-visible {
  outline: 2.5px solid #4a6741;
  outline-offset: 2px;
}
.ikon-kal {
  width: clamp(18px, 2.6cqmin, 20px);
  height: clamp(18px, 2.6cqmin, 20px);
  color: #4a6741;
}
.panel-kal {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + clamp(6px, 1cqmin, 8px));
  background: #ffffff;
  border: 1px solid #d5cfc0;
  border-radius: clamp(12px, 2cqmin, 16px);
  padding: clamp(10px, 2cqmin, 14px);
  box-shadow: 0 clamp(12px, 2.8cqmin, 24px) clamp(24px, 5cqmin, 40px) rgba(30, 30, 28, 0.16);
  z-index: 15;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px) scale(0.98);
  transform-origin: top center;
  transition: opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.panel-kal.terbuka {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}
.nav-bulan {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: clamp(6px, 1.2cqmin, 10px);
}
.btn-nav {
  width: clamp(40px, 5.5cqmin, 40px);
  height: clamp(40px, 5.5cqmin, 40px);
  border: none;
  border-radius: clamp(8px, 1.4cqmin, 10px);
  background: #f4f1ea;
  color: #1e1e1c;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.btn-nav:hover {
  background: #e5ece2;
}
.btn-nav:focus-visible {
  outline: 2px solid #4a6741;
}
.btn-nav svg {
  width: clamp(18px, 2.4cqmin, 20px);
  height: clamp(18px, 2.4cqmin, 20px);
}
.judul-bulan {
  font-size: clamp(14px, 2.1cqmin, 15px);
  font-weight: 700;
}
.hari-pekan,
.kisi-hari {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: clamp(2px, 0.4cqmin, 4px);
  text-align: center;
}
.hari-pekan span {
  font-size: clamp(11px, 1.6cqmin, 12px);
  font-weight: 600;
  color: #69665c;
  padding-bottom: clamp(4px, 0.8cqmin, 6px);
}
.tgl {
  min-height: clamp(34px, 5cqmin, 40px);
  border: none;
  border-radius: clamp(8px, 1.2cqmin, 10px);
  background: transparent;
  color: #1e1e1c;
  font: inherit;
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease, transform 120ms ease;
}
.tgl:hover {
  background: #ebf2e8;
}
.tgl:focus-visible {
  outline: 2px solid #4a6741;
  outline-offset: -1px;
}
.tgl.terpilih {
  background: #4a6741;
  color: #ffffff;
  font-weight: 700;
}
.tgl.kosong {
  pointer-events: none;
}
.bantuan {
  margin: clamp(8px, 1.6cqmin, 12px) 0 0;
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #5c5950;
}
@media (prefers-reduced-motion: reduce) {
  .panel-kal, .tgl {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const pemicu = akar.querySelector('.pemicu');
const teksTgl = akar.querySelector('#teks-tgl');
const panel = akar.querySelector('.panel-kal');
const judulBulan = akar.querySelector('.judul-bulan');
const kisi = akar.querySelector('.kisi-hari');
const tombolNav = Array.from(akar.querySelectorAll('.btn-nav'));
const namaBulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
let terbuka = false;
let terpilih = new Date(2026, 4, 14);
let tampilan = new Date(2026, 4, 1);

function formatTgl(d) {
  return d.getDate() + ' ' + namaBulan[d.getMonth()] + ' ' + d.getFullYear();
}

function gambarKalender(fokusHari) {
  const th = tampilan.getFullYear();
  const bl = tampilan.getMonth();
  judulBulan.textContent = namaBulan[bl] + ' ' + th;
  kisi.innerHTML = '';
  const awal = (new Date(th, bl, 1).getDay() + 6) % 7;
  const jumlahHari = new Date(th, bl + 1, 0).getDate();
  for (let i = 0; i < awal; i += 1) {
    const sp = document.createElement('span');
    sp.className = 'tgl kosong';
    kisi.appendChild(sp);
  }
  let tombolFokus = null;
  for (let h = 1; h <= jumlahHari; h += 1) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tgl';
    btn.textContent = String(h);
    const sama = terpilih.getFullYear() === th && terpilih.getMonth() === bl && terpilih.getDate() === h;
    if (sama) {
      btn.classList.add('terpilih');
      btn.setAttribute('aria-pressed', 'true');
    }
    btn.addEventListener('click', function() {
      terpilih = new Date(th, bl, h);
      teksTgl.textContent = formatTgl(terpilih);
      tutup(true);
    });
    btn.addEventListener('keydown', function(e) {
      let geser = 0;
      if (e.key === 'ArrowRight') geser = 1;
      else if (e.key === 'ArrowLeft') geser = -1;
      else if (e.key === 'ArrowDown') geser = 7;
      else if (e.key === 'ArrowUp') geser = -7;
      else if (e.key === 'Escape') { e.preventDefault(); tutup(true); return; }
      if (geser !== 0) {
        e.preventDefault();
        const baru = new Date(th, bl, h + geser);
        tampilan = new Date(baru.getFullYear(), baru.getMonth(), 1);
        gambarKalender(baru.getDate());
      }
    });
    if (fokusHari === h) tombolFokus = btn;
    kisi.appendChild(btn);
  }
  if (tombolFokus) tombolFokus.focus();
}

function buka() {
  terbuka = true;
  tampilan = new Date(terpilih.getFullYear(), terpilih.getMonth(), 1);
  pemicu.setAttribute('aria-expanded', 'true');
  panel.classList.add('terbuka');
  gambarKalender(terpilih.getDate());
}

function tutup(kembalikan) {
  if (!terbuka) return;
  terbuka = false;
  pemicu.setAttribute('aria-expanded', 'false');
  panel.classList.remove('terbuka');
  if (kembalikan) pemicu.focus();
}

pemicu.addEventListener('click', function() {
  if (terbuka) tutup(true);
  else buka();
});

tombolNav.forEach(function(btn) {
  btn.addEventListener('click', function() {
    tampilan = new Date(tampilan.getFullYear(), tampilan.getMonth() + Number(btn.dataset.geser), 1);
    gambarKalender(null);
  });
});

panel.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    tutup(true);
  }
});

layar.addEventListener('pointerdown', function(e) {
  if (terbuka && !akar.querySelector('.bungkus-tgl').contains(e.target)) {
    tutup(false);
  }
});`
  },
  {
    nama: "Rating Bintang Interaktif",
    kategori: "Form",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk ulasan produk atau kepuasan layanan dengan skala 1 sampai 5 bintang yang responsif.",
    butuh: [
      "Lima input radio asli bernilai 1-5 agar navigasi panah keyboard dan form submit bekerja otomatis",
      "Ikon bintang SVG inline berukuran 28-36px dengan area sentuh minimal 44px",
      "Keterangan teks untuk setiap skor agar makna nilai jelas bagi semua pengguna"
    ],
    prompt: "Buat komponen rating bintang interaktif murni HTML dan CSS tanpa JavaScript untuk penilaian layanan. Struktur memakai fieldset, lima input radio tersembunyi sebagai saudara langsung, barisan lima label berisi bintang SVG inline, dan teks keterangan dinamis per skor. Saat disorot atau dipilih, bintang dan seluruh bintang sebelumnya menyala emas dengan skala membesar ke 1.16 dalam 180ms cubic-bezier(0.2, 1.3, 0.4, 1). Di layar HP, tiap bintang memiliki area ketuk minimal 44px agar tidak salah pencet. Hormati prefers-reduced-motion dengan mematikan efek skala, serta pastikan warna bintang aktif dan teks skor tetap berubah tegas tanpa animasi.",
    html: `<div class="layar">
  <div class="kartu">
  <fieldset class="penilaian">
    <legend class="etiket">Ulasan Singkat</legend>
    <h2 class="judul">Bagaimana layanan kami?</h2>
    <div class="kotak-nilai">
      <input class="asli" type="radio" name="nilai" id="b1" value="1">
      <input class="asli" type="radio" name="nilai" id="b2" value="2">
      <input class="asli" type="radio" name="nilai" id="b3" value="3">
      <input class="asli" type="radio" name="nilai" id="b4" value="4" checked>
      <input class="asli" type="radio" name="nilai" id="b5" value="5">
      <div class="baris-bintang">
        <label class="bintang" for="b1" aria-label="1 dari 5 bintang">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"/></svg>
        </label>
        <label class="bintang" for="b2" aria-label="2 dari 5 bintang">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"/></svg>
        </label>
        <label class="bintang" for="b3" aria-label="3 dari 5 bintang">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"/></svg>
        </label>
        <label class="bintang" for="b4" aria-label="4 dari 5 bintang">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"/></svg>
        </label>
        <label class="bintang" for="b5" aria-label="5 dari 5 bintang">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"/></svg>
        </label>
      </div>
      <div class="ket-skor" aria-live="polite">
        <span class="k1">1 / 5 — Perlu banyak perbaikan</span>
        <span class="k2">2 / 5 — Kurang memuaskan</span>
        <span class="k3">3 / 5 — Cukup baik</span>
        <span class="k4">4 / 5 — Baik dan membantu</span>
        <span class="k5">5 / 5 — Sangat memuaskan</span>
      </div>
    </div>
  </fieldset>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #fdfaf2 0%, #f1e7d2 100%);
  color: #2b1e16;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 68cqw, 420px));
  background: #ffffff;
  border: 1px solid #e4d8c1;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(18px, 4cqmin, 28px);
  margin: 0;
  text-align: center;
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(43, 30, 22, 0.08);
  box-sizing: border-box;
}
.penilaian {
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.etiket {
  display: block;
  width: 100%;
  padding: 0;
  margin-bottom: clamp(4px, 0.8cqmin, 6px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #a66308;
}
.judul {
  margin: 0 0 clamp(14px, 2.8cqmin, 20px);
  font-size: clamp(18px, 3.2cqmin, 24px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.kotak-nilai {
  position: relative;
}
.asli {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
}
.baris-bintang {
  display: inline-flex;
  justify-content: center;
  gap: clamp(4px, 1cqmin, 8px);
}
.bintang {
  width: clamp(44px, 7cqmin, 52px);
  height: clamp(44px, 7cqmin, 52px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #d9d0c1;
  transition: transform 180ms cubic-bezier(0.2, 1.3, 0.4, 1), color 150ms ease;
}
.bintang svg {
  width: clamp(30px, 4.8cqmin, 36px);
  height: clamp(30px, 4.8cqmin, 36px);
  fill: currentColor;
}
.bintang:hover {
  transform: scale(1.16);
}
#b1:checked ~ .baris-bintang label[for="b1"],
#b2:checked ~ .baris-bintang label[for="b1"],
#b2:checked ~ .baris-bintang label[for="b2"],
#b3:checked ~ .baris-bintang label[for="b1"],
#b3:checked ~ .baris-bintang label[for="b2"],
#b3:checked ~ .baris-bintang label[for="b3"],
#b4:checked ~ .baris-bintang label[for="b1"],
#b4:checked ~ .baris-bintang label[for="b2"],
#b4:checked ~ .baris-bintang label[for="b3"],
#b4:checked ~ .baris-bintang label[for="b4"],
#b5:checked ~ .baris-bintang label {
  color: #d98a12;
}
#b1:checked ~ .baris-bintang label[for="b1"],
#b2:checked ~ .baris-bintang label[for="b2"],
#b3:checked ~ .baris-bintang label[for="b3"],
#b4:checked ~ .baris-bintang label[for="b4"],
#b5:checked ~ .baris-bintang label[for="b5"] {
  transform: scale(1.12);
}
#b1:focus-visible ~ .baris-bintang label[for="b1"],
#b2:focus-visible ~ .baris-bintang label[for="b2"],
#b3:focus-visible ~ .baris-bintang label[for="b3"],
#b4:focus-visible ~ .baris-bintang label[for="b4"],
#b5:focus-visible ~ .baris-bintang label[for="b5"] {
  outline: 2.5px solid #a66308;
  outline-offset: 2px;
}
.ket-skor {
  margin-top: clamp(12px, 2.4cqmin, 16px);
  min-height: 1.5em;
  font-size: clamp(13px, 2cqmin, 15px);
  font-weight: 600;
  color: #5c4331;
}
.ket-skor span {
  display: none;
}
#b1:checked ~ .ket-skor .k1,
#b2:checked ~ .ket-skor .k2,
#b3:checked ~ .ket-skor .k3,
#b4:checked ~ .ket-skor .k4,
#b5:checked ~ .ket-skor .k5 {
  display: inline;
}
@media (prefers-reduced-motion: reduce) {
  .bintang {
    transition: none;
  }
}`
  },
  {
    nama: "Input Tag Chip Dinamis",
    kategori: "Form",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk menambahkan banyak kata kunci, topik, atau penerima dalam satu kolom ringkas.",
    butuh: [
      "Batas jumlah tag (misalnya 6-8 tag) dan aturan pencegahan duplikat tanpa peka huruf kapital",
      "Daftar saran tag cepat agar pengguna ponsel cukup mengetuk tanpa banyak mengetik",
      "Tombol hapus ber-aria-label jelas pada tiap chip serta dukungan Backspace di kolom kosong"
    ],
    prompt: "Buat komponen input tag berbentuk chip untuk menentukan topik artikel. Struktur mencakup wadah fleksibel berisi chip aktif (masing-masing dengan tombol silang hapus) dan input teks, disertai barisan tombol saran cepat berukuran minimal 40px di bawahnya. Pengguna menambah tag lewat Enter, koma, atau mengetuk saran, dan menghapus lewat tombol silang atau Backspace saat input kosong. Setiap chip baru muncul dengan transisi skala 0.88 ke 1 dan opasitas 0 ke 1 selama 160ms cubic-bezier(0.2, 0.9, 0.3, 1.1). Di layar HP, chip terbungkus rapi ke baris berikutnya tanpa melebar keluar panggung. Hormati prefers-reduced-motion dengan mematikan animasi muncul sambil menjaga umpan balik status tetap terbaca.",
    html: `<div class="layar">
  <div class="kartu">
    <div class="kepala">
      <div>
        <p class="etiket">Metadata Tulisan</p>
        <h2 class="judul">Topik Artikel</h2>
      </div>
      <span class="hitung" aria-live="polite">2 / 6</span>
    </div>
    <label class="label" for="masukan-tag">Tambah topik (tekan Enter atau koma)</label>
    <div class="wadah-tag">
      <div class="daftar-chip"></div>
      <input id="masukan-tag" class="masukan" type="text" placeholder="Ketik topik baru...">
    </div>
    <p class="info" aria-live="polite"></p>
    <div class="saran-grup" aria-label="Saran topik cepat">
      <button type="button" class="saran" data-tag="Tipografi">+ Tipografi</button>
      <button type="button" class="saran" data-tag="Gerak">+ Gerak</button>
      <button type="button" class="saran" data-tag="Warna">+ Warna</button>
      <button type="button" class="saran" data-tag="Responsif">+ Responsif</button>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  box-sizing: border-box;
  font-family: system-ui, sans-serif;
  background: linear-gradient(155deg, #f4f5fa 0%, #e7e9f5 100%);
  color: #181a24;
  display: grid;
  place-items: center;
  padding: clamp(12px, 4cqmin, 28px);
  overflow-y: auto;
  overflow-x: hidden;
}
.kartu {
  width: min(100%, clamp(300px, 74cqw, 460px));
  background: #ffffff;
  border: 1px solid #d6d9ea;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.6cqmin, 26px);
  box-shadow: 0 clamp(10px, 2.2cqmin, 18px) clamp(24px, 5cqmin, 38px) rgba(24, 26, 36, 0.08);
  box-sizing: border-box;
}
.kepala {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: clamp(8px, 1.5cqmin, 12px);
  margin-bottom: clamp(12px, 2.2cqmin, 16px);
}
.etiket {
  margin: 0 0 clamp(2px, 0.5cqmin, 4px);
  font-size: clamp(11px, 1.7cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #5442c8;
}
.judul {
  margin: 0;
  font-size: clamp(18px, 3.2cqmin, 23px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hitung {
  padding: clamp(4px, 0.8cqmin, 6px) clamp(10px, 1.8cqmin, 12px);
  border-radius: 999px;
  background: #edeafc;
  color: #3f2fa8;
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 700;
}
.label {
  display: block;
  margin-bottom: clamp(6px, 1.2cqmin, 8px);
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
}
.wadah-tag {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(6px, 1.2cqmin, 8px);
  padding: clamp(6px, 1.2cqmin, 8px);
  border-radius: clamp(10px, 1.6cqmin, 12px);
  border: 1.5px solid #c9cde2;
  background: #fafbfe;
  min-height: clamp(48px, 7cqmin, 54px);
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.wadah-tag:focus-within {
  border-color: #5442c8;
  background: #ffffff;
  outline: 2.5px solid rgba(84, 66, 200, 0.28);
  outline-offset: 1px;
}
.daftar-chip {
  display: contents;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: clamp(4px, 0.8cqmin, 6px);
  padding: clamp(3px, 0.6cqmin, 4px) clamp(4px, 0.8cqmin, 6px) clamp(3px, 0.6cqmin, 4px) clamp(10px, 1.8cqmin, 12px);
  border-radius: 999px;
  background: #ebe8fc;
  color: #31238f;
  font-size: clamp(12px, 1.9cqmin, 13px);
  font-weight: 600;
  animation: munculChip 160ms cubic-bezier(0.2, 0.9, 0.3, 1.1) both;
}
@keyframes munculChip {
  from { opacity: 0; transform: scale(0.88); }
  to { opacity: 1; transform: scale(1); }
}
.hapus-chip {
  width: clamp(28px, 4.2cqmin, 30px);
  height: clamp(28px, 4.2cqmin, 30px);
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #3f2fa8;
  font: inherit;
  font-size: clamp(15px, 2.2cqmin, 16px);
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
}
.hapus-chip:hover {
  background: #d8d2fa;
}
.hapus-chip:focus-visible {
  outline: 2px solid #5442c8;
}
.masukan {
  flex: 1 1 clamp(110px, 22cqw, 150px);
  min-width: clamp(90px, 18cqw, 120px);
  min-height: clamp(36px, 5cqmin, 40px);
  border: none;
  background: transparent;
  color: #181a24;
  font: inherit;
  font-size: clamp(13px, 2cqmin, 14px);
  outline: none;
  padding: 0 clamp(4px, 0.8cqmin, 6px);
}
.info {
  margin: clamp(6px, 1.2cqmin, 8px) 0 clamp(10px, 1.8cqmin, 12px);
  font-size: clamp(12px, 1.8cqmin, 13px);
  color: #535870;
  min-height: 1.2em;
}
.saran-grup {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(6px, 1.2cqmin, 8px);
}
.saran {
  min-height: clamp(40px, 5.5cqmin, 40px);
  padding: 0 clamp(12px, 2cqmin, 14px);
  border-radius: 999px;
  border: 1.5px solid #d5d8ea;
  background: #f6f7fc;
  color: #2b2f45;
  font: inherit;
  font-size: clamp(12px, 1.8cqmin, 13px);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease;
}
.saran:hover {
  border-color: #5442c8;
  background: #edeafc;
  color: #31238f;
}
.saran:focus-visible {
  outline: 2px solid #5442c8;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .wadah-tag, .saran { transition: none; }
  .chip { animation: none; }
}`,
    js: `const wadah = akar.querySelector('.wadah-tag');
const daftar = akar.querySelector('.daftar-chip');
const masukan = akar.querySelector('.masukan');
const hitung = akar.querySelector('.hitung');
const info = akar.querySelector('.info');
const tombolSaran = Array.from(akar.querySelectorAll('.saran'));
const maks = 6;
const tags = ['Antarmuka', 'Aksesibilitas'];

function render() {
  daftar.innerHTML = '';
  tags.forEach(function(t, idx) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    const teks = document.createElement('span');
    teks.textContent = t;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hapus-chip';
    btn.textContent = '×';
    btn.setAttribute('aria-label', 'Hapus tag ' + t);
    btn.addEventListener('click', function() {
      tags.splice(idx, 1);
      info.textContent = 'Tag ' + t + ' dihapus.';
      render();
      masukan.focus();
    });
    chip.appendChild(teks);
    chip.appendChild(btn);
    daftar.appendChild(chip);
  });
  hitung.textContent = tags.length + ' / ' + maks;
}

function tambah(mentah) {
  const bersih = mentah.trim().replace(/,+$/, '').trim();
  if (!bersih) return;
  if (tags.length >= maks) {
    info.textContent = 'Maksimal ' + maks + ' topik tercapai.';
    return;
  }
  const ada = tags.some(function(t) { return t.toLowerCase() === bersih.toLowerCase(); });
  if (ada) {
    info.textContent = 'Topik ' + bersih + ' sudah ada.';
    return;
  }
  tags.push(bersih);
  info.textContent = 'Topik ' + bersih + ' ditambahkan.';
  render();
}

masukan.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    tambah(masukan.value);
    masukan.value = '';
  } else if (e.key === 'Backspace' && !masukan.value && tags.length) {
    const hilang = tags.pop();
    info.textContent = 'Tag ' + hilang + ' dihapus.';
    render();
  }
});

wadah.addEventListener('click', function(e) {
  if (e.target === wadah) masukan.focus();
});

tombolSaran.forEach(function(btn) {
  btn.addEventListener('click', function() {
    tambah(btn.dataset.tag);
    masukan.focus();
  });
});

render();`
  }
);
