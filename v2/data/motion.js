const MOTION = [
  {
    nama: "Naik halus",
    kategori: "Masuk",
    kapan: "Default aman buat kartu, judul, atau isi halaman yang baru muncul.",
    gerak: ".naik-halus",
    html: `<div class="kotak naik-halus"></div>`,
    css: `.naik-halus {
  animation: naik-halus 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes naik-halus {
  from { opacity: 0; translate: 0 24px; }
}`,
  },
  {
    nama: "Pop membal",
    kategori: "Masuk",
    kapan: "Badge, reaksi, atau centang sukses. Efek pegasnya murni dari linear().",
    gerak: ".pop",
    html: `<div class="kotak pop"></div>`,
    css: `.pop {
  animation: pop 0.6s both;
  animation-timing-function: linear(0, 0.5 12%, 1.12 28%, 1.16 34%, 0.97 58%, 1.01 78%, 1);
}
@keyframes pop {
  from { scale: 0; }
}`,
  },
  {
    nama: "Fokus dari blur",
    kategori: "Masuk",
    kapan: "Gambar utama atau judul besar. Jangan dipakai di banyak elemen sekaligus, blur itu berat.",
    gerak: ".dari-blur",
    html: `<div class="kotak dari-blur"></div>`,
    css: `.dari-blur {
  animation: dari-blur 0.7s ease-out both;
}
@keyframes dari-blur {
  from { opacity: 0; filter: blur(14px); scale: 1.08; }
}`,
  },
  {
    nama: "Buka tirai",
    kategori: "Masuk",
    kapan: "Foto atau banner yang dibuka dari satu sisi.",
    gerak: ".tirai",
    html: `<div class="kotak lebar tirai"></div>`,
    css: `.tirai {
  animation: tirai 0.8s cubic-bezier(0.7, 0, 0.2, 1) both;
}
@keyframes tirai {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0); }
}`,
  },
  {
    nama: "Masuk bergiliran",
    kategori: "Masuk",
    kapan: "Daftar atau grid. Jeda antar item diatur lewat --i.",
    gerak: ".giliran > *",
    html: `<div class="deret giliran">
  <div class="kotak kecil" style="--i: 0"></div>
  <div class="kotak kecil" style="--i: 1"></div>
  <div class="kotak kecil" style="--i: 2"></div>
  <div class="kotak kecil" style="--i: 3"></div>
</div>`,
    css: `.giliran > * {
  animation: giliran 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 80ms);
}
@keyframes giliran {
  from { opacity: 0; translate: 0 20px; }
}`,
  },
  {
    nama: "Geser dari samping",
    kategori: "Masuk",
    kapan: "Notifikasi toast atau panel samping.",
    gerak: ".dari-samping",
    html: `<div class="panel dari-samping">Tersimpan</div>`,
    css: `.dari-samping {
  animation: dari-samping 0.45s cubic-bezier(0.2, 0.9, 0.3, 1) both;
}
@keyframes dari-samping {
  from { opacity: 0; translate: 120px 0; }
}`,
  },

  {
    nama: "Terangkat",
    kategori: "Hover",
    kapan: "Kartu atau tombol yang bisa diklik.",
    coba: "Arahkan kursor",
    gerak: ".angkat",
    html: `<button class="kotak angkat" aria-label="Contoh terangkat"></button>`,
    css: `.angkat {
  transition: translate 0.2s ease-out;
}
.angkat:hover,
.angkat:focus-visible {
  translate: 0 -8px;
}
.angkat:active {
  translate: 0 -2px;
}`,
  },
  {
    nama: "Garis bawah tumbuh",
    kategori: "Hover",
    kapan: "Link di menu atau di dalam teks.",
    coba: "Arahkan kursor",
    gerak: ".garis-tumbuh::after",
    html: `<button class="polos garis-tumbuh">Baca selengkapnya</button>`,
    css: `.garis-tumbuh {
  position: relative;
}
.garis-tumbuh::after {
  content: "";
  position: absolute;
  inset: auto 0 -4px;
  height: 2px;
  background: currentColor;
  scale: 0 1;
  transform-origin: left;
  transition: scale 0.3s ease-out;
}
.garis-tumbuh:hover::after,
.garis-tumbuh:focus-visible::after {
  scale: 1 1;
}`,
  },
  {
    nama: "Tombol terisi",
    kategori: "Hover",
    kapan: "Tombol outline yang jadi solid pas disorot.",
    coba: "Arahkan kursor",
    gerak: ".terisi, .terisi::before",
    html: `<button class="terisi">Gabung</button>`,
    css: `.terisi {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 10px 24px;
  border: 2px solid #ffe14d;
  border-radius: 999px;
  background: transparent;
  color: #ffe14d;
  font: inherit;
  transition: color 0.25s;
}
.terisi::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #ffe14d;
  scale: 1 0;
  transform-origin: bottom;
  transition: scale 0.25s ease-out;
}
.terisi:hover,
.terisi:focus-visible {
  color: #111;
}
.terisi:hover::before,
.terisi:focus-visible::before {
  scale: 1 1;
}`,
  },
  {
    nama: "Panah maju",
    kategori: "Hover",
    kapan: "Tombol lanjut atau link ke halaman detail.",
    coba: "Arahkan kursor",
    gerak: ".maju span",
    html: `<button class="tombol maju">Lanjut <span aria-hidden="true">→</span></button>`,
    css: `.maju span {
  display: inline-block;
  transition: translate 0.2s ease-out;
}
.maju:hover span,
.maju:focus-visible span {
  translate: 6px 0;
}`,
  },
  {
    nama: "Zoom dalam bingkai",
    kategori: "Hover",
    kapan: "Thumbnail produk atau portofolio. Bingkainya diam, gambarnya yang membesar.",
    coba: "Arahkan kursor",
    gerak: ".bingkai > *",
    html: `<button class="bingkai" aria-label="Contoh zoom gambar">
  <svg viewBox="0 0 160 100" width="160" height="100" aria-hidden="true">
    <rect width="160" height="100" fill="#444" />
    <circle cx="118" cy="30" r="13" fill="#ffe14d" />
    <path d="M0 100 52 38l34 40 20-20 54 42z" fill="#b4b4b4" />
  </svg>
</button>`,
    css: `.bingkai {
  overflow: hidden;
  padding: 0;
  border: 0;
  border-radius: 12px;
}
.bingkai > * {
  display: block;
  transition: scale 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.bingkai:hover > *,
.bingkai:focus-visible > * {
  scale: 1.15;
}`,
  },
  {
    nama: "Kartu balik",
    kategori: "Hover",
    kapan: "Flashcard, kartu profil, atau tebak-tebakan.",
    coba: "Arahkan kursor",
    gerak: ".balik > span",
    html: `<button class="balik">
  <span>Depan</span>
  <span>Belakang</span>
</button>`,
    css: `.balik {
  display: grid;
  width: 120px;
  height: 84px;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  perspective: 600px;
}
.balik > span {
  grid-area: 1 / 1;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #ffe14d;
  color: #111;
  backface-visibility: hidden;
  transition: rotate 0.5s ease;
}
.balik > span:last-child {
  background: #fff;
  rotate: y 180deg;
}
.balik:hover > span:first-child,
.balik:focus-visible > span:first-child {
  rotate: y -180deg;
}
.balik:hover > span:last-child,
.balik:focus-visible > span:last-child {
  rotate: y 0deg;
}`,
  },

  {
    nama: "Spinner",
    kategori: "Loading",
    kapan: "Nunggu sebentar di dalam tombol atau panel kecil.",
    gerak: ".spinner",
    html: `<div class="spinner" role="status" aria-label="Memuat"></div>`,
    css: `.spinner {
  width: 40px;
  aspect-ratio: 1;
  border: 4px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spinner 0.8s linear infinite;
}
@keyframes spinner {
  to { rotate: 1turn; }
}`,
  },
  {
    nama: "Titik mengetik",
    kategori: "Loading",
    kapan: "Chat atau AI yang lagi mikir jawaban.",
    gerak: ".titik > *",
    html: `<div class="titik" role="status" aria-label="Sedang mengetik">
  <span></span><span></span><span></span>
</div>`,
    css: `.titik {
  display: flex;
  gap: 8px;
}
.titik > * {
  width: 12px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  animation: titik 1.2s ease-in-out infinite;
}
.titik > :nth-child(2) { animation-delay: 0.15s; }
.titik > :nth-child(3) { animation-delay: 0.3s; }
@keyframes titik {
  0%, 60%, 100% { translate: 0; opacity: 0.4; }
  30% { translate: 0 -10px; opacity: 1; }
}`,
  },
  {
    nama: "Skeleton",
    kategori: "Loading",
    kapan: "Isi yang bentuknya sudah ketahuan, misalnya daftar atau kartu.",
    gerak: ".skeleton::after",
    html: `<div class="tumpuk">
  <div class="skeleton" style="width: 160px"></div>
  <div class="skeleton" style="width: 130px"></div>
  <div class="skeleton" style="width: 90px"></div>
</div>`,
    css: `.skeleton {
  position: relative;
  overflow: hidden;
  height: 16px;
  border-radius: 6px;
  background: #444;
}
.skeleton::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, #888, transparent);
  translate: -100% 0;
  animation: skeleton 1.4s ease-in-out infinite;
}
@keyframes skeleton {
  to { translate: 100% 0; }
}`,
  },
  {
    nama: "Progress tanpa angka",
    kategori: "Loading",
    kapan: "Proses yang belum tahu selesainya kapan, misalnya upload awal.",
    gerak: ".tanpa-angka::after",
    html: `<div class="tanpa-angka" role="progressbar" aria-label="Memproses"></div>`,
    css: `.tanpa-angka {
  overflow: hidden;
  width: 160px;
  height: 6px;
  border-radius: 999px;
  background: #444;
}
.tanpa-angka::after {
  content: "";
  display: block;
  width: 40%;
  height: 100%;
  border-radius: inherit;
  background: currentColor;
  animation: tanpa-angka 1.2s ease-in-out infinite;
}
@keyframes tanpa-angka {
  from { translate: -100% 0; }
  to { translate: 250% 0; }
}`,
  },

  {
    nama: "Mesin ketik",
    kategori: "Teks",
    kapan: "Satu baris pendek. Angka 16 harus sama dengan jumlah hurufnya, fontnya wajib monospace.",
    gerak: ".ketik",
    html: `<div class="ketik">perpustakaan AI.</div>`,
    css: `.ketik {
  box-sizing: content-box;
  overflow: hidden;
  width: 16ch;
  border-right: 2px solid;
  font-family: monospace;
  white-space: nowrap;
  animation:
    ketik 1.6s steps(16) both,
    ketik-kursor 1s steps(1) infinite;
}
@keyframes ketik {
  from { width: 0; }
}
@keyframes ketik-kursor {
  50% { border-color: transparent; }
}`,
  },
  {
    nama: "Kata naik satu-satu",
    kategori: "Teks",
    kapan: "Judul hero. Tiap kata muncul dari balik garisnya sendiri.",
    gerak: ".kata-naik span span",
    html: `<div class="kata-naik besar">
  <span><span style="--i: 0">Simpan</span></span>
  <span><span style="--i: 1">biar</span></span>
  <span><span style="--i: 2">ingat</span></span>
</div>`,
    css: `.kata-naik > span {
  display: inline-block;
  overflow: clip;
}
.kata-naik span span {
  display: inline-block;
  animation: kata-naik 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes kata-naik {
  from { translate: 0 110%; }
}`,
  },
  {
    nama: "Teks berjalan",
    kategori: "Teks",
    kapan: "Deretan logo atau pengumuman. Isinya digandakan biar nyambung tanpa putus.",
    gerak: ".berjalan > *",
    html: `<div class="berjalan">
  <div>CSS motion · repo AI · harness ·&nbsp;</div>
  <div aria-hidden="true">CSS motion · repo AI · harness ·&nbsp;</div>
</div>`,
    css: `.berjalan {
  display: flex;
  overflow: hidden;
  width: 200px;
  white-space: nowrap;
}
.berjalan > * {
  flex: none;
  animation: berjalan 6s linear infinite;
}
.berjalan:hover > * {
  animation-play-state: paused;
}
@keyframes berjalan {
  to { translate: -100% 0; }
}`,
  },

  {
    nama: "Muncul saat di-scroll",
    kategori: "Scroll",
    kapan: "Section landing page. Tanpa JavaScript. Browser yang belum dukung langsung lihat isinya.",
    coba: "Scroll di dalam kotak",
    gerak: ".saat-scroll",
    html: `<div class="gulir" tabindex="0" role="region" aria-label="Contoh scroll">
  <p>Scroll ke bawah</p>
  <div class="kotak lebar saat-scroll"></div>
  <div class="kotak lebar saat-scroll"></div>
  <div class="kotak lebar saat-scroll"></div>
</div>`,
    css: `@supports (animation-timeline: view()) {
  .saat-scroll {
    animation: saat-scroll linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 100%;
  }
}
@keyframes saat-scroll {
  from { opacity: 0; scale: 0.7; }
}`,
  },
  {
    nama: "Progress baca",
    kategori: "Scroll",
    kapan: "Artikel panjang. Garis di atas menunjukkan sudah baca sampai mana.",
    coba: "Scroll di dalam kotak",
    html: `<div class="gulir" tabindex="0" role="region" aria-label="Contoh progress baca">
  <div class="progress-baca"></div>
  <p>Garis di atas ikut memanjang selama kamu scroll.</p>
  <p>Terus ke bawah.</p>
  <p>Sedikit lagi.</p>
  <p>Selesai.</p>
</div>`,
    css: `.progress-baca {
  position: sticky;
  top: 0;
  height: 4px;
  background: currentColor;
  transform-origin: left;
  scale: 0 1;
}
@supports (animation-timeline: scroll()) {
  .progress-baca {
    animation: progress-baca linear both;
    animation-timeline: scroll();
  }
}
@keyframes progress-baca {
  to { scale: 1 1; }
}`,
  },

  {
    nama: "Akordeon",
    kategori: "Transisi",
    kapan: "FAQ. Tingginya beranimasi sampai auto, tanpa JavaScript.",
    coba: "Klik pertanyaannya",
    gerak: ".akordeon::details-content",
    html: `<details class="panel akordeon">
  <summary>Gratis nggak?</summary>
  <p>Gratis, tinggal salin kodenya.</p>
</details>`,
    css: `.akordeon {
  interpolate-size: allow-keywords;
}
.akordeon::details-content {
  height: 0;
  overflow: clip;
  transition: height 0.3s ease, content-visibility 0.3s allow-discrete;
}
.akordeon[open]::details-content {
  height: auto;
}`,
  },
  {
    nama: "Popup buka tutup",
    kategori: "Transisi",
    kapan: "Menu, dialog, atau tooltip. Animasi keluarnya ikut jalan, bukan cuma masuknya.",
    coba: "Klik tombolnya",
    gerak: ".popup",
    html: `<button class="tombol" popovertarget="contoh-popup">Buka popup</button>
<div class="panel popup" id="contoh-popup" popover>Klik di luar buat nutup.</div>`,
    css: `.popup {
  opacity: 0;
  scale: 0.9;
  transition:
    opacity 0.2s ease-out,
    scale 0.2s ease-out,
    display 0.2s allow-discrete,
    overlay 0.2s allow-discrete;
}
.popup:popover-open {
  opacity: 1;
  scale: 1;
}
@starting-style {
  .popup:popover-open {
    opacity: 0;
    scale: 0.9;
  }
}`,
  },
  {
    nama: "Saklar",
    kategori: "Transisi",
    kapan: "Pengaturan nyala atau mati. Tetap checkbox asli, jadi bisa dipakai lewat keyboard.",
    coba: "Klik saklarnya",
    gerak: ".saklar, .saklar::before",
    html: `<input type="checkbox" role="switch" class="saklar" aria-label="Contoh saklar" />`,
    css: `.saklar {
  appearance: none;
  width: 60px;
  height: 34px;
  margin: 0;
  padding: 4px;
  border-radius: 999px;
  background: #757575;
  cursor: pointer;
  transition: background-color 0.2s;
}
.saklar::before {
  content: "";
  display: block;
  height: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #111;
  transition: translate 0.2s ease-out;
}
.saklar:checked {
  background: #ffe14d;
}
.saklar:checked::before {
  translate: 26px 0;
}`,
  },

  {
    nama: "Goyang salah",
    kategori: "Perhatian",
    kapan: "Password salah atau form gagal. Tetap tulis pesan errornya juga.",
    gerak: ".goyang",
    html: `<div class="panel goyang">Password salah</div>`,
    css: `.goyang {
  animation: goyang 0.4s ease-in-out;
}
@keyframes goyang {
  20%, 60% { translate: -8px 0; }
  40%, 80% { translate: 8px 0; }
}`,
  },
  {
    nama: "Denyut notifikasi",
    kategori: "Perhatian",
    kapan: "Titik status online atau pesan baru. Cukup satu di satu layar.",
    gerak: ".denyut::after",
    html: `<div class="denyut" role="img" aria-label="Ada notifikasi baru"></div>`,
    css: `.denyut {
  position: relative;
  width: 20px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
}
.denyut::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: currentColor;
  animation: denyut 1.6s ease-out infinite;
}
@keyframes denyut {
  to { scale: 3; opacity: 0; }
}`,
  },
];
