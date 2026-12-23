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
    nama: "Fokus dari blur",
    kategori: "Masuk",
    catatan: "Untuk gambar utama atau judul besar. Jangan dipakai di banyak elemen sekaligus, karena blur itu berat.",
    html: `<div class="blur">Fokus</div>`,
    css: `.blur {
  padding: 28px 40px;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
  font-size: 20px;
  animation: dari-blur .7s ease-out both;
}
@keyframes dari-blur {
  from { opacity: 0; filter: blur(14px); scale: 1.08; }
}`,
  },
  {
    nama: "Geser dari samping",
    kategori: "Masuk",
    catatan: "Untuk notifikasi toast atau panel samping.",
    html: `<div class="toast">Tersimpan</div>`,
    css: `.toast {
  padding: 12px 24px;
  border-radius: 8px;
  background: #14211e;
  color: #fff;
  animation: dari-samping .45s cubic-bezier(.2, .9, .3, 1) both;
}
@keyframes dari-samping {
  from { opacity: 0; translate: 120px 0; }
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
    nama: "Panah maju",
    kategori: "Hover",
    catatan: "Untuk tombol lanjut atau link ke halaman detail.",
    html: `<button class="maju">Lanjut <span aria-hidden="true">→</span></button>`,
    css: `.maju {
  padding: 12px 28px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
}
.maju span {
  display: inline-block;
  transition: translate .2s ease-out;
}
.maju:hover span,
.maju:focus-visible span { translate: 6px 0; }`,
  },
  {
    nama: "Zoom dalam bingkai",
    kategori: "Hover",
    catatan: "Untuk thumbnail. Bingkainya diam, gambarnya yang membesar.",
    html: `<button class="bingkai" aria-label="Contoh zoom gambar">
  <svg viewBox="0 0 160 100" width="160" height="100" aria-hidden="true">
    <rect width="160" height="100" fill="#a9d3c8" />
    <circle cx="118" cy="30" r="13" fill="#fff" />
    <path d="M0 100 52 38l34 40 20-20 54 42z" fill="#0f6b5c" />
  </svg>
</button>`,
    css: `.bingkai {
  overflow: hidden;
  padding: 0;
  border: 0;
  border-radius: 8px;
}
.bingkai > * {
  display: block;
  transition: scale .5s cubic-bezier(.2, .8, .2, 1);
}
.bingkai:hover > *,
.bingkai:focus-visible > * { scale: 1.15; }`,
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
    nama: "Popup buka tutup",
    kategori: "Transisi",
    catatan: "Untuk menu atau dialog. Animasi keluarnya ikut jalan. Klik di luar untuk menutup.",
    html: `<button class="buka" popovertarget="contoh-popup">Buka popup</button>
<div class="popup" id="contoh-popup" popover>Halo dari popup</div>`,
    css: `.buka {
  padding: 12px 28px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
}
.popup {
  padding: 24px 32px;
  border: 0;
  border-radius: 8px;
  background: #14211e;
  color: #fff;
  opacity: 0;
  scale: .9;
  transition:
    opacity .2s ease-out,
    scale .2s ease-out,
    display .2s allow-discrete,
    overlay .2s allow-discrete;
}
.popup:popover-open { opacity: 1; scale: 1; }
@starting-style {
  .popup:popover-open { opacity: 0; scale: .9; }
}`,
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
    nama: "Progress tanpa angka",
    kategori: "Loading",
    catatan: "Untuk proses yang belum diketahui selesainya kapan.",
    html: `<div class="proses" role="progressbar" aria-label="Memproses"></div>`,
    css: `.proses {
  overflow: hidden;
  width: 180px;
  height: 6px;
  border-radius: 3px;
  background: #a9d3c8;
}
.proses::after {
  content: "";
  display: block;
  width: 40%;
  height: 100%;
  border-radius: inherit;
  background: #0f6b5c;
  animation: proses 1.2s ease-in-out infinite;
}
@keyframes proses {
  from { translate: -100% 0; }
  to { translate: 250% 0; }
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
    nama: "Goyang salah",
    kategori: "Perhatian",
    catatan: "Untuk password salah atau form gagal. Tetap tulis pesan errornya juga.",
    html: `<div class="goyang">Password salah</div>`,
    css: `.goyang {
  padding: 12px 24px;
  border-radius: 8px;
  background: #a3262b;
  color: #fff;
  animation: goyang .4s ease-in-out;
}
@keyframes goyang {
  20%, 60% { translate: -8px 0; }
  40%, 80% { translate: 8px 0; }
}`,
  },
  {
    nama: "Denyut notifikasi",
    kategori: "Perhatian",
    catatan: "Untuk status online atau pesan baru. Cukup satu di satu layar.",
    html: `<div class="denyut" role="img" aria-label="Ada notifikasi baru"></div>`,
    css: `.denyut {
  position: relative;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #0f6b5c;
}
.denyut::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #0f6b5c;
  animation: denyut 1.6s ease-out infinite;
}
@keyframes denyut {
  to { scale: 3; opacity: 0; }
}`,
  },
  {
    nama: "Progress baca",
    kategori: "Scroll",
    catatan: "Garis di atas menunjukkan sudah baca sampai mana. Scroll di dalam kotak.",
    html: `<div class="artikel" tabindex="0" role="region" aria-label="Contoh progress baca">
  <div class="progress"></div>
  <p>Garis di atas ikut memanjang.</p>
  <p>Terus ke bawah.</p>
  <p>Sedikit lagi.</p>
  <p>Selesai.</p>
</div>`,
    css: `.artikel {
  width: 220px;
  height: 150px;
  overflow-y: auto;
}
.artikel p { margin: 32px 0; }
.progress {
  position: sticky;
  top: 0;
  height: 4px;
  background: #0f6b5c;
  transform-origin: left;
  scale: 0 1;
}
@supports (animation-timeline: scroll()) {
  .progress {
    animation: maju linear both;
    animation-timeline: scroll();
  }
}
@keyframes maju {
  to { scale: 1 1; }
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
  {
    nama: "Jatuh memantul",
    kategori: "Masuk",
    catatan: "Jatuh dari atas lalu memantul. Untuk elemen yang boleh terasa main-main.",
    html: `<div class="jatuh"></div>`,
    css: `.jatuh {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  background: #0f6b5c;
  animation: jatuh .9s both;
}
@keyframes jatuh {
  0% { translate: 0 -140px; animation-timing-function: ease-in; }
  50% { translate: 0 0; animation-timing-function: ease-out; }
  70% { translate: 0 -32px; animation-timing-function: ease-in; }
  85% { translate: 0 0; animation-timing-function: ease-out; }
  93% { translate: 0 -8px; animation-timing-function: ease-in; }
  100% { translate: 0 0; }
}`,
  },
  {
    nama: "Balik masuk",
    kategori: "Masuk",
    catatan: "Kartu berputar 3D dari samping saat muncul.",
    html: `<div class="balik">Kartu baru</div>`,
    css: `.balik {
  padding: 28px 36px;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
  animation: balik .7s cubic-bezier(.2, .8, .2, 1) both;
}
@keyframes balik {
  from { opacity: 0; transform: perspective(500px) rotateY(80deg); }
  to { transform: perspective(500px) rotateY(0); }
}`,
  },
  {
    nama: "Lingkaran membuka",
    kategori: "Masuk",
    catatan: "Terbuka dari titik tengah. Untuk foto atau pergantian layar.",
    html: `<div class="buka">Halo</div>`,
    css: `.buka {
  display: grid;
  place-items: center;
  width: 200px;
  height: 120px;
  background: #0f6b5c;
  color: #fff;
  font-size: 24px;
  animation: buka .8s ease-in-out both;
}
@keyframes buka {
  from { clip-path: circle(0); }
  to { clip-path: circle(75%); }
}`,
  },
  {
    nama: "Putar masuk",
    kategori: "Masuk",
    catatan: "Berputar sambil membesar. Untuk ikon atau stiker.",
    html: `<div class="stiker">Baru</div>`,
    css: `.stiker {
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: #0f6b5c;
  color: #fff;
  rotate: -12deg;
  animation: putar-masuk .6s cubic-bezier(.34, 1.56, .64, 1) both;
}
@keyframes putar-masuk {
  from { opacity: 0; rotate: -200deg; scale: .2; }
}`,
  },
  {
    nama: "Kilau lewat",
    kategori: "Hover",
    catatan: "Cahaya menyapu tombol saat disorot.",
    html: `<button class="kilau">Beli sekarang</button>`,
    css: `.kilau {
  position: relative;
  overflow: hidden;
  padding: 14px 32px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
}
.kilau::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .5), transparent 70%);
  translate: -100% 0;
}
.kilau:hover::after,
.kilau:focus-visible::after {
  translate: 100% 0;
  transition: translate .6s ease-out;
}`,
  },
  {
    nama: "Miring 3D",
    kategori: "Hover",
    catatan: "Kartu miring seperti disentuh ujungnya.",
    html: `<button class="miring">Miring</button>`,
    css: `.miring {
  width: 150px;
  height: 100px;
  border: 0;
  border-radius: 10px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
  transform: perspective(500px);
  transition: transform .3s ease-out;
}
.miring:hover,
.miring:focus-visible {
  transform: perspective(500px) rotateX(14deg) rotateY(-18deg);
}`,
  },
  {
    nama: "Teks berganti",
    kategori: "Hover",
    catatan: "Teks lama naik, teks baru masuk dari bawah.",
    html: `<button class="ganti">
  <span>Lihat harga</span>
  <span aria-hidden="true">Rp50.000</span>
</button>`,
    css: `.ganti {
  display: grid;
  overflow: hidden;
  padding: 0 28px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
}
.ganti span {
  grid-area: 1 / 1;
  padding-block: 14px;
  transition: translate .3s ease-out;
}
.ganti span:last-child { translate: 0 100%; }
.ganti:is(:hover, :focus-visible) span:first-child { translate: 0 -100%; }
.ganti:is(:hover, :focus-visible) span:last-child { translate: 0 0; }`,
  },
  {
    nama: "Bingkai tergambar",
    kategori: "Hover",
    catatan: "Garis atas dan bawah memanjang dari arah berlawanan.",
    html: `<button class="garis">Portofolio</button>`,
    css: `.garis {
  position: relative;
  padding: 14px 28px;
  border: 0;
  background: none;
  color: #14211e;
  font: inherit;
  font-size: 18px;
}
.garis::before,
.garis::after {
  content: "";
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: #0f6b5c;
  scale: 0 1;
  transition: scale .35s ease-out;
}
.garis::before { top: 0; transform-origin: left; }
.garis::after { bottom: 0; transform-origin: right; }
.garis:is(:hover, :focus-visible)::before,
.garis:is(:hover, :focus-visible)::after { scale: 1 1; }`,
  },
  {
    nama: "Ikon berputar",
    kategori: "Hover",
    catatan: "Untuk tombol pengaturan, muat ulang, atau tutup.",
    html: `<button class="ikon" aria-label="Tambah">
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
</button>`,
    css: `.ikon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border: 0;
  border-radius: 50%;
  background: #0f6b5c;
  color: #fff;
}
.ikon svg { transition: rotate .35s ease-out; }
.ikon:hover svg,
.ikon:focus-visible svg { rotate: 90deg; }`,
  },
  {
    nama: "Burger jadi silang",
    kategori: "Transisi",
    catatan: "Untuk tombol menu di HP. Klik untuk mencoba.",
    html: `<label class="burger">
  <input type="checkbox" aria-label="Menu">
  <i></i><i></i><i></i>
</label>`,
    css: `.burger {
  position: relative;
  display: block;
  width: 48px;
  height: 48px;
  cursor: pointer;
}
.burger input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.burger i {
  position: absolute;
  top: 22px;
  left: 8px;
  width: 32px;
  height: 4px;
  border-radius: 2px;
  background: #14211e;
  transition: translate .25s, rotate .25s, opacity .25s;
}
.burger i:nth-of-type(1) { translate: 0 -10px; }
.burger i:nth-of-type(3) { translate: 0 10px; }
.burger :checked ~ i:nth-of-type(1) { translate: 0 0; rotate: 45deg; }
.burger :checked ~ i:nth-of-type(2) { opacity: 0; }
.burger :checked ~ i:nth-of-type(3) { translate: 0 0; rotate: -45deg; }
.burger:has(:focus-visible) { outline: 2px solid #0f6b5c; }`,
  },
  {
    nama: "Centang tergambar",
    kategori: "Transisi",
    catatan: "Garis centang seperti digambar tangan. Klik kotaknya.",
    html: `<label class="centang">
  <input type="checkbox">
  <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500" pathLength="1" /></svg>
  Sudah selesai
</label>`,
    css: `.centang {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}
.centang input { position: absolute; opacity: 0; }
.centang svg {
  border: 2px solid #0f6b5c;
  border-radius: 8px;
  fill: none;
  stroke: #fff;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: background-color .2s, stroke-dashoffset .3s .1s;
}
.centang :checked + svg { background: #0f6b5c; stroke-dashoffset: 0; }
.centang :focus-visible + svg { outline: 2px solid #0f6b5c; outline-offset: 3px; }`,
  },
  {
    nama: "Pilihan bergeser",
    kategori: "Transisi",
    catatan: "Latar pindah ke pilihan yang aktif. Untuk tab atau filter.",
    html: `<div class="pilih" role="radiogroup" aria-label="Periode">
  <label><input type="radio" name="periode" checked>Hari</label>
  <label><input type="radio" name="periode">Minggu</label>
  <label><input type="radio" name="periode">Bulan</label>
</div>`,
    css: `.pilih {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 76px);
  padding: 4px;
  border-radius: 8px;
  background: #fff;
}
.pilih::before {
  content: "";
  position: absolute;
  inset: 4px auto 4px 4px;
  width: 76px;
  border-radius: 6px;
  background: #0f6b5c;
  transition: translate .3s cubic-bezier(.2, .8, .2, 1);
}
.pilih label {
  position: relative;
  padding-block: 10px;
  text-align: center;
  cursor: pointer;
  transition: color .3s;
}
.pilih input { position: absolute; opacity: 0; }
.pilih label:has(:checked) { color: #fff; }
.pilih label:has(:focus-visible) { outline: 2px solid #14211e; border-radius: 6px; }
.pilih:has(label:nth-child(2) :checked)::before { translate: 100% 0; }
.pilih:has(label:nth-child(3) :checked)::before { translate: 200% 0; }`,
  },
  {
    nama: "Tooltip",
    kategori: "Transisi",
    catatan: "Muncul saat disorot atau difokus. Isinya jangan informasi penting.",
    html: `<button class="tip" aria-describedby="isi-tip">
  Simpan
  <span role="tooltip" id="isi-tip">Tersimpan di HP</span>
</button>`,
    css: `.tip {
  position: relative;
  padding: 12px 28px;
  border: 0;
  border-radius: 6px;
  background: #0f6b5c;
  color: #fff;
  font: inherit;
}
.tip span {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  padding: 6px 12px;
  border-radius: 6px;
  background: #14211e;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  translate: -50% 6px;
  pointer-events: none;
  transition: opacity .2s, translate .2s;
}
.tip:hover span,
.tip:focus-visible span { opacity: 1; translate: -50% 0; }`,
  },
  {
    nama: "Tombol suka",
    kategori: "Transisi",
    catatan: "Hati terisi dan memantul. Klik untuk mencoba.",
    html: `<label class="suka">
  <input type="checkbox" aria-label="Suka">
  <svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true"><path d="M12 20.500S3.500 15.500 3.500 9.300A4.600 4.600 0 0 1 12 6.800a4.600 4.600 0 0 1 8.500 2.500c0 6.200-8.500 11.200-8.500 11.200z" /></svg>
</label>`,
    css: `.suka { position: relative; cursor: pointer; }
.suka input { position: absolute; opacity: 0; }
.suka svg {
  display: block;
  fill: transparent;
  stroke: #a3262b;
  stroke-width: 1.5;
  transition: fill .2s;
}
.suka :checked + svg { fill: #a3262b; animation: suka .4s ease-out; }
.suka :focus-visible + svg { outline: 2px solid #14211e; border-radius: 8px; }
@keyframes suka {
  30% { scale: .7; }
  65% { scale: 1.2; }
}`,
  },
  {
    nama: "Bar audio",
    kategori: "Loading",
    catatan: "Untuk pemutar musik atau AI yang sedang mendengarkan.",
    html: `<div class="audio" role="status" aria-label="Sedang mendengarkan">
  <i></i><i></i><i></i><i></i><i></i>
</div>`,
    css: `.audio {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 60px;
}
.audio i {
  width: 8px;
  height: 100%;
  border-radius: 4px;
  background: #0f6b5c;
  animation: audio 1s ease-in-out infinite alternate;
}
.audio i:nth-child(2) { animation-delay: -.7s; }
.audio i:nth-child(3) { animation-delay: -.3s; }
.audio i:nth-child(4) { animation-delay: -.9s; }
.audio i:nth-child(5) { animation-delay: -.5s; }
@keyframes audio {
  from { scale: 1 .2; }
}`,
  },
  {
    nama: "Cincin memanjang",
    kategori: "Loading",
    catatan: "Spinner SVG yang garisnya memanjang dan memendek.",
    html: `<svg class="cincin" viewBox="0 0 50 50" width="60" height="60" role="status" aria-label="Memuat">
  <circle cx="25" cy="25" r="20" pathLength="100" />
</svg>`,
    css: `.cincin { animation: cincin-putar 1.6s linear infinite; }
.cincin circle {
  fill: none;
  stroke: #0f6b5c;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 10 90;
  animation: cincin-garis 1.4s ease-in-out infinite alternate;
}
@keyframes cincin-putar {
  to { rotate: 1turn; }
}
@keyframes cincin-garis {
  to { stroke-dasharray: 70 30; }
}`,
  },
  {
    nama: "Kotak bergantian",
    kategori: "Loading",
    catatan: "Empat kotak membesar bergiliran.",
    html: `<div class="petak" role="status" aria-label="Memuat">
  <i></i><i></i><i></i><i></i>
</div>`,
    css: `.petak {
  display: grid;
  grid-template-columns: 26px 26px;
  gap: 6px;
}
.petak i {
  height: 26px;
  border-radius: 5px;
  background: #0f6b5c;
  animation: petak 1.2s ease-in-out infinite;
}
.petak i:nth-child(2) { animation-delay: .15s; }
.petak i:nth-child(4) { animation-delay: .3s; }
.petak i:nth-child(3) { animation-delay: .45s; }
@keyframes petak {
  0%, 60%, 100% { scale: 1; opacity: 1; }
  30% { scale: .5; opacity: .5; }
}`,
  },
  {
    nama: "Titik mengorbit",
    kategori: "Loading",
    catatan: "Satu titik mengelilingi pusatnya.",
    html: `<div class="orbit" role="status" aria-label="Memuat"></div>`,
    css: `.orbit {
  position: relative;
  width: 64px;
  height: 64px;
  border: 2px solid #a9d3c8;
  border-radius: 50%;
  animation: orbit 1.2s linear infinite;
}
.orbit::before {
  content: "";
  position: absolute;
  top: -8px;
  left: calc(50% - 7px);
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #0f6b5c;
}
@keyframes orbit {
  to { rotate: 1turn; }
}`,
  },
  {
    nama: "Huruf bergelombang",
    kategori: "Teks",
    catatan: "Huruf naik turun bergiliran. Untuk kata pendek.",
    html: `<p class="ombak" aria-label="Halo">
  <span aria-hidden="true" style="--i: 0">H</span><span aria-hidden="true" style="--i: 1">a</span><span aria-hidden="true" style="--i: 2">l</span><span aria-hidden="true" style="--i: 3">o</span>
</p>`,
    css: `.ombak {
  margin: 0;
  font-size: 40px;
  font-weight: 700;
}
.ombak span {
  display: inline-block;
  animation: ombak 1.4s ease-in-out infinite;
  animation-delay: calc(var(--i) * 100ms);
}
@keyframes ombak {
  0%, 50%, 100% { translate: 0 0; }
  25% { translate: 0 -14px; }
}`,
  },
  {
    nama: "Stabilo",
    kategori: "Teks",
    catatan: "Sorotan tersapu di belakang kata penting.",
    html: `<p class="kalimat">Ini <mark>penting banget</mark> ya</p>`,
    css: `.kalimat { margin: 0; font-size: 22px; }
.kalimat mark {
  padding-inline: 4px;
  background: linear-gradient(#ffe37a, #ffe37a) no-repeat left / 100% 100%;
  color: inherit;
  animation: stabilo .8s .2s ease-out both;
}
@keyframes stabilo {
  from { background-size: 0 100%; }
}`,
  },
  {
    nama: "Kata berganti",
    kategori: "Teks",
    catatan: "Satu kata di judul berganti terus. Untuk tiga kata.",
    html: `<p class="slogan">Belajar
  <span><b>CSS</b><b>AI</b><b>motion</b></span>
</p>`,
    css: `.slogan {
  display: flex;
  gap: 8px;
  margin: 0;
  font-size: 24px;
  line-height: 36px;
}
.slogan span { height: 36px; overflow: hidden; color: #0f6b5c; }
.slogan b { display: block; animation: slogan 6s ease-in-out infinite; }
@keyframes slogan {
  0%, 28% { translate: 0 0; }
  33%, 61% { translate: 0 -36px; }
  66%, 94% { translate: 0 -72px; }
  100% { translate: 0 0; }
}`,
  },
  {
    nama: "Warna mengalir",
    kategori: "Teks",
    catatan: "Gradien bergerak di dalam huruf. Cukup satu judul per halaman.",
    html: `<p class="alir">Perpustakaan</p>`,
    css: `.alir {
  margin: 0;
  background: linear-gradient(90deg, #0f6b5c, #b8860b, #a3262b, #0f6b5c) 0 / 300% 100%;
  background-clip: text;
  color: transparent;
  font-size: 32px;
  font-weight: 700;
  animation: alir 6s linear infinite;
}
@keyframes alir {
  to { background-position: -300% 0; }
}`,
  },
  {
    nama: "Detak",
    kategori: "Perhatian",
    catatan: "Dua detak lalu diam, seperti jantung.",
    html: `<div class="detak">Live</div>`,
    css: `.detak {
  padding: 12px 28px;
  border-radius: 8px;
  background: #a3262b;
  color: #fff;
  animation: detak 1.6s ease-in-out infinite;
}
@keyframes detak {
  0%, 40%, 100% { scale: 1; }
  10%, 30% { scale: 1.12; }
  20% { scale: 1; }
}`,
  },
  {
    nama: "Lonceng",
    kategori: "Perhatian",
    catatan: "Bergoyang sekali saat ada notifikasi baru.",
    html: `<svg class="lonceng" viewBox="0 0 24 24" width="64" height="64" role="img" aria-label="Notifikasi baru">
  <path d="M12 3a6 6 0 0 0-6 6v5l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0z" fill="#0f6b5c" />
</svg>`,
    css: `.lonceng {
  transform-origin: 50% 10%;
  animation: lonceng .9s ease-in-out;
}
@keyframes lonceng {
  15% { rotate: 18deg; }
  30% { rotate: -15deg; }
  45% { rotate: 11deg; }
  60% { rotate: -8deg; }
  75% { rotate: 4deg; }
}`,
  },
  {
    nama: "Panah memantul",
    kategori: "Perhatian",
    catatan: "Ajakan scroll di bagian bawah layar pertama.",
    html: `<svg class="panah" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#0f6b5c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Scroll ke bawah">
  <path d="M12 5v14M6 13l6 6 6-6" />
</svg>`,
    css: `.panah { animation: panah 1.4s ease-in-out infinite; }
@keyframes panah {
  50% { translate: 0 14px; }
}`,
  },
  {
    nama: "Geser menempel",
    kategori: "Scroll",
    catatan: "Carousel tanpa JavaScript. Geser ke samping di dalam kotak.",
    html: `<div class="geser" tabindex="0" role="region" aria-label="Contoh carousel">
  <div>Satu</div><div>Dua</div><div>Tiga</div>
</div>`,
    css: `.geser {
  display: flex;
  gap: 12px;
  width: 240px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.geser > * {
  flex: 0 0 200px;
  display: grid;
  place-items: center;
  height: 110px;
  border-radius: 8px;
  background: #0f6b5c;
  color: #fff;
  scroll-snap-align: center;
}`,
  },
  {
    nama: "Kartu bertumpuk",
    kategori: "Scroll",
    catatan: "Tiap kartu menempel lalu ditimpa kartu berikutnya. Scroll di dalam kotak.",
    html: `<div class="tumpuk" tabindex="0" role="region" aria-label="Contoh kartu bertumpuk">
  <div>Satu</div><div>Dua</div><div>Tiga</div>
</div>`,
    css: `.tumpuk {
  width: 220px;
  height: 160px;
  overflow-y: auto;
}
.tumpuk > * {
  position: sticky;
  top: 0;
  display: grid;
  place-items: center;
  height: 130px;
  margin-bottom: 40px;
  border-radius: 10px;
  background: #0f6b5c;
  color: #fff;
}
.tumpuk > :nth-child(2) { top: 12px; background: #7dbcae; color: #0b2a25; }
.tumpuk > :nth-child(3) { top: 24px; margin-bottom: 0; background: #14211e; }`,
  },
  {
    nama: "Gradien bergerak",
    kategori: "Latar",
    catatan: "Warna latar bergeser pelan. Pastikan teks di atasnya tetap terbaca.",
    html: `<div class="langit"></div>`,
    css: `.langit {
  width: 220px;
  height: 130px;
  border-radius: 10px;
  background: linear-gradient(120deg, #0f6b5c, #7dbcae, #ffe37a, #0f6b5c) 0 / 300% 300%;
  animation: langit 10s ease-in-out infinite alternate;
}
@keyframes langit {
  to { background-position: 100% 100%; }
}`,
  },
  {
    nama: "Gelembung naik",
    kategori: "Latar",
    catatan: "Hiasan latar yang ringan, hanya memakai transform dan opacity.",
    html: `<div class="air" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`,
    css: `.air {
  position: relative;
  width: 220px;
  height: 140px;
  overflow: hidden;
  border-radius: 10px;
  background: #0b3f37;
}
.air i {
  position: absolute;
  bottom: -30px;
  left: 12%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #7dbcae;
  animation: gelembung 5s linear infinite;
}
.air i:nth-child(2) { left: 38%; scale: .6; animation-delay: -1.5s; }
.air i:nth-child(3) { left: 60%; animation-delay: -3s; }
.air i:nth-child(4) { left: 82%; scale: .7; animation-delay: -4.2s; }
@keyframes gelembung {
  to { translate: 0 -190px; opacity: 0; }
}`,
  },
  {
    nama: "Gelombang laut",
    kategori: "Latar",
    catatan: "Satu SVG diulang ke samping. Untuk pemisah antar bagian.",
    html: `<div class="laut" aria-hidden="true">
  <svg viewBox="0 0 400 60" width="440" height="66" preserveAspectRatio="none"><path d="M0 30q50-30 100 0t100 0 100 0 100 0v30H0z" fill="#0f6b5c" /></svg>
</div>`,
    css: `.laut {
  display: flex;
  align-items: end;
  width: 220px;
  height: 130px;
  overflow: hidden;
  border-radius: 10px;
  background: #d3ebe5;
}
.laut svg {
  flex: none;
  animation: laut 4s linear infinite;
}
@keyframes laut {
  to { translate: -220px 0; }
}`,
  },
  {
    nama: "Kisi berjalan",
    kategori: "Latar",
    catatan: "Garis kotak bergerak diagonal tanpa putus.",
    html: `<div class="kisi" aria-hidden="true"></div>`,
    css: `.kisi {
  width: 220px;
  height: 130px;
  border-radius: 10px;
  background:
    linear-gradient(#0f6b5c 1px, transparent 1px) 0 0 / 22px 22px,
    linear-gradient(90deg, #0f6b5c 1px, transparent 1px) 0 0 / 22px 22px,
    #d3ebe5;
  animation: kisi 2s linear infinite;
}
@keyframes kisi {
  to { background-position: 22px 22px, 22px 22px, 0 0; }
}`,
  },
];
