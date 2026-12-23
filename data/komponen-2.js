KOMPONEN.push(
  {
    nama: "Navbar Menu Burger",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai saat navigasi utama harus ringkas di layar sempit namun tetap cepat diakses lewat laci samping.",
    butuh: [
      "Logo merek vektor SVG tinggi 24-32px dengan rasio kontras minimal 4.5:1 terhadap bilah atas",
      "4-6 tautan navigasi utama berisi 1-2 kata singkat dan 1 tombol aksi prioritas",
      "Label aria-label dan aria-expanded untuk tombol menu serta manajemen fokus saat laci terbuka",
      "Didukung penuh di semua peramban modern tanpa library tambahan"
    ],
    prompt: "Buat navbar responsif dengan tombol burger yang membuka laci navigasi dari kanan. Struktur terdiri dari bilah atas berisi logo SVG inline, tautan ringkas, dan tombol burger 44px, serta lapisan tirai dan laci selebar maksimal 280px di dalam kontainer. Saat dibuka, tiga garis burger berubah menjadi silang dengan rotasi 45 derajat dalam 260ms cubic-bezier(0.22,1,0.36,1), laci bergeser dari translateX(100%) ke 0 dalam 300ms, dan tombol Escape atau klik tirai menutup laci sambil mengembalikan fokus. Di HP, tautan baris atas disembunyikan agar fokus ke tombol burger. Hormati prefers-reduced-motion dengan mematikan transisi, dan sediakan cadangan kelas tampil langsung bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <header class="atas">
    <a class="merek" href="#beranda" aria-label="Sora Studio Beranda">
      <svg class="logo" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="6" fill="currentColor"></rect>
        <circle cx="14" cy="14" r="5" fill="#f8f6f1"></circle>
      </svg>
      <span>Sora Studio</span>
    </a>
    <nav class="tautan-atas" aria-label="Navigasi cepat">
      <a href="#karya">Karya</a>
      <a href="#layanan">Layanan</a>
      <a href="#jurnal">Jurnal</a>
    </nav>
    <button class="burger" type="button" aria-expanded="false" aria-controls="laci-nav" aria-label="Buka menu navigasi">
      <span class="garis g1"></span>
      <span class="garis g2"></span>
      <span class="garis g3"></span>
    </button>
  </header>
  <main class="isi">
    <p class="label-atas">ARSITEKTUR &amp; RUANG</p>
    <h1 class="judul">Merancang ruang tenang untuk keseharian.</h1>
    <p class="uraian">Klik tombol menu di kanan atas atau tekan Escape untuk menutup laci navigasi.</p>
    <div class="kartu-visual" aria-hidden="true">
      <div class="lengkung"></div>
      <div class="pilar"></div>
    </div>
    <p class="status-pilihan" aria-live="polite">Halaman aktif: Beranda</p>
  </main>
  <div class="tirai" hidden></div>
  <nav id="laci-nav" class="laci" aria-label="Menu utama" aria-hidden="true">
    <div class="kepala-laci">
      <span class="judul-laci">Navigasi</span>
      <button class="tutup" type="button" aria-label="Tutup menu">Tutup</button>
    </div>
    <ul class="daftar-laci">
      <li><button class="item-laci" type="button" data-halaman="Beranda">Beranda</button></li>
      <li><button class="item-laci" type="button" data-halaman="Karya Pilihan">Karya Pilihan</button></li>
      <li><button class="item-laci" type="button" data-halaman="Layanan Desain">Layanan Desain</button></li>
      <li><button class="item-laci" type="button" data-halaman="Jurnal Ruang">Jurnal Ruang</button></li>
    </ul>
    <button class="aksi-laci" type="button" data-halaman="Konsultasi">Jadwalkan Diskusi</button>
  </nav>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  position: relative;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f8f6f1;
  color: #171614;
  font-family: system-ui, -apple-system, sans-serif;
  display: flex;
  flex-direction: column;
}

.atas {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 2cqw, 16px);
  padding: clamp(10px, 2.5cqh, 16px) clamp(14px, 4cqw, 28px);
  background: #ffffff;
  border-bottom: 1px solid #e5e0d8;
}

.merek {
  display: inline-flex;
  align-items: center;
  gap: clamp(6px, 1.4cqw, 10px);
  text-decoration: none;
  color: #171614;
  font-weight: 700;
  font-size: clamp(14px, 2.4cqw, 18px);
  letter-spacing: -0.02em;
}

.logo {
  width: clamp(22px, 4cqmin, 28px);
  height: clamp(22px, 4cqmin, 28px);
  color: #b84a27;
}

.tautan-atas {
  display: none;
  gap: clamp(14px, 2.5cqw, 24px);
}

@container (min-width: 560px) {
  .tautan-atas {
    display: flex;
  }
}

.tautan-atas a {
  color: #44403c;
  text-decoration: none;
  font-size: clamp(13px, 1.8cqw, 15px);
  font-weight: 500;
  padding: 6px 4px;
}

.tautan-atas a:hover {
  color: #b84a27;
}

.burger {
  min-width: clamp(40px, 10cqmin, 44px);
  min-height: clamp(40px, 10cqmin, 44px);
  border: 1px solid #dcd5ca;
  border-radius: clamp(8px, 1.5cqmin, 10px);
  background: #f8f6f1;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 5px;
  cursor: pointer;
  z-index: 3;
}

.garis {
  display: block;
  width: 18px;
  height: 2px;
  background: #171614;
  border-radius: 2px;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}

.layar[data-buka="true"] .g1 {
  transform: translateY(7px) rotate(45deg);
}

.layar[data-buka="true"] .g2 {
  opacity: 0;
  transform: scaleX(0);
}

.layar[data-buka="true"] .g3 {
  transform: translateY(-7px) rotate(-45deg);
}

.isi {
  flex: 1;
  padding: clamp(16px, 4.5cqh, 36px) clamp(14px, 4cqw, 28px);
  display: grid;
  align-content: start;
  gap: clamp(8px, 2cqh, 14px);
  max-width: 640px;
}

.label-atas {
  font-size: clamp(11px, 1.5cqw, 12px);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #9a3412;
}

.judul {
  font-size: clamp(20px, 4.6cqw, 36px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: #171614;
}

.uraian {
  font-size: clamp(13px, 2cqw, 15px);
  line-height: 1.5;
  color: #44403c;
}

.kartu-visual {
  position: relative;
  height: clamp(68px, 20cqh, 128px);
  border-radius: clamp(10px, 2cqmin, 16px);
  background: linear-gradient(135deg, #ede7dc 0%, #dcd1bf 100%);
  overflow: hidden;
  border: 1px solid #d6cbb8;
}

.lengkung {
  position: absolute;
  left: 10%;
  bottom: -20%;
  width: 36%;
  height: 95%;
  border-radius: 999px 999px 0 0;
  background: #b84a27;
  opacity: 0.9;
}

.pilar {
  position: absolute;
  right: 14%;
  bottom: 0;
  width: 24%;
  height: 70%;
  border-radius: 8px 8px 0 0;
  background: #292524;
}

.status-pilihan {
  font-size: clamp(12px, 1.7cqw, 14px);
  font-weight: 600;
  color: #171614;
}

.tirai {
  position: absolute;
  inset: 0;
  background: rgba(23, 22, 20, 0.45);
  opacity: 0;
  transition: opacity 0.25s ease;
  z-index: 4;
}

.layar[data-buka="true"] .tirai {
  opacity: 1;
}

.laci {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(82cqw, 280px);
  background: #171614;
  color: #f8f6f1;
  padding: clamp(14px, 3.5cqh, 24px);
  display: flex;
  flex-direction: column;
  gap: clamp(10px, 2.5cqh, 18px);
  transform: translateX(100%);
  visibility: hidden;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.3s;
  z-index: 5;
}

.layar[data-buka="true"] .laci {
  transform: translateX(0);
  visibility: visible;
}

.kepala-laci {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #2e2c28;
  padding-bottom: 10px;
}

.judul-laci {
  font-size: clamp(13px, 1.8cqw, 15px);
  font-weight: 600;
  color: #d6d3d1;
}

.tutup {
  min-width: clamp(40px, 10cqmin, 56px);
  min-height: clamp(40px, 10cqmin, 42px);
  border: 1px solid #44403c;
  border-radius: 8px;
  background: transparent;
  color: #f8f6f1;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.daftar-laci {
  list-style: none;
  display: grid;
  gap: 4px;
}

.item-laci {
  width: 100%;
  min-height: clamp(40px, 10cqmin, 44px);
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: 8px;
  padding: 0 12px;
  color: #f8f6f1;
  font-size: clamp(14px, 2.2cqw, 16px);
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.item-laci:hover {
  background: #292524;
  transform: translateX(4px);
}

.aksi-laci {
  margin-top: auto;
  min-height: clamp(42px, 10cqmin, 46px);
  border: 0;
  border-radius: 10px;
  background: #b84a27;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.burger:focus-visible,
.tutup:focus-visible,
.item-laci:focus-visible,
.aksi-laci:focus-visible,
.merek:focus-visible,
.tautan-atas a:focus-visible {
  outline: 2px solid #b84a27;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .garis,
  .tirai,
  .laci,
  .item-laci {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const burger = akar.querySelector('.burger');
const tirai = akar.querySelector('.tirai');
const laci = akar.querySelector('.laci');
const tutup = akar.querySelector('.tutup');
const status = akar.querySelector('.status-pilihan');
const items = akar.querySelectorAll('.item-laci, .aksi-laci');

const atur = (buka) => {
  layar.dataset.buka = buka ? 'true' : 'false';
  burger.setAttribute('aria-expanded', buka ? 'true' : 'false');
  laci.setAttribute('aria-hidden', buka ? 'false' : 'true');
  tirai.hidden = !buka;
  if (buka) {
    tutup.focus();
  } else {
    burger.focus();
  }
};

burger.addEventListener('click', () => atur(layar.dataset.buka !== 'true'));
tutup.addEventListener('click', () => atur(false));
tirai.addEventListener('click', () => atur(false));

items.forEach((btn) => {
  btn.addEventListener('click', () => {
    status.textContent = 'Halaman aktif: ' + btn.dataset.halaman;
    atur(false);
  });
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && layar.dataset.buka === 'true') {
    atur(false);
  }
});`
  },
  {
    nama: "Tab Panah Papan Ketik",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk memecah konten setara dalam satu area tanpa berpindah halaman dan tetap ramah papan ketik.",
    butuh: [
      "3-5 label tab pendek maksimal 2 kata agar tidak membungkus di layar kecil",
      "Panel konten yang saling bebas dengan tinggi seimbang agar halaman tidak meloncat",
      "Atribut ARIA lengkap: role tablist, tab, tabpanel, aria-selected, dan roaming tabindex",
      "Didukung semua peramban modern; ResizeObserver dipakai untuk menyelaraskan posisi indikator"
    ],
    prompt: "Buat komponen tab dengan navigasi panah kiri, kanan, Home, dan End sesuai pola WAI-ARIA. Struktur meliputi bilah role tablist berisi 3 tombol tab minimal 40px, indikator geser di belakang tab aktif, dan 3 panel role tabpanel. Saat tab berpindah, indikator bergerak memakai transform translateX dan scaleX selama 260ms cubic-bezier(0.22,1,0.36,1) dan isi panel muncul dengan pudar serta geser vertikal 8px selama 220ms. Tidak memerlukan aset gambar luar, cukup ikon atau blok spesifikasi CSS. Di HP, bilah tab tetap satu baris proporsional. Hormati prefers-reduced-motion dengan menghilangkan transisi, dan tetap fungsional penuh tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah" aria-label="Detail produk">
    <header class="kepala">
      <p class="kecil">KOLEKSI MEJA KERJA</p>
      <h1 class="judul">Meja Jati Seri Utara</h1>
    </header>
    <div class="daftar-tab" role="tablist" aria-label="Informasi meja">
      <span class="penanda" aria-hidden="true"></span>
      <button class="tab" id="t-1" role="tab" type="button" aria-selected="true" aria-controls="p-1" tabindex="0">Ringkasan</button>
      <button class="tab" id="t-2" role="tab" type="button" aria-selected="false" aria-controls="p-2" tabindex="-1">Dimensi</button>
      <button class="tab" id="t-3" role="tab" type="button" aria-selected="false" aria-controls="p-3" tabindex="-1">Perawatan</button>
    </div>
    <div class="isi-panel">
      <div class="panel" id="p-1" role="tabpanel" aria-labelledby="t-1">
        <p class="teks">Permukaan kayu jati solid berpadu kaki baja berlapis serbuk doff. Dilengkapi jalur kabel tersembunyi di sisi belakang.</p>
        <div class="fakta">
          <div><span class="nilai">Jati Solid</span><span class="ket">Bahan utama</span></div>
          <div><span class="nilai">5 Tahun</span><span class="ket">Garansi struktur</span></div>
        </div>
      </div>
      <div class="panel" id="p-2" role="tabpanel" aria-labelledby="t-2" hidden>
        <p class="teks">Dirancang lega untuk dua monitor sekaligus tetap pas di ruang kerja rumahan berukuran sedang.</p>
        <div class="fakta">
          <div><span class="nilai">140 x 70 cm</span><span class="ket">Bidang atas</span></div>
          <div><span class="nilai">74 cm</span><span class="ket">Tinggi total</span></div>
        </div>
      </div>
      <div class="panel" id="p-3" role="tabpanel" aria-labelledby="t-3" hidden>
        <p class="teks">Bersihkan dengan kain lembap lembut searah serat kayu. Hindari cairan beralkohol agar lapisan minyak alami terjaga.</p>
        <div class="fakta">
          <div><span class="nilai">6 Bulan</span><span class="ket">Oles ulang minyak</span></div>
          <div><span class="nilai">Kering</span><span class="ket">Suhu ruang ideal</span></div>
        </div>
      </div>
    </div>
    <p class="petunjuk">Gunakan tombol panah kiri atau kanan saat fokus berada di tab.</p>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f4f7f5;
  color: #13221b;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3cqmin, 28px);
}

.wadah {
  width: min(100%, 560px);
  background: #ffffff;
  border: 1px solid #d9e4dd;
  border-radius: clamp(14px, 2.5cqmin, 20px);
  padding: clamp(14px, 3.5cqmin, 28px);
  display: grid;
  gap: clamp(12px, 2.5cqh, 18px);
}

.kecil {
  font-size: clamp(11px, 1.5cqw, 12px);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #166534;
}

.judul {
  font-size: clamp(18px, 3.6cqw, 26px);
  letter-spacing: -0.02em;
  margin-top: 2px;
}

.daftar-tab {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #e6f0ea;
  border-radius: clamp(10px, 2cqmin, 12px);
  padding: 4px;
}

.penanda {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  width: 100%;
  border-radius: clamp(7px, 1.5cqmin, 9px);
  background: #166534;
  transform-origin: left center;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.tab {
  position: relative;
  z-index: 1;
  min-height: clamp(40px, 10cqmin, 44px);
  border: 0;
  background: transparent;
  color: #13221b;
  font-size: clamp(13px, 1.9cqw, 15px);
  font-weight: 600;
  cursor: pointer;
  border-radius: clamp(7px, 1.5cqmin, 9px);
  transition: color 0.2s ease;
}

.tab[aria-selected="true"] {
  color: #ffffff;
}

.tab:focus-visible {
  outline: 2px solid #13221b;
  outline-offset: 2px;
}

.panel {
  display: grid;
  gap: clamp(10px, 2.2cqh, 16px);
  animation: masuk-panel 0.22s ease both;
}

.panel[hidden] {
  display: none;
}

@keyframes masuk-panel {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.teks {
  font-size: clamp(13px, 2cqw, 15px);
  line-height: 1.55;
  color: #35473e;
}

.fakta {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(8px, 2cqw, 12px);
}

.fakta div {
  background: #f4f7f5;
  border-radius: 10px;
  padding: clamp(10px, 2cqmin, 14px);
  display: grid;
  gap: 2px;
}

.nilai {
  font-size: clamp(14px, 2.2cqw, 17px);
  font-weight: 700;
  color: #13221b;
}

.ket {
  font-size: clamp(11px, 1.6cqw, 13px);
  color: #465950;
}

.petunjuk {
  font-size: clamp(11px, 1.5cqw, 12px);
  color: #465950;
}

@media (prefers-reduced-motion: reduce) {
  .penanda,
  .tab,
  .panel {
    transition: none;
    animation: none;
  }
}`,
    js: `const daftar = akar.querySelector('.daftar-tab');
const tabs = Array.from(akar.querySelectorAll('.tab'));
const panels = Array.from(akar.querySelectorAll('.panel'));
const penanda = akar.querySelector('.penanda');
let aktif = 0;

const gerak = (idx) => {
  const el = tabs[idx];
  const lebarTotal = daftar.clientWidth || 1;
  const skala = el.offsetWidth / lebarTotal;
  penanda.style.transform = 'translateX(' + el.offsetLeft + 'px) scaleX(' + skala + ')';
};

const pilih = (idx, fokus) => {
  aktif = idx;
  tabs.forEach((t, i) => {
    const ya = i === idx;
    t.setAttribute('aria-selected', ya ? 'true' : 'false');
    t.tabIndex = ya ? 0 : -1;
    panels[i].hidden = !ya;
  });
  gerak(idx);
  if (fokus) tabs[idx].focus();
};

tabs.forEach((t, i) => {
  t.addEventListener('click', () => pilih(i, false));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      pilih((i + 1) % tabs.length, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      pilih((i - 1 + tabs.length) % tabs.length, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      pilih(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      pilih(tabs.length - 1, true);
    }
  });
});

const ro = new ResizeObserver(() => gerak(aktif));
ro.observe(daftar);
gerak(0);`
  },
  {
    nama: "Breadcrumb Lipat",
    kategori: "Navigasi",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada struktur kategori dalam agar jalur halaman tetap muat satu baris dan bisa dibuka saat dibutuhkan.",
    butuh: [
      "Hierarki halaman 4-7 tingkat dengan nama kategori singkat maksimal 2 kata",
      "Atribut aria-label pada nav dan aria-current page pada tingkat terakhir",
      "Elemen details dan summary asli agar bekerja tanpa JavaScript",
      "Didukung penuh di semua peramban modern"
    ],
    prompt: "Buat navigasi breadcrumb yang melipat tingkat tengah ke dalam tombol elipsis memakai elemen details dan summary asli. Struktur memakai nav aria-label Jejak halaman dengan daftar berurutan: Beranda, tombol lipatan tiga titik minimal 40px, dan halaman aktif dengan aria-current page. Saat tombol elipsis diklik atau dibuka lewat keyboard, tiga tingkat tengah muncul menyamping dengan pudar dan geser translateX(-6px) ke 0 selama 220ms ease-out. Tidak butuh aset eksternal; tampilkan potongan tajuk produk di bawahnya sebagai konteks halaman. Di HP, daftar membungkus rapi tanpa memotong teks. Hormati prefers-reduced-motion dengan mematikan animasi, dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <article class="halaman">
    <nav class="jejak" aria-label="Jejak halaman">
      <ol class="daftar">
        <li><a class="tautan" href="#beranda">Beranda</a></li>
        <li class="pisah" aria-hidden="true">/</li>
        <li class="tengah">
          <details class="lipat">
            <summary class="pemicu" aria-label="Tampilkan jalur tersembunyi">...</summary>
            <span class="isi-lipat">
              <a class="tautan" href="#katalog">Katalog</a>
              <span class="pisah" aria-hidden="true">/</span>
              <a class="tautan" href="#pencahayaan">Pencahayaan</a>
              <span class="pisah" aria-hidden="true">/</span>
              <a class="tautan" href="#meja">Lampu Meja</a>
            </span>
          </details>
        </li>
        <li class="pisah" aria-hidden="true">/</li>
        <li><span class="kini" aria-current="page">Kaca Susu 04</span></li>
      </ol>
    </nav>
    <div class="kartu">
      <div class="ilustrasi" aria-hidden="true">
        <div class="kap"></div>
        <div class="tiang"></div>
        <div class="alas"></div>
      </div>
      <div class="detail">
        <p class="kode">SERI PENCAHAYAAN RUANG</p>
        <h1 class="judul">Lampu Meja Kaca Susu 04</h1>
        <p class="ket">Klik tombol tiga titik di atas untuk membuka seluruh jalur kategori tersembunyi.</p>
      </div>
    </div>
  </article>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f6f7f9;
  color: #111827;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3cqmin, 28px);
}

.halaman {
  width: min(100%, 620px);
  display: grid;
  gap: clamp(12px, 3cqh, 20px);
}

.jejak {
  background: #ffffff;
  border: 1px solid #dde2ea;
  border-radius: clamp(10px, 2cqmin, 14px);
  padding: clamp(6px, 1.5cqmin, 10px) clamp(10px, 2.5cqw, 16px);
}

.daftar {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: clamp(13px, 1.9cqw, 15px);
}

.tautan {
  display: inline-flex;
  align-items: center;
  min-height: clamp(40px, 10cqmin, 40px);
  padding: 0 8px;
  border-radius: 8px;
  color: #1d4ed8;
  text-decoration: none;
  font-weight: 500;
}

.tautan:hover {
  background: #eff6ff;
}

.pisah {
  color: #6b7280;
  padding: 0 2px;
}

.lipat {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.pemicu {
  list-style: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: clamp(40px, 10cqmin, 42px);
  min-height: clamp(40px, 10cqmin, 40px);
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #f8fafc;
  color: #111827;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.pemicu::-webkit-details-marker {
  display: none;
}

.pemicu:hover {
  background: #e2e8f0;
}

.lipat[open] .pemicu {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #ffffff;
}

.isi-lipat {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  animation: buka-jejak 0.22s ease-out both;
}

@keyframes buka-jejak {
  from {
    opacity: 0;
    transform: translateX(-6px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.kini {
  display: inline-flex;
  align-items: center;
  min-height: clamp(40px, 10cqmin, 40px);
  padding: 0 8px;
  font-weight: 700;
  color: #111827;
}

.kartu {
  background: #ffffff;
  border: 1px solid #dde2ea;
  border-radius: clamp(14px, 2.5cqmin, 18px);
  padding: clamp(14px, 3cqmin, 24px);
  display: grid;
  grid-template-columns: clamp(72px, 18cqw, 110px) 1fr;
  gap: clamp(12px, 3cqw, 20px);
  align-items: center;
}

.ilustrasi {
  height: clamp(84px, 22cqh, 118px);
  border-radius: 12px;
  background: linear-gradient(180deg, #e0e7ff 0%, #f1f5f9 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.kap {
  width: 44%;
  height: 36%;
  border-radius: 999px 999px 10px 10px;
  background: #ffffff;
  border: 2px solid #cbd5e1;
}

.tiang {
  width: 10%;
  height: 24%;
  background: #334155;
}

.alas {
  width: 48%;
  height: 10%;
  border-radius: 999px;
  background: #1e293b;
}

.kode {
  font-size: clamp(10px, 1.5cqw, 12px);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #1d4ed8;
}

.judul {
  font-size: clamp(17px, 3.2cqw, 24px);
  letter-spacing: -0.02em;
  margin: 4px 0 6px;
}

.ket {
  font-size: clamp(12px, 1.8cqw, 14px);
  line-height: 1.5;
  color: #4b5563;
}

.tautan:focus-visible,
.pemicu:focus-visible {
  outline: 2px solid #1d4ed8;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .pemicu,
  .isi-lipat {
    transition: none;
    animation: none;
  }
}`
  },
  {
    nama: "Paginasi Angka",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk memecah daftar arsip, katalog, atau hasil pencarian panjang ke halaman bernomor yang mudah dilompati.",
    butuh: [
      "Jumlah total halaman dan batas item per halaman dari server atau state klien",
      "Wilayah aria-live polite untuk mengumumkan rentang data saat halaman berganti",
      "Atribut aria-current page pada angka aktif dan disabled pada tombol ujung",
      "Didukung semua peramban modern tanpa library tambahan"
    ],
    prompt: "Buat komponen paginasi bernomor dengan tombol sebelumnya, angka halaman, dan berikutnya yang terhubung ke daftar 2 item arsip per halaman dari total 6 halaman. Setiap tombol memiliki area sentuh minimal 40x40px, fokus jelas, dan angka aktif memakai aria-current page. Saat halaman berganti, kartu daftar masuk dengan pudar dan geser translateY(6px) ke 0 selama 200ms ease-out serta tombol aktif membesar halus scale(1.04) selama 180ms. Tidak membutuhkan gambar luar. Di HP, angka halaman yang jauh disingkat dengan elipsis agar tetap satu baris. Hormati prefers-reduced-motion dengan mematikan animasi, dan tetap bekerja penuh tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="arsip" aria-label="Arsip tulisan">
    <header class="kepala">
      <h1 class="judul">Arsip Jurnal</h1>
      <p class="rentang" aria-live="polite">Menampilkan 1-2 dari 12 tulisan</p>
    </header>
    <ul class="daftar-isi"></ul>
    <nav class="paginasi" aria-label="Navigasi halaman">
      <button class="tombol-arah" id="sebelum" type="button" aria-label="Halaman sebelumnya">Sebelumnya</button>
      <div class="angka-grup"></div>
      <button class="tombol-arah" id="sesudah" type="button" aria-label="Halaman berikutnya">Berikutnya</button>
    </nav>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #fbfaf8;
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3cqmin, 28px);
}

.arsip {
  width: min(100%, 580px);
  display: grid;
  gap: clamp(10px, 2.5cqh, 18px);
}

.kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}

.judul {
  font-size: clamp(18px, 3.6cqw, 26px);
  letter-spacing: -0.02em;
}

.rentang {
  font-size: clamp(12px, 1.7cqw, 14px);
  color: #52525b;
  font-weight: 500;
}

.daftar-isi {
  list-style: none;
  display: grid;
  gap: clamp(8px, 2cqh, 12px);
}

.baris {
  background: #ffffff;
  border: 1px solid #e7e2d9;
  border-radius: clamp(10px, 2cqmin, 14px);
  padding: clamp(12px, 2.5cqmin, 16px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  animation: muat-baris 0.2s ease-out both;
}

@keyframes muat-baris {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.judul-baris {
  font-size: clamp(13px, 2cqw, 15px);
  font-weight: 600;
  color: #18181b;
}

.tag {
  flex-shrink: 0;
  font-size: clamp(11px, 1.5cqw, 12px);
  font-weight: 600;
  color: #9a3412;
  background: #ffedd5;
  padding: 4px 10px;
  border-radius: 999px;
}

.paginasi {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.angka-grup {
  display: flex;
  align-items: center;
  gap: 4px;
}

.tombol-arah,
.angka {
  min-width: clamp(40px, 9.5cqmin, 42px);
  min-height: clamp(40px, 9.5cqmin, 42px);
  border: 1px solid #d6d0c4;
  border-radius: 10px;
  background: #ffffff;
  color: #18181b;
  font-size: clamp(12px, 1.7cqw, 14px);
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
}

.tombol-arah {
  padding: 0 clamp(10px, 2cqw, 14px);
}

.angka:hover:not([aria-current="page"]),
.tombol-arah:hover:not(:disabled) {
  background: #f4f0e8;
}

.angka[aria-current="page"] {
  background: #9a3412;
  border-color: #9a3412;
  color: #ffffff;
  transform: scale(1.04);
}

.tombol-arah:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.titik {
  min-width: 24px;
  text-align: center;
  color: #52525b;
  font-weight: 700;
}

.tombol-arah:focus-visible,
.angka:focus-visible {
  outline: 2px solid #9a3412;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .baris,
  .tombol-arah,
  .angka {
    animation: none;
    transition: none;
  }
}`,
    js: `const data = [
  ['Ritme Tipografi Editorial', 'Tipografi'],
  ['Mengukur Kontras Warna', 'Aksesibilitas'],
  ['Grid Responsif Tanpa Rumit', 'Tata Letak'],
  ['Gerak Mikro yang Terkendali', 'Interaksi'],
  ['Menyusun Hierarki Navigasi', 'Arsitektur'],
  ['Sistem Spasi Konsisten', 'Desain'],
  ['Formulir Tanpa Hambatan', 'Produk'],
  ['Ikon Vektor yang Tajam', 'Grafis'],
  ['Memilih Palet Netral Hangat', 'Warna'],
  ['Struktur Kartu Informasi', 'Tata Letak'],
  ['Uji Fokus Papan Ketik', 'Aksesibilitas'],
  ['Kinerja Animasi Komposit', 'Performa']
];

const daftar = akar.querySelector('.daftar-isi');
const rentang = akar.querySelector('.rentang');
const grup = akar.querySelector('.angka-grup');
const sebelum = akar.querySelector('#sebelum');
const sesudah = akar.querySelector('#sesudah');
const totalHal = 6;
let hal = 1;

const daftarNomor = (kini) => {
  if (kini <= 2) return [1, 2, 3, '...', 6];
  if (kini >= 5) return [1, '...', 4, 5, 6];
  return [1, '...', kini, '...', 6];
};

const render = () => {
  const mulai = (hal - 1) * 2;
  const potong = data.slice(mulai, mulai + 2);
  daftar.innerHTML = '';
  potong.forEach(([judul, tag]) => {
    const li = document.createElement('li');
    li.className = 'baris';
    const s1 = document.createElement('span');
    s1.className = 'judul-baris';
    s1.textContent = judul;
    const s2 = document.createElement('span');
    s2.className = 'tag';
    s2.textContent = tag;
    li.append(s1, s2);
    daftar.append(li);
  });

  rentang.textContent = 'Menampilkan ' + (mulai + 1) + '-' + (mulai + potong.length) + ' dari ' + data.length + ' tulisan';
  sebelum.disabled = hal === 1;
  sesudah.disabled = hal === totalHal;

  grup.innerHTML = '';
  daftarNomor(hal).forEach((item) => {
    if (item === '...') {
      const span = document.createElement('span');
      span.className = 'titik';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = '...';
      grup.append(span);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'angka';
      btn.textContent = String(item);
      btn.setAttribute('aria-label', 'Halaman ' + item);
      if (item === hal) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', () => {
        hal = item;
        render();
      });
      grup.append(btn);
    }
  });
};

sebelum.addEventListener('click', () => {
  if (hal > 1) {
    hal -= 1;
    render();
  }
});

sesudah.addEventListener('click', () => {
  if (hal < totalHal) {
    hal += 1;
    render();
  }
});

render();`
  },
  {
    nama: "Stepper Pembayaran",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada alur bertahap seperti pembayaran atau pendaftaran agar pengguna selalu tahu posisi dan sisa langkah.",
    butuh: [
      "3-4 tahap berurutan dengan judul singkat 1 kata agar muat di layar ponsel",
      "Validasi tiap tahap sebelum tombol Lanjut membuka tahap berikutnya",
      "Atribut aria-current step pada tahap aktif dan status selesai yang bisa diklik ulang",
      "Didukung penuh di semua peramban modern tanpa library tambahan"
    ],
    prompt: "Buat stepper proses pembayaran 3 tahap (Alamat, Pengiriman, Konfirmasi) beserta panel isi dan tombol Kembali serta Lanjut minimal 40px. Di antara indikator tahap terdapat garis progres yang diisi memakai transform scaleX dari 0 ke 0.5 lalu 1 selama 320ms cubic-bezier(0.22,1,0.36,1). Tahap selesai berubah warna aksen dengan ikon centang SVG dan dapat diklik untuk kembali meninjau. Pergantian panel memakai pudar dan geser translateX(10px) ke 0 selama 220ms. Tidak perlu gambar luar. Di HP, label tahap tetap terbaca rapi di bawah lingkaran angka. Hormati prefers-reduced-motion dengan mematikan transisi, dan tetap berfungsi tanpa animation-timeline.",
    html: `<div class="layar">
  <section class="kotak" aria-label="Proses pembayaran">
    <div class="jalur">
      <div class="rel" aria-hidden="true"><div class="isi-rel"></div></div>
      <ol class="langkah">
        <li>
          <button class="bulat" type="button" data-tahap="0" aria-current="step">
            <span class="nomor">1</span>
            <span class="label">Alamat</span>
          </button>
        </li>
        <li>
          <button class="bulat" type="button" data-tahap="1">
            <span class="nomor">2</span>
            <span class="label">Pengiriman</span>
          </button>
        </li>
        <li>
          <button class="bulat" type="button" data-tahap="2">
            <span class="nomor">3</span>
            <span class="label">Konfirmasi</span>
          </button>
        </li>
      </ol>
    </div>
    <div class="badan">
      <div class="tahap-isi" data-panel="0">
        <h2 class="judul">Alamat Penerima</h2>
        <p class="teks">Raka Pratama · Jl. Melati No. 18, Bandung 40115</p>
        <p class="catatan-kecil">Catatan: Titipkan di pos keamanan bila gerbang tertutup.</p>
      </div>
      <div class="tahap-isi" data-panel="1" hidden>
        <h2 class="judul">Pilih Layanan Kirim</h2>
        <div class="opsi-kirim">
          <label class="kartu-opsi"><input type="radio" name="kurir" checked><span>Reguler 2-3 hari · Rp 18.000</span></label>
          <label class="kartu-opsi"><input type="radio" name="kurir"><span>Kilat 1 hari · Rp 34.000</span></label>
        </div>
      </div>
      <div class="tahap-isi" data-panel="2" hidden>
        <h2 class="judul">Ringkasan Tagihan</h2>
        <div class="baris-total"><span>Total Pembayaran</span><strong>Rp 485.000</strong></div>
        <p class="catatan-kecil">Pembayaran diverifikasi otomatis setelah tombol ditekan.</p>
      </div>
      <div class="tahap-isi" data-panel="3" hidden>
        <h2 class="judul">Pesanan Diterima</h2>
        <p class="teks">Nomor pesanan #SR-4092 sedang dipersiapkan oleh tim gudang.</p>
      </div>
    </div>
    <div class="kaki">
      <button class="btn-sekunder" type="button" id="kembali" disabled>Kembali</button>
      <button class="btn-utama" type="button" id="lanjut">Lanjut</button>
    </div>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f5f6f8;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3cqmin, 28px);
}

.kotak {
  width: min(100%, 540px);
  background: #ffffff;
  border: 1px solid #dce1e8;
  border-radius: clamp(14px, 2.5cqmin, 20px);
  padding: clamp(14px, 3.5cqmin, 26px);
  display: grid;
  gap: clamp(14px, 3cqh, 22px);
}

.jalur {
  position: relative;
}

.rel {
  position: absolute;
  top: 20px;
  left: 16%;
  right: 16%;
  height: 3px;
  background: #e2e8f0;
  border-radius: 99px;
  overflow: hidden;
}

.isi-rel {
  height: 100%;
  background: #0f766e;
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.langkah {
  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.bulat {
  width: 100%;
  min-height: 44px;
  border: 0;
  background: transparent;
  display: grid;
  justify-items: center;
  gap: 6px;
  cursor: pointer;
  color: #475569;
  font-family: inherit;
}

.nomor {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: #ffffff;
  border: 2px solid #cbd5e1;
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 700;
  transition: background-color 0.24s ease, border-color 0.24s ease, color 0.24s ease, transform 0.24s ease;
}

.bulat[aria-current="step"] .nomor {
  border-color: #0f766e;
  background: #0f766e;
  color: #ffffff;
  transform: scale(1.06);
}

.bulat[data-selesai="true"] .nomor {
  border-color: #0f766e;
  background: #ccfbf1;
  color: #0f766e;
}

.label {
  font-size: clamp(11px, 1.7cqw, 13px);
  font-weight: 600;
}

.bulat[aria-current="step"] .label {
  color: #0f172a;
}

.badan {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: clamp(12px, 3cqmin, 18px);
}

.tahap-isi {
  display: grid;
  gap: 8px;
  animation: geser-tahap 0.22s ease-out both;
}

.tahap-isi[hidden] {
  display: none;
}

@keyframes geser-tahap {
  from {
    opacity: 0;
    transform: translateX(10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.judul {
  font-size: clamp(15px, 2.4cqw, 18px);
  letter-spacing: -0.01em;
}

.teks {
  font-size: clamp(13px, 1.9cqw, 15px);
  line-height: 1.5;
  color: #334155;
}

.catatan-kecil {
  font-size: clamp(12px, 1.6cqw, 13px);
  color: #475569;
}

.opsi-kirim {
  display: grid;
  gap: 8px;
}

.kartu-opsi {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 6px 10px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: clamp(12px, 1.8cqw, 14px);
  cursor: pointer;
}

.baris-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: clamp(14px, 2cqw, 16px);
  padding: 6px 0;
}

.kaki {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.btn-sekunder,
.btn-utama {
  min-height: clamp(40px, 10cqmin, 44px);
  padding: 0 clamp(14px, 3cqw, 20px);
  border-radius: 10px;
  font-size: clamp(13px, 1.8cqw, 15px);
  font-weight: 600;
  cursor: pointer;
}

.btn-sekunder {
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}

.btn-sekunder:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-utama {
  border: 0;
  background: #0f766e;
  color: #ffffff;
}

.bulat:focus-visible,
.btn-sekunder:focus-visible,
.btn-utama:focus-visible {
  outline: 2px solid #0f766e;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .isi-rel,
  .nomor,
  .tahap-isi {
    transition: none;
    animation: none;
  }
}`,
    js: `const tombolTahap = Array.from(akar.querySelectorAll('.bulat'));
const panelTahap = Array.from(akar.querySelectorAll('.tahap-isi'));
const isiRel = akar.querySelector('.isi-rel');
const kembali = akar.querySelector('#kembali');
const lanjut = akar.querySelector('#lanjut');
let tahap = 0;

const perbarui = () => {
  const progres = tahap >= 2 ? 1 : tahap * 0.5;
  isiRel.style.transform = 'scaleX(' + progres + ')';

  tombolTahap.forEach((btn, i) => {
    const nomor = btn.querySelector('.nomor');
    if (i < tahap) {
      btn.dataset.selesai = 'true';
      btn.removeAttribute('aria-current');
      nomor.textContent = '✓';
    } else if (i === tahap && tahap < 3) {
      delete btn.dataset.selesai;
      btn.setAttribute('aria-current', 'step');
      nomor.textContent = String(i + 1);
    } else {
      delete btn.dataset.selesai;
      btn.removeAttribute('aria-current');
      nomor.textContent = String(i + 1);
    }
  });

  panelTahap.forEach((p, i) => {
    p.hidden = i !== tahap;
  });

  kembali.disabled = tahap === 0 || tahap === 3;
  if (tahap === 3) {
    lanjut.textContent = 'Ulangi';
  } else if (tahap === 2) {
    lanjut.textContent = 'Bayar Sekarang';
  } else {
    lanjut.textContent = 'Lanjut';
  }
};

tombolTahap.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    if (i <= tahap && tahap < 3) {
      tahap = i;
      perbarui();
    }
  });
});

kembali.addEventListener('click', () => {
  if (tahap > 0 && tahap < 3) {
    tahap -= 1;
    perbarui();
  }
});

lanjut.addEventListener('click', () => {
  tahap = tahap === 3 ? 0 : tahap + 1;
  perbarui();
});

perbarui();`
  },
  {
    nama: "Sidebar Bisa Dilipat",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada aplikasi dasbor agar ruang kerja tetap luas saat navigasi samping diperkecil menjadi deretan ikon.",
    butuh: [
      "Ikon SVG 20x20px yang mudah dikenali bahkan tanpa teks pendamping",
      "Label singkat 1 kata per menu serta tooltip atau atribut title saat dalam mode ringkas",
      "Kontras tinggi minimal 4.5:1 pada tema gelap bilah samping",
      "Didukung semua peramban modern; memakai elemen input checkbox dan radio asli"
    ],
    prompt: "Buat sidebar dasbor yang bisa dilipat antara mode ikon ringkas dan mode label penuh tanpa JavaScript. Struktur memakai checkbox tersembunyi yang terhubung ke label tombol lipat minimal 40px, diikuti 4 menu radio dengan ikon SVG inline dan ruang konten di sisi kanan. Saat dibuka, tombol lipat berputar 180 derajat selama 240ms cubic-bezier(0.22,1,0.36,1), laci label melebar halus lewat clip-path inset selama 260ms, dan teks menu muncul dengan pudar serta translateX(-6px) ke 0. Di HP, sidebar tetap ringkas secara bawaan agar ruang baca tidak terhimpit. Hormati prefers-reduced-motion dengan menonaktifkan transisi, dan tetap bekerja penuh tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <input class="saklar" type="checkbox" id="lipat-nav" aria-label="Lipat atau buka bilah samping">
  <input class="pilih-menu" type="radio" name="nav-samping" id="m-1" checked>
  <input class="pilih-menu" type="radio" name="nav-samping" id="m-2">
  <input class="pilih-menu" type="radio" name="nav-samping" id="m-3">
  <input class="pilih-menu" type="radio" name="nav-samping" id="m-4">
  <aside class="bilah" aria-label="Navigasi ruang kerja">
    <div class="atas-bilah">
      <label class="tombol-lipat" for="lipat-nav" title="Buka atau lipat sidebar">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
      </label>
      <span class="nama-merek">Kala Kerja</span>
    </div>
    <nav class="daftar-menu">
      <label class="item i1" for="m-1" title="Ringkasan">
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor"></rect><rect x="11" y="3" width="6" height="6" rx="1.5" fill="currentColor"></rect><rect x="3" y="11" width="6" height="6" rx="1.5" fill="currentColor"></rect><rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor"></rect></svg>
        <span class="teks-menu">Ringkasan</span>
      </label>
      <label class="item i2" for="m-2" title="Proyek">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" fill="currentColor"></path></svg>
        <span class="teks-menu">Proyek</span>
      </label>
      <label class="item i3" for="m-3" title="Tim">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="7.5" cy="7" r="3" fill="currentColor"></circle><path d="M2.5 16a5 5 0 0 1 10 0" fill="currentColor"></path><circle cx="14" cy="8" r="2.2" fill="currentColor"></circle><path d="M12.5 16a3.5 3.5 0 0 1 5 0" fill="currentColor"></path></svg>
        <span class="teks-menu">Tim</span>
      </label>
      <label class="item i4" for="m-4" title="Setelan">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M15.7 4.3l-1.4 1.4M5.7 14.3l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
        <span class="teks-menu">Setelan</span>
      </label>
    </nav>
  </aside>
  <main class="ruang">
    <p class="sub">RUANG KERJA AKTIF</p>
    <h1 class="judul-ruang">Kelola pekerjaan tanpa layar penuh sesak.</h1>
    <p class="ket-ruang">Tekan tombol panah pada bilah gelap di kiri untuk membuka atau melipat label navigasi.</p>
    <div class="angka-grid">
      <div class="kartu-stat"><span class="besar">14</span><span class="kecil">Tugas berjalan</span></div>
      <div class="kartu-stat"><span class="besar">92%</span><span class="kecil">Tepat jadwal</span></div>
    </div>
  </main>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  position: relative;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f4f6f9;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  grid-template-columns: clamp(60px, 14cqw, 68px) 1fr;
}

.saklar,
.pilih-menu {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.bilah {
  position: relative;
  z-index: 2;
  background: #141923;
  color: #f1f5f9;
  padding: clamp(10px, 2.5cqh, 16px) 10px;
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 2.5cqh, 18px);
  width: clamp(188px, 38cqw, 224px);
  clip-path: inset(0 calc(100% - clamp(60px, 14cqw, 68px)) 0 0);
  transition: clip-path 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.saklar:checked ~ .bilah {
  clip-path: inset(0 0 0 0);
}

.atas-bilah {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nama-merek {
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.2s ease, transform 0.24s ease;
}

.saklar:checked ~ .bilah .nama-merek {
  opacity: 1;
  transform: translateX(0);
}

.tombol-lipat {
  flex-shrink: 0;
  min-width: 40px;
  min-height: 40px;
  border-radius: 10px;
  background: #1e293b;
  color: #f1f5f9;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.tombol-lipat:hover {
  background: #334155;
}

.tombol-lipat svg {
  width: 18px;
  height: 18px;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.saklar:checked ~ .bilah .tombol-lipat svg {
  transform: rotate(180deg);
}

.saklar:focus-visible ~ .bilah .tombol-lipat {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}

.daftar-menu {
  display: grid;
  gap: 6px;
  margin-top: 8px;
}

.item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 42px;
  padding: 0 10px;
  border-radius: 10px;
  color: #cbd5e1;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.item svg {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.item:hover {
  background: #1e293b;
  color: #ffffff;
}

.teks-menu {
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.2s ease, transform 0.24s ease;
}

.saklar:checked ~ .bilah .teks-menu {
  opacity: 1;
  transform: translateX(0);
}

#m-1:checked ~ .bilah .i1,
#m-2:checked ~ .bilah .i2,
#m-3:checked ~ .bilah .i3,
#m-4:checked ~ .bilah .i4 {
  background: #0369a1;
  color: #ffffff;
}

.ruang {
  padding: clamp(16px, 4cqmin, 32px);
  display: grid;
  align-content: start;
  gap: clamp(10px, 2.2cqh, 16px);
}

.sub {
  font-size: clamp(11px, 1.5cqw, 12px);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #0369a1;
}

.judul-ruang {
  font-size: clamp(18px, 3.6cqw, 28px);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.ket-ruang {
  font-size: clamp(13px, 1.9cqw, 15px);
  line-height: 1.5;
  color: #475569;
  max-width: 44ch;
}

.angka-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(8px, 2cqw, 14px);
  max-width: 420px;
}

.kartu-stat {
  background: #ffffff;
  border: 1px solid #dde3ec;
  border-radius: 12px;
  padding: clamp(10px, 2.5cqmin, 16px);
  display: grid;
  gap: 2px;
}

.besar {
  font-size: clamp(20px, 3.8cqw, 28px);
  font-weight: 700;
}

.kecil {
  font-size: clamp(11px, 1.6cqw, 13px);
  color: #475569;
}

@media (prefers-reduced-motion: reduce) {
  .bilah,
  .nama-merek,
  .tombol-lipat,
  .tombol-lipat svg,
  .teks-menu,
  .item {
    transition: none;
  }
}`
  },
  {
    nama: "Navigasi Bawah Ponsel",
    kategori: "Navigasi",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada aplikasi web seluler agar empat tujuan utama selalu berada dalam jangkauan ibu jari.",
    butuh: [
      "Tepat 3-5 tujuan utama dengan ikon SVG 20px dan label maksimal 1 kata",
      "Ruang aman bawah (safe-area-inset-bottom) saat dipasang di aplikasi layar penuh iOS/Android",
      "Indikator aktif yang tidak hanya mengandalkan warna tetapi juga bentuk atau pil latar",
      "Didukung semua peramban modern tanpa JavaScript"
    ],
    prompt: "Buat navigasi bawah bergaya aplikasi ponsel dengan 4 tab utama (Beranda, Jelajah, Simpan, Profil) memakai radio dan label asli. Setiap item minimal 44x44px berisi ikon SVG inline dan teks singkat. Di bawah ikon terdapat pil sorotan yang meluncur memakai transform translateX(0% hingga 300%) selama 260ms cubic-bezier(0.22,1,0.36,1), sementara ikon aktif terangkat translateY(-2px) dan tampilan konten di atasnya berganti dengan pudar 200ms. Di HP, bilah memenuhi lebar layar; di layar lebar, bingkai dibatasi maksimal 420px agar proporsional. Hormati prefers-reduced-motion dengan mematikan transisi, dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="ponsel">
    <input class="rad" type="radio" name="bawah" id="nb-1" checked>
    <input class="rad" type="radio" name="bawah" id="nb-2">
    <input class="rad" type="radio" name="bawah" id="nb-3">
    <input class="rad" type="radio" name="bawah" id="nb-4">
    <main class="kanvas">
      <section class="tampil t1">
        <p class="kecil">BERANDA</p>
        <h1 class="judul">Pilihan kurasi pagi ini</h1>
        <div class="blok-sorot"><span>Kopi Gayo Seduh Dingin</span><strong>Terbaru</strong></div>
      </section>
      <section class="tampil t2">
        <p class="kecil">JELAJAH</p>
        <h1 class="judul">Temukan ruang dekat sini</h1>
        <div class="blok-sorot"><span>12 kedai buka sekarang</span><strong>2,4 km</strong></div>
      </section>
      <section class="tampil t3">
        <p class="kecil">SIMPAN</p>
        <h1 class="judul">Daftar favorit tersimpan</h1>
        <div class="blok-sorot"><span>4 tempat menunggu dikunjungi</span><strong>Tersimpan</strong></div>
      </section>
      <section class="tampil t4">
        <p class="kecil">PROFIL</p>
        <h1 class="judul">Nadia Kusuma</h1>
        <div class="blok-sorot"><span>Anggota sejak 2024</span><strong>180 poin</strong></div>
      </section>
    </main>
    <nav class="bilah-bawah" aria-label="Navigasi bawah">
      <span class="pil-aktif" aria-hidden="true"></span>
      <label class="tab-bawah l1" for="nb-1">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9.5L10 3l7 6.5V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9.5z" fill="currentColor"></path></svg>
        <span>Beranda</span>
      </label>
      <label class="tab-bawah l2" for="nb-2">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
        <span>Jelajah</span>
      </label>
      <label class="tab-bawah l3" for="nb-3">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h10a1 1 0 0 1 1 1v13l-6-3.5L4 17V4a1 1 0 0 1 1-1z" fill="currentColor"></path></svg>
        <span>Simpan</span>
      </label>
      <label class="tab-bawah l4" for="nb-4">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.5" fill="currentColor"></circle><path d="M4 17a6 6 0 0 1 12 0" fill="currentColor"></path></svg>
        <span>Profil</span>
      </label>
    </nav>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f0ebe3;
  color: #1c1917;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(8px, 2cqmin, 20px);
}

.ponsel {
  width: min(100%, 420px);
  height: min(100%, 460px);
  min-height: 290px;
  background: #faf7f2;
  border: 1px solid #dfd7cb;
  border-radius: clamp(16px, 3cqmin, 24px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.rad {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.kanvas {
  flex: 1;
  padding: clamp(16px, 4cqmin, 28px);
  display: grid;
  align-content: center;
}

.tampil {
  display: none;
  gap: 10px;
  animation: muncul-isi 0.2s ease-out both;
}

@keyframes muncul-isi {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

#nb-1:checked ~ .kanvas .t1,
#nb-2:checked ~ .kanvas .t2,
#nb-3:checked ~ .kanvas .t3,
#nb-4:checked ~ .kanvas .t4 {
  display: grid;
}

.kecil {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #be123c;
}

.judul {
  font-size: clamp(20px, 5cqw, 26px);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.blok-sorot {
  margin-top: 6px;
  background: #ffffff;
  border: 1px solid #e7dfd3;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.blok-sorot strong {
  color: #be123c;
  font-size: 12px;
  background: #ffe4e6;
  padding: 4px 10px;
  border-radius: 999px;
}

.bilah-bawah {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #ffffff;
  border-top: 1px solid #e7dfd3;
  padding: 6px;
}

.pil-aktif {
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 6px;
  width: calc((100% - 12px) / 4);
  border-radius: 12px;
  background: #ffe4e6;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

#nb-1:checked ~ .bilah-bawah .pil-aktif {
  transform: translateX(0%);
}

#nb-2:checked ~ .bilah-bawah .pil-aktif {
  transform: translateX(100%);
}

#nb-3:checked ~ .bilah-bawah .pil-aktif {
  transform: translateX(200%);
}

#nb-4:checked ~ .bilah-bawah .pil-aktif {
  transform: translateX(300%);
}

.tab-bawah {
  position: relative;
  z-index: 1;
  min-height: 52px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 3px;
  color: #57534e;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 12px;
  transition: color 0.2s ease, transform 0.2s ease;
}

.tab-bawah svg {
  width: 20px;
  height: 20px;
}

#nb-1:checked ~ .bilah-bawah .l1,
#nb-2:checked ~ .bilah-bawah .l2,
#nb-3:checked ~ .bilah-bawah .l3,
#nb-4:checked ~ .bilah-bawah .l4 {
  color: #be123c;
  transform: translateY(-2px);
}

#nb-1:focus-visible ~ .bilah-bawah .l1,
#nb-2:focus-visible ~ .bilah-bawah .l2,
#nb-3:focus-visible ~ .bilah-bawah .l3,
#nb-4:focus-visible ~ .bilah-bawah .l4 {
  outline: 2px solid #be123c;
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .tampil,
  .pil-aktif,
  .tab-bawah {
    animation: none;
    transition: none;
  }
}`
  },
  {
    nama: "Kontrol Tersegmentasi",
    kategori: "Navigasi",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk beralih cepat di antara dua atau tiga mode tampilan, filter, atau periode harga yang saling eksklusif.",
    butuh: [
      "2-4 opsi pendek dengan panjang kata seimbang agar kolom sama lebar",
      "Grup radio asli dalam fieldset dan legend untuk dukungan panah papan ketik bawaan",
      "Kontras teks minimal 4.5:1 baik di pil aktif maupun di jalur latar",
      "Didukung penuh di semua peramban modern tanpa JavaScript"
    ],
    prompt: "Buat kontrol tersegmentasi 3 pilihan (Bulanan, Tahunan, Tim) memakai fieldset, input radio, dan label minimal 40px. Pil putih aktif meluncur mulus di belakang pilihan lewat transform translateX(0%, 100%, 200%) selama 260ms cubic-bezier(0.22,1,0.36,1). Di bawahnya, kartu harga berubah mengikuti pilihan dengan pudar dan geser vertikal 6px selama 200ms. Tidak memerlukan gambar eksternal. Di HP, tiga kolom tetap sejajar dan nyaman ditekan ibu jari. Hormati prefers-reduced-motion dengan menghilangkan transisi dan animasi, serta tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <section class="kartu" aria-label="Pilihan paket">
    <input class="rad" type="radio" name="paket" id="pk-1" checked>
    <input class="rad" type="radio" name="paket" id="pk-2">
    <input class="rad" type="radio" name="paket" id="pk-3">
    <p class="atas">PILIH PERIODE</p>
    <fieldset class="segmen">
      <legend class="sr">Periode langganan</legend>
      <span class="pil" aria-hidden="true"></span>
      <label class="opsi o1" for="pk-1">Bulanan</label>
      <label class="opsi o2" for="pk-2">Tahunan</label>
      <label class="opsi o3" for="pk-3">Tim</label>
    </fieldset>
    <div class="hasil">
      <div class="harga h1">
        <p class="angka">Rp 79.000<span>/bulan</span></p>
        <p class="ket">Tagihan fleksibel per bulan, bisa dibatalkan kapan saja.</p>
      </div>
      <div class="harga h2">
        <p class="angka">Rp 64.000<span>/bulan</span></p>
        <p class="ket">Ditagih tahunan, hemat 19% dibanding paket bulanan.</p>
      </div>
      <div class="harga h3">
        <p class="angka">Rp 189.000<span>/bulan</span></p>
        <p class="ket">Mencakup 5 kursi anggota dan ruang arsip bersama.</p>
      </div>
    </div>
  </section>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f3f4f6;
  color: #111827;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3cqmin, 28px);
}

.kartu {
  width: min(100%, 460px);
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: clamp(16px, 2.8cqmin, 22px);
  padding: clamp(16px, 4cqmin, 28px);
  display: grid;
  gap: clamp(14px, 3cqh, 20px);
}

.rad,
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.atas {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #3730a3;
}

.segmen {
  position: relative;
  border: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #e5e7eb;
  border-radius: 12px;
  padding: 4px;
}

.pil {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / 3);
  background: #ffffff;
  border-radius: 9px;
  box-shadow: 0 2px 6px rgba(17, 24, 39, 0.1);
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

#pk-1:checked ~ .segmen .pil {
  transform: translateX(0%);
}

#pk-2:checked ~ .segmen .pil {
  transform: translateX(100%);
}

#pk-3:checked ~ .segmen .pil {
  transform: translateX(200%);
}

.opsi {
  position: relative;
  z-index: 1;
  min-height: 42px;
  display: grid;
  place-items: center;
  font-size: clamp(13px, 2cqw, 15px);
  font-weight: 600;
  color: #4b5563;
  cursor: pointer;
  border-radius: 9px;
  transition: color 0.2s ease;
}

#pk-1:checked ~ .segmen .o1,
#pk-2:checked ~ .segmen .o2,
#pk-3:checked ~ .segmen .o3 {
  color: #111827;
}

#pk-1:focus-visible ~ .segmen .o1,
#pk-2:focus-visible ~ .segmen .o2,
#pk-3:focus-visible ~ .segmen .o3 {
  outline: 2px solid #3730a3;
  outline-offset: 2px;
}

.harga {
  display: none;
  gap: 6px;
  padding: clamp(12px, 3cqmin, 18px);
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  animation: tampil-harga 0.2s ease-out both;
}

@keyframes tampil-harga {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

#pk-1:checked ~ .hasil .h1,
#pk-2:checked ~ .hasil .h2,
#pk-3:checked ~ .hasil .h3 {
  display: grid;
}

.angka {
  font-size: clamp(22px, 4.5cqw, 30px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #111827;
}

.angka span {
  font-size: clamp(13px, 2cqw, 15px);
  font-weight: 500;
  color: #4b5563;
  margin-left: 4px;
}

.ket {
  font-size: clamp(12px, 1.8cqw, 14px);
  line-height: 1.5;
  color: #4b5563;
}

@media (prefers-reduced-motion: reduce) {
  .pil,
  .opsi,
  .harga {
    transition: none;
    animation: none;
  }
}`
  },
  {
    nama: "Akordeon Bertingkat",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada dokumentasi atau katalog bercabang agar pengguna dapat menelusuri subkategori tanpa meninggalkan daftar.",
    butuh: [
      "Maksimal 2-3 tingkat kedalaman agar indentasi tetap nyaman dibaca di layar sempit",
      "Elemen details dan summary asli supaya tombol Enter, Spasi, dan pembaca layar otomatis bekerja",
      "Garis pemandu tipis di sisi kiri sublevel untuk memperjelas hubungan induk dan anak",
      "Didukung penuh di semua peramban modern tanpa JavaScript"
    ],
    prompt: "Buat menu akordeon bertingkat dua level memakai elemen details dan summary asli. Level pertama menampilkan grup utama dengan target sentuh minimal 44px dan ikon panah SVG yang berputar 90 derajat selama 220ms cubic-bezier(0.22,1,0.36,1) saat dibuka. Di dalamnya terdapat subgrup details bertingkat dengan garis pemandu vertikal tipis dan tautan halaman yang masuk dengan pudar serta translateY(-4px) ke 0 selama 200ms. Tidak membutuhkan gambar eksternal. Di HP, menu memenuhi lebar kontainer dan dapat digulung secara vertikal bila seluruh cabang dibuka. Hormati prefers-reduced-motion dengan mematikan transisi, dan tetap bekerja tanpa animation-timeline.",
    html: `<div class="layar">
  <nav class="pohon" aria-label="Panduan sistem desain">
    <h1 class="judul">Panduan Sistem</h1>
    <details class="grup" open>
      <summary class="kepala-grup">
        <span>Dasar Desain</span>
        <svg class="panah" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
      </summary>
      <div class="cabang">
        <details class="subgrup" open>
          <summary class="kepala-sub">
            <span>Tipografi</span>
            <svg class="panah" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          </summary>
          <ul class="tautan-list">
            <li><a href="#skala">Skala Huruf</a></li>
            <li><a href="#jarak">Jarak Baris</a></li>
          </ul>
        </details>
        <details class="subgrup">
          <summary class="kepala-sub">
            <span>Warna</span>
            <svg class="panah" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          </summary>
          <ul class="tautan-list">
            <li><a href="#kontras">Rasio Kontras</a></li>
            <li><a href="#netral">Palet Netral</a></li>
          </ul>
        </details>
      </div>
    </details>
    <details class="grup">
      <summary class="kepala-grup">
        <span>Komponen Inti</span>
        <svg class="panah" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
      </summary>
      <div class="cabang">
        <details class="subgrup">
          <summary class="kepala-sub">
            <span>Navigasi</span>
            <svg class="panah" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
          </summary>
          <ul class="tautan-list">
            <li><a href="#bilah">Bilah Atas</a></li>
            <li><a href="#jejak">Jejak Halaman</a></li>
          </ul>
        </details>
      </div>
    </details>
  </nav>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f7f8f5;
  color: #1a1f16;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  justify-items: center;
  align-content: start;
  padding: clamp(12px, 3cqmin, 28px);
}

.pohon {
  width: min(100%, 480px);
  background: #ffffff;
  border: 1px solid #dfe3d8;
  border-radius: clamp(14px, 2.5cqmin, 20px);
  padding: clamp(14px, 3cqmin, 22px);
  display: grid;
  gap: 8px;
}

.judul {
  font-size: clamp(17px, 3.2cqw, 22px);
  letter-spacing: -0.02em;
  margin-bottom: 4px;
}

.grup {
  border: 1px solid #e6eadf;
  border-radius: 12px;
  overflow: hidden;
}

.kepala-grup,
.kepala-sub {
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: 0 14px;
  cursor: pointer;
  font-weight: 600;
  font-size: clamp(13px, 2cqw, 15px);
}

.kepala-grup::-webkit-details-marker,
.kepala-sub::-webkit-details-marker {
  display: none;
}

.kepala-grup {
  background: #f7f8f5;
}

.kepala-grup:hover,
.kepala-sub:hover {
  background: #ecfccb;
  color: #365314;
}

.panah {
  width: 18px;
  height: 18px;
  color: #4d5548;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.grup[open] > .kepala-grup .panah,
.subgrup[open] > .kepala-sub .panah {
  transform: rotate(90deg);
  color: #3f6212;
}

.cabang {
  padding: 6px 10px 10px 16px;
  border-left: 2px solid #d9e2c8;
  margin-left: 14px;
  display: grid;
  gap: 4px;
  animation: buka-cabang 0.2s ease-out both;
}

.tautan-list {
  list-style: none;
  padding-left: 14px;
  border-left: 2px solid #e6eadf;
  margin-left: 10px;
  display: grid;
  gap: 2px;
  animation: buka-cabang 0.2s ease-out both;
}

@keyframes buka-cabang {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tautan-list a {
  display: flex;
  align-items: center;
  min-height: 40px;
  padding: 0 10px;
  border-radius: 8px;
  color: #365314;
  text-decoration: none;
  font-size: clamp(13px, 1.8cqw, 14px);
  font-weight: 500;
}

.tautan-list a:hover {
  background: #f7f8f5;
}

.kepala-grup:focus-visible,
.kepala-sub:focus-visible,
.tautan-list a:focus-visible {
  outline: 2px solid #3f6212;
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .panah,
  .cabang,
  .tautan-list {
    transition: none;
    animation: none;
  }
}`
  },
  {
    nama: "Tombol Atas Cincin Progres",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada artikel atau katalog panjang agar pembaca melihat kemajuan baca sekaligus bisa kembali ke atas sekali ketuk.",
    butuh: [
      "Kontainer artikel bergulir dengan tinggi minimal 2 kali tinggi layar agar cincin terasa manfaatnya",
      "Ikon panah atas dan cincin lingkaran SVG dengan keliling stroke-dasharray terukur",
      "Listener gulir pasif yang dibatasi requestAnimationFrame agar tidak menghambat bingkai",
      "Didukung semua peramban modern; cadangan gulir instan saat prefers-reduced-motion aktif"
    ],
    prompt: "Buat tombol kembali ke atas berdiameter 48px di pojok kanan bawah kontainer artikel bergulir dengan cincin progres SVG di sekelilingnya. Saat pengguna menggulir artikel, listener pasif memakai requestAnimationFrame untuk memperbarui stroke-dashoffset cincin dari 0% hingga 100%, sementara opacity tombol naik dari 0.6 ke 1 dan skala mengembang 1.04 saat aktif selama 200ms ease-out. Klik tombol menggulir mulus ke puncak artikel. Tidak butuh gambar eksternal; isi artikel memakai tipografi editorial bersih. Di HP, tombol tetap berjarak aman 14px dari tepi. Hormati prefers-reduced-motion dengan menggulir instan dan mematikan transisi, serta tetap bekerja penuh tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <div class="artikel" tabindex="0" aria-label="Artikel bergulir">
    <header class="kepala">
      <p class="label">ESAI ANTARMUKA</p>
      <h1 class="judul">Ritme dalam Membaca Layar</h1>
      <p class="petunjuk">Gulir ke bawah untuk melihat cincin progres terisi, lalu ketuk tombol di kanan bawah.</p>
    </header>
    <section class="bab">
      <h2>1. Menjaga Jarak Pandang</h2>
      <p>Ruang kosong bukan sisa yang terbuang, melainkan jeda yang membantu mata mengenali kelompok informasi tanpa kelelahan.</p>
    </section>
    <section class="bab">
      <h2>2. Skala yang Konsisten</h2>
      <p>Ketika judul, subjudul, dan teks tubuh mengikuti tangga ukuran yang jelas, pembaca dapat memindai halaman dalam hitungan detik.</p>
    </section>
    <blockquote class="kutipan">Antarmuka yang baik terasa tenang bahkan ketika memuat banyak informasi.</blockquote>
    <section class="bab">
      <h2>3. Umpan Balik yang Terukur</h2>
      <p>Indikator progres kecil memberi orientasi tanpa merebut perhatian dari bacaan utama. Begitu pembaca mencapai bagian akhir, satu ketukan mengembalikan mereka ke puncak halaman.</p>
    </section>
    <section class="bab">
      <h2>4. Penutup</h2>
      <p>Anda telah mencapai akhir tulisan. Tekan tombol cincin di pojok kanan bawah untuk kembali ke awal artikel.</p>
    </section>
  </div>
  <button class="ke-atas" type="button" aria-label="Kembali ke atas">
    <svg class="cincin" viewBox="0 0 48 48" aria-hidden="true">
      <circle class="jejak" cx="24" cy="24" r="20"></circle>
      <circle class="isi-cincin" cx="24" cy="24" r="20"></circle>
    </svg>
    <svg class="panah" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 15V5M5.5 9.5L10 5l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  </button>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #fafaf9;
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
}

.artikel {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding: clamp(16px, 4cqmin, 32px) clamp(16px, 5cqw, 40px) 76px;
  display: grid;
  gap: clamp(16px, 4cqh, 28px);
  align-content: start;
}

.artikel:focus-visible {
  outline: 2px solid #b91c1c;
  outline-offset: -2px;
}

.kepala,
.bab,
.kutipan {
  max-width: 56ch;
}

.label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #b91c1c;
}

.judul {
  font-size: clamp(22px, 4.4cqw, 34px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 4px 0 8px;
}

.petunjuk {
  font-size: clamp(12px, 1.8cqw, 14px);
  color: #52525b;
}

.bab h2 {
  font-size: clamp(15px, 2.5cqw, 19px);
  margin-bottom: 6px;
}

.bab p {
  font-size: clamp(13px, 2cqw, 15px);
  line-height: 1.65;
  color: #3f3f46;
}

.kutipan {
  border-left: 3px solid #b91c1c;
  padding: 8px 0 8px 14px;
  font-size: clamp(15px, 2.4cqw, 18px);
  font-weight: 600;
  line-height: 1.45;
  color: #18181b;
}

.ke-atas {
  position: absolute;
  right: clamp(14px, 3cqw, 24px);
  bottom: clamp(14px, 3cqh, 24px);
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  color: #18181b;
  box-shadow: 0 6px 18px rgba(24, 24, 27, 0.14);
  display: grid;
  place-items: center;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.ke-atas[data-aktif="true"] {
  opacity: 1;
}

.ke-atas:hover {
  transform: translateY(-2px) scale(1.04);
}

.ke-atas:focus-visible {
  outline: 2px solid #b91c1c;
  outline-offset: 3px;
}

.cincin {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.jejak {
  fill: none;
  stroke: #e4e4e7;
  stroke-width: 3;
}

.isi-cincin {
  fill: none;
  stroke: #b91c1c;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 125.66;
  stroke-dashoffset: 125.66;
}

.panah {
  position: relative;
  width: 20px;
  height: 20px;
}

@media (prefers-reduced-motion: reduce) {
  .ke-atas {
    transition: none;
  }
}`,
    js: `const artikel = akar.querySelector('.artikel');
const tombol = akar.querySelector('.ke-atas');
const cincin = akar.querySelector('.isi-cincin');
const keliling = 125.66;
let dijadwalkan = false;

const hitung = () => {
  dijadwalkan = false;
  const maks = artikel.scrollHeight - artikel.clientHeight;
  const rasio = maks > 0 ? Math.min(1, Math.max(0, artikel.scrollTop / maks)) : 0;
  cincin.style.strokeDashoffset = String(keliling * (1 - rasio));
  tombol.dataset.aktif = rasio > 0.04 ? 'true' : 'false';
};

artikel.addEventListener('scroll', () => {
  if (!dijadwalkan) {
    dijadwalkan = true;
    requestAnimationFrame(hitung);
  }
}, { passive: true });

tombol.addEventListener('click', () => {
  const kurangGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  artikel.scrollTo({ top: 0, behavior: kurangGerak ? 'auto' : 'smooth' });
});

hitung();`
  },
  {
    nama: "Tombol Aksi Mengambang",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai saat satu tindakan utama dan dua sampai tiga pintasan cepat harus selalu siap dijangkau di pojok layar.",
    butuh: [
      "1 aksi utama dan 2-4 pilihan cepat yang benar-benar sering dipakai",
      "Label teks di samping tiap ikon pilihan agar maknanya langsung jelas tanpa menebak",
      "Atribut aria-expanded, penutupan lewat tombol Escape, dan pemulihan fokus ke tombol utama",
      "Didukung semua peramban modern tanpa library tambahan"
    ],
    prompt: "Buat tombol aksi mengambang 52px di pojok kanan bawah ruang catatan yang membuka 3 pilihan cepat secara berurutan ke atas. Saat diklik, ikon tambah berputar 45 derajat menjadi silang selama 240ms cubic-bezier(0.22,1,0.36,1), sedangkan tiga tombol pilihan minimal 40px muncul bertahap dengan jeda 40ms lewat opacity dan translateY(12px) scale(0.92) ke posisi normal. Tekan Escape atau klik di luar untuk menutup dan mengembalikan fokus. Tidak butuh gambar eksternal. Di HP, tombol tetap lega dan tidak menutupi tajuk utama. Hormati prefers-reduced-motion dengan mematikan transisi dan jeda, serta tetap bekerja penuh tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <main class="papan">
    <header class="kepala">
      <p class="kecil">CATATAN KERJA</p>
      <h1 class="judul">Daftar Ringkas Hari Ini</h1>
    </header>
    <div class="kartu-grid">
      <article class="kartu"><h2>Sketsa Beranda</h2><p>Revisi jarak judul dan tombol utama.</p></article>
      <article class="kartu"><h2>Uji Papan Ketik</h2><p>Pastikan fokus terlihat di semua kontrol.</p></article>
      <article class="kartu"><h2>Siapkan Aset SVG</h2><p>Rapikan ikon 20px untuk bilah bawah.</p></article>
    </div>
    <p class="kabar" aria-live="polite">Pilih tombol tambah di kanan bawah untuk aksi cepat.</p>
  </main>
  <div class="wadah-fab">
    <div id="menu-fab" class="menu-fab" role="menu" aria-hidden="true">
      <button class="pilihan p3" type="button" role="menuitem" data-aksi="Jadwal rapat baru disiapkan">
        <span class="label-pilihan">Jadwal Rapat</span>
        <span class="ikon-pilihan" aria-hidden="true">
          <svg viewBox="0 0 20 20"><rect x="3" y="4" width="14" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"></rect><path d="M3 8h14M7 2v3M13 2v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>
        </span>
      </button>
      <button class="pilihan p2" type="button" role="menuitem" data-aksi="Unggah berkas siap dipilih">
        <span class="label-pilihan">Unggah Berkas</span>
        <span class="ikon-pilihan" aria-hidden="true">
          <svg viewBox="0 0 20 20"><path d="M10 13V4M6.5 7.5L10 4l3.5 3.5M4 15h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </span>
      </button>
      <button class="pilihan p1" type="button" role="menuitem" data-aksi="Catatan baru berhasil dibuat">
        <span class="label-pilihan">Catatan Baru</span>
        <span class="ikon-pilihan" aria-hidden="true">
          <svg viewBox="0 0 20 20"><path d="M4 16l3.5-1L15 7.5 12.5 5 5 12.5 4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path></svg>
        </span>
      </button>
    </div>
    <button class="fab-utama" type="button" aria-expanded="false" aria-controls="menu-fab" aria-label="Buka aksi cepat">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path>
      </svg>
    </button>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.layar {
  position: relative;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f6f5f2;
  color: #171717;
  font-family: system-ui, -apple-system, sans-serif;
}

.papan {
  padding: clamp(16px, 4cqmin, 32px);
  padding-bottom: 84px;
  display: grid;
  gap: clamp(12px, 2.5cqh, 18px);
  max-width: 660px;
}

.kecil {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #1e40af;
}

.judul {
  font-size: clamp(20px, 4cqw, 30px);
  letter-spacing: -0.02em;
  margin-top: 2px;
}

.kartu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: clamp(8px, 2cqmin, 14px);
}

.kartu {
  background: #ffffff;
  border: 1px solid #e5e2dc;
  border-radius: 12px;
  padding: clamp(12px, 2.5cqmin, 16px);
  display: grid;
  gap: 4px;
}

.kartu h2 {
  font-size: clamp(14px, 2cqw, 16px);
}

.kartu p {
  font-size: clamp(12px, 1.7cqw, 13px);
  line-height: 1.45;
  color: #525252;
}

.kabar {
  display: inline-block;
  width: fit-content;
  background: #dbeafe;
  color: #1e3a8a;
  font-size: clamp(12px, 1.7cqw, 13px);
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 999px;
}

.wadah-fab {
  position: absolute;
  right: clamp(14px, 3.5cqw, 24px);
  bottom: clamp(14px, 3.5cqh, 24px);
  display: grid;
  justify-items: end;
  gap: 10px;
  z-index: 4;
}

.menu-fab {
  display: grid;
  justify-items: end;
  gap: 8px;
  pointer-events: none;
}

.layar[data-buka="true"] .menu-fab {
  pointer-events: auto;
}

.pilihan {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  border: 0;
  background: transparent;
  cursor: pointer;
  opacity: 0;
  transform: translateY(12px) scale(0.92);
  transition: opacity 0.2s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.layar[data-buka="true"] .p1 {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 0ms;
}

.layar[data-buka="true"] .p2 {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 40ms;
}

.layar[data-buka="true"] .p3 {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 80ms;
}

.label-pilihan {
  background: #171717;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 7px 12px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(23, 23, 23, 0.16);
}

.ikon-pilihan {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  background: #ffffff;
  color: #1e40af;
  border: 1px solid #cbd5e1;
  box-shadow: 0 4px 12px rgba(23, 23, 23, 0.12);
  display: grid;
  place-items: center;
}

.ikon-pilihan svg {
  width: 19px;
  height: 19px;
}

.fab-utama {
  width: 52px;
  height: 52px;
  border: 0;
  border-radius: 999px;
  background: #1e40af;
  color: #ffffff;
  box-shadow: 0 8px 22px rgba(30, 64, 175, 0.32);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.22s ease, background-color 0.22s ease;
}

.fab-utama svg {
  width: 24px;
  height: 24px;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.layar[data-buka="true"] .fab-utama {
  background: #171717;
}

.layar[data-buka="true"] .fab-utama svg {
  transform: rotate(45deg);
}

.fab-utama:focus-visible,
.pilihan:focus-visible {
  outline: 2px solid #1e40af;
  outline-offset: 3px;
  border-radius: 10px;
}

@media (prefers-reduced-motion: reduce) {
  .pilihan,
  .fab-utama,
  .fab-utama svg {
    transition: none;
    transition-delay: 0ms;
  }
}`,
    js: `const layar = akar.querySelector('.layar');
const utama = akar.querySelector('.fab-utama');
const menu = akar.querySelector('.menu-fab');
const pilihan = akar.querySelectorAll('.pilihan');
const kabar = akar.querySelector('.kabar');

const atur = (buka, kembaliFokus) => {
  layar.dataset.buka = buka ? 'true' : 'false';
  utama.setAttribute('aria-expanded', buka ? 'true' : 'false');
  menu.setAttribute('aria-hidden', buka ? 'false' : 'true');
  pilihan.forEach((p) => {
    p.tabIndex = buka ? 0 : -1;
  });
  if (!buka && kembaliFokus) utama.focus();
};

utama.addEventListener('click', (e) => {
  e.stopPropagation();
  atur(layar.dataset.buka !== 'true', false);
});

pilihan.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    kabar.textContent = btn.dataset.aksi;
    atur(false, true);
  });
});

layar.addEventListener('click', () => {
  if (layar.dataset.buka === 'true') atur(false, false);
});

layar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && layar.dataset.buka === 'true') {
    atur(false, true);
  }
});

atur(false, false);`
  }
);
