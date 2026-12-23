PREMIUM.push(
  {
    nama: "Tarikan Magnet",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk ajakan utama pada halaman peluncuran dengan ruang yang lega di sekeliling tombol.",
    butuh: ["Teks tombol 1–3 kata dan satu tujuan yang jelas", "Area pointer minimal 1,4 kali luas tombol per sumbu", "Pointer Events dan pengujian dengan mouse, layar sentuh, serta keyboard"],
    prompt: "Buat ajakan utama bertema perangkat audio dengan judul besar, satu tombol kontras, dan ornamen berupa cincin konsentris. Sediakan area tangkap pointer yang tetap diam. Gerakkan isi tombol maksimal 5% lebar area dan 8% tingginya ke arah kursor, dengan transisi 180 ms cubic-bezier(.2,.8,.2,1), lalu pulangkan ke tengah dalam 320 ms. Gunakan cincin dari CSS, tanpa aset luar. Di HP, buat tombol tetap di tengah dan beri umpan balik tekan. Sediakan fokus keyboard dan nonaktifkan tarikan ketika prefers-reduced-motion aktif. Efek berbasis pointer dan tetap berfungsi tanpa animation-timeline.",
    html: `<div class="layar">
  <div class="cincin" aria-hidden="true"></div>
  <div class="isi">
    <h2>Dengar<br>lebih dekat.</h2>
    <div class="zona"><button type="button"><span>Temukan suaranya <b aria-hidden="true">↗</b></span></button></div>
  </div>
</div>`,
    css: `.layar {
  height: 100%; display: grid; place-items: center; position: relative; overflow: clip;
  background: #e8eed7; color: #192b17; font-family: system-ui, sans-serif;
}
.cincin {
  position: absolute; inset: 0; pointer-events: none;
  background: repeating-radial-gradient(circle at 80% 48%, transparent 0 4.1cqmin, #35522025 4.15cqmin 4.32cqmin, transparent 4.37cqmin 5.1cqmin);
  mask-image: linear-gradient(90deg, transparent 22%, #000 85%);
}
.isi { position: relative; width: 82%; }
h2 { margin: 0; font-size: clamp(9cqmin, 10cqw, 17cqmin); line-height: .93; letter-spacing: -.85cqmin; }
.zona { display: grid; place-items: center; width: clamp(52cqmin, 48cqw, 70cqmin); height: 24cqh; margin-inline-start: -5cqmin; }
button { font: inherit; font-size: 4cqmin; font-weight: 700; padding: 0; border: 0; border-radius: 20cqmin; background: transparent; color: #f2f7e8; cursor: pointer; }
button span {
  display: flex; gap: 4cqmin; align-items: center; padding: 3.5cqmin 5cqmin; border-radius: inherit;
  background: #243c23; translate: var(--x, 0%) var(--y, 0%);
  transition: translate 320ms cubic-bezier(.2,.8,.2,1), scale 180ms ease;
}
.zona[data-dekat] span { transition-duration: 180ms; }
button:is(:hover, :focus-visible) span { background: #314b2b; }
button:active span { scale: .95; }
button:focus-visible { outline: .65cqmin solid #192b17; outline-offset: .9cqmin; }
@media (prefers-reduced-motion: reduce) {
  button span { translate: none; scale: none; transition: none; }
}`,
    js: `const zona = akar.querySelector('.zona');
const muka = akar.querySelector('button span');
zona.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const batas = zona.getBoundingClientRect();
  const ukuran = muka.getBoundingClientRect();
  zona.dataset.dekat = '';
  zona.style.setProperty('--x', ((e.clientX - batas.left - batas.width / 2) / ukuran.width * 10) + '%');
  zona.style.setProperty('--y', ((e.clientY - batas.top - batas.height / 2) / ukuran.height * 16) + '%');
});
zona.addEventListener('pointerleave', () => {
  delete zona.dataset.dekat;
  zona.style.removeProperty('--x');
  zona.style.removeProperty('--y');
});`
  },
  {
    nama: "Orbit Cahaya",
    kategori: "Interaksi mikro",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Pakai untuk menyorot satu tombol pada panel produk bernuansa gelap.",
    butuh: ["Label tombol satu baris dengan 8–20 karakter", "Ruang bebas di sekeliling tombol minimal setengah tinggi tombol", "Dukungan conic-gradient dengan garis tepi solid sebagai cadangan"],
    prompt: "Buat panel biru malam dengan judul besar dan tombol kapsul yang tepinya dialiri sinar. Tumpuk permukaan tombol yang legap di atas gradien konik, sisakan garis selebar sekitar 2 px, dan putar gradien 360 derajat setiap 3,6 detik secara linear. Pakai gradasi CSS untuk atmosfer dan cincin latar yang redup. Di HP, pertahankan label satu baris serta area sentuh minimal 44 px. Buat tampilan tekan dan fokus keyboard jelas. Untuk prefers-reduced-motion, tampilkan garis bercahaya statis. Gunakan garis solid jika conic-gradient absen. Animasi berbasis waktu sehingga tidak memerlukan animation-timeline.",
    html: `<div class="layar">
  <div class="isi">
    <h2>Setelah gelap.</h2>
    <p>Temukan detail yang luput di siang hari.</p>
    <button type="button"><span>Jelajahi malam <b aria-hidden="true">→</b></span></button>
  </div>
</div>`,
    css: `.layar {
  height: 100%; display: grid; place-items: center; overflow: clip; text-align: center;
  background: repeating-radial-gradient(ellipse at 50% 105%, transparent 0 8cqmin, #bfdcff16 8.1cqmin 8.25cqmin, transparent 8.4cqmin 11cqmin), radial-gradient(ellipse at bottom, #234b70, #101d32 70%);
  color: #f4f8ff; font-family: system-ui, sans-serif;
}
.isi { width: 88%; }
h2 { margin: 0; font-size: clamp(9cqmin, 10cqw, 18cqmin); line-height: .94; letter-spacing: -.85cqmin; }
p { margin: 4cqmin 0 7cqmin; color: #cfdeef; font-size: 4.15cqmin; }
button { position: relative; isolation: isolate; overflow: clip; padding: .55cqmin; border: 0; border-radius: 20cqmin; background: #8ccde9; color: inherit; cursor: pointer; font: inherit; font-size: 4cqmin; font-weight: 650; }
button::before {
  content: ''; position: absolute; z-index: -1; width: 120%; aspect-ratio: 1; left: -10%; top: 50%; translate: 0 -50%;
  background: conic-gradient(#41617c 0 195deg, #55aed2 235deg, #fff 265deg, #72d7fd 280deg, #41617c 315deg);
  animation: orbit 3.6s linear infinite;
}
span { display: flex; align-items: center; gap: 5cqmin; padding: 3.35cqmin 5.5cqmin; border-radius: inherit; background: #152a41; }
button:is(:hover, :focus-visible) span { background: #203c57; }
button:active span { background: #294963; }
button:focus-visible { outline: .6cqmin solid #d2f4ff; outline-offset: 1cqmin; }
@keyframes orbit { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) { button::before { animation: none; } }`
  },
  {
    nama: "Sorotan Kursor",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai pada kartu fitur saat sorotan membantu menonjolkan tekstur atau material produk.",
    butuh: ["Satu ilustrasi material atau bentuk produk sederhana dengan ruang untuk teks", "Judul maksimal dua baris dan deskripsi sekitar 40 karakter", "Pointer Events dengan posisi sorotan awal di tengah ilustrasi"],
    prompt: "Buat kartu fitur bergaya studio keramik dengan bentuk produk dari gradien CSS, judul tebal, dan kisaran warna tanah. Pasang sorotan radial beradius 45% lebar kartu di bawah teks. Petakan posisi pointer ke koordinat lokal kartu dan pudarkan lapisan selama 220 ms ease-out ketika pointer masuk atau keluar. Kartu harus menerima fokus dan memunculkan sorotan statis saat difokuskan. Di HP, sentuhan pada kartu menampilkan sorotan terpusat. Saat prefers-reduced-motion aktif, pertahankan sorotan tetap di pusat ilustrasi. Seluruh interaksi berbasis pointer dan fokus sehingga tetap berjalan tanpa animation-timeline.",
    html: `<div class="layar">
  <button class="kartu" type="button">
    <span class="sorot" aria-hidden="true"></span>
    <span class="benda" aria-hidden="true"></span>
    <span class="judul">Bentuk alami.</span>
    <span class="teks">Keramik dengan tekstur halus.</span>
  </button>
</div>`,
    css: `.layar { height: 100%; display: grid; place-items: center; background: #ead6c7; color: #fff2e4; font-family: system-ui, sans-serif; }
.kartu {
  position: relative; isolation: isolate; overflow: clip; display: flex; flex-direction: column; justify-content: end; align-items: start;
  width: min(84%, 130cqmin); height: 76%; padding: 6cqmin; border: 0; border-radius: 5cqmin; text-align: left;
  background: linear-gradient(135deg, #462620, #69392e); color: inherit; cursor: pointer; font: inherit;
  box-shadow: 0 4cqmin 11cqmin #63332338;
}
.sorot { position: absolute; z-index: -1; inset: 0; opacity: .35; background: radial-gradient(circle at var(--x, 72%) var(--y, 33%), #d28d62b0, transparent 64%); transition: opacity 220ms ease-out; }
.kartu:is(:hover, :focus, :active) .sorot { opacity: .9; }
.benda {
  z-index: -1; position: absolute; top: 9%; right: 11%; width: 38%; height: 52%; border-radius: 43% 43% 48% 48% / 20% 20% 56% 56%; rotate: -12deg;
  background: radial-gradient(ellipse at 50% 8%, #4b241b 0 13%, transparent 15%), repeating-linear-gradient(106deg, transparent 0 .4cqmin, #59281740 .45cqmin .55cqmin), linear-gradient(100deg, #642b20, #e9a881 45%, #ab553b 78%, #5d291f);
  box-shadow: 3cqmin 4cqmin 6cqmin #2b100b83;
}
.judul { font-size: clamp(8cqmin, 8.8cqw, 13cqmin); font-weight: 720; letter-spacing: -.65cqmin; line-height: .96; }
.teks { margin-top: 2cqmin; font-size: 4.25cqmin; }
.kartu:focus-visible { outline: .7cqmin solid #4c2b21; outline-offset: 1cqmin; }
@media (prefers-reduced-motion: reduce) {
  .sorot { background: radial-gradient(circle at 72% 33%, #d28d62b0, transparent 64%); transition: none; }
}`,
    js: `const kartu = akar.querySelector('.kartu');
kartu.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const batas = kartu.getBoundingClientRect();
  kartu.style.setProperty('--x', ((e.clientX - batas.left) / batas.width * 100) + '%');
  kartu.style.setProperty('--y', ((e.clientY - batas.top) / batas.height * 100) + '%');
});
kartu.addEventListener('pointerleave', () => {
  kartu.style.removeProperty('--x');
  kartu.style.removeProperty('--y');
});`
  },
  {
    nama: "Riak Sentuhan",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk memberi umpan balik ketika pengguna mengetuk kontrol pada permukaan yang luas.",
    butuh: ["Kontrol dengan area sentuh minimal 44 × 44 px", "Lapisan riak dengan opasitas awal sekitar 35%", "Web Animations API dan keadaan tekan CSS untuk browser lama"],
    prompt: "Buat panel seperti permukaan air berwarna pirus dengan judul singkat dan tombol lebar. Saat diklik atau disentuh, munculkan lingkaran transparan tepat di titik aktivasi dan besarkan dari 0 ke 100% selama 560 ms ease-out sambil memudarkannya. Hitung radius sampai sudut terjauh dan potong riak di batas tombol. Untuk input keyboard, mulai dari tengah. Pakai gradien dan garis CSS sebagai aset. Di HP, buat tombol cukup luas untuk ibu jari. Untuk prefers-reduced-motion dan browser tanpa Web Animations API, tampilkan warna tekan singkat. Kontrol bekerja tanpa animation-timeline.",
    html: `<div class="layar">
  <h2>Jejak di air.</h2>
  <button type="button"><span>Sentuh permukaan</span><i aria-hidden="true"></i></button>
</div>`,
    css: `.layar {
  height: 100%; display: grid; align-content: center; justify-items: center; gap: 6cqh;
  background: radial-gradient(ellipse at 12% 12%, #ecfff3, transparent 43%), linear-gradient(145deg, #c4edde, #81c3bc); color: #123a3a; font-family: system-ui, sans-serif;
}
h2 { margin: 0; font-size: clamp(10cqmin, 12cqw, 18cqmin); line-height: .93; letter-spacing: -.9cqmin; }
button {
  width: min(82%, 120cqmin); height: 33cqh; position: relative; isolation: isolate; overflow: clip; border: 0; border-radius: 5cqmin;
  background: repeating-radial-gradient(ellipse at 67% 110%, transparent 0 4cqmin, #afe8db25 4.1cqmin 4.35cqmin, transparent 4.45cqmin 7cqmin), #164f52;
  color: #f2fff9; cursor: pointer; font: inherit; font-size: 4.5cqmin; font-weight: 650;
}
button:is(:hover, :focus-visible) { background-color: #1d5c5e; }
button:active { background-color: #246669; }
button:focus-visible { outline: .65cqmin solid #123a3a; outline-offset: 1cqmin; }
i { pointer-events: none; position: absolute; z-index: -1; border-radius: 50%; translate: -50% -50%; opacity: 0; background: #a3eee2; box-shadow: inset 0 0 0 .55cqmin #eafff8; }`,
    js: `const tombol = akar.querySelector('button');
const riak = akar.querySelector('i');
let animasi;
tombol.addEventListener('click', (e) => {
  if (!riak.animate) return;
  animasi?.cancel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animasi = tombol.animate([{ backgroundColor: '#246669' }, {}], { duration: 160 });
    return;
  }
  const batas = tombol.getBoundingClientRect();
  const x = e.detail ? e.clientX - batas.left : batas.width / 2;
  const y = e.detail ? e.clientY - batas.top : batas.height / 2;
  const diameter = 2 * Math.hypot(Math.max(x, batas.width - x), Math.max(y, batas.height - y));
  Object.assign(riak.style, {
    left: (x / batas.width * 100) + '%',
    top: (y / batas.height * 100) + '%',
    width: (diameter / batas.width * 100) + '%',
    height: (diameter / batas.height * 100) + '%'
  });
  animasi = riak.animate([{ scale: '0', opacity: .38 }, { scale: '1', opacity: 0 }], { duration: 560, easing: 'ease-out' });
});`
  },
  {
    nama: "Terbang ke Keranjang",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk menghubungkan tindakan tambah barang dengan indikator keranjang yang terlihat di layar.",
    butuh: ["Thumbnail produk persegi minimal 256 × 256 px dengan latar transparan", "Ikon keranjang yang selalu terlihat dalam panel produk", "Jumlah barang dengan pengumuman aria-live", "Web Animations API untuk menggerakkan thumbnail"],
    prompt: "Buat kartu produk dengan gambar depan sebuah termos, nama singkat, tombol tambah, dan ikon keranjang di pojok kanan atas. Saat tombol ditekan, perbarui jumlah barang dan terbangkan miniatur dari pusat produk ke keranjang dalam 650 ms cubic-bezier(.2,.7,.2,1). Naikkan lintasan sekitar 10% tinggi panggung di tengah, kecilkan hingga 18%, dan pudarkan di ujung. Pakai thumbnail transparan atau ilustrasi termos dari gradien CSS. Di HP, pertahankan kedua titik dalam panel. Umumkan jumlah baru untuk pembaca layar. Pada prefers-reduced-motion atau browser tanpa animation-timeline, perubahan jumlah tetap langsung terlihat.",
    html: `<div class="layar">
  <div class="wadah">
    <div class="keranjang">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 4h2l3 11h11l2-8H6"/><circle cx="9" cy="19" r="1"/><circle cx="18" cy="19" r="1"/></svg>
      <output aria-live="polite" aria-label="Jumlah barang">0</output>
    </div>
    <div class="gambar" aria-hidden="true"><i class="botol"></i></div>
    <div class="isi"><h2>Termos Pagi.</h2><p>500 ml · Baja tahan karat</p><button type="button">Tambah ke keranjang</button></div>
    <i class="terbang botol" aria-hidden="true"></i>
  </div>
</div>`,
    css: `.layar { height: 100%; display: grid; place-items: center; background: #f4e1c3; color: #342818; font-family: system-ui, sans-serif; }
.wadah { width: min(90%, 156cqmin); height: 80%; display: grid; grid-template-columns: 42% 1fr; align-items: center; position: relative; overflow: clip; background: #fff3df; border-radius: 5cqmin; }
.keranjang { position: absolute; top: 5%; right: 5%; display: flex; align-items: center; gap: 1.5cqmin; padding: 1.25cqmin 2cqmin; border-radius: 8cqmin; background: #f0d6ac; }
svg { width: 5.5cqmin; }
output { font-size: 4cqmin; font-weight: 700; font-variant-numeric: tabular-nums; }
.gambar { height: 100%; display: grid; place-items: center; background: radial-gradient(ellipse at 65% 40%, #efd3a3, #c68a4f); }
.botol { position: relative; display: block; width: 32%; height: 49%; rotate: -14deg; border-radius: 18% 18% 22% 22%; background: linear-gradient(#4b3529 0 15%, #2f251e 15% 18%, transparent 18%), linear-gradient(90deg, #553329, #bf8161 42%, #8d513b 74%, #573126); box-shadow: 2cqmin 3cqmin 5cqmin #50271055; }
.terbang { position: absolute; z-index: 1; width: 6cqmin; height: 11cqmin; rotate: none; opacity: 0; pointer-events: none; }
.isi { padding: 5cqmin 4cqmin; }
h2 { margin: 0; font-size: clamp(8cqmin, 8cqw, 13cqmin); letter-spacing: -.6cqmin; line-height: .95; }
p { margin: 2.5cqmin 0 4cqmin; font-size: 3.7cqmin; }
button { padding: 2.5cqmin 3cqmin; border: 0; border-radius: 2cqmin; background: #4e3024; color: #fff5e7; font: inherit; font-weight: 680; font-size: 3.6cqmin; min-height: 13.75cqmin; cursor: pointer; }
button:is(:hover, :active) { background: #693f2d; }
button:focus-visible { outline: .6cqmin solid #4e3024; outline-offset: .8cqmin; }`,
    js: `const tombol = akar.querySelector('button');
const wadah = akar.querySelector('.wadah');
const botol = akar.querySelector('.gambar .botol');
const keranjang = akar.querySelector('.keranjang svg');
const terbang = akar.querySelector('.terbang');
const jumlah = akar.querySelector('output');
let animasi;
tombol.addEventListener('click', () => {
  jumlah.value = Number(jumlah.value) + 1;
  animasi?.cancel();
  if (!terbang.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const panel = wadah.getBoundingClientRect();
  const mulai = botol.getBoundingClientRect();
  const tujuan = keranjang.getBoundingClientRect();
  const x = mulai.left + mulai.width / 2 - panel.left;
  const y = mulai.top + mulai.height / 2 - panel.top;
  const dx = tujuan.left + tujuan.width / 2 - panel.left - x;
  const dy = tujuan.top + tujuan.height / 2 - panel.top - y;
  const geserX = dx / terbang.offsetWidth * 100;
  const geserY = dy / terbang.offsetHeight * 100;
  const angkat = panel.height / terbang.offsetHeight * 10;
  terbang.style.left = (x / panel.width * 100) + '%';
  terbang.style.top = (y / panel.height * 100) + '%';
  animasi = terbang.animate([
    { transform: 'translate(-50%, -50%) scale(1.4)', opacity: 1 },
    { transform: 'translate(' + (geserX * .55 - 50) + '%,' + (geserY * .55 - angkat - 50) + '%) scale(.8)', opacity: 1 },
    { transform: 'translate(' + (geserX - 50) + '%,' + (geserY - 50) + '%) scale(.18)', opacity: 0 }
  ], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
});`
  },
  {
    nama: "Tema Menyebar",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai saat pergantian tema menjadi bagian dari pengalaman visual satu panel.",
    butuh: ["Dua palet lengkap dengan kontras teks minimal 4,5:1", "Ilustrasi siang dan malam dengan komposisi yang sama", "Dukungan clip-path circle dan warna tema statis sebagai cadangan"],
    prompt: "Buat panel siang dan malam dengan komposisi judul identik dan ilustrasi matahari atau bulan dari gradien CSS. Letakkan tombol tema dengan label tetap di kanan bawah. Ambil pusat tombol relatif terhadap panel, lalu bukalah tema gelap dari clip-path circle(0%) ke circle(150%) selama 620 ms cubic-bezier(.22,.75,.24,1). Balikkan arah saat kembali terang. Gunakan dua lapisan lengkap agar kontras setiap tema terjaga selama transisi. Di HP, beri ruang di bawah judul untuk tombol. Dengan prefers-reduced-motion atau tanpa clip-path, ganti tema seketika. Interaksi tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="tema siang"><h2>Langit<br>berubah.</h2></div>
  <div class="tema malam" aria-hidden="true"><div class="judul">Langit<br>berubah.</div></div>
  <button type="button" aria-pressed="false">Mode gelap <span aria-hidden="true"></span></button>
</div>`,
    css: `.layar { height: 100%; position: relative; isolation: isolate; overflow: clip; font-family: system-ui, sans-serif; }
.tema { position: absolute; inset: 0; display: grid; align-items: center; padding: 0 8% 8cqh; }
.siang { background: radial-gradient(circle at 79% 37%, #fff0a7 0 9cqmin, #fdae65 9.25cqmin 9.65cqmin, transparent 10cqmin), linear-gradient(155deg, #ffedbd, #f5a58a); color: #542722; }
.malam { background: radial-gradient(circle at 83% 31%, #253658 0 8cqmin, transparent 8.2cqmin), radial-gradient(circle at 79% 37%, #ebf2df 0 9cqmin, transparent 9.25cqmin), linear-gradient(155deg, #253658, #11172c); color: #f3f3e6; visibility: hidden; }
.layar[data-gelap] .malam { visibility: visible; }
h2, .judul { margin: 0; font-weight: 740; font-size: clamp(11cqmin, 11.5cqw, 19cqmin); line-height: .89; letter-spacing: -.95cqmin; }
button { position: absolute; right: 8%; bottom: 9%; display: flex; align-items: center; gap: 3cqmin; padding: 3cqmin 4cqmin; min-height: 13.75cqmin; border: .35cqmin solid #fff4de; border-radius: 20cqmin; background: #122039; color: #fff6e4; font: inherit; font-size: 4cqmin; font-weight: 650; cursor: pointer; }
button span { width: 3.5cqmin; aspect-ratio: 1; border: .4cqmin solid currentColor; border-radius: 50%; }
button[aria-pressed="true"] span { background: currentColor; }
button:focus-visible { outline: .7cqmin solid #76756f; outline-offset: 1cqmin; }
@supports (clip-path: circle(0%)) {
  .malam, .layar[data-gelap] .malam { visibility: visible; }
  .malam { clip-path: circle(0% at var(--x, 80%) var(--y, 84%)); transition: clip-path 620ms cubic-bezier(.22,.75,.24,1); }
  .layar[data-gelap] .malam { clip-path: circle(150% at var(--x, 80%) var(--y, 84%)); }
}
@media (prefers-reduced-motion: reduce) { .malam { transition: none; } }`,
    js: `const layar = akar.querySelector('.layar');
const tombol = akar.querySelector('button');
tombol.addEventListener('click', () => {
  const panel = layar.getBoundingClientRect();
  const pusat = tombol.getBoundingClientRect();
  layar.style.setProperty('--x', ((pusat.left + pusat.width / 2 - panel.left) / panel.width * 100) + '%');
  layar.style.setProperty('--y', ((pusat.top + pusat.height / 2 - panel.top) / panel.height * 100) + '%');
  tombol.setAttribute('aria-pressed', String(layar.toggleAttribute('data-gelap')));
});`
  },
  {
    nama: "Geser Sebelum Sesudah",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk menunjukkan hasil penyuntingan pada dua gambar dengan sudut pandang yang sama.",
    butuh: ["Dua gambar WebP minimal 1600 px dengan rasio dan posisi objek identik", "Label singkat untuk kedua kondisi", "Input range bawaan dengan fokus terlihat dan dukungan tombol panah"],
    prompt: "Buat pembanding lanskap dengan dua lapisan identik, salah satunya diberi warna hasil penyuntingan. Gunakan dua aset WebP yang sejajar atau bangun gunung, danau, dan matahari dari gradien CSS. Letakkan posisi awal 50% dan petakan input range dari 0 hingga 100 ke tepi clip-path. Garis pembagi mengikuti input seketika, sedangkan pegangan membesar 8% selama 150 ms ease ketika ditekan. Sediakan kontrol yang dapat diseret di HP dan digeser dengan tombol panah. Pertahankan label kedua kondisi pada bilah terpisah. Hilangkan animasi tambahan untuk prefers-reduced-motion. Kontrol tetap berfungsi tanpa animation-timeline.",
    html: `<div class="layar">
  <h2>Warna lanskap.</h2>
  <div class="banding">
    <div class="foto awal" aria-hidden="true"></div>
    <div class="foto akhir" aria-hidden="true"></div>
    <div class="pembagi" aria-hidden="true"><span>‹ ›</span></div>
    <input type="range" min="0" max="100" value="50" aria-label="Persentase gambar sesudah disunting">
  </div>
  <div class="label"><span>Sesudah</span><span>Sebelum</span></div>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr auto; gap: 2.4cqh; padding: 6cqh 8%; box-sizing: border-box; background: #e5e9db; color: #173832; font-family: system-ui, sans-serif; }
h2 { margin: 0; font-size: clamp(8cqmin, 8cqw, 13cqmin); line-height: 1; letter-spacing: -.6cqmin; }
.banding { position: relative; display: grid; isolation: isolate; overflow: clip; border-radius: 3cqmin; }
.foto { grid-area: 1 / 1; position: relative; overflow: clip; background: radial-gradient(circle at 68% 28%, #fff5bb 0 5cqmin, transparent 5.3cqmin), linear-gradient(#4aa8a8 0%, #f6cd92 62%, #588f80 63%, #255d5d 100%); }
.foto::before { content: ''; position: absolute; inset: 24% 0 36%; background: linear-gradient(130deg, #6ba391, #184f50 68%, #47766e); clip-path: polygon(0 88%, 19% 39%, 28% 61%, 48% 3%, 65% 58%, 76% 31%, 100% 88%, 100% 100%, 0 100%); }
.foto::after { content: ''; position: absolute; inset: 63% 0 0; background: repeating-radial-gradient(ellipse at 60% -30%, #d7e7ab5e 0 .2cqmin, transparent .45cqmin 2.9cqmin); mask-image: linear-gradient(transparent, #000); }
.awal { filter: saturate(.28) contrast(.79) brightness(1.15); }
.akhir { clip-path: inset(0 calc(100% - var(--batas, 50%)) 0 0); }
.pembagi { position: absolute; inset: 0 auto 0 clamp(0%, var(--batas, 50%), 100%); width: .6cqmin; translate: -50% 0; background: #fff8e3; display: grid; place-items: center; pointer-events: none; }
.pembagi span { display: grid; place-items: center; translate: -50% 0; position: absolute; left: 50%; width: 9cqmin; aspect-ratio: 1; border-radius: 50%; background: #fff8e3; color: #173832; font-size: 4.7cqmin; font-weight: 750; transition: scale 150ms ease; }
input { appearance: none; position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
input::-webkit-slider-thumb { appearance: none; width: 0; height: 0; }
input::-moz-range-thumb { width: 0; height: 0; border: 0; }
.banding:focus-within { outline: .65cqmin solid #173832; outline-offset: .8cqmin; }
.banding:has(input:active) .pembagi span { scale: 1.08; }
.label { display: flex; justify-content: space-between; font-weight: 700; font-size: 3.9cqmin; }
@media (prefers-reduced-motion: reduce) { .pembagi span { transition: none; scale: none; } }`,
    js: `const banding = akar.querySelector('.banding');
const geser = akar.querySelector('input');
geser.addEventListener('input', () => {
  banding.style.setProperty('--batas', geser.value + '%');
});`
  },
  {
    nama: "Kirim Jadi Centang",
    kategori: "Interaksi mikro",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Pakai untuk mengganti label kirim dengan konfirmasi singkat setelah tindakan berhasil.",
    butuh: ["Label awal dan label konfirmasi masing-masing maksimal dua kata", "Ikon centang SVG inline dengan viewBox persegi", "Status sukses dari respons server jika tombol mengirim data sungguhan"],
    prompt: "Buat kartu pesan di atas latar biru muda dengan tombol kapsul bertuliskan Kirim pesan. Dalam demo, gunakan checkbox yang dapat diaktifkan ulang untuk memperlihatkan dua keadaan. Geser label awal ke atas 75% tinggi teks sambil memudarkannya, lalu naikkan label Terkirim dan centang dari bawah dalam 280 ms cubic-bezier(.2,.8,.2,1). Pakai centang SVG inline dan pertahankan lebar tombol pada kedua keadaan. Di HP, sediakan area sentuh lapang dan fokus terlihat. Untuk prefers-reduced-motion, langsung tukar label. Pada produk asli, tampilkan sukses setelah server merespons. Efek ini tetap bekerja tanpa animation-timeline.",
    html: `<div class="layar">
  <div class="kartu">
    <h2>Satu pesan.</h2>
    <p>Konfirmasi tampil di tempat yang sama.</p>
    <label class="tombol">
      <input type="checkbox" aria-label="Tandai pesan sebagai terkirim">
      <span class="muka" aria-hidden="true">
        <span class="kirim">Kirim pesan</span>
        <span class="sampai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-10"/></svg>Terkirim</span>
      </span>
    </label>
  </div>
</div>`,
    css: `.layar { height: 100%; display: grid; place-items: center; background: linear-gradient(145deg, #dae8fa, #a9c7eb); color: #18334d; font-family: system-ui, sans-serif; }
.kartu { width: min(86%, 120cqmin); padding: 7cqmin; box-sizing: border-box; border-radius: 4cqmin; background: #f5faff; box-shadow: 0 4cqmin 10cqmin #193e6628; }
h2 { margin: 0; font-size: clamp(9cqmin, 10cqw, 16cqmin); line-height: .95; letter-spacing: -.8cqmin; }
p { margin: 3cqmin 0 5cqmin; font-size: 4.1cqmin; }
.tombol { display: inline-grid; position: relative; cursor: pointer; }
input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.muka { display: grid; place-items: center; overflow: clip; padding: 2cqmin 5cqmin; min-height: 10cqmin; border-radius: 20cqmin; background: #214b78; color: #fff; font-weight: 700; font-size: 4.25cqmin; pointer-events: none; }
.muka span { grid-area: 1 / 1; display: flex; align-items: center; gap: 1.5cqmin; transition: translate 280ms cubic-bezier(.2,.8,.2,1), opacity 90ms ease 90ms; }
.sampai { opacity: 0; translate: 0 75%; }
svg { width: 5.5cqmin; }
input:focus-visible + .muka { outline: .65cqmin solid #214b78; outline-offset: .9cqmin; }
.tombol:hover .muka { background: #2b5b8c; }
input:checked + .muka { background: #235e4f; }
.sampai, input:checked + .muka .kirim { transition-delay: 0ms; }
input:checked + .muka .kirim { translate: 0 -75%; opacity: 0; }
input:checked + .muka .sampai { translate: 0; opacity: 1; transition-delay: 0ms, 90ms; }
@media (prefers-reduced-motion: reduce) { .muka span { transition: none; } }`
  },
  {
    nama: "Label Mengambang",
    kategori: "Interaksi mikro",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Pakai pada formulir ringkas agar label tetap terlihat saat kolom berisi teks.",
    butuh: ["Label 1–3 kata dan elemen label yang terhubung ke input", "Kolom dengan tinggi minimal 56 px dan ruang internal di atas teks", "Uji fokus keyboard, nilai terisi, dan autofill browser"],
    prompt: "Buat kartu formulir bernuansa gading dengan judul ringkas dan satu kolom alamat surel. Gunakan label HTML yang selalu terlihat. Saat input fokus atau berisi nilai, naikkan label sekitar 45% tinggi label, kecilkan ke 77%, dan warnai garis fokus selama 220 ms cubic-bezier(.2,.8,.2,1). Saat fokus hilang dengan nilai kosong, kembalikan label. Bentuk panel dengan warna dan bayangan CSS. Di HP, gunakan ukuran teks input setara minimal 16 px untuk penggunaan nyata dan bentangkan kolom mengikuti kartu. Untuk prefers-reduced-motion, tukar keadaan seketika. Efek berbasis fokus dan placeholder sehingga tetap berfungsi tanpa animation-timeline.",
    html: `<div class="layar">
  <div class="kartu">
    <h2>Kabar berkala.</h2>
    <p>Catatan singkat dari studio, sebulan sekali.</p>
    <div class="kolom"><input id="surel" type="email" autocomplete="email" placeholder=" "><label for="surel">Alamat surel</label></div>
  </div>
</div>`,
    css: `.layar { height: 100%; display: grid; place-items: center; background: #f3edda; color: #303524; font-family: system-ui, sans-serif; }
.kartu { width: min(86%, 130cqmin); box-sizing: border-box; padding: 7cqmin; border-radius: 3cqmin; background: #fffcf1; box-shadow: 0 4cqmin 10cqmin #66503724; }
h2 { margin: 0; font-size: clamp(9cqmin, 9cqw, 15cqmin); line-height: .94; letter-spacing: -.7cqmin; }
p { margin: 3cqmin 0 6cqmin; font-size: 4.1cqmin; }
.kolom { position: relative; }
input { box-sizing: border-box; width: 100%; padding: 6.8cqmin 4cqmin 2.4cqmin; border: .45cqmin solid #797d67; border-radius: 2cqmin; background: #f5f3e7; color: #27351c; font: inherit; font-size: 5cqmin; }
input:focus { outline: .6cqmin solid #516639; outline-offset: .6cqmin; }
label { position: absolute; top: 50%; left: 4cqmin; transform: translateY(-50%); transform-origin: left center; color: #4b533d; font-size: 5cqmin; pointer-events: none; transition: transform 220ms cubic-bezier(.2,.8,.2,1); }
input:focus + label, input:not(:placeholder-shown) + label { transform: translateY(-110%) scale(.77); color: #35492a; }
@media (prefers-reduced-motion: reduce) { label { transition: none; } }`
  },
  {
    nama: "Angka Bergulir",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk menunjukkan arah perubahan nilai pada pemilih jumlah barang.",
    butuh: ["Rentang nilai, langkah perubahan, dan angka awal yang ditetapkan", "Angka tabular dengan ruang untuk nilai paling panjang", "Dua tombol dengan label aksesibel dan status jumlah yang diumumkan"],
    prompt: "Buat pemilih jumlah bergaya panel instrumen dengan tombol kurang, angka tabular, dan tombol tambah. Mulai dari 3 dengan rentang 1 hingga 12. Saat nilai naik, dorong angka lama ke atas sejauh 105% tinggi baris dan masukkan angka baru dari bawah. Balikkan arah saat nilai turun. Gunakan durasi 260 ms cubic-bezier(.2,.75,.25,1), klip bagian di luar jendela, dan batalkan animasi lama saat klik cepat. Pakai permukaan bergradasi CSS. Di HP, jaga tombol tetap besar. Umumkan nilai terbaru dan ganti angka langsung pada prefers-reduced-motion atau browser tanpa Web Animations API. Tidak memerlukan animation-timeline.",
    html: `<div class="layar">
  <h2>Atur jumlah.</h2>
  <div class="panel">
    <button class="kurang" type="button" aria-label="Kurangi jumlah">−</button>
    <div class="jendela"><span class="lama" aria-hidden="true"></span><output aria-label="Jumlah" aria-live="polite">3</output></div>
    <button class="tambah" type="button" aria-label="Tambah jumlah">+</button>
  </div>
</div>`,
    css: `.layar { height: 100%; display: grid; justify-items: center; align-content: center; gap: 6cqmin; background: #eee3f2; color: #362143; font-family: system-ui, sans-serif; }
h2 { margin: 0; font-size: clamp(9cqmin, 10cqw, 16cqmin); line-height: .95; letter-spacing: -.8cqmin; }
.panel { display: grid; grid-template-columns: auto 25cqmin auto; align-items: center; gap: 2cqmin; padding: 3cqmin; border-radius: 5cqmin; background: linear-gradient(150deg, #473355, #2d203b); box-shadow: 0 4cqmin 9cqmin #55366435; color: #faf2ff; }
button { width: 14cqmin; aspect-ratio: 1; border: .3cqmin solid #a993b9; border-radius: 3cqmin; background: #59436a; color: inherit; font: inherit; font-size: 7cqmin; cursor: pointer; }
button:is(:hover, :active) { background: #715486; }
button:focus-visible { outline: .6cqmin solid #f4dbff; outline-offset: .6cqmin; }
button[aria-disabled="true"] { background: #362a42; cursor: default; }
.jendela { display: grid; place-items: center; height: 18cqmin; overflow: clip; background: #241b30; border-radius: 2.5cqmin; font-size: 12cqmin; line-height: 1; font-weight: 650; font-variant-numeric: tabular-nums; }
.jendela > * { grid-area: 1 / 1; }
.lama { opacity: 0; }`,
    js: `const kurang = akar.querySelector('.kurang');
const tambah = akar.querySelector('.tambah');
const angka = akar.querySelector('output');
const lama = akar.querySelector('.lama');
let keluar;
let masuk;
function ubah(langkah) {
  const nilai = Number(angka.value);
  const baru = nilai + langkah;
  if (baru < 1 || baru > 12) return;
  keluar?.cancel();
  masuk?.cancel();
  lama.textContent = nilai;
  angka.value = baru;
  kurang.setAttribute('aria-disabled', String(baru === 1));
  tambah.setAttribute('aria-disabled', String(baru === 12));
  if (!angka.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const opsi = { duration: 260, easing: 'cubic-bezier(.2,.75,.25,1)' };
  keluar = lama.animate([{ translate: '0 0%', opacity: 1 }, { translate: '0 ' + -105 * langkah + '%', opacity: 0 }], opsi);
  masuk = angka.animate([{ translate: '0 ' + 105 * langkah + '%', opacity: .25 }, { translate: '0 0%', opacity: 1 }], opsi);
}
kurang.addEventListener('click', () => ubah(-1));
tambah.addEventListener('click', () => ubah(1));`
  },
  {
    nama: "Tahan untuk Setuju",
    kategori: "Interaksi mikro",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai ketika tindakan penting perlu aktivasi yang disengaja dan dapat dibatalkan sebelum selesai.",
    butuh: ["Durasi tahan yang disepakati dan petunjuk satu baris", "Pesan hasil yang diumumkan serta kontrol untuk mengulang demo", "Pengujian tahan, lepas dini, geser keluar, dan aktivasi dengan teknologi bantu"],
    prompt: "Buat panel konfirmasi dengan tombol berisi indikator progres. Tahan pointer, Spasi, atau Enter selama 900 ms untuk mengisi indikator dari kiri ke kanan secara linear. Jika dilepas dini, pointer keluar, atau fokus hilang, kembalikan indikator selama 180 ms ease-out. Setelah selesai tampilkan status terkonfirmasi dan tombol ulang. Sediakan aktivasi melalui pembaca layar yang bisa dibatalkan dengan aktivasi ulang sebelum selesai. Buat tombol lebar untuk sentuhan HP dan gunakan ilustrasi lingkaran dari gradien CSS. Untuk prefers-reduced-motion, pertahankan durasi tahan dengan status teks dan perubahan warna langsung. Timer tetap bekerja tanpa animation-timeline.",
    html: `<div class="layar">
  <div class="isi">
    <h2>Siap dikunci?</h2>
    <p>Tahan tombol selama 0,9 detik.</p>
    <button class="tahan" type="button"><span>Tahan untuk mengunci</span></button>
    <div class="bawah"><output aria-live="polite"></output><button class="ulang" type="button" hidden>Ulangi</button></div>
  </div>
</div>`,
    css: `.layar { height: 100%; display: grid; place-items: center; background: repeating-radial-gradient(circle at 88% 20%, transparent 0 6cqmin, #f5bcad25 6.1cqmin 6.25cqmin, transparent 6.4cqmin 9cqmin), #642d32; color: #fff2e8; font-family: system-ui, sans-serif; }
.isi { width: min(84%, 130cqmin); }
h2 { margin: 0; font-size: clamp(9cqmin, 11cqw, 17cqmin); line-height: .96; letter-spacing: -.85cqmin; }
p { margin: 3cqmin 0 5cqmin; font-size: 4.3cqmin; }
button { font: inherit; font-weight: 700; cursor: pointer; }
.tahan { position: relative; isolation: isolate; overflow: clip; min-height: 14cqmin; padding: 3cqmin 5cqmin; border: 0; border-radius: 3cqmin; background: #ffe3c9; color: #4a2024; font-size: 4.2cqmin; touch-action: none; user-select: none; }
.tahan::before { content: ''; position: absolute; z-index: -1; inset: 0; background: #f5b584; transform: scaleX(0); transform-origin: left; transition: transform 180ms ease-out; }
.tahan[data-tahan]::before { transform: scaleX(1); transition: transform 900ms linear; }
.tahan[aria-disabled="true"] { background: #f5b584; cursor: default; }
.bawah { display: flex; align-items: center; gap: 3cqmin; min-height: 12cqmin; font-size: 3.9cqmin; }
.ulang { padding: 1cqmin 2cqmin; border: .35cqmin solid currentColor; border-radius: 1.5cqmin; background: transparent; color: inherit; }
button:focus-visible { outline: .6cqmin solid #fff3e9; outline-offset: .9cqmin; }
@media (prefers-reduced-motion: reduce) { .tahan::before, .tahan[data-tahan]::before { transition: none; } }`,
    js: `const tombol = akar.querySelector('.tahan');
const label = akar.querySelector('.tahan span');
const ulang = akar.querySelector('.ulang');
const status = akar.querySelector('output');
let timer;
let selesai = false;
function mulai() {
  if (timer || selesai) return;
  tombol.dataset.tahan = '';
  status.value = 'Sedang menahan…';
  timer = setTimeout(() => {
    timer = undefined;
    selesai = true;
    delete tombol.dataset.tahan;
    tombol.setAttribute('aria-disabled', 'true');
    label.textContent = 'Terkunci';
    status.value = 'Penguncian dikonfirmasi.';
    ulang.hidden = false;
  }, 900);
}
function batal() {
  if (!timer) return;
  clearTimeout(timer);
  timer = undefined;
  delete tombol.dataset.tahan;
  status.value = '';
}
tombol.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button !== 0 || selesai) return;
  tombol.focus();
  tombol.setPointerCapture(e.pointerId);
  mulai();
});
tombol.addEventListener('pointermove', (e) => {
  if (!e.isPrimary || !tombol.hasPointerCapture(e.pointerId)) return;
  const batas = tombol.getBoundingClientRect();
  if (e.clientX < batas.left || e.clientX > batas.right || e.clientY < batas.top || e.clientY > batas.bottom) batal();
});
tombol.addEventListener('lostpointercapture', batal);
tombol.addEventListener('blur', batal);
tombol.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') batal();
  if (e.key !== ' ' && e.key !== 'Enter') return;
  e.preventDefault();
  if (!e.repeat) mulai();
});
tombol.addEventListener('keyup', (e) => {
  if (e.key !== ' ' && e.key !== 'Enter') return;
  e.preventDefault();
  batal();
});
tombol.addEventListener('click', (e) => {
  if (e.detail || e.pointerType) return;
  if (timer) batal();
  else mulai();
});
ulang.addEventListener('click', () => {
  selesai = false;
  tombol.removeAttribute('aria-disabled');
  label.textContent = 'Tahan untuk mengunci';
  status.value = '';
  tombol.focus();
  ulang.hidden = true;
});`
  }
);
