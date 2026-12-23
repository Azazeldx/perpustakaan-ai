const MOTION = [
  {
    nama: "Fade up",
    kategori: "Masuk",
    catatan: "Muncul sambil naik sedikit. Pilihan aman untuk kartu dan judul.",
    html: `<div class="kartu">Halo</div>`,
    css: `.kartu {
  padding: 20px 32px;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
  animation: fade-up .6s ease-out both;
}
@keyframes fade-up {
  from { opacity: 0; translate: 0 24px; }
}`,
  },
  {
    nama: "Pop in",
    kategori: "Masuk",
    catatan: "Membesar lalu memantul sedikit. Cocok untuk badge dan notifikasi.",
    html: `<div class="badge">+1</div>`,
    css: `.badge {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #0f6b5c;
  color: #fff;
  font-size: 24px;
  animation: pop .5s cubic-bezier(.34, 1.56, .64, 1) both;
}
@keyframes pop {
  from { opacity: 0; scale: .4; }
}`,
  },
  {
    nama: "Stagger list",
    kategori: "Masuk",
    catatan: "Item muncul bergantian. Atur jedanya lewat --i.",
    html: `<ul class="daftar">
  <li style="--i: 0">Motion</li>
  <li style="--i: 1">Repo</li>
  <li style="--i: 2">Harness</li>
</ul>`,
    css: `.daftar {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.daftar li {
  padding: 8px 24px;
  border-radius: 6px;
  background: #d3ebe5;
  color: #0b3f37;
  animation: masuk .45s ease-out both;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes masuk {
  from { opacity: 0; translate: -24px 0; }
}`,
  },
  {
    nama: "Clip reveal",
    kategori: "Masuk",
    catatan: "Tersingkap dari kiri ke kanan tanpa menggeser layout.",
    html: `<div class="panel">Tersingkap</div>`,
    css: `.panel {
  padding: 28px 40px;
  background: #0f6b5c;
  color: #fff;
  font-size: 20px;
  animation: singkap .8s cubic-bezier(.77, 0, .18, 1) both;
}
@keyframes singkap {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0); }
}`,
  },
  {
    nama: "Lift",
    kategori: "Hover",
    catatan: "Kartu terangkat. Arahkan kursor, atau tap di HP.",
    html: `<a class="kartu" href="#" onclick="return false">Sentuh aku</a>`,
    css: `.kartu {
  display: block;
  padding: 24px 32px;
  border-radius: 8px;
  background: #fff;
  color: #14211e;
  text-decoration: none;
  box-shadow: 0 1px 3px rgb(0 0 0 / .15);
  transition: translate .2s ease-out, box-shadow .2s ease-out;
}
.kartu:hover,
.kartu:focus-visible {
  translate: 0 -6px;
  box-shadow: 0 12px 24px rgb(0 0 0 / .18);
}`,
  },
  {
    nama: "Garis bawah meluncur",
    kategori: "Hover",
    catatan: "Garis masuk dari kiri, keluar ke kanan. Untuk link navigasi.",
    html: `<a class="link" href="#" onclick="return false">Lihat koleksi</a>`,
    css: `.link {
  position: relative;
  padding-block: 6px;
  color: #14211e;
  font-size: 20px;
  text-decoration: none;
}
.link::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: #0f6b5c;
  scale: 0 1;
  transform-origin: right;
  transition: scale .3s ease-out;
}
.link:hover::after,
.link:focus-visible::after {
  scale: 1 1;
  transform-origin: left;
}`,
  },
  {
    nama: "Tombol terisi",
    kategori: "Hover",
    catatan: "Warna naik dari bawah saat disentuh.",
    html: `<button class="tombol">Simpan</button>`,
    css: `.tombol {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 12px 32px;
  border: 2px solid #0f6b5c;
  border-radius: 6px;
  background: #fff;
  color: #0f6b5c;
  font: inherit;
  transition: color .3s;
}
.tombol::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #0f6b5c;
  translate: 0 101%;
  transition: translate .3s ease-out;
}
.tombol:hover,
.tombol:focus-visible { color: #fff; }
.tombol:hover::before,
.tombol:focus-visible::before { translate: 0 0; }`,
  },
  {
    nama: "Tekan",
    kategori: "Hover",
    catatan: "Mengecil saat ditekan, jadi tombol terasa merespons.",
    html: `<button class="tombol">Tekan aku</button>`,
    css: `.tombol {
  padding: 14px 32px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
  transition: scale .15s ease-out;
}
.tombol:active { scale: .92; }`,
  },
  {
    nama: "Toggle switch",
    kategori: "Transisi",
    catatan: "Checkbox asli, jadi tetap jalan dengan keyboard.",
    html: `<label class="saklar">
  <input type="checkbox" role="switch">
  <span>Mode fokus</span>
</label>`,
    css: `.saklar {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}
.saklar input {
  appearance: none;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #75837f;
  cursor: pointer;
  transition: background-color .25s;
}
.saklar input::before {
  content: "";
  display: block;
  width: 24px;
  height: 24px;
  margin: 3px;
  border-radius: 50%;
  background: #fff;
  transition: translate .25s ease-out;
}
.saklar input:checked { background: #0f6b5c; }
.saklar input:checked::before { translate: 22px 0; }`,
  },
  {
    nama: "Accordion",
    kategori: "Transisi",
    catatan: "Tinggi dianimasikan dengan trik grid 0fr ke 1fr.",
    html: `<div class="lipat">
  <label><input type="checkbox"> Buka jawaban</label>
  <div class="isi"><p>Tinggi isi tidak perlu diketahui dulu.</p></div>
</div>`,
    css: `.lipat {
  width: 220px;
  padding: 12px 16px;
  border-radius: 8px;
  background: #fff;
}
.isi {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .3s ease-out;
}
.isi p {
  overflow: hidden;
  min-height: 0;
  margin: 0;
}
.lipat:has(:checked) .isi { grid-template-rows: 1fr; }`,
  },
  {
    nama: "Flip card",
    kategori: "Transisi",
    catatan: "Kartu dua sisi. Klik untuk membalik.",
    html: `<label class="flip">
  <input type="checkbox" aria-label="Balik kartu">
  <span class="sisi">Depan</span>
  <span class="sisi belakang">Belakang</span>
</label>`,
    css: `.flip {
  display: grid;
  width: 150px;
  height: 100px;
  cursor: pointer;
  perspective: 600px;
}
.flip > * { grid-area: 1 / 1; }
.flip input { opacity: 0; }
.sisi {
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
  backface-visibility: hidden;
  transition: transform .5s ease-in-out;
}
.belakang { background: #d3ebe5; color: #0b3f37; transform: rotateY(180deg); }
.flip :checked ~ .sisi { transform: rotateY(-180deg); }
.flip :checked ~ .belakang { transform: rotateY(0); }
.flip:has(:focus-visible) { outline: 2px solid #0f6b5c; outline-offset: 4px; }`,
  },
  {
    nama: "Spinner",
    kategori: "Loading",
    catatan: "Loader paling umum. Beri teks agar terbaca screen reader.",
    html: `<div class="spinner" role="status" aria-label="Memuat"></div>`,
    css: `.spinner {
  width: 44px;
  height: 44px;
  border: 4px solid #c3ddd6;
  border-top-color: #0f6b5c;
  border-radius: 50%;
  animation: putar .8s linear infinite;
}
@keyframes putar {
  to { rotate: 1turn; }
}`,
  },
  {
    nama: "Titik mengetik",
    kategori: "Loading",
    catatan: "Untuk chat, saat AI sedang menulis jawaban.",
    html: `<div class="titik" role="status" aria-label="Sedang mengetik">
  <i></i><i></i><i></i>
</div>`,
    css: `.titik {
  display: flex;
  gap: 8px;
}
.titik i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #0f6b5c;
  animation: lompat 1s ease-in-out infinite;
}
.titik i:nth-child(2) { animation-delay: .15s; }
.titik i:nth-child(3) { animation-delay: .3s; }
@keyframes lompat {
  0%, 60%, 100% { translate: 0 0; }
  30% { translate: 0 -12px; }
}`,
  },
  {
    nama: "Skeleton",
    kategori: "Loading",
    catatan: "Bentuk konten yang belum datang. Samakan ukurannya dengan isi asli.",
    html: `<div class="skeleton" role="status" aria-label="Memuat">
  <i></i><i></i><i></i>
</div>`,
    css: `.skeleton {
  display: grid;
  gap: 12px;
  width: 200px;
}
.skeleton i {
  height: 14px;
  border-radius: 4px;
  background: #a9c9c1;
  animation: denyut 1.4s ease-in-out infinite;
}
.skeleton i:last-child { width: 60%; }
@keyframes denyut {
  50% { opacity: .4; }
}`,
  },
  {
    nama: "Mesin ketik",
    kategori: "Teks",
    catatan: "Samakan angka steps() dan ch dengan jumlah huruf.",
    html: `<p class="ketik">Halo, Suf!</p>`,
    css: `.ketik {
  width: 10ch;
  margin: 0;
  overflow: hidden;
  border-right: 2px solid #0f6b5c;
  font: 24px monospace;
  white-space: nowrap;
  animation: ketik 1.5s steps(10) both;
}
@keyframes ketik {
  from { width: 0; }
}`,
  },
  {
    nama: "Kata bergantian naik",
    kategori: "Teks",
    catatan: "Tiap kata naik dari balik garis. Untuk judul halaman.",
    html: `<p class="judul">
  <span><b style="--i: 0">Biar</b></span>
  <span><b style="--i: 1">nggak</b></span>
  <span><b style="--i: 2">lupa</b></span>
</p>`,
    css: `.judul {
  margin: 0;
  font-size: 28px;
}
.judul span {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
}
.judul b {
  display: inline-block;
  animation: naik .6s cubic-bezier(.2, .8, .2, 1) both;
  animation-delay: calc(var(--i) * 100ms);
}
@keyframes naik {
  from { translate: 0 110%; }
}`,
  },
  {
    nama: "Marquee",
    kategori: "Teks",
    catatan: "Teks berjalan tanpa putus. Isi harus ditulis dua kali.",
    html: `<div class="marquee">
  <div class="jalur">
    <span>Motion Repo Harness Video&nbsp;</span>
    <span aria-hidden="true">Motion Repo Harness Video&nbsp;</span>
  </div>
</div>`,
    css: `.marquee {
  width: 220px;
  overflow: hidden;
}
.jalur {
  display: flex;
  width: max-content;
  font-size: 20px;
  animation: jalan 8s linear infinite;
}
@keyframes jalan {
  to { translate: -50% 0; }
}`,
  },
  {
    nama: "Muncul saat scroll",
    kategori: "Scroll",
    catatan: "Scroll di dalam kotak. Browser yang belum mendukung menampilkan isi tanpa animasi.",
    html: `<div class="area" tabindex="0" role="region" aria-label="Contoh scroll">
  <p>Scroll ke bawah</p>
  <div class="item">Satu</div>
  <div class="item">Dua</div>
  <div class="item">Tiga</div>
</div>`,
    css: `.area {
  width: 220px;
  height: 150px;
  overflow-y: auto;
}
.area p { margin: 0 0 90px; }
.item {
  margin-bottom: 16px;
  padding: 20px;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
}
@supports (animation-timeline: view()) {
  .item {
    animation: muncul linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 100%;
  }
}
@keyframes muncul {
  from { opacity: 0; scale: .8; }
}`,
  },
];
