PREMIUM.push(
  {
    nama: "Sampul Berporos",
    kategori: "Galeri",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Pakai untuk menonjolkan tiap edisi dalam satu seri sampul.",
    butuh: ["Tiga sampul 4:5 berukuran 1000 × 1250 piksel", "Satu judul koleksi dan maksimal tiga kata per sampul", "Browser dengan CSS Scroll Snap dan scroll-driven animations"],
    prompt: "Buat coverflow tiga sampul editorial dengan judul tetap dan gambar 1000 × 1250 piksel. Gunakan jalur setinggi 300% panggung, tiga titik snap pada 0%, 50%, dan 100%, serta panggung sticky. Selaraskan gerak secara linear dengan scroll: geser sampul sekitar sepertiga lebar panggung, putar maksimal 38 derajat, dan kecilkan tetangga ke skala 0,78. Di HP, tampilkan sampul terpilih utuh dengan tepi tetangga terlihat. Untuk prefers-reduced-motion atau jika animation-timeline tidak didukung, gunakan susunan tiga sampul statis dengan judul yang tetap terbaca.",
    html: `
<div class="layar" tabindex="0" aria-label="Gulir untuk melihat tiga sampul">
  <div class="jalur">
    <div class="panggung">
      <header><small>SERI CETAK</small><h2>Studi bentuk.</h2></header>
      <div class="rak">
        <figure class="sampul satu"><b>Garis</b><i></i></figure>
        <figure class="sampul dua"><b>Ruang</b><i></i></figure>
        <figure class="sampul tiga"><b>Cahaya</b><i></i></figure>
      </div>
    </div>
    <div class="titik" aria-hidden="true"><i></i><i></i><i></i></div>
  </div>
</div>`,
    css: `
.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: #ede7dc; color: #28231e; font: 600 4cqmin system-ui; }
.panggung { position: sticky; top: 0; height: 100cqh; overflow: clip; box-sizing: border-box; padding: 6cqh 6cqw; display: grid; grid-template-rows: auto 1fr; }
small { letter-spacing: 0.64cqmin; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 13cqmin); line-height: 1; letter-spacing: -0.54cqmin; }
.rak { display: grid; place-items: center; perspective: 145cqmin; }
.sampul { grid-area: 1 / 1; position: relative; isolation: isolate; overflow: clip; margin: 0; width: min(33cqw, 48cqh); aspect-ratio: 4 / 5; box-sizing: border-box; padding: 3cqmin; color: #fff9ef; box-shadow: 0 3cqmin 5cqmin #20180f38; font-size: clamp(5cqmin, 6cqw, 8cqmin); letter-spacing: -0.63cqmin; }
.sampul i { position: absolute; z-index: -1; inset: 27% -10% 9%; }
.satu { background: #812e20; transform: translateX(-100%) rotateY(38deg) scale(.78); }
.satu i { background: repeating-linear-gradient(120deg, #f7b38c 0 1cqmin, transparent 1cqmin 4cqmin); rotate: -15deg; }
.dua { background: #173c37; z-index: 1; }
.dua i { background: repeating-radial-gradient(ellipse at 50% 90%, #b3daba 0 1cqmin, transparent 1.2cqmin 5cqmin); }
.tiga { background: #3b3555; transform: translateX(100%) rotateY(-38deg) scale(.78); }
.tiga i { background: radial-gradient(circle, #ffe3a7, #e99257 29%, transparent 61%); }
.titik { display: none; }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .layar { scroll-snap-type: y mandatory; scroll-timeline-name: --sampul; }
    .jalur { position: relative; height: 300cqh; }
    .titik { position: absolute; inset: 0; display: grid; pointer-events: none; }
    .titik i { scroll-snap-align: start; }
    .satu { animation: satu linear both; animation-timeline: --sampul; }
    .dua { animation: dua linear both; animation-timeline: --sampul; }
    .tiga { animation: tiga linear both; animation-timeline: --sampul; }
  }
}
@keyframes satu {
  0% { transform: none; z-index: 2; }
  50% { transform: translateX(-100%) rotateY(38deg) scale(.78); z-index: 0; }
  100% { transform: translateX(-175%) rotateY(38deg) scale(.62); z-index: 0; }
}
@keyframes dua {
  0% { transform: translateX(100%) rotateY(-38deg) scale(.78); z-index: 0; }
  50% { transform: none; z-index: 2; }
  100% { transform: translateX(-100%) rotateY(38deg) scale(.78); z-index: 0; }
}
@keyframes tiga {
  0% { transform: translateX(175%) rotateY(-38deg) scale(.62); z-index: 0; }
  50% { transform: translateX(100%) rotateY(-38deg) scale(.78); z-index: 0; }
  100% { transform: none; z-index: 2; }
}`
  },
  {
    nama: "Arus Mitra",
    kategori: "Galeri",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Pakai untuk memberi deretan mitra ruang tampil yang setara.",
    butuh: ["Lima sampai sepuluh logo SVG monokrom berizin", "Bidang 160 × 72 piksel dengan ruang aman 12 piksel per logo", "Browser yang mendukung mask-image untuk tepi pudar"],
    prompt: "Buat bagian mitra dengan judul ringkas dan dua salinan identik dari lima logo SVG monokrom berizin. Beri tiap logo bidang 160 × 72 piksel dan sembunyikan salinan kedua dari pembaca layar. Geser pita sejauh satu kelompok penuh dalam 20 detik secara linear dan ulangi tanpa jeda. Pudarkan 9% di kedua tepi dan sediakan tombol jeda. Di HP, pertahankan ukuran logo agar tiga tanda dapat terlihat bersamaan. Untuk prefers-reduced-motion, tampilkan satu daftar yang membungkus. Bila animation-timeline tidak didukung, pertahankan animasi waktu biasa karena pita tidak bergantung pada scroll.",
    html: `
<div class="layar">
  <header><small>JARINGAN KOLABORASI</small><h2>Ruang bersama.</h2></header>
  <div class="kendali"><input id="jeda" type="checkbox"><label for="jeda">Jeda gerak</label></div>
  <div class="rel">
    <div class="pita">
      <ul>
        <li><i class="lingkar"></i>Arsitektur</li><li><i class="wajik"></i>Material</li><li><i class="garis"></i>Riset</li><li><i class="busur"></i>Ruang</li><li><i class="irisan"></i>Kriya</li>
      </ul>
      <ul aria-hidden="true">
        <li><i class="lingkar"></i>Arsitektur</li><li><i class="wajik"></i>Material</li><li><i class="garis"></i>Riset</li><li><i class="busur"></i>Ruang</li><li><i class="irisan"></i>Kriya</li>
      </ul>
    </div>
  </div>
</div>`,
    css: `
.layar { height: 100%; overflow: clip; background: #f5f3ec; color: #233d2d; font: 600 4cqmin system-ui; display: grid; grid-template-rows: 1fr auto 1fr; align-items: center; }
header, .kendali { margin-inline: 7cqw; }
header { align-self: end; padding-bottom: 3cqh; }
small { letter-spacing: .16em; }
h2 { margin: 1cqh 0 0; font-size: clamp(9cqmin, 8cqw, 15cqmin); line-height: .99; letter-spacing: -0.63cqmin; }
.kendali { display: flex; align-items: center; gap: 2cqmin; }
input { width: 4cqmin; height: 4cqmin; accent-color: #233d2d; }
label { cursor: pointer; }
.rel { overflow: clip; mask-image: linear-gradient(90deg, transparent, black 9% 91%, transparent); }
.pita { display: flex; width: max-content; animation: arus 20s linear infinite; }
ul { display: flex; margin: 0; padding: 0; list-style: none; }
li { width: clamp(27cqw, 30cqmin, 33cqw); display: grid; place-items: center; gap: 2cqmin; padding-block: 3cqh; }
i { display: block; width: 10cqmin; aspect-ratio: 1; background: currentColor; }
.lingkar { border-radius: 50%; background: radial-gradient(circle, transparent 37%, currentColor 39% 58%, transparent 60%); }
.wajik { clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
.garis { background: repeating-linear-gradient(110deg, currentColor 0 1.4cqmin, transparent 1.4cqmin 2.8cqmin); }
.busur { border-radius: 50% 50% 8% 8%; }
.irisan { clip-path: polygon(0 80%, 80% 0, 100% 0, 100% 20%, 20% 100%, 0 100%); }
.layar:has(input:checked) .pita, .rel:hover .pita { animation-play-state: paused; }
@keyframes arus { to { translate: -50% 0; } }
@media (prefers-reduced-motion: reduce) {
  .pita { animation: none; width: 100%; }
  .rel { mask-image: none; }
  ul { flex: 1; justify-content: center; flex-wrap: wrap; }
  ul[aria-hidden], .kendali { display: none; }
  li { width: 19cqw; font-size: 3.5cqmin; }
}`
  },
  {
    nama: "Kartu Pusat",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk membandingkan tiga pilihan dengan satu kartu aktif sebagai fokus utama.",
    butuh: ["Tiga visual produk rasio 4:3 dengan latar konsisten", "Satu judul pendek dan tiga label maksimal dua kata", "Browser dengan :checked dan transformasi CSS"],
    prompt: "Buat carousel tiga kartu dengan satu pilihan selalu berada tepat di tengah. Pakai tiga visual 4:3 dan judul pendek. Tempatkan tetangga sekitar 30% lebar panggung dari pusat dan skalakan ke 0,75. Saat pengguna memilih kartu, pindahkan fokus visual ke tengah dalam 560 milidetik dengan cubic-bezier(0.22,1,0.36,1). Gunakan radio berlabel untuk sentuhan dan panah keyboard. Di HP, sisakan tepi kartu tetangga dan taruh pilihan di bawah kartu. Untuk prefers-reduced-motion, ganti posisi seketika. Tanpa animation-timeline, pakai transisi CSS biasa yang dipicu pilihan.",
    html: `
<div class="layar">
  <h2>Temukan nadamu.</h2>
  <input id="pasir" name="nada" type="radio" aria-label="Pasir">
  <input id="embun" name="nada" type="radio" aria-label="Embun" checked>
  <input id="bara" name="nada" type="radio" aria-label="Bara">
  <div class="rak" aria-hidden="true">
    <article class="pasir"><i></i><b>Pasir</b></article>
    <article class="embun"><i></i><b>Embun</b></article>
    <article class="bara"><i></i><b>Bara</b></article>
  </div>
  <div class="pilih"><label for="pasir">Pasir</label><label for="embun">Embun</label><label for="bara">Bara</label></div>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; overflow: clip; padding: 6cqh 5cqw; background: #dfe9f2; color: #192a3a; display: grid; grid-template-rows: auto 1fr auto; font: 600 4cqmin system-ui; position: relative; }
h2 { margin: 0; text-align: center; font-size: clamp(8cqmin, 7cqw, 13cqmin); letter-spacing: -0.63cqmin; }
input { position: absolute; opacity: 0; width: 1cqmin; height: 1cqmin; inset: auto 50% 5cqh; }
.rak { display: grid; place-items: center; }
article { grid-area: 1 / 1; width: min(44cqw, 65cqh); height: 49cqh; box-sizing: border-box; display: grid; grid-template-rows: 1fr auto; padding: 3cqmin; border-radius: 4cqmin; background: var(--warna); box-shadow: 0 2cqmin 5cqmin #20334c38; transform: translateX(var(--x)) scale(.75); transition: transform 560ms cubic-bezier(.22,1,.36,1); }
article b { font-size: 5cqmin; opacity: 0; }
article i { place-self: center; width: min(24cqw, 32cqh); aspect-ratio: 1; border-radius: 50%; background: repeating-radial-gradient(ellipse at 35% 30%, #ffffff45 0 .35cqmin, transparent .45cqmin 1.2cqmin), radial-gradient(circle at 30% 24%, var(--terang), var(--gelap) 72%); box-shadow: .8cqmin 2cqmin 3cqmin #1c1c3f35; }
.pasir { --x: -67%; --warna: #f5dfb3; --terang: #fff3c5; --gelap: #8d4b20; }
.embun { --x: -67%; --warna: #e0f4eb; --terang: #e9ffef; --gelap: #296758; }
.bara { --x: 67%; --warna: #f4d1c6; --terang: #ffc596; --gelap: #8b2831; }
#bara:checked ~ .rak .embun { --x: 67%; }
#pasir:checked ~ .rak .pasir, #embun:checked ~ .rak .embun, #bara:checked ~ .rak .bara { transform: none; z-index: 1; }
#pasir:checked ~ .rak .pasir b, #embun:checked ~ .rak .embun b, #bara:checked ~ .rak .bara b { opacity: 1; }
.pilih { display: flex; justify-content: center; gap: 2cqmin; }
label { cursor: pointer; border-radius: 8cqmin; padding: 1.7cqmin 4cqmin; background: #f6faff; }
#pasir:checked ~ .pilih [for="pasir"], #embun:checked ~ .pilih [for="embun"], #bara:checked ~ .pilih [for="bara"] { background: #192a3a; color: #fff; }
#pasir:focus-visible ~ .pilih [for="pasir"], #embun:focus-visible ~ .pilih [for="embun"], #bara:focus-visible ~ .pilih [for="bara"] { outline: .4cqmin solid #192a3a; outline-offset: .5cqmin; }
@media (prefers-reduced-motion: reduce) { article { transition: none; } }`
  },
  {
    nama: "Bentang Akordeon",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk menyajikan tiga destinasi dalam satu bidang visual.",
    butuh: ["Tiga foto vertikal 1200 × 1600 piksel dengan titik fokus yang dapat dipotong", "Tiga label maksimal dua kata", "Browser dengan clip-path dan :has()"],
    prompt: "Buat galeri akordeon tiga bentang alam dari foto 1200 × 1600 piksel. Beri tiap panel satu label pendek. Saat panel disorot, pilihan difokuskan dengan keyboard, atau label disentuh, lebarkan bidang aktif sampai 62% dalam 520 milidetik dengan cubic-bezier(0.22,1,0.36,1). Animasikan batas panel dengan clip-path agar tinggi panggung stabil. Pada HP, letakkan target pilihan yang lebar di bawah gambar. Saat prefers-reduced-motion aktif, ubah susunan seketika. Bila animation-timeline tidak didukung, pertahankan interaksi radio dan transisi biasa yang dipicu perubahan pilihan.",
    html: `
<div class="layar">
  <h2>Lintas bentang.</h2>
  <input id="pasang" name="bentang" type="radio" aria-label="Pesisir" checked>
  <input id="lereng" name="bentang" type="radio" aria-label="Lereng">
  <input id="senja" name="bentang" type="radio" aria-label="Senja">
  <div class="galeri" aria-hidden="true">
    <div class="panel pasang"></div><div class="panel lereng"></div><div class="panel senja"></div>
  </div>
  <div class="pilih"><label for="pasang">Pesisir</label><label for="lereng">Lereng</label><label for="senja">Senja</label></div>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 5cqw; display: grid; grid-template-rows: auto 1fr auto; gap: 3cqh; background: #222b25; color: #fff5dc; font: 600 4cqmin system-ui; position: relative; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 13cqmin); letter-spacing: -0.585cqmin; line-height: 1; }
input { position: absolute; opacity: 0; width: 1cqmin; height: 1cqmin; inset: auto 50% 5cqh; }
.galeri { position: relative; overflow: clip; border-radius: 3cqmin; --a: 62%; --b: 81%; }
.panel { position: absolute; inset: 0; transition: clip-path 520ms cubic-bezier(.22,1,.36,1); }
.panel::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(115deg, transparent 0 1.4cqmin, #ffefc21b 1.5cqmin 1.7cqmin); }
.pasang { clip-path: inset(0 calc(100% - var(--a) + .35cqw) 0 0); background: radial-gradient(ellipse at 18% 101%, #153e43 26%, transparent 27%), radial-gradient(ellipse at 32% 105%, #4e8982 48%, #d7bc8c 49% 51%, #badecc 52%); }
.lereng { clip-path: inset(0 calc(100% - var(--b) + .35cqw) 0 var(--a)); background: radial-gradient(ellipse at 45% 138%, #293a28 49%, transparent 50%), radial-gradient(ellipse at 70% 130%, #819257 56%, transparent 57%), linear-gradient(#d8e19c, #a0aa6c); }
.senja { clip-path: inset(0 0 0 var(--b)); background: radial-gradient(circle at 78% 36%, #ffdfa0 0 8%, transparent 8.5%), radial-gradient(ellipse at 80% 127%, #53262a 46%, transparent 47%), linear-gradient(#7d3447, #e98f61); }
#lereng:is(:checked, :focus-visible) ~ .galeri { --a: 19%; --b: 81%; }
#senja:is(:checked, :focus-visible) ~ .galeri { --a: 19%; --b: 38%; }
@media (hover: hover) {
  .layar:has(.pasang:hover) .galeri { --a: 62% !important; --b: 81% !important; }
  .layar:has(.lereng:hover) .galeri { --a: 19% !important; --b: 81% !important; }
  .layar:has(.senja:hover) .galeri { --a: 19% !important; --b: 38% !important; }
}
.pilih { display: flex; gap: 2cqmin; }
label { flex: 1; text-align: center; cursor: pointer; padding: 2cqmin 0; border: .25cqmin solid #afba9e; border-radius: 9cqmin; }
#pasang:checked ~ .pilih [for="pasang"], #lereng:checked ~ .pilih [for="lereng"], #senja:checked ~ .pilih [for="senja"] { color: #222b25; background: #fff5dc; }
#pasang:focus-visible ~ .pilih [for="pasang"], #lereng:focus-visible ~ .pilih [for="lereng"], #senja:focus-visible ~ .pilih [for="senja"] { outline: .5cqmin solid #fff5dc; outline-offset: .55cqmin; }
@media (prefers-reduced-motion: reduce) { .panel { transition: none; } }`
  },
  {
    nama: "Album Berlapis",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk membuka rangkaian pendek seperti menggeser foto cetak.",
    butuh: ["Tiga sampai lima foto satu seri, rasio 3:2 minimal 1200 × 800 piksel", "Keterangan maksimal empat kata per foto", "Browser yang mendukung Element.getAnimations()"],
    prompt: "Buat album foto cetak bertumpuk yang maju satu foto saat tombol Foto berikutnya diaktifkan. Pakai tiga foto 1200 × 800 piksel dengan keterangan singkat. Geser kartu depan 110% dari lebarnya, putar 12 derajat, dan pudarkan dalam 360 milidetik dengan ease-in. Naikkan kartu kedua ke posisi pusat dengan ease-out. Kembalikan kartu lama ke belakang dan umumkan posisi foto aktif. Di HP, pertahankan tumpukan di tengah serta tombol terlihat. Untuk prefers-reduced-motion, ganti susunan seketika. Tanpa animation-timeline, gunakan transisi yang dipicu tombol.",
    html: `
<div class="layar">
  <h2>Album akhir pekan.</h2>
  <div class="tumpuk">
    <figure class="depan"><i class="bukit"></i><figcaption>Bukit selepas hujan</figcaption></figure>
    <figure class="tengah"><i class="danau"></i><figcaption>Danau sebelum ramai</figcaption></figure>
    <figure class="belakang"><i class="langit"></i><figcaption>Langit menjelang malam</figcaption></figure>
  </div>
  <div class="bawah"><button type="button">Foto berikutnya <span aria-hidden="true">→</span></button><span class="status" aria-live="polite">1 dari 3</span></div>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 6cqw; overflow: clip; display: grid; grid-template-rows: auto 1fr auto; background: #f4ddd4; color: #44241e; font: 600 4cqmin system-ui; }
h2 { margin: 0; font-size: clamp(7cqmin, 7cqw, 12cqmin); letter-spacing: -0.63cqmin; line-height: 1; }
.tumpuk { display: grid; place-items: center; }
figure { grid-area: 1 / 1; margin: 0; width: min(61cqw, 67cqh); box-sizing: border-box; padding: 2cqmin; background: #fffbf3; box-shadow: 0 2cqmin 4cqmin #66342940; transition: transform 360ms ease-out, opacity 360ms ease-in; }
i { display: block; aspect-ratio: 3 / 2; }
figcaption { padding-block-start: 1cqmin; font-size: 3.5cqmin; }
.bukit { background: radial-gradient(ellipse at 10% 125%, #25483c 47%, transparent 48%), radial-gradient(ellipse at 75% 123%, #6a805c 53%, transparent 54%), linear-gradient(#87a8a0, #dbe2b5); }
.danau { background: radial-gradient(ellipse at 23% 40%, #e8d7a3 13%, transparent 14%), repeating-linear-gradient(178deg, #477077 0 1cqmin, #5d8c91 1cqmin 2cqmin, #80a4a0 2cqmin 2.3cqmin); }
.langit { background: radial-gradient(circle at 65% 32%, #ffe2a7 0 11%, transparent 12%), radial-gradient(ellipse at 29% 150%, #472f44 57%, transparent 58%), linear-gradient(#764c6e, #f1a17f); }
.depan { z-index: 3; }
.tengah { z-index: 2; transform: translate(8%, -4%) rotate(8deg) scale(.94); }
.belakang { z-index: 1; transform: translate(-8%, -5%) rotate(-8deg) scale(.9); }
.keluar { z-index: 4; transform: translateX(110%) rotate(12deg); opacity: 0; transition-timing-function: ease-in; }
.pindah { transition: none; }
.bawah { display: flex; align-items: center; justify-content: space-between; gap: 2cqmin; }
button { background: #532b25; color: #fff8ec; border: 0; border-radius: 8cqmin; padding: 2cqmin 4cqmin; font: inherit; cursor: pointer; }
button:focus-visible { outline: .5cqmin solid #532b25; outline-offset: .55cqmin; }
@media (prefers-reduced-motion: reduce) { figure { transition: none; } }`,
    js: `
const tombol = akar.querySelector("button");
const status = akar.querySelector(".status");
const foto = Array.from(akar.querySelector(".tumpuk").children);
let indeks = 0;
let sibuk = false;

function susun() {
  foto[indeks].className = "depan";
  foto[(indeks + 1) % foto.length].className = "tengah";
  foto[(indeks + 2) % foto.length].className = "belakang";
  foto.forEach((kartu, posisi) => kartu.setAttribute("aria-hidden", String(posisi !== indeks)));
}

susun();
tombol.addEventListener("click", () => {
  if (sibuk) return;
  const lama = foto[indeks];
  indeks = (indeks + 1) % foto.length;
  susun();
  status.textContent = (indeks + 1) + " dari " + foto.length;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sibuk = true;
  lama.className = "keluar";
  Promise.allSettled(lama.getAnimations().map(animasi => animasi.finished)).then(() => {
    lama.className = "belakang pindah";
    lama.getBoundingClientRect();
    lama.classList.remove("pindah");
    sibuk = false;
  });
});`
  },
  {
    nama: "Lensa Detail",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai saat tekstur permukaan perlu diperiksa dari dekat.",
    butuh: ["Foto utama dan foto detail dengan potongan identik", "Versi detail minimal 2400 piksel pada sisi panjang untuk pembesaran 2×", "Browser dengan Pointer Events dan clip-path"],
    prompt: "Buat bidang foto dengan lensa bundar berdiameter sekitar 26% sisi pendek panggung dan pembesaran 2×. Pakai foto utama serta versi detail dengan potongan identik agar titik di balik lensa cocok. Perbarui posisi sesuai pointer dan haluskan perubahan opasitas dalam 180 milidetik dengan ease-out. Sediakan fokus keyboard dengan tombol panah yang menggeser pusat lensa 8% per tekan. Pada HP, lensa mengikuti sentuhan dan seretan di dalam foto. Untuk prefers-reduced-motion, hapus transisi opasitas. Jika animation-timeline tidak tersedia, fungsi lensa tetap berjalan melalui Pointer Events dan properti CSS.",
    html: `
<div class="layar">
  <header><small>STUDI MATERIAL</small><h2>Serat yang terlihat.</h2></header>
  <button class="foto" type="button" aria-label="Periksa detail serat kayu" aria-describedby="petunjuk">
    <span class="serat" aria-hidden="true"></span>
    <span class="lensa" aria-hidden="true"><span class="serat besar"></span></span>
    <span class="bingkai" aria-hidden="true"></span>
  </button>
  <p id="petunjuk">Geser di atas foto atau gunakan tombol panah.</p>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 6cqw; display: grid; grid-template-rows: auto 1fr auto; gap: 3cqh; background: #f1e7d2; color: #412d20; font: 600 4cqmin system-ui; }
small { letter-spacing: 0.6cqmin; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 13cqmin); line-height: 1; letter-spacing: -0.63cqmin; }
p { margin: 0; }
.foto { --x: 55%; --y: 50%; --r: 13cqmin; position: relative; min-height: 0; overflow: clip; border: 0; border-radius: 3cqmin; padding: 0; cursor: crosshair; touch-action: none; background: #ac7248; }
.foto:focus-visible { outline: .5cqmin solid #412d20; outline-offset: .55cqmin; }
.serat, .lensa { position: absolute; inset: 0; }
.serat { background: radial-gradient(ellipse at 61% 56%, #432519 0 1%, transparent 3%), radial-gradient(ellipse at 32% 5%, #ffda9e8c, transparent 55%), repeating-radial-gradient(ellipse at 61% 56%, #713a2355 0 .24cqmin, transparent .29cqmin .7cqmin, #edbb8170 .8cqmin 1.3cqmin), repeating-linear-gradient(11deg, #b87949 0 1cqmin, #d49a61 1.2cqmin 2cqmin, #a36b44 2.2cqmin 3cqmin); }
.besar { scale: 2; transform-origin: var(--x) var(--y); }
.lensa { clip-path: circle(var(--r) at var(--x) var(--y)); }
.bingkai { position: absolute; left: var(--x); top: var(--y); width: calc(2 * var(--r)); height: calc(2 * var(--r)); box-sizing: border-box; border: .7cqmin solid #fff6df; border-radius: 50%; box-shadow: 0 1cqmin 3cqmin #331b155c; translate: -50% -50%; }
.lensa, .bingkai { opacity: .85; transition: opacity 180ms ease-out; }
.foto:is(:hover, :focus, :active) :is(.lensa, .bingkai) { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .lensa, .bingkai { transition: none; } }`,
    js: `
const foto = akar.querySelector(".foto");
let x = 55;
let y = 50;

function arahkan(kiri, atas) {
  x = Math.max(0, Math.min(100, kiri));
  y = Math.max(0, Math.min(100, atas));
  foto.style.setProperty("--x", x + "%");
  foto.style.setProperty("--y", y + "%");
}

function ikuti(event) {
  const batas = foto.getBoundingClientRect();
  arahkan((event.clientX - batas.left) / batas.width * 100, (event.clientY - batas.top) / batas.height * 100);
}

foto.addEventListener("pointerdown", event => {
  foto.setPointerCapture(event.pointerId);
  ikuti(event);
});
foto.addEventListener("pointermove", ikuti);
foto.addEventListener("keydown", event => {
  const arah = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[event.key];
  if (!Array.isArray(arah)) return;
  event.preventDefault();
  arahkan(x + arah[0], y + arah[1]);
});`
  },
  {
    nama: "Silinder Film",
    kategori: "Galeri",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Pakai untuk memutar rangkaian cuplikan pendek sebagai satu objek tiga dimensi.",
    butuh: ["Delapan gambar cuplikan tanpa teks rasio 3:2 minimal 900 × 600 piksel", "Tepi perforasi dan jarak seragam antarbingkai", "Browser dengan perspective, transform-style: preserve-3d, dan backface-visibility"],
    prompt: "Buat strip film tiga dimensi dengan delapan panel rasio 3:2, perforasi di atas dan bawah, serta perspektif pada panggung. Susun panel setiap 45 derajat pada silinder dan beri jarak sumbu yang pas agar tepinya bertemu. Putar silinder satu putaran penuh dalam 18 detik secara linear. Sediakan kontrol jeda yang bisa diakses dari keyboard. Di HP, tampilkan panel tengah utuh dan biarkan panel samping terpotong. Untuk prefers-reduced-motion, tampilkan bingkai sebagai lembar kontak. Tanpa animation-timeline, pertahankan putaran reguler berbasis durasi.",
    html: `
<div class="layar">
  <header><small>CATATAN PERJALANAN</small><h2>Putaran film.</h2></header>
  <div class="ruang" role="img" aria-label="Strip film berisi delapan cuplikan pemandangan">
    <div class="putar">
      <i class="film pagi"></i><i class="film air"></i><i class="film lembah"></i><i class="film pasir"></i>
      <i class="film batu"></i><i class="film jingga"></i><i class="film malam"></i><i class="film kabut"></i>
    </div>
  </div>
  <div class="kendali"><input id="henti-film" type="checkbox"><label for="henti-film">Jeda putaran</label></div>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 6cqw; overflow: clip; display: grid; grid-template-rows: auto 1fr auto; background: #191e24; color: #fff1d9; font: 600 4cqmin system-ui; }
small { letter-spacing: .15em; }
h2 { margin: 0; line-height: 1; letter-spacing: -0.63cqmin; font-size: clamp(9cqmin, 8cqw, 14cqmin); }
.ruang { display: grid; place-items: center; perspective: 150cqmin; }
.putar { --lebar: min(26cqw, 40cqh); display: grid; place-items: center; transform-style: preserve-3d; animation: putar 18s linear infinite; }
.film { display: block; grid-area: 1 / 1; width: var(--lebar); aspect-ratio: 3 / 2; box-sizing: border-box; border-inline: .6cqmin solid #101418; padding-block: 2.8cqmin; background: repeating-linear-gradient(90deg, #101418 0 1cqmin, #c4bda6 1cqmin 2cqmin, #101418 2cqmin 3cqmin); transform: rotateY(var(--sudut)) translateZ(calc(var(--lebar) * 1.2)); backface-visibility: hidden; }
.film::before { content: ""; display: block; width: 100%; height: 100%; background: radial-gradient(circle at 72% 32%, var(--sinar) 0 10%, transparent 11%), radial-gradient(ellipse at 20% 140%, var(--depan) 53%, transparent 54%), radial-gradient(ellipse at 86% 136%, var(--tengah) 58%, transparent 59%), var(--langit); }
.pagi { --sudut: 0deg; --sinar: #ffe5a7; --depan: #293d39; --tengah: #7d9b82; --langit: #b4d1c5; }
.air { --sudut: 45deg; --sinar: #fdf0be; --depan: #28556a; --tengah: #6f9b9a; --langit: #afcbd8; }
.lembah { --sudut: 90deg; --sinar: #f4e288; --depan: #496044; --tengah: #849757; --langit: #cad1a1; }
.pasir { --sudut: 135deg; --sinar: #fff1b8; --depan: #aa633e; --tengah: #dfaa73; --langit: #f2d6aa; }
.batu { --sudut: 180deg; --sinar: #f6dcab; --depan: #4e4850; --tengah: #8c7271; --langit: #bca9a1; }
.jingga { --sudut: 225deg; --sinar: #ffdb85; --depan: #603c46; --tengah: #a85752; --langit: #ee9767; }
.malam { --sudut: 270deg; --sinar: #e8e2bf; --depan: #232c49; --tengah: #495578; --langit: #777d9b; }
.kabut { --sudut: 315deg; --sinar: #fff1cf; --depan: #516a66; --tengah: #8b9c97; --langit: #c2cdc7; }
.kendali { display: flex; align-items: center; justify-content: center; gap: 2cqmin; }
input { width: 4cqmin; height: 4cqmin; accent-color: #f1cf99; }
label { cursor: pointer; }
.layar:has(input:checked) .putar, .ruang:hover .putar { animation-play-state: paused; }
@keyframes putar { to { transform: rotateY(-1turn); } }
@media (prefers-reduced-motion: reduce) {
  .putar { --lebar: min(19cqw, 26cqh); animation: none; grid-template-columns: repeat(4, auto); gap: 1cqmin; }
  .film { grid-area: auto; transform: none; }
  .kendali { display: none; }
}`
  },
  {
    nama: "Gelombang Mozaik",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pakai untuk memperkenalkan katalog visual dengan gambar berbagai proporsi.",
    butuh: ["Enam visual satu seri dengan sisi panjang minimal 1200 piksel", "Dua rasio gambar per kolom dan keterangan maksimum dua kata", "Browser dengan view timelines, plus tata letak statis untuk browser lama"],
    prompt: "Buat galeri masonry tiga kolom dengan dua gambar berasio berbeda per kolom, satu judul besar, dan keterangan gambar singkat. Gunakan enam visual dengan sisi panjang minimal 1200 piksel. Saat kartu memasuki area terlihat, geser naik sekitar 8% tinggi panggung dan hilangkan pemotong dari bawah. Mulai pada rentang masuk 0%, 12%, dan 24% untuk tiap kolom, lalu selesaikan di 70%, 82%, dan 94% secara linear. Di HP, pertahankan tiga kolom dengan sela rapat. Untuk prefers-reduced-motion atau jika animation-timeline tidak didukung, langsung tampilkan semua gambar dalam masonry yang sama.",
    html: `
<div class="layar" tabindex="0" aria-label="Gulir untuk menjelajahi mozaik">
  <header><small>ARSIP VISUAL</small><h2>Rupa permukaan.</h2><p>Enam studi warna, pola, dan cahaya.</p></header>
  <div class="mozaik">
    <div class="kolom">
      <figure><div class="ubin lipat"><b>Lipatan</b></div></figure>
      <figure><div class="ubin lapis"><b>Lapisan</b></div></figure>
    </div>
    <div class="kolom">
      <figure><div class="ubin busur"><b>Busur</b></div></figure>
      <figure><div class="ubin sela"><b>Sela</b></div></figure>
    </div>
    <div class="kolom">
      <figure><div class="ubin arus"><b>Arus</b></div></figure>
      <figure><div class="ubin bias"><b>Bias</b></div></figure>
    </div>
  </div>
</div>`,
    css: `
.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: #f3eddb; color: #332b23; font: 600 4cqmin system-ui; }
header { box-sizing: border-box; min-height: 66cqh; display: grid; align-content: center; padding: 8cqh 7cqw; }
small { letter-spacing: .15em; }
h2 { margin: 1cqh 0; font-size: clamp(10cqmin, 10cqw, 18cqmin); letter-spacing: -0.675cqmin; line-height: .97; }
p { margin: 2cqh 0 0; }
.mozaik { box-sizing: border-box; min-height: 135cqh; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2cqw; padding: 0 5cqw 12cqh; }
.kolom { --awal: 0%; --akhir: 70%; display: grid; align-content: start; gap: 2cqw; }
.kolom:nth-child(2) { --awal: 12%; --akhir: 82%; padding-top: 9cqh; }
.kolom:nth-child(3) { --awal: 24%; --akhir: 94%; padding-top: 17cqh; }
figure { margin: 0; }
.ubin { box-sizing: border-box; height: 48cqh; display: flex; align-items: end; padding: 2cqmin; overflow: clip; border-radius: 3cqmin; }
.ubin b { border-radius: 4cqmin; background: #28211a; color: #fff8e7; padding: .8cqmin 1.45cqmin; font-size: 3.5cqmin; }
.lipat { height: 62cqh; background: repeating-linear-gradient(124deg, #bf683c 0 5cqmin, #eaa971 8cqmin, #713125 9cqmin); }
.lapis { background: radial-gradient(ellipse at 10% 110%, #177373 28%, #4b9690 29% 42%, #b4d4a9 43% 58%, #e0d49b 59%); }
.busur { background: repeating-radial-gradient(ellipse at 50% 104%, #dba43e 0 3cqmin, #3d283d 3.3cqmin 6cqmin); }
.sela { height: 60cqh; background: repeating-linear-gradient(38deg, #ca9689 0 3cqmin, #e4bbb1 3.4cqmin 5cqmin, #744453 5.3cqmin 6cqmin); }
.arus { height: 60cqh; background: repeating-radial-gradient(ellipse at 5% 50%, #204456 0 1.2cqmin, #548a98 1.5cqmin 4cqmin, #9ec5c2 4.4cqmin 6cqmin); }
.bias { background: conic-gradient(from 22deg at 45% 57%, #e5b575, #ac5744, #ebcfa0, #805467, #e5b575); }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    figure { view-timeline-name: --ubin; }
    .ubin { animation: muncul linear both; animation-timeline: --ubin; animation-range: entry var(--awal) entry var(--akhir); }
  }
}
@keyframes muncul {
  from { translate: 0 8cqh; clip-path: inset(0 0 24% 0); opacity: .65; }
  to { translate: none; clip-path: inset(0); opacity: 1; }
}`
  },
  {
    nama: "Bingkai Sinema",
    kategori: "Galeri",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Pakai untuk membuka halaman dengan lanskap luas yang menyusut menjadi bingkai editorial.",
    butuh: ["Video loop 6–10 detik, rasio 16:9, lebar 1920 piksel, tanpa audio", "Poster WebP dengan komposisi video yang sama", "Judul maksimal empat kata dan browser dengan scroll-driven animations"],
    prompt: "Buat hero sinematik dengan video loop 8 detik tanpa suara dan poster 1920 piksel dari adegan yang sama. Tempatkan judul singkat di bagian atas panggung sticky pada jalur 260% tinggi panggung. Dari 0% sampai 100% scroll, potong bingkai dari penuh menjadi inset vertikal 26% dan horizontal 12%, dengan sudut akhir membulat serta progres linear. Geser lanskap perlahan sekitar 5% selama 8 detik. Di HP, pertahankan pusat komposisi dan beri jarak antara judul dan bingkai. Untuk prefers-reduced-motion serta saat animation-timeline tidak didukung, tampilkan poster berbingkai dengan judul tetap terbaca.",
    html: `
<div class="layar" tabindex="0" aria-label="Gulir untuk membingkai lanskap">
  <div class="jalur">
    <div class="panggung">
      <div class="bingkai" aria-hidden="true">
        <div class="alam"><i class="gunung"></i><i class="air"></i></div>
      </div>
      <header><small>FILM LANSKAP</small><h2>Jauh dari riuh.</h2></header>
      <p>Danau menjelang fajar</p>
    </div>
  </div>
</div>`,
    css: `
.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: #102838; color: #fff5e0; font: 600 4cqmin system-ui; }
.panggung { position: sticky; top: 0; height: 100cqh; overflow: clip; box-sizing: border-box; display: grid; align-content: space-between; padding: 5cqh 6cqw; isolation: isolate; }
header, p { justify-self: start; background: #102838; border-radius: 2cqmin; padding: 1.4cqmin 2.7cqmin; }
small { letter-spacing: 0.56cqmin; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 12cqmin); line-height: 1; letter-spacing: -0.63cqmin; }
p { margin: 0; }
.bingkai { position: absolute; z-index: -1; inset: 0; clip-path: inset(26% 12% round 7cqmin); }
.alam { position: absolute; inset: -5%; background: radial-gradient(circle at 64% 37%, #fff0c4 0 4%, #ffbf8066 4.4%, transparent 20%), linear-gradient(#25455f 2%, #7896a6 34%, #e2a27d 55%, #486f86 60%, #1a414f 100%); }
.gunung { position: absolute; inset: 18% 0 40%; background: linear-gradient(#7693a0, #153748); clip-path: polygon(0 83%, 12% 45%, 21% 60%, 32% 17%, 38% 33%, 47% 0, 60% 62%, 70% 53%, 83% 32%, 100% 80%, 100% 100%, 0 100%); }
.air { position: absolute; inset: 60% 0 0; background: repeating-linear-gradient(176deg, transparent 0 1.1cqmin, #cfb6a744 1.2cqmin 1.35cqmin, transparent 1.6cqmin 2.6cqmin), radial-gradient(ellipse at 62% 0, #e6a17b88, transparent 63%); }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .layar { scroll-timeline-name: --film; }
    .jalur { height: 260cqh; }
    .bingkai { animation: bingkai linear both; animation-timeline: --film; }
    .alam { animation: arus 8s ease-in-out infinite alternate; }
  }
}
@keyframes bingkai { from { clip-path: inset(0 round 0); } to { clip-path: inset(26% 12% round 7cqmin); } }
@keyframes arus { from { translate: -2.5% 0; } to { translate: 2.5% 0; } }`
  },
  {
    nama: "Suara Tiga Lajur",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk menampilkan beberapa kutipan pelanggan dalam ruang pendek.",
    butuh: ["Enam kutipan berizin sepanjang 4–12 kata", "Atribusi ringkas dengan satu peran untuk tiap kutipan", "Browser dengan animasi CSS dan mask-image"],
    prompt: "Buat tiga kolom testimoni vertikal dengan dua kutipan asli per kolom dan duplikat visual agar putarannya mulus. Gunakan kutipan berizin yang panjangnya 4–12 kata dan satu baris atribusi. Geser tiap kolom tepat satu kelompok penuh dengan durasi 18, 23, dan 20 detik secara linear. Arahkan kolom tengah berlawanan dan pudarkan hanya tepi atas serta bawah. Di HP, jaga kutipan pendek dan kontrol jeda mudah dijangkau. Untuk prefers-reduced-motion, susun semua kutipan tanpa gerakan. Bila animation-timeline tidak didukung, pertahankan animasi waktu biasa.",
    html: `
<div class="layar">
  <header><h2>Kesan pertama.</h2><div class="jeda"><input id="henti-suara" type="checkbox"><label for="henti-suara">Jeda</label></div></header>
  <div class="rel">
    <div class="lajur">
      <div class="pita">
        <div><blockquote>“Tenang sejak pertama dibuka.”<cite>Kurator</cite></blockquote><blockquote>“Ritmenya terasa pas.”<cite>Penyunting</cite></blockquote></div>
        <div aria-hidden="true"><blockquote>“Tenang sejak pertama dibuka.”<cite>Kurator</cite></blockquote><blockquote>“Ritmenya terasa pas.”<cite>Penyunting</cite></blockquote></div>
      </div>
    </div>
    <div class="lajur">
      <div class="pita">
        <div><blockquote>“Detailnya mengundang dilihat lagi.”<cite>Perancang</cite></blockquote><blockquote>“Setiap bagian punya ruang.”<cite>Penulis</cite></blockquote></div>
        <div aria-hidden="true"><blockquote>“Detailnya mengundang dilihat lagi.”<cite>Perancang</cite></blockquote><blockquote>“Setiap bagian punya ruang.”<cite>Penulis</cite></blockquote></div>
      </div>
    </div>
    <div class="lajur">
      <div class="pita">
        <div><blockquote>“Jelas sejak pandangan pertama.”<cite>Fotografer</cite></blockquote><blockquote>“Mudah diingat setelah dilihat.”<cite>Ilustrator</cite></blockquote></div>
        <div aria-hidden="true"><blockquote>“Jelas sejak pandangan pertama.”<cite>Fotografer</cite></blockquote><blockquote>“Mudah diingat setelah dilihat.”<cite>Ilustrator</cite></blockquote></div>
      </div>
    </div>
  </div>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 5cqw 0; display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 3cqh; background: #e7e8f2; color: #292642; font: 600 4cqmin system-ui; }
header { display: flex; align-items: end; justify-content: space-between; gap: 3cqmin; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 13cqmin); line-height: 1; letter-spacing: -.07em; }
.jeda { display: flex; align-items: center; gap: 1cqmin; }
input { width: 4cqmin; height: 4cqmin; accent-color: #292642; }
label { cursor: pointer; }
.rel { overflow: clip; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2cqw; mask-image: linear-gradient(transparent, black 10% 88%, transparent); }
.pita { animation: suara 18s linear infinite; }
.pita > div { display: grid; gap: 1.8cqh; padding-bottom: 1.8cqh; }
.lajur:nth-child(2) .pita { animation-duration: 23s; animation-direction: reverse; }
.lajur:nth-child(3) .pita { animation-duration: 20s; animation-delay: -7s; }
blockquote { margin: 0; box-sizing: border-box; min-height: 42cqh; display: grid; align-content: space-between; gap: 1cqmin; padding: 3cqmin; border-radius: 3cqmin; background: #faf8ff; font-size: clamp(3.8cqmin, 3.65cqw, 6.5cqmin); line-height: 1.13; letter-spacing: -0.315cqmin; overflow-wrap: anywhere; }
.lajur:nth-child(2) blockquote { background: #d0ddf3; }
.lajur:nth-child(3) blockquote { background: #f1d9e0; }
cite { font-size: 3.25cqmin; font-style: normal; }
.layar:has(input:checked) .pita, .rel:hover .pita { animation-play-state: paused; }
@keyframes suara { to { translate: 0 -50%; } }
@media (prefers-reduced-motion: reduce) {
  .rel { mask-image: none; }
  .jeda, .pita > [aria-hidden] { display: none; }
  .pita { animation: none; }
  blockquote { min-height: 0; padding: 2cqmin; font-size: 3.7cqmin; }
}`
  },
  {
    nama: "Balik Spesifikasi",
    kategori: "Galeri",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk memberi ruang pada visual produk dan tiga spesifikasi yang paling penting.",
    butuh: ["Satu render produk transparan WebP minimal 1200 × 1200 piksel", "Tiga spesifikasi singkat dengan satuan yang konsisten", "Browser dengan transformasi 3D dan backface-visibility"],
    prompt: "Buat kartu produk dua sisi dengan render WebP transparan 1200 × 1200 piksel dan nama produk di depan. Tempatkan tiga spesifikasi pendek pada sisi belakang. Balik kartu 180 derajat pada sumbu Y dalam 620 milidetik dengan cubic-bezier(0.22,1,0.36,1), menggunakan perspektif dan backface-visibility. Sediakan kontrol berlabel yang dapat diaktifkan dengan sentuh atau keyboard dan tetap di tempat saat kartu berputar. Di HP, batasi lebar kartu dan gunakan daftar spesifikasi yang ringkas. Untuk prefers-reduced-motion, tukar sisi seketika. Jika animation-timeline tidak didukung, gunakan transisi biasa yang dipicu pilihan.",
    html: `
<div class="layar">
  <header><small>PENCAHAYAAN MEJA</small><h2>Lampu Poros.</h2></header>
  <input id="balik" type="checkbox">
  <div class="ruang">
    <div class="kartu">
      <div class="muka depan" aria-hidden="true"><i class="lampu"></i></div>
      <div class="muka belakang">
        <h3>Spesifikasi</h3>
        <dl><div><dt>Tinggi</dt><dd>36 cm</dd></div><div><dt>Bahan</dt><dd>Aluminium</dd></div><div><dt>Cahaya</dt><dd>2700 K</dd></div></dl>
      </div>
    </div>
  </div>
  <label for="balik"><span class="buka">Lihat spesifikasi</span><span class="tutup">Kembali ke produk</span></label>
</div>`,
    css: `
.layar { height: 100%; box-sizing: border-box; padding: 5cqh 6cqw; overflow: clip; background: #e9e2c7; color: #362e20; display: grid; grid-template-rows: auto 1fr auto; gap: 3cqh; font: 600 4cqmin system-ui; position: relative; }
small { letter-spacing: .15em; }
h2 { margin: 0; font-size: clamp(8cqmin, 7cqw, 13cqmin); line-height: 1; letter-spacing: -.07em; }
input { position: absolute; width: 1cqmin; height: 1cqmin; opacity: 0; inset: auto 50% 5cqh; }
.ruang { display: grid; place-items: center; perspective: 135cqmin; }
.kartu { display: grid; width: min(78cqw, 99cqh); height: 52cqh; transform-style: preserve-3d; transition: transform 620ms cubic-bezier(.22,1,.36,1); }
.muka { grid-area: 1 / 1; box-sizing: border-box; border-radius: 4cqmin; backface-visibility: hidden; box-shadow: 0 2cqmin 5cqmin #51412b33; }
.depan { position: relative; background: radial-gradient(ellipse at 54% 67%, #ffedaf, transparent 46%), linear-gradient(115deg, #bf9564, #e6c99c 55%, #a97950); }
.lampu { position: absolute; inset: 17% 25% 12%; background: linear-gradient(90deg, #3d2c24, #89614b, #2f251e) center 63% / 5% 61% no-repeat, radial-gradient(ellipse, #3d2c24 0 65%, transparent 69%) center bottom / 54% 15% no-repeat; }
.lampu::before { content: ""; position: absolute; inset: 0 8% 50%; border-radius: 70% 70% 18% 18%; background: radial-gradient(ellipse at 50% 100%, #fff0b6 0 22%, transparent 25%), linear-gradient(110deg, #523624, #bd9164 45%, #5a3f2e); box-shadow: 0 2cqmin 4cqmin #fff2b791; }
.belakang { transform: rotateY(180deg); visibility: hidden; transition: visibility 0s 350ms; background: #45372a; color: #fff3d9; padding: 4cqmin; display: grid; align-content: center; }
h3 { margin: 0; font-size: 6cqmin; line-height: 1; }
dl { margin: 2cqmin 0 0; }
dl div { display: flex; justify-content: space-between; gap: 2cqmin; padding: 1.35cqmin 0; border-bottom: .25cqmin solid #b39e80; }
dd { margin: 0; }
label { justify-self: center; padding: 1.6cqmin 4cqmin; border-radius: 9cqmin; background: #45372a; color: #fff3d9; cursor: pointer; }
.tutup, #balik:checked ~ label .buka { display: none; }
#balik:checked ~ label .tutup { display: inline; }
#balik:checked ~ .ruang .kartu { transform: rotateY(180deg); }
#balik:checked ~ .ruang .belakang { visibility: visible; transition-delay: 0s; }
#balik:focus-visible ~ label { outline: .5cqmin solid #45372a; outline-offset: .55cqmin; }
@media (prefers-reduced-motion: reduce) { .kartu, .belakang { transition: none; } }`
  }
);
