PREMIUM.push(
  {
    nama: 'Putar Bodi Ponsel', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: true,
    catatan: 'Pakai saat finishing bodi dan bentuk tepian menjadi alasan utama memilih ponsel.',
    butuh: ['Model .glb dengan muka depan dan belakang terpisah', 'Judul 3–6 kata dan deskripsi maksimal 12 kata', 'Poster WebP 1200 px untuk tampilan statis'],
    prompt: 'Buat hero produk dengan ponsel 3D di atas panggung berwarna pasir. Letakkan judul dan satu kalimat di kiri, lalu posisikan model .glb atau replika CSS di kanan. Buat panggung sticky sepanjang 280% tinggi kontainer. Dari 0% hingga 100% scroll, putar bodi 360 derajat dengan easing linear dan beri kemiringan tetap 12 derajat. Pada HP susun teks di atas objek dan sisakan ruang untuk tepian saat berputar. Hormati prefers-reduced-motion dengan sudut tiga perempat statis. Jika animation-timeline tidak didukung, tampilkan model pada sudut yang sama beserta seluruh teks.',
    html: `<div class="layar">
  <div class="jalur">
    <section class="panggung">
      <header><h2>Tipis dari segala sisi.</h2><p>Aluminium satin. Tepi yang terasa halus.</p></header>
      <div class="ruang" aria-hidden="true"><div class="ponsel"><div class="muka"></div><div class="punggung"><i></i><i></i></div></div></div>
    </section>
  </div>
</div>`,
    css: `.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: radial-gradient(ellipse at 75% 54%, #fff7e8, #dbc4a5); color: #302219; font: 4cqmin system-ui; }
.jalur { height: 280cqh; }
.panggung { position: sticky; top: 0; height: 100cqh; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 0 8cqw; }
h2 { margin: 0; font-size: 11cqmin; line-height: .97; letter-spacing: -.065em; }
p { margin: 4cqmin 0 0; }
.ruang { display: grid; place-items: center; perspective: 120cqmin; }
.ponsel { position: relative; width: min(28cqw, 34cqmin); aspect-ratio: .51; transform-style: preserve-3d; transform: rotateX(12deg) rotateY(-25deg); }
.muka, .punggung { position: absolute; inset: 0; box-sizing: border-box; border-radius: 5cqmin; backface-visibility: hidden; }
.muka { border: 1.2cqmin solid #302723; background: radial-gradient(ellipse at 30% 80%, #f8bd8e, transparent 55%), linear-gradient(150deg, #203139, #537577 55%, #ba695a); box-shadow: 0 0 0 .5cqmin #9c7864; transform: translateZ(1.1cqmin); }
.muka::after { content: ''; position: absolute; inset: 4% 34% auto; height: 3%; border-radius: 2cqmin; background: #221d1b; }
.punggung { display: grid; align-content: start; justify-content: start; gap: 1cqmin; padding: 2cqmin; background: linear-gradient(135deg, #f0c9ae, #ad7f67 68%, #edbda0); box-shadow: 0 0 0 .5cqmin #8d6250; transform: rotateY(180deg) translateZ(1.1cqmin); }
.punggung i { width: 4.5cqmin; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 38% 33%, #77858d, #141b25 45%, #4d3430 59%, #e0ac90 64%); }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .ponsel { animation: putar 1s linear both; animation-timeline: scroll(nearest); }
  }
}
@keyframes putar { from { transform: rotateX(12deg) rotateY(-25deg); } to { transform: rotateX(12deg) rotateY(335deg); } }
@container (max-aspect-ratio: 5/4) {
  .panggung { grid-template-columns: 1fr; grid-template-rows: auto 1fr; padding: 7cqh 8cqw 0; box-sizing: border-box; }
  .ponsel { width: 26cqmin; }
  h2 { font-size: 9cqmin; }
}`
  },
  {
    nama: 'Buka Layar Laptop', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: true,
    catatan: 'Pakai untuk memperkenalkan layar dan desain engsel laptop dalam satu adegan.',
    butuh: ['Model laptop dengan pivot engsel atau dua render terpisah', 'Visual layar 16:10 minimal 1440 px', 'Judul maksimal 5 kata'],
    prompt: 'Buat adegan laptop dengan judul pendek dan bidang produk berperspektif. Siapkan model dengan engsel terpisah dan visual layar 16:10 beresolusi 1440 piksel. Kunci komposisi selama lintasan scroll setinggi 260% kontainer. Antara 0% dan 80% scroll, buka tutup dari 86 derajat menuju 12 derajat terhadap vertikal dengan interpolasi linear, lalu tahan sudut akhir. Tempatkan teks di atas laptop pada HP dan kecilkan alas tanpa memotong layar. Saat prefers-reduced-motion aktif atau animation-timeline tidak didukung, tampilkan laptop terbuka dengan judul dan deskripsi tetap terbaca.',
    html: `<div class="layar">
  <div class="jalur"><section class="panggung">
    <header><h2>Ruang untuk berkarya.</h2><p>Layar lebar, bodi ringkas.</p></header>
    <div class="ruang" aria-hidden="true"><div class="laptop"><div class="tutup"></div><div class="alas"><i></i></div></div></div>
  </section></div>
</div>`,
    css: `.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: radial-gradient(ellipse at 50% 73%, #d8f0ff, #a8c1d6); color: #172b42; font: 4cqmin system-ui; }
.jalur { height: 260cqh; }
.panggung { position: sticky; top: 0; height: 100cqh; display: grid; grid-template-rows: auto 1fr; text-align: center; padding: 8cqh 4cqw 0; box-sizing: border-box; }
h2 { margin: 0; font-size: 10cqmin; letter-spacing: -.065em; line-height: 1; }
p { margin: 2cqmin 0 0; }
.ruang { display: grid; place-items: center; perspective: 110cqmin; }
.laptop { position: relative; width: min(72cqw, 80cqmin); height: 1cqmin; transform-style: preserve-3d; transform: translateY(12cqmin) rotateY(-12deg); }
.tutup, .alas { position: absolute; bottom: 0; width: 100%; aspect-ratio: 1.65; box-sizing: border-box; transform-origin: center bottom; border-radius: 2cqmin; }
.tutup { border: 1.6cqmin solid #26364a; transform: rotateX(-12deg); background: radial-gradient(ellipse at 28% 105%, #a6dbe5 25%, transparent 26%), radial-gradient(ellipse at 86% 110%, #567dab 48%, transparent 49%), linear-gradient(150deg, #192c51, #679cc3); }
.alas { transform: rotateX(-104deg); background: linear-gradient(#dbe8f2, #829bb4); box-shadow: 0 1cqmin #4a6075; }
.alas i { position: absolute; inset: 12% 9% 35%; border-radius: 1cqmin; background: repeating-linear-gradient(90deg, transparent 0 6%, #a4bacc 6% 7%), repeating-linear-gradient(#324458 0 19%, #a4bacc 19% 23%); }
.alas::after { content: ''; position: absolute; inset: 72% 34% 8%; border: .3cqmin solid #607b96; border-radius: 1cqmin; }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .tutup { animation: buka 1s linear both; animation-timeline: scroll(nearest); }
  }
}
@keyframes buka { from { transform: rotateX(-86deg); } 80%, to { transform: rotateX(-12deg); } }`
  },
  {
    nama: 'Urai Isi Pengeras Suara', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: true,
    catatan: 'Pakai untuk menjelaskan susunan komponen yang memberi manfaat nyata pada produk.',
    butuh: ['Empat render komponen dari sudut yang sama, masing-masing 1000 px transparan', 'Dimensi komponen dan urutan perakitan', 'Judul pendek dan satu kalimat fitur'],
    prompt: 'Buat exploded view pengeras suara dengan empat lapisan: kisi, membran, rangka, dan magnet. Gunakan empat render transparan dari sudut tetap atau bentuk CSS yang konsisten. Letakkan judul pada panggung sticky dengan panjang lintasan 300% tinggi kontainer. Dari 0% hingga 85% scroll, jauhkan lapisan paling luar hingga 19 unit kontainer dan lapisan tengah hingga 6 unit secara linear, lalu tahan posisi. Pada HP letakkan ilustrasi di bawah judul. Untuk prefers-reduced-motion atau browser tanpa animation-timeline, tampilkan semua lapisan dalam posisi terurai dan pertahankan keterbacaan judul.',
    html: `<div class="layar">
  <div class="jalur"><section class="panggung">
    <header><h2>Suara, lapis demi lapis.</h2><p>Empat komponen bekerja dalam satu arah.</p></header>
    <div class="susun" aria-hidden="true"><i class="magnet"></i><i class="rangka"></i><i class="membran"></i><i class="kisi"></i></div>
  </section></div>
</div>`,
    css: `.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: radial-gradient(ellipse at 65% 66%, #466851, #172d24); color: #f0f7e9; font: 4cqmin system-ui; }
.jalur { height: 300cqh; }
.panggung { position: sticky; top: 0; height: 100cqh; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 0 8cqw; }
h2 { margin: 0; font-size: 10cqmin; line-height: .98; letter-spacing: -.06em; }
p { margin: 3cqmin 0 0; }
.susun { position: relative; height: 62cqmin; }
.susun i { position: absolute; inset: 0; margin: auto; width: 51cqmin; max-width: 100%; height: 16cqmin; border-radius: 50%; translate: 0 var(--geser); }
.magnet { --rapat: 9cqmin; --geser: 19cqmin; background: linear-gradient(90deg, #131c19, #668071, #1c342b); box-shadow: 0 4cqmin #15231e; }
.rangka { --rapat: 3cqmin; --geser: 6cqmin; background: radial-gradient(ellipse, #243d30 39%, #d5a575 42%, #917050 62%, #e6bd8f 69%); box-shadow: 0 2cqmin #694b34; }
.membran { --rapat: -3cqmin; --geser: -6cqmin; background: radial-gradient(ellipse, #acc6b4 22%, #446452 25%, #233e34 55%, #90ad99 59%, #24382f 66%); box-shadow: 0 2cqmin #192c24; }
.kisi { --rapat: -9cqmin; --geser: -19cqmin; background: radial-gradient(circle, #22382d 25%, transparent 31%) 0 0 / 1.3cqmin 1.3cqmin, linear-gradient(110deg, #a1baa8, #e1ead1, #66927a); box-shadow: 0 2cqmin #4a6957; }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .susun i { animation: urai 1s linear both; animation-timeline: scroll(nearest); }
  }
}
@keyframes urai { from { translate: 0 var(--rapat); } 85%, to { translate: 0 var(--geser); } }
@container (max-aspect-ratio: 5/4) {
  .panggung { grid-template-columns: 1fr; grid-template-rows: auto 1fr; padding: 7cqh 8cqw 0; box-sizing: border-box; }
  .susun { height: 57cqmin; }
  h2 { font-size: 8.5cqmin; }
}`
  },
  {
    nama: 'Pilih Warna Botol', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: false,
    catatan: 'Pakai di halaman produk yang menawarkan beberapa pilihan warna dengan bentuk yang sama.',
    butuh: ['Tiga render botol 1200 px dengan kamera dan pencahayaan identik', 'Nama warna dan swatch sesuai produk', 'Browser yang mendukung :has() untuk perubahan palet CSS'],
    prompt: 'Buat pemilih warna botol dengan tiga opsi radio, nama warna yang terlihat, dan satu visual produk. Siapkan tiga render 1200 piksel dengan pencahayaan dan kamera konsisten, atau gunakan bentuk CSS dengan lapisan warna. Saat pilihan berubah, crossfade visual selama 420 milidetik dengan ease-in-out. Beri indikator pilihan dan outline fokus yang kontras. Di HP susun judul, botol dan opsi dalam satu kolom dengan area sentuh lega. Matikan transisi pada prefers-reduced-motion. Efek tidak bergantung pada animation-timeline, sehingga pemilihan tetap berfungsi saat fitur scroll tersebut tidak didukung.',
    html: `<div class="layar">
  <header><h2>Bawa warna pilihanmu.</h2></header>
  <div class="botol" aria-hidden="true"><i></i><i></i><i></i><b>750 ml</b></div>
  <fieldset><legend>Warna botol</legend>
    <label><input type="radio" name="warna" value="hijau" checked> Lumut</label>
    <label><input type="radio" name="warna" value="merah"> Tanah liat</label>
    <label><input type="radio" name="warna" value="biru"> Danau</label>
  </fieldset>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; box-sizing: border-box; padding: 6cqh 3cqw; background: radial-gradient(ellipse at 50% 61%, #fff9e9, #f0ded1); color: #3c2723; font: 4cqmin system-ui; }
h2 { margin: 0; font-size: 9cqmin; line-height: 1; letter-spacing: -.055em; text-align: center; }
.botol { position: relative; isolation: isolate; width: 23cqmin; height: 42cqmin; border-radius: 6cqmin 6cqmin 4cqmin 4cqmin; box-shadow: 2cqmin 3cqmin 5cqmin #4e372849; display: grid; place-items: end center; }
.botol::before { content: ''; position: absolute; inset: -12% 19% auto; height: 16%; border-radius: 2cqmin; background: repeating-linear-gradient(90deg, #332c27 0 .65cqmin, #62534a .65cqmin 1cqmin); z-index: -1; }
.botol i { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(100deg, #0005, #fff3 30%, transparent 60%, #0005), var(--warna); opacity: 0; transition: opacity .42s ease-in-out; }
.botol i:first-child { --warna: #43634d; opacity: 1; }
.botol i:nth-child(2) { --warna: #9a4835; }
.botol i:nth-child(3) { --warna: #2f6282; }
.layar:has([value="merah"]:checked) i:nth-child(2), .layar:has([value="biru"]:checked) i:nth-child(3) { opacity: 1; }
.botol b { z-index: 1; margin-bottom: 4cqmin; padding: 1cqmin 2cqmin; border-radius: 2cqmin; background: #20241e; color: #fff8e9; font-size: 3.5cqmin; }
fieldset { display: flex; flex-wrap: wrap; justify-content: center; gap: 1cqmin; border: 0; padding: 0; margin: 0; }
legend { margin: 0 auto 1cqmin; font-weight: 650; }
label { display: flex; align-items: center; gap: 1cqmin; padding: 1.6cqmin 2cqmin; border: .3cqmin solid #8a6355; border-radius: 8cqmin; cursor: pointer; }
label:has(:checked) { background: #3c2723; color: #fff8e9; }
input { margin: 0; width: 4cqmin; height: 4cqmin; accent-color: #8a4837; }
input:focus-visible { outline: .6cqmin solid #b3674e; outline-offset: .6cqmin; }
@media (prefers-reduced-motion: reduce) { .botol i { transition: none; } }`
  },
  {
    nama: 'Lensa Bingkai demi Bingkai', kategori: 'Produk 3D', tingkat: 'Sulit', gulung: true,
    catatan: 'Pakai saat render produk perlu mengikuti scroll dengan ketepatan bingkai.',
    butuh: ['60–120 frame WebP 1600 px dengan framing tetap untuk produksi', 'Poster awal untuk tampilan tanpa Canvas', 'Canvas 2D dan anggaran pemuatan frame untuk HP'],
    prompt: 'Buat hero lensa dengan canvas, judul tetap, dan panggung sticky sepanjang 300% tinggi kontainer. Petakan 0–100% scroll secara linear ke 96 frame, lalu gambar frame terdekat melalui requestAnimationFrame ketika scroll berubah. Pada demo, gambar lensa secara prosedural dengan elips, gradien dan cincin. Di produksi gunakan frame WebP 1600 piksel dengan framing konsisten. Pada HP, letakkan judul di atas canvas dan batasi resolusi internal. Untuk prefers-reduced-motion, tahan frame tengah. Jika animation-timeline tidak didukung, gunakan pemetaan scroll melalui JavaScript dan pertahankan poster jika canvas tidak tersedia.',
    html: `<div class="layar">
  <div class="jalur"><section class="panggung">
    <header><h2>Dekatkan detail.</h2><p>Elemen optik dalam bodi ringkas.</p></header>
    <div class="gambar" aria-hidden="true"><canvas width="720" height="540"></canvas></div>
  </section></div>
</div>`,
    css: `.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: radial-gradient(ellipse at 72% 59%, #705442, #2d201c); color: #fff1dd; font: 4cqmin system-ui; }
.jalur { height: 300cqh; }
.panggung { position: sticky; top: 0; height: 100cqh; padding: 0 7cqw; display: grid; grid-template-columns: 1fr 1fr; align-items: center; }
h2 { margin: 0; font-size: 12cqmin; line-height: .95; letter-spacing: -.065em; }
p { margin: 3cqmin 0 0; }
.gambar { position: relative; aspect-ratio: 4/3; }
.gambar::before { content: ''; position: absolute; inset: 16% 23%; border-radius: 50%; background: radial-gradient(ellipse at 42% 37%, #91b1aa, #25454e 27%, #131b20 39%, #bb8b67 42%, #171918 45%, #454846 62%, #151615 65%); box-shadow: 4cqmin 3cqmin 4cqmin #170f0b88; }
canvas { position: relative; display: block; width: 100%; height: 100%; }
.siap::before { content: none; }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .gambar { animation: sorot 1s linear both; animation-timeline: scroll(nearest); }
  }
}
@keyframes sorot { from { filter: brightness(.91); } to { filter: brightness(1.12); } }
@container (max-aspect-ratio: 5/4) {
  .panggung { grid-template-columns: 1fr; grid-template-rows: auto 1fr; padding: 8cqh 8cqw 0; box-sizing: border-box; }
  .gambar { width: min(100%, 76cqmin); justify-self: center; }
  h2 { font-size: 10cqmin; }
}`,
    js: `const layar = akar.querySelector('.layar');
const kanvas = akar.querySelector('canvas');
const kuas = kanvas.getContext('2d');
if (!kuas) return;
const kurangi = matchMedia('(prefers-reduced-motion: reduce)');
let jadwal = 0;
let terakhir = -1;

function elips(x, y, lebar, tinggi, isi) {
  kuas.beginPath();
  kuas.ellipse(x, y, lebar, tinggi, -.18, 0, Math.PI * 2);
  kuas.fillStyle = isi;
  kuas.fill();
}

function gambar() {
  jadwal = 0;
  const rentang = Math.max(1, layar.scrollHeight - layar.clientHeight);
  const posisi = Math.max(0, Math.min(1, layar.scrollTop / rentang));
  const frame = kurangi.matches ? 48 : Math.round(posisi * 95);
  if (frame === terakhir) return;
  terakhir = frame;
  const sudut = frame / 95 * Math.PI;
  const lebar = 122 + 36 * Math.sin(sudut);
  const geser = 105 * Math.cos(sudut);
  const x = 360 + geser / 2;
  const y = 250;
  kuas.clearRect(0, 0, 720, 540);
  const bayang = kuas.createRadialGradient(360, 459, 0, 360, 459, 230);
  bayang.addColorStop(0, '#170e0bc0');
  bayang.addColorStop(1, '#170e0b00');
  kuas.save();
  kuas.translate(0, 385);
  kuas.scale(1, .16);
  elips(360, 459, 230, 230, bayang);
  kuas.restore();
  const logam = kuas.createLinearGradient(0, 80, 0, 420);
  logam.addColorStop(0, '#85817a');
  logam.addColorStop(.34, '#454747');
  logam.addColorStop(.75, '#222425');
  logam.addColorStop(1, '#101010');
  for (let lapis = 44; lapis >= 0; lapis--) {
    elips(x - geser * lapis / 44, y + lapis * .36, lebar, 156, lapis % 4 ? logam : '#2c2a29');
  }
  elips(x, y, lebar - 6, 149, '#c59d77');
  elips(x, y, lebar - 12, 143, '#262927');
  elips(x, y, lebar - 28, 127, '#10191b');
  const kaca = kuas.createRadialGradient(x - 27, 200, 4, x, 250, 128);
  kaca.addColorStop(0, '#94c2a9');
  kaca.addColorStop(.35, '#386e72');
  kaca.addColorStop(.67, '#253d55');
  kaca.addColorStop(1, '#0d1719');
  elips(x, y, lebar - 37, 115, kaca);
  elips(x - 19, 194, 25, 9, '#d3f5da85');
  kanvas.parentElement.classList.add('siap');
}

function antre() {
  if (!jadwal) jadwal = requestAnimationFrame(gambar);
}

layar.addEventListener('scroll', antre, { passive: true });
gambar();`
  },
  {
    nama: 'Buka Kotak Hadiah', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: false,
    catatan: 'Pakai untuk memperlihatkan isi dan detail kemasan edisi hadiah.',
    butuh: ['Render tutup, isi, dan alas pada perspektif yang konsisten', 'Warna kertas dan aksen foil sesuai kemasan', 'Teks tombol dengan dua keadaan yang jelas'],
    prompt: 'Buat demo kemasan dengan kotak, engsel tutup, dan produk yang muncul dari ceruk. Gunakan render terpisah atau bentuk CSS dengan aksen foil dan bayangan lembut. Sediakan kontrol keyboard dan sentuh yang bisa dipakai berulang. Saat dibuka, putar tutup dari 0 ke 74 derajat selama 720 milidetik dengan cubic-bezier(.2,.75,.25,1), lalu angkat isi 6 unit kontainer. Pada HP letakkan kontrol di bawah kotak dan jaga ruang bukaan. Pada prefers-reduced-motion, ubah keadaan seketika. Kontrol tetap berfungsi ketika animation-timeline tidak tersedia.',
    html: `<div class="layar">
  <h2>Hadiah di dalamnya.</h2>
  <div class="ruang" aria-hidden="true"><div class="kotak"><div class="dasar"></div><div class="isi"></div><div class="tutup"></div></div></div>
  <label><input type="checkbox"> Buka kemasan</label>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr auto; align-items: center; justify-items: center; padding: 7cqh 4cqw; box-sizing: border-box; background: radial-gradient(ellipse at 50% 70%, #ffe9d3, #d8ab9b); color: #48221f; font: 4cqmin system-ui; }
h2 { margin: 0; text-align: center; font-size: 9cqmin; line-height: 1; letter-spacing: -.055em; }
.ruang { display: grid; place-items: center; perspective: 105cqmin; }
.kotak { position: relative; width: min(57cqw, 59cqmin); height: 33cqmin; transform-style: preserve-3d; transform: translateY(6cqmin) rotateX(31deg) rotateZ(-11deg); }
.dasar, .tutup { position: absolute; inset: 0; border-radius: 2cqmin; }
.dasar { background: #582721; box-shadow: 0 4cqmin #743829, 2cqmin 8cqmin 7cqmin #572b2460; border: 2cqmin solid #a35744; }
.isi { position: absolute; inset: 20% 32%; border-radius: 2cqmin; background: linear-gradient(120deg, #f8d9a0, #9a633d 70%, #efc895); box-shadow: 0 2cqmin #49281c; opacity: 0; transition: transform .72s cubic-bezier(.2,.75,.25,1), opacity .35s ease; }
.tutup { transform: translateZ(2cqmin); transform-origin: center top; background: linear-gradient(110deg, #a44837, #6a2e27 70%); box-shadow: 0 1.5cqmin #57231e; transition: transform .72s cubic-bezier(.2,.75,.25,1); }
.tutup::after { content: ''; position: absolute; inset: 13%; border: .35cqmin solid #eec797; border-radius: 1cqmin; }
.layar:has(input:checked) .tutup { transform: translateZ(2cqmin) rotateX(74deg); }
.layar:has(input:checked) .isi { transform: translateZ(6cqmin); opacity: 1; }
label { display: flex; align-items: center; gap: 2cqmin; padding: 2.4cqmin 4cqmin; border-radius: 8cqmin; background: #48221f; color: #fff3e1; cursor: pointer; z-index: 1; }
input { width: 4cqmin; height: 4cqmin; margin: 0; accent-color: #f2c48c; }
input:focus-visible { outline: .6cqmin solid #fff2de; outline-offset: .7cqmin; }
@media (prefers-reduced-motion: reduce) { .tutup, .isi { transition: none; } }`
  },
  {
    nama: 'Kartu Bias Cahaya', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: false,
    catatan: 'Pakai untuk memperlihatkan efek foil pada kartu, sertifikat, atau tiket digital.',
    butuh: ['Desain muka kartu rasio 1,6:1 tanpa data pribadi', 'Palet foil dan satu motif geometris asli', 'Pointer Events untuk pelacakan tetikus dan sentuhan'],
    prompt: 'Buat kartu holografik dengan motif garis dan lapisan foil spektral di bawah teks. Pakai bidang interaktif fokusabel dan hitung posisi pointer relatif terhadap bidang tetap. Miringkan kartu hingga 12 derajat pada kedua sumbu dan geser pusat pantulan mengikuti pointer. Pakai easing ease-out selama 180 milidetik dan kembalikan kartu ke tengah ketika interaksi berakhir. Pada HP, respons terhadap sentuhan tanpa memblokir gulir vertikal. Sediakan tombol untuk mengubah sudut dengan keyboard. Saat prefers-reduced-motion aktif, tahan posisi kartu. Interaksi memakai Pointer Events dan tetap berjalan di browser tanpa animation-timeline.',
    html: `<div class="layar">
  <header><h2>Cahaya yang berubah.</h2><p>Geser kursor atau tekan kartu.</p></header>
  <button class="bidang" type="button" aria-label="Ubah sudut kartu" aria-pressed="false">
    <span class="kartu" aria-hidden="true"><i></i><b>Edisi Cahaya</b></span>
  </button>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr; align-items: center; justify-items: center; box-sizing: border-box; padding: 7cqh 4cqw 3cqh; background: radial-gradient(ellipse at 50% 80%, #222f56, #13182e); color: #fbf1ff; font: 4cqmin system-ui; text-align: center; }
h2 { margin: 0; font-size: 9cqmin; line-height: 1; letter-spacing: -.05em; }
p { margin: 2cqmin 0 0; }
.bidang { width: min(78cqw, 76cqmin); aspect-ratio: 1.65; border: 0; border-radius: 5cqmin; background: transparent; padding: 0; perspective: 100cqmin; cursor: pointer; touch-action: pan-y; }
.kartu { display: grid; align-content: space-between; justify-items: start; height: 100%; box-sizing: border-box; padding: 5cqmin; border-radius: inherit; background: radial-gradient(ellipse at var(--x, 54%) var(--y, 26%), #ffffedc0, transparent 48%), repeating-linear-gradient(134deg, #eefaff55 0 .2cqmin, transparent .25cqmin 2cqmin), linear-gradient(120deg, #86e4dc, #bab6fb 35%, #eab2d8 65%, #e4eeb3); color: #18213a; box-shadow: 0 4cqmin 9cqmin #080b1790; transform: rotateX(var(--miring, -5deg)) rotateY(var(--putar, 8deg)); transition: transform .18s ease-out; }
.kartu i { width: 12cqmin; aspect-ratio: 1; border: .45cqmin solid #222b49; border-radius: 50%; background: repeating-radial-gradient(ellipse at 38% 61%, transparent 0 .8cqmin, #263357 1cqmin 1.2cqmin); }
.kartu b { font: 750 6cqmin system-ui; letter-spacing: -.045em; }
.bidang:focus-visible { outline: .6cqmin solid #f7f0ff; outline-offset: 2cqmin; }
@media (prefers-reduced-motion: reduce) { .kartu { transform: none; transition: none; } }`,
    js: `const bidang = akar.querySelector('.bidang');
const kartu = akar.querySelector('.kartu');
const kurangi = matchMedia('(prefers-reduced-motion: reduce)');

function sorot(x, y) {
  kartu.style.setProperty('--x', x * 100 + '%');
  kartu.style.setProperty('--y', y * 100 + '%');
  kartu.style.setProperty('--miring', (y - .5) * -24 + 'deg');
  kartu.style.setProperty('--putar', (x - .5) * 24 + 'deg');
}

function selesai() {
  const aktif = bidang.getAttribute('aria-pressed') === 'true';
  sorot(aktif ? .2 : .8, aktif ? .65 : .3);
}

function arah(event) {
  if (kurangi.matches) return;
  const batas = bidang.getBoundingClientRect();
  sorot((event.clientX - batas.left) / batas.width, (event.clientY - batas.top) / batas.height);
}

bidang.addEventListener('pointerdown', arah);
bidang.addEventListener('pointermove', arah);
bidang.addEventListener('pointerleave', selesai);
bidang.addEventListener('pointercancel', selesai);
bidang.addEventListener('click', () => {
  bidang.setAttribute('aria-pressed', bidang.getAttribute('aria-pressed') === 'false');
  selesai();
});`
  },
  {
    nama: 'Putar Kamera 360°', kategori: 'Produk 3D', tingkat: 'Sulit', gulung: false,
    catatan: 'Pakai ketika pembeli perlu melihat tombol, port, dan bentuk produk dari semua sisi.',
    butuh: ['Model .glb atau 72 render WebP transparan pada kelipatan 5 derajat', 'Satu sudut awal tiga perempat', 'Kontrol range dengan label sudut yang dapat diakses'],
    prompt: 'Buat penampil kamera dengan enam sisi CSS dan lensa yang menonjol atau model .glb dengan material realistis. Tempatkan slider sudut 0–360 derajat di bawah produk dan hubungkan nilai slider langsung ke rotasi sumbu Y. Gunakan langkah 1 derajat dengan respons langsung dan pemetaan linear saat digeser. Tampilkan nilai sudut dan dukung tombol panah. Di HP pertahankan kontrol selebar area visual dan sisakan ruang agar rotasi tidak terpotong. Untuk prefers-reduced-motion, pertahankan rotasi manual tanpa putaran otomatis. Slider tetap berfungsi pada browser tanpa animation-timeline.',
    html: `<div class="layar">
  <h2>Setiap sisi punya detail.</h2>
  <div class="ruang" aria-hidden="true"><div class="kamera"><i class="depan"></i><i class="belakang"></i><i class="kanan"></i><i class="kiri"></i><i class="atas"></i><i class="bawah"></i></div></div>
  <label>Geser untuk memutar <output>25°</output><input type="range" min="0" max="360" value="25" aria-label="Sudut kamera dalam derajat"></label>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; box-sizing: border-box; padding: 6cqh 5cqw; background: radial-gradient(ellipse at 50% 58%, #ffeec2, #d6ab59); color: #392614; font: 4cqmin system-ui; }
h2 { margin: 0; text-align: center; font-size: 8.5cqmin; line-height: 1; letter-spacing: -.06em; }
.ruang { perspective: 110cqmin; }
.kamera { --lebar: 50cqmin; --tinggi: 29cqmin; --tebal: 15cqmin; position: relative; width: var(--lebar); height: var(--tinggi); transform-style: preserve-3d; transform: rotateX(-13deg) rotateY(var(--sudut, 25deg)); }
.kamera i { position: absolute; inset: 0; margin: auto; background: linear-gradient(135deg, #59605c, #252927 48%, #383c39); }
.kamera .depan { transform: translateZ(calc(var(--tebal) / 2)); border-radius: 2cqmin; background: linear-gradient(#a7a9a1 0 21%, #393d39 22%, #202422 86%, #717871 87%); }
.depan::after { content: ''; position: absolute; inset: 12% auto auto 24%; width: 24cqmin; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 42% 39%, #a2c9b3, #375952 20%, #152830 33%, #0d1216 45%, #778079 47%, #252a29 54%, #111614 64%, #5f655e 67%); box-shadow: 1cqmin 1cqmin 1.5cqmin #111b; }
.kamera .belakang { transform: rotateY(180deg) translateZ(calc(var(--tebal) / 2)); border-radius: 2cqmin; display: grid; place-items: center; }
.belakang::after { content: ''; width: 66%; height: 70%; border: .8cqmin solid #777e78; border-radius: 1cqmin; background: radial-gradient(ellipse at 60% 140%, #c99a60 52%, transparent 53%), linear-gradient(155deg, #a8c8c4, #425f5a); }
.kamera .kanan, .kamera .kiri { width: var(--tebal); }
.kanan { transform: rotateY(90deg) translateZ(calc(var(--lebar) / 2)); }
.kiri { transform: rotateY(-90deg) translateZ(calc(var(--lebar) / 2)); }
.kamera .atas, .kamera .bawah { height: var(--tebal); background: linear-gradient(135deg, #aeb1a8, #515b54); }
.atas { transform: rotateX(90deg) translateZ(calc(var(--tinggi) / 2)); }
.bawah { transform: rotateX(-90deg) translateZ(calc(var(--tinggi) / 2)); }
label { display: grid; grid-template-columns: 1fr auto; width: min(79cqw, 76cqmin); gap: 1cqmin; font-weight: 650; }
output { font-variant-numeric: tabular-nums; }
input { grid-column: 1 / -1; width: 100%; height: 7cqmin; margin: 0; accent-color: #49321a; cursor: ew-resize; }
input:focus-visible { outline: .6cqmin solid #49321a; outline-offset: .7cqmin; }`,
    js: `const kamera = akar.querySelector('.kamera');
const geser = akar.querySelector('input');
const sudut = akar.querySelector('output');

function putar() {
  kamera.style.setProperty('--sudut', geser.value + 'deg');
  sudut.value = geser.value + '°';
}

geser.addEventListener('input', putar);
putar();`
  },
  {
    nama: 'Sorot Fitur Ketel', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: false,
    catatan: 'Pakai untuk mengaitkan manfaat fitur dengan lokasi komponen pada produk.',
    butuh: ['Render ketel 1400 px dengan siluet bersih', 'Tiga koordinat fitur relatif ke gambar', 'Tiga judul fitur dan deskripsi maksimal 12 kata'],
    prompt: 'Buat peta tiga fitur ketel dengan titik kontras pada cerat, gagang, dan badan. Gunakan satu render produk 1400 piksel dan tempatkan titik dengan koordinat persentase agar mengikuti rasio gambar. Jadikan titik sebagai opsi radio yang bekerja lewat sentuh dan tombol panah. Tampilkan judul serta deskripsi fitur terpilih dalam panel stabil dengan transisi opacity dan pergeseran 2 unit selama 250 milidetik, ease-out. Pada HP, taruh panel di bawah gambar. Pada prefers-reduced-motion tampilkan teks seketika. Pemilihan fitur tetap berjalan tanpa animation-timeline.',
    html: `<div class="layar">
  <h2>Detail yang terasa.</h2>
  <div class="ketel" role="group" aria-label="Fitur ketel">
    <div class="bodi" aria-hidden="true"></div>
    <input class="cerat" type="radio" name="fitur" value="cerat" aria-label="Cerat presisi" checked>
    <input class="gagang" type="radio" name="fitur" value="gagang" aria-label="Gagang berlapis">
    <input class="badan" type="radio" name="fitur" value="badan" aria-label="Baja tahan karat">
  </div>
  <div class="panel">
    <p class="awal"><strong>Cerat presisi</strong> Aliran air lebih mudah diarahkan.</p>
    <p class="pegangan"><strong>Gagang berlapis</strong> Permukaan pegangan nyaman saat menuang.</p>
    <p class="baja"><strong>Baja tahan karat</strong> Permukaan halus yang mudah dibersihkan.</p>
  </div>
</div>`,
    css: `.layar { height: 100%; background: radial-gradient(ellipse at 50% 60%, #f9f3da, #c8ccad); color: #253324; font: 4cqmin system-ui; display: grid; grid-template-rows: auto 1fr auto; align-items: center; justify-items: center; padding: 6cqh 4cqw; box-sizing: border-box; }
h2 { margin: 0; font-size: 9cqmin; letter-spacing: -.055em; line-height: 1; }
.ketel { position: relative; width: 68cqmin; height: 46cqmin; }
.bodi { position: absolute; inset: 20% 25% 7% 22%; border-radius: 28% 28% 32% 32%; background: linear-gradient(100deg, #53624d, #a0aa80 32%, #788768 62%, #3d513f); box-shadow: 2cqmin 3cqmin 5cqmin #34422d66; }
.bodi::before { content: ''; position: absolute; left: -35%; top: 12%; width: 45%; height: 46%; background: linear-gradient(160deg, #a6af92, #546950); clip-path: polygon(0 0, 33% 12%, 100% 75%, 100% 100%, 67% 84%); }
.bodi::after { content: ''; position: absolute; left: 96%; top: 10%; width: 33%; height: 57%; border: 2.6cqmin solid #364b39; border-left: 0; border-radius: 0 65% 65% 0; }
input { position: absolute; width: 7cqmin; height: 7cqmin; margin: 0; translate: -50% -50%; border-radius: 50%; appearance: none; border: .45cqmin solid #fff9e6; background: #263b2d; box-shadow: 0 0 0 .35cqmin #263b2d; cursor: pointer; }
input:checked { background: #fff5d9; border-color: #263b2d; }
input:focus-visible { outline: .65cqmin solid #263b2d; outline-offset: .8cqmin; }
.cerat { left: 12%; top: 33%; }
.gagang { left: 89%; top: 39%; }
.badan { left: 54%; top: 64%; }
.panel { min-height: 12cqmin; text-align: center; }
.panel p { display: none; margin: 0; animation: muncul .25s ease-out both; }
.panel strong { display: block; font-size: 5cqmin; }
.panel .awal { display: block; }
.layar:has(.gagang:checked, .badan:checked) .awal { display: none; }
.layar:has(.gagang:checked) .pegangan, .layar:has(.badan:checked) .baja { display: block; }
@keyframes muncul { from { opacity: .4; translate: 0 2cqmin; } to { opacity: 1; translate: 0; } }
@media (prefers-reduced-motion: reduce) { .panel p { animation: none; } }`
  },
  {
    nama: 'Ganti Tali Jam', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: false,
    catatan: 'Pakai untuk memperlihatkan perbedaan material tali pada model jam yang sama.',
    butuh: ['Render muka jam dan tiga tali dengan posisi sambungan identik', 'Tekstur kulit, nilon, dan baja minimal 512 px', 'Nama material dan tiga pilihan radio'],
    prompt: 'Buat pemilih tali jam dengan muka jam tetap dan tiga lapisan tali yang berbagi posisi sambungan. Gunakan tekstur kulit, anyaman nilon, dan baja. Sediakan radio berlabel untuk memilih material lewat keyboard atau sentuhan. Saat pilihan berubah, gunakan fade 320 milidetik dengan ease-in-out. Tata jam di tengah dengan judul di atas dan opsi di bawah pada HP. Sisakan ruang di kedua ujung tali dan tampilkan fokus yang jelas. Saat prefers-reduced-motion aktif, tampilkan tekstur baru seketika. Pergantian tali tidak bergantung pada animation-timeline.',
    html: `<div class="layar">
  <h2>Satu jam, tiga karakter.</h2>
  <div class="jam" aria-hidden="true"><div class="tali"><i></i><i></i><i></i></div><div class="muka"><i></i><b></b></div></div>
  <fieldset><legend>Material tali</legend>
    <label><input type="radio" name="tali" value="kulit" checked> Kulit</label>
    <label><input type="radio" name="tali" value="nilon"> Nilon</label>
    <label><input type="radio" name="tali" value="baja"> Baja</label>
  </fieldset>
</div>`,
    css: `.layar { height: 100%; display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; box-sizing: border-box; padding: 6cqh 4cqw; background: radial-gradient(ellipse at 52% 52%, #f2e7fd, #c7b7ce); color: #32223e; font: 4cqmin system-ui; }
h2 { margin: 0; text-align: center; font-size: 9cqmin; line-height: 1; letter-spacing: -.055em; }
.jam { width: 30cqmin; height: 51cqmin; display: grid; place-items: center; position: relative; rotate: -15deg; }
.tali { position: absolute; inset: 0 23%; border-radius: 3cqmin; overflow: clip; box-shadow: 2cqmin 3cqmin 5cqmin #3f294c55; }
.tali i { position: absolute; inset: 0; opacity: 0; transition: opacity .32s ease-in-out; }
.tali i:first-child { opacity: 1; background: linear-gradient(90deg, #4c2b23 4%, #d0a16b 7%, #855037 9% 91%, #d0a16b 93%, #4c2b23 96%); }
.tali i:nth-child(2) { background: repeating-linear-gradient(45deg, #40564f 0 .4cqmin, #83988b .5cqmin .8cqmin), #38544a; }
.tali i:nth-child(3) { background: linear-gradient(90deg, #22283066, #fffe, transparent 52%, #262a3266 70%), repeating-linear-gradient(#adb4be 0 3cqmin, #474d55 3cqmin 3.4cqmin); }
.layar:has([value="nilon"]:checked) .tali i:nth-child(2), .layar:has([value="baja"]:checked) .tali i:nth-child(3) { opacity: 1; }
.muka { position: relative; width: 27cqmin; aspect-ratio: 1; border-radius: 50%; border: 1.5cqmin solid #a79aa6; box-shadow: 0 0 0 .5cqmin #655868, 2cqmin 2cqmin 3cqmin #39294466; background: radial-gradient(circle, #241b2d 0 56%, transparent 57%), repeating-conic-gradient(#f1dcc5 0deg 2deg, #302139 2deg 30deg); }
.muka i, .muka b { position: absolute; bottom: 50%; left: 48%; width: 4%; height: 30%; background: #f1dcc5; border-radius: 1cqmin; transform-origin: bottom; rotate: 60deg; }
.muka b { height: 23%; rotate: -59deg; }
fieldset { display: flex; gap: 1.4cqmin; border: 0; margin: 0; padding: 0; }
legend { margin: 0 auto 1cqmin; font-weight: 700; }
label { display: flex; gap: 1cqmin; align-items: center; border: .3cqmin solid #665271; border-radius: 8cqmin; padding: 1.5cqmin 2.6cqmin; cursor: pointer; }
label:has(:checked) { background: #392a43; color: #fff3ff; }
input { margin: 0; width: 4cqmin; height: 4cqmin; accent-color: #886592; }
input:focus-visible { outline: .55cqmin solid #805b88; outline-offset: .65cqmin; }
@media (prefers-reduced-motion: reduce) { .tali i { transition: none; } }`
  },
  {
    nama: 'Tiga Isi Satu Layar', kategori: 'Produk 3D', tingkat: 'Sedang', gulung: true,
    catatan: 'Pakai untuk mendemonstrasikan beberapa penggunaan aplikasi dalam satu bingkai perangkat.',
    butuh: ['Tiga tampilan asli rasio 9:19, minimal 900 px', 'Judul layar maksimal tiga kata per tampilan', 'Poster gabungan untuk browser tanpa scroll-driven animations'],
    prompt: 'Buat kotak ponsel sticky yang menampilkan tiga layar: agenda, rute, dan ringkasan aktivitas. Gunakan tiga mockup antarmuka asli rasio 9:19 dan pertahankan judul utama di luar perangkat. Sepanjang lintasan scroll 320% tinggi kontainer, tampilkan agenda pada awal, geser ke rute antara 28% dan 42%, lalu geser ke aktivitas antara 62% dan 76%. Interpolasikan tiap perpindahan secara linear sejauh satu lebar layar. Pada HP letakkan judul di atas perangkat. Jika prefers-reduced-motion aktif atau animation-timeline tidak tersedia, tampilkan agenda statis dengan daftar ketiga fungsi tetap terlihat.',
    html: `<div class="layar">
  <div class="jalur"><section class="panggung">
    <header><h2>Hari dalam genggaman.</h2><p>Agenda, rute, dan aktivitas.</p></header>
    <div class="ponsel" aria-hidden="true"><div class="rel">
      <div class="agenda"><b>Agenda</b><i>08.30<br>Rapat tim</i><i>14.00<br>Waktu fokus</i></div>
      <div class="rute"><b>Rute</b><svg viewBox="0 0 100 130"><path d="M-8 37 Q25 50 50 32T113 20M7 133L36 85 33 55 60 2M75 139L71 97 84 71 110 65" fill="none" stroke="#b6d1bb" stroke-width="11"/><path d="M20 105L39 79 65 72 74 38" fill="none" stroke="#30634c" stroke-width="5" stroke-linecap="round"/><circle cx="74" cy="38" r="7" fill="#244c3a"/></svg><i>18 menit</i></div>
      <div class="aktif"><b>Aktivitas</b><span></span><i>6.800 langkah</i></div>
    </div></div>
  </section></div>
</div>`,
    css: `.layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: radial-gradient(ellipse at 75% 50%, #f4bfa1, #965748); color: #fff8ee; font: 4cqmin system-ui; }
.jalur { height: 320cqh; }
.panggung { position: sticky; top: 0; height: 100cqh; display: grid; grid-template-columns: 1fr 1fr; align-items: center; justify-items: center; padding: 0 8cqw; }
header { background: #542d29; border-radius: 4cqmin; padding: 4cqmin; justify-self: start; }
h2 { margin: 0; font-size: 10cqmin; line-height: .96; letter-spacing: -.06em; }
p { margin: 3cqmin 0 0; }
.ponsel { width: 34cqmin; height: 69cqmin; box-sizing: border-box; border: 1.4cqmin solid #291e21; border-radius: 6cqmin; background: #fff1db; overflow: clip; position: relative; box-shadow: 3cqmin 4cqmin 8cqmin #52292290; }
.ponsel::after { content: ''; position: absolute; inset: 2% 35% auto; height: 3%; border-radius: 2cqmin; background: #291e21; }
.rel { display: flex; height: 100%; }
.rel div { flex: 0 0 100%; box-sizing: border-box; padding: 7cqmin 2.8cqmin 2cqmin; display: flex; flex-direction: column; gap: 2.5cqmin; color: #2c2524; }
.rel b { font-size: 5cqmin; letter-spacing: -.04em; }
.rel i { font-style: normal; font-size: 3.35cqmin; padding: 2cqmin; border-radius: 2cqmin; }
.agenda { background: linear-gradient(#fff2df, #f6c59e); }
.agenda i { background: #fff8ec; border-left: 1cqmin solid #a35b43; }
.rute { background: #e2f1db; }
.rute svg { width: 100%; background: #d3e8d5; border-radius: 2cqmin; }
.rute i { background: #bcd8be; }
.aktif { background: #eee8fa; }
.aktif span { align-self: center; width: 80%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, #eee8fa 0 54%, transparent 55%), conic-gradient(#695090 0 76%, #d0c2e3 76%); }
.aktif i { background: #e0d3f0; }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .rel { animation: pindah 1s linear both; animation-timeline: scroll(nearest); }
  }
}
@keyframes pindah { 0%, 28% { translate: 0; } 42%, 62% { translate: -100%; } 76%, 100% { translate: -200%; } }
@container (max-aspect-ratio: 5/4) {
  .panggung { grid-template-columns: 1fr; grid-template-rows: auto 1fr; padding: 4cqh 5cqw 3cqh; box-sizing: border-box; }
  header { justify-self: stretch; padding: 2.5cqmin 3cqmin; text-align: center; }
  h2 { font-size: 7cqmin; }
  p { margin: 1.2cqmin 0 0; }
  .ponsel { height: 65cqmin; }
}`
  }
);
