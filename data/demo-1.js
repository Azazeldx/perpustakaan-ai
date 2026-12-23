Object.assign(DEMO, {
  "GSAP": {
    cocok: "Paling pas untuk animasi urutan yang rumit, efek berbasis scroll, dan kontrol timeline yang presisi.",
    kurang: "Kurang cocok kalau kamu cuma butuh transisi hover sederhana yang cukup diselesaikan dengan CSS.",
    contoh: [
      "Urutan kemunculan kartu produk satu per satu saat halaman dibuka",
      "Bagian hero yang elemennya bergeser mengikuti posisi scroll",
      "Timeline intro yang bisa dijeda, diulang, atau dibalik arahnya"
    ],
    kode: `import gsap from "gsap";

const tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });

tl.from(".judul", { y: 20, opacity: 0 })
  .from(".kartu", { y: 24, opacity: 0, stagger: 0.1 }, "-=0.2")
  .to(".tombol", { scale: 1.05, duration: 0.25 });

document.querySelector("#ulang").addEventListener("click", () => {
  tl.restart();
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p{margin:0;font-size:13px;color:#42605a}
.panggung{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;align-items:center;padding:14px 0}
.kartu{height:96px;border-radius:12px;background:#ffffff;border:1px solid #d5e5e0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:600;font-size:13px;box-shadow:0 4px 12px rgba(15,107,92,0.08)}
.titik{width:28px;height:28px;border-radius:8px;background:#0f6b5c;color:#fff;display:grid;place-items:center;font-size:12px}
.kontrol{display:flex;gap:8px;flex-wrap:wrap}
button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
button:hover{filter:brightness(0.95)}
</style>
</head>
<body>
<div>
  <h1>Timeline GSAP</h1>
  <p>Jalankan urutan masuk, balikkan arah, atau acak posisi kartu.</p>
</div>
<div class="panggung">
  <div class="kartu"><span class="titik">1</span><span>Riset</span></div>
  <div class="kartu"><span class="titik">2</span><span>Sketsa</span></div>
  <div class="kartu"><span class="titik">3</span><span>Kode</span></div>
  <div class="kartu"><span class="titik">4</span><span>Rilis</span></div>
</div>
<div class="kontrol">
  <button id="putar" type="button">Putar urutan</button>
  <button id="balik" class="sekunder" type="button">Balikkan</button>
  <button id="acak" class="sekunder" type="button">Acak tinggi</button>
</div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"><\/script>
<script>
const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const durasi = kurangGerak ? 0.01 : 0.45;
const tl = gsap.timeline({ paused: true });
tl.fromTo(".kartu", { y: 36, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: durasi, stagger: kurangGerak ? 0 : 0.08, ease: "back.out(1.6)" });
tl.play(0);

document.getElementById("putar").addEventListener("click", function () {
  tl.restart();
});
document.getElementById("balik").addEventListener("click", function () {
  if (tl.progress() === 0) {
    tl.play(0);
  } else {
    tl.reverse();
  }
});
document.getElementById("acak").addEventListener("click", function () {
  gsap.to(".kartu", {
    y: function () { return kurangGerak ? 0 : Math.round(Math.random() * 28 - 14); },
    duration: durasi,
    ease: "power2.out"
  });
});
<\/script>
</body>
</html>`
  },
  "Motion": {
    cocok: "Paling pas untuk animasi antarmuka berbasis pegas di React maupun JavaScript biasa dengan API yang ringkas.",
    kurang: "Kurang cocok kalau kamu hanya butuh animasi CSS statis atau tidak ingin menambah bundel JavaScript untuk interaksi kecil.",
    contoh: [
      "Indikator tab yang meluncur halus mengikuti tab aktif",
      "Tombol dan kartu yang memantul alami saat ditekan",
      "Panel notifikasi yang muncul dan menghilang dengan pegas"
    ],
    kode: `import { animate } from "motion";

const kotak = document.querySelector(".kotak");

document.querySelector("#lompat").addEventListener("click", () => {
  animate(
    kotak,
    { x: [0, 120, 0], rotate: [0, 12, 0] },
    { type: "spring", stiffness: 260, damping: 16 }
  );
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p{margin:0;font-size:13px;color:#42605a}
.jalur{background:#e7f1ee;border-radius:14px;padding:18px 14px;height:112px;display:flex;align-items:center}
.kotak{width:76px;height:76px;border-radius:16px;background:#0f6b5c;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;user-select:none}
.slider-bar{display:flex;align-items:center;gap:10px;font-size:13px}
input[type=range]{flex:1;accent-color:#0f6b5c;min-height:32px}
.kontrol{display:flex;gap:8px;flex-wrap:wrap}
button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
</style>
</head>
<body>
<div>
  <h1>Fisika Pegas Motion</h1>
  <p>Ubah kekakuan pegas lalu pindahkan kotak untuk merasakan pantulannya.</p>
</div>
<div class="jalur" id="jalur">
  <div class="kotak" id="kotak">Pegas</div>
</div>
<div class="slider-bar">
  <label for="kaku">Kekakuan</label>
  <input id="kaku" type="range" min="100" max="500" value="260">
  <span id="nilai">260</span>
</div>
<div class="kontrol">
  <button id="geser" type="button">Geser posisi</button>
  <button id="putar" class="sekunder" type="button">Putar 90 derajat</button>
</div>
<script type="module">
import { animate } from "https://esm.sh/motion@15.0.3";

const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const kotak = document.getElementById("kotak");
const jalur = document.getElementById("jalur");
const kaku = document.getElementById("kaku");
const nilai = document.getElementById("nilai");
let kanan = false;
let sudut = 0;

kaku.addEventListener("input", function () {
  nilai.textContent = kaku.value;
});

function opsiPegas() {
  if (kurangGerak) {
    return { duration: 0.01 };
  }
  return { type: "spring", stiffness: Number(kaku.value), damping: 14 };
}

document.getElementById("geser").addEventListener("click", function () {
  kanan = !kanan;
  const jarak = Math.max(0, jalur.clientWidth - 104);
  animate(kotak, { x: kanan ? jarak : 0, scale: kanan ? 1.06 : 1 }, opsiPegas());
});

document.getElementById("putar").addEventListener("click", function () {
  sudut += 90;
  animate(kotak, { rotate: sudut }, opsiPegas());
});
<\/script>
</body>
</html>`
  },
  "Anime.js": {
    cocok: "Paling pas untuk animasi ringan pada banyak elemen sekaligus, jalur SVG, dan nilai angka di JavaScript.",
    kurang: "Kurang cocok kalau kamu butuh komponen deklaratif khusus React yang terikat langsung ke state.",
    contoh: [
      "Gelombang titik atau kartu yang bergerak bergantian dengan stagger",
      "Garis ilustrasi SVG yang tergambar sendiri di halaman",
      "Angka statistik yang menghitung naik saat tampil di layar"
    ],
    kode: `import { animate, stagger } from "animejs";

animate(".batang", {
  y: [0, -28, 0],
  scale: [1, 1.15, 1],
  delay: stagger(70),
  duration: 650,
  ease: "outElastic(1, 0.6)"
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p{margin:0;font-size:13px;color:#42605a}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:24px 4px;align-items:center}
.sel{height:56px;border-radius:12px;background:#0f6b5c;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
.kontrol{display:flex;gap:8px;flex-wrap:wrap}
button{min-height:40px;padding:0 14px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
</style>
</head>
<body>
<div>
  <h1>Stagger Anime.js</h1>
  <p>Picu gelombang berurutan dari kiri, tengah, atau kembalikan ke posisi awal.</p>
</div>
<div class="grid">
  <div class="sel">A</div>
  <div class="sel">N</div>
  <div class="sel">I</div>
  <div class="sel">M</div>
  <div class="sel">E</div>
  <div class="sel">5</div>
</div>
<div class="kontrol">
  <button id="gelombang" type="button">Gelombang kiri</button>
  <button id="tengah" class="sekunder" type="button">Dari tengah</button>
  <button id="reset" class="sekunder" type="button">Reset</button>
</div>
<script type="module">
import { animate, stagger } from "https://esm.sh/animejs@5.1.0";

const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("gelombang").addEventListener("click", function () {
  animate(".sel", {
    y: kurangGerak ? 0 : [0, -24, 0],
    rotate: kurangGerak ? 0 : [0, 12, 0],
    delay: kurangGerak ? 0 : stagger(70),
    duration: kurangGerak ? 10 : 620,
    ease: "outElastic(1, 0.6)"
  });
});

document.getElementById("tengah").addEventListener("click", function () {
  animate(".sel", {
    scale: kurangGerak ? 1 : [1, 1.22, 1],
    y: kurangGerak ? 0 : [0, -18, 0],
    delay: kurangGerak ? 0 : stagger(70, { from: "center" }),
    duration: kurangGerak ? 10 : 560,
    ease: "outQuad"
  });
});

document.getElementById("reset").addEventListener("click", function () {
  animate(".sel", {
    y: 0,
    scale: 1,
    rotate: 0,
    duration: kurangGerak ? 10 : 300
  });
});
<\/script>
</body>
</html>`
  },
  "AutoAnimate": {
    cocok: "Paling pas untuk memberi animasi otomatis saat item di daftar atau grid ditambah, dihapus, atau diurutkan ulang tanpa menulis keyframe.",
    kurang: "Kurang cocok kalau kamu ingin mengatur kurva gerak, urutan timeline, atau animasi lintas halaman secara detail.",
    contoh: [
      "Daftar tugas yang bergeser mulus saat satu item dihapus",
      "Kartu produk yang menyusun ulang posisinya saat difilter",
      "Accordion pertanyaan umum yang membuka tanpa menulis CSS transisi"
    ],
    kode: `import autoAnimate from "@formkit/auto-animate";

const daftar = document.querySelector("#daftar");
autoAnimate(daftar);

document.querySelector("#tambah").addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "Catatan baru";
  daftar.prepend(item);
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;gap:10px;overflow:hidden}
h1{margin:0;font-size:16px}
.kontrol{display:flex;gap:8px;flex-wrap:wrap}
button{min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;overflow:auto;flex:1}
li{background:#fff;border:1px solid #d5e5e0;border-radius:10px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;font-size:13px}
li button{min-height:40px;padding:0 10px;background:#eef5f2;color:#0f6b5c;border-color:#cfe2dc;font-size:12px}
</style>
</head>
<body>
<h1>Daftar AutoAnimate</h1>
<div class="kontrol">
  <button id="tambah" type="button">Tambah item</button>
  <button id="acak" class="sekunder" type="button">Acak urutan</button>
</div>
<ul id="daftar"></ul>
<script type="module">
import autoAnimate from "https://esm.sh/@formkit/auto-animate@0.11.0";

const daftar = document.getElementById("daftar");
autoAnimate(daftar);

const namaAwal = ["Buat sketsa", "Susun data", "Uji tampilan", "Rapikan gaya"];
let hitung = 5;

function buatItem(teks) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = teks;
  const hapus = document.createElement("button");
  hapus.type = "button";
  hapus.textContent = "Hapus";
  hapus.addEventListener("click", function () {
    li.remove();
  });
  li.appendChild(span);
  li.appendChild(hapus);
  return li;
}

namaAwal.forEach(function (nama) {
  daftar.appendChild(buatItem(nama));
});

document.getElementById("tambah").addEventListener("click", function () {
  daftar.prepend(buatItem("Tugas baru #" + hitung));
  hitung += 1;
});

document.getElementById("acak").addEventListener("click", function () {
  const anak = Array.from(daftar.children);
  for (let i = anak.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = anak[i];
    anak[i] = anak[j];
    anak[j] = tmp;
  }
  anak.forEach(function (el) {
    daftar.appendChild(el);
  });
});
<\/script>
</body>
</html>`
  },
  "Lenis": {
    cocok: "Paling pas untuk membuat guliran halaman terasa halus di landing page atau portofolio yang dipadukan dengan efek scroll.",
    kurang: "Kurang cocok untuk aplikasi dashboard, tabel panjang, atau formulir yang butuh respons scroll bawaan sistem tanpa inersia tambahan.",
    contoh: [
      "Landing page produk dengan guliran halus saat memakai roda mouse",
      "Navigasi tautan jangkar yang meluncur pelan ke bagian tujuan",
      "Halaman portofolio yang dipasangkan dengan animasi berbasis posisi scroll"
    ],
    kode: `import Lenis from "lenis";

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

document.querySelector("#ke-bawah").addEventListener("click", () => {
  lenis.scrollTo("#bagian-akhir");
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;overflow:hidden}
header{padding:10px 14px;background:#ffffff;border-bottom:1px solid #d5e5e0;display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.nav{display:flex;gap:6px}
button{min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:12px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
.info{font-size:12px;color:#42605a;font-weight:600}
.wadah{flex:1;overflow-y:auto;position:relative}
.isi{padding:14px;display:flex;flex-direction:column;gap:14px}
section{min-height:220px;border-radius:14px;padding:18px;background:#ffffff;border:1px solid #d5e5e0;display:flex;flex-direction:column;justify-content:center;gap:6px}
section.aksen{background:#e7f3ef;border-color:#b8d9cf}
h2{margin:0;font-size:16px}
p{margin:0;font-size:13px;color:#42605a}
</style>
</head>
<body>
<header>
  <div class="nav">
    <button id="b1" type="button">Bagian 1</button>
    <button id="b2" class="sekunder" type="button">Bagian 2</button>
    <button id="b3" class="sekunder" type="button">Bagian 3</button>
  </div>
  <span class="info" id="persen">Scroll: 0%</span>
</header>
<div class="wadah" id="wadah">
  <div class="isi" id="isi">
    <section id="s1">
      <h2>Bagian 1: Pembuka</h2>
      <p>Gulir area ini dengan roda mouse atau klik tombol di atas untuk merasakan smooth scroll Lenis.</p>
    </section>
    <section id="s2" class="aksen">
      <h2>Bagian 2: Sorotan</h2>
      <p>Lenis meredam lompatan guliran sehingga transisi antar bagian terasa lebih rata.</p>
    </section>
    <section id="s3">
      <h2>Bagian 3: Penutup</h2>
      <p>Klik Bagian 1 untuk meluncur kembali ke bagian paling atas.</p>
    </section>
  </div>
</div>
<script type="module">
import Lenis from "https://esm.sh/lenis@1.3.32";

const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wadah = document.getElementById("wadah");
const isi = document.getElementById("isi");
const persen = document.getElementById("persen");

const lenis = new Lenis({
  wrapper: wadah,
  content: isi,
  duration: kurangGerak ? 0 : 1.1,
  smoothWheel: !kurangGerak
});

lenis.on("scroll", function (e) {
  persen.textContent = "Scroll: " + Math.round((e.progress || 0) * 100) + "%";
});

if (!kurangGerak) {
  function loop(t) {
    lenis.raf(t);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
} else {
  wadah.addEventListener("scroll", function () {
    const maks = Math.max(1, wadah.scrollHeight - wadah.clientHeight);
    persen.textContent = "Scroll: " + Math.round((wadah.scrollTop / maks) * 100) + "%";
  });
}

function lompat(id) {
  if (kurangGerak) {
    document.querySelector(id).scrollIntoView();
  } else {
    lenis.scrollTo(id);
  }
}

document.getElementById("b1").addEventListener("click", function () { lompat("#s1"); });
document.getElementById("b2").addEventListener("click", function () { lompat("#s2"); });
document.getElementById("b3").addEventListener("click", function () { lompat("#s3"); });
<\/script>
</body>
</html>`
  },
  "lottie-web": {
    cocok: "Paling pas untuk memutar ilustrasi dan ikon animasi vektor hasil ekspor After Effects dalam format JSON.",
    kurang: "Kurang cocok untuk animasi tata letak antarmuka dinamis yang bergantung pada ukuran layar atau data pengguna.",
    contoh: [
      "Ikon centang animasi setelah transaksi berhasil",
      "Ilustrasi halaman kosong yang bergerak ringan dalam format vektor",
      "Indikator pemuatan khusus rancangan desainer gerak"
    ],
    kode: `import lottie from "lottie-web";

const animasi = lottie.loadAnimation({
  container: document.querySelector("#wadah"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "/animasi/sukses.json"
});

animasi.setSpeed(1.5);`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p{margin:0;font-size:13px;color:#42605a}
.tengah{display:flex;align-items:center;gap:16px}
#wadah{width:136px;height:136px;background:#fff;border:1px solid #d5e5e0;border-radius:16px;flex-shrink:0}
.info{flex:1;display:flex;flex-direction:column;gap:8px;font-size:13px}
input[type=range]{width:100%;accent-color:#0f6b5c;min-height:32px}
.kontrol{display:flex;gap:8px;flex-wrap:wrap}
button{min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
button.sekunder{background:#fff;color:#0f6b5c}
</style>
</head>
<body>
<div>
  <h1>Pemutar Lottie JSON</h1>
  <p>Kontrol pemutaran, arah, kecepatan, dan frame animasi vektor.</p>
</div>
<div class="tengah">
  <div id="wadah"></div>
  <div class="info">
    <label for="frame">Geser frame: <strong id="labelFrame">0</strong> / 60</label>
    <input id="frame" type="range" min="0" max="60" value="0">
    <span id="status">Kecepatan: 1x</span>
  </div>
</div>
<div class="kontrol">
  <button id="toggle" type="button">Jeda</button>
  <button id="balik" class="sekunder" type="button">Balik arah</button>
  <button id="cepat" class="sekunder" type="button">Ubah kecepatan</button>
</div>
<script src="https://cdn.jsdelivr.net/npm/lottie-web@5.13.0/build/player/lottie.min.js"><\/script>
<script>
const kurangGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dataAnimasi = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 160,
  h: 160,
  nm: "Bintang",
  ddd: 0,
  assets: [],
  layers: [{
    ddd: 0,
    ind: 1,
    ty: 4,
    nm: "Bentuk",
    sr: 1,
    ks: {
      o: { a: 0, k: 100 },
      r: { a: 1, k: [{ i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] }, t: 0, s: [0] }, { t: 60, s: [360] }] },
      p: { a: 0, k: [80, 80, 0] },
      a: { a: 0, k: [0, 0, 0] },
      s: { a: 1, k: [{ i: { x: [0.5, 0.5, 0.5], y: [1, 1, 1] }, o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] }, t: 0, s: [82, 82, 100] }, { i: { x: [0.5, 0.5, 0.5], y: [1, 1, 1] }, o: { x: [0.5, 0.5, 0.5], y: [0, 0, 0] }, t: 30, s: [110, 110, 100] }, { t: 60, s: [82, 82, 100] }] }
    },
    ao: 0,
    shapes: [{
      ty: "gr",
      it: [
        { ty: "sr", sy: 1, d: 1, pt: { a: 0, k: 5 }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, ir: { a: 0, k: 22 }, is: { a: 0, k: 0 }, or: { a: 0, k: 48 }, os: { a: 0, k: 0 }, nm: "Bintang" },
        { ty: "fl", c: { a: 0, k: [0.059, 0.42, 0.36, 1] }, o: { a: 0, k: 100 }, r: 1, nm: "Isi" },
        { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
      ],
      nm: "Grup"
    }],
    ip: 0,
    op: 60,
    st: 0
  }]
};

const anim = lottie.loadAnimation({
  container: document.getElementById("wadah"),
  renderer: "svg",
  loop: true,
  autoplay: !kurangGerak,
  animationData: dataAnimasi
});

let jalan = !kurangGerak;
let arah = 1;
const daftarCepat = [0.5, 1, 2];
let idxCepat = 1;
const btnToggle = document.getElementById("toggle");
const frameInput = document.getElementById("frame");
const labelFrame = document.getElementById("labelFrame");
const status = document.getElementById("status");
btnToggle.textContent = jalan ? "Jeda" : "Putar";

anim.addEventListener("enterFrame", function (e) {
  const f = Math.round(e.currentTime);
  frameInput.value = f;
  labelFrame.textContent = f;
});

btnToggle.addEventListener("click", function () {
  jalan = !jalan;
  if (jalan) {
    anim.play();
    btnToggle.textContent = "Jeda";
  } else {
    anim.pause();
    btnToggle.textContent = "Putar";
  }
});

document.getElementById("balik").addEventListener("click", function () {
  arah = arah * -1;
  anim.setDirection(arah);
});

document.getElementById("cepat").addEventListener("click", function () {
  idxCepat = (idxCepat + 1) % daftarCepat.length;
  anim.setSpeed(daftarCepat[idxCepat]);
  status.textContent = "Kecepatan: " + daftarCepat[idxCepat] + "x";
});

frameInput.addEventListener("input", function () {
  jalan = false;
  btnToggle.textContent = "Putar";
  const f = Number(frameInput.value);
  labelFrame.textContent = f;
  anim.goToAndStop(f, true);
});
<\/script>
</body>
</html>`
  },
  "shadcn/ui": {
    cocok: "Paling pas untuk project React dengan Tailwind yang ingin punya kode komponen sendiri di dalam repo agar bebas dimodifikasi.",
    kurang: "Kurang cocok kalau kamu ingin pembaruan komponen otomatis lewat satu perintah update paket npm.",
    contoh: [
      "Sistem komponen internal perusahaan di atas Radix dan Tailwind",
      "Dialog konfirmasi dan menu dropdown yang gayanya disesuaikan ke merek sendiri",
      "Formulir pengaturan akun dengan tab dan tombol yang seragam"
    ],
    kode: `import { Tabs } from "radix-ui";

export function TabsShadcnDiAtasRadix() {
  return (
    <Tabs.Root defaultValue="profil" className="w-full">
      <Tabs.List className="inline-flex rounded-lg bg-slate-100 p-1">
        <Tabs.Trigger value="profil" className="rounded-md px-3 py-2 data-[state=active]:bg-white">
          Profil
        </Tabs.Trigger>
        <Tabs.Trigger value="keamanan" className="rounded-md px-3 py-2 data-[state=active]:bg-white">
          Keamanan
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="profil" className="mt-3 rounded-lg border p-4">
        Atur nama tampilan dan email akun kamu.
      </Tabs.Content>
      <Tabs.Content value="keamanan" className="mt-3 rounded-lg border p-4">
        Ganti kata sandi dan aktifkan verifikasi dua langkah.
      </Tabs.Content>
    </Tabs.Root>
  );
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;overflow:hidden}
.kartu{max-width:460px;margin:0 auto;background:#ffffff;border:1px solid #d7e4df;border-radius:14px;padding:16px;box-shadow:0 2px 10px rgba(15,107,92,0.06)}
.lencana{display:inline-block;font-size:11px;font-weight:600;color:#0f6b5c;background:#e6f3ef;padding:4px 8px;border-radius:999px;margin-bottom:8px}
h1{margin:0 0 12px;font-size:15px}
.daftar-tab{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#edf3f1;padding:4px;border-radius:10px}
.pemicu{min-height:40px;border:0;border-radius:8px;background:transparent;color:#42605a;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.pemicu[data-state="active"]{background:#ffffff;color:#142824;box-shadow:0 1px 3px rgba(0,0,0,0.1)}
.pemicu:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
.isi{margin-top:12px;padding:12px;border:1px solid #e2ece8;border-radius:10px;background:#fafdfb}
.isi p{margin:0 0 10px;font-size:13px;color:#3c5752}
.tombol{min-height:40px;padding:0 14px;border-radius:8px;border:1px solid #0f6b5c;background:#0f6b5c;color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.status{margin-top:8px;font-size:12px;color:#0f6b5c;font-weight:600}
</style>
</head>
<body>
<div id="akar"></div>
<script type="module">
import React, { useState } from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1";
import { Tabs } from "https://esm.sh/radix-ui@1.9.1?deps=react@19.3.1,react-dom@19.3.1";

const h = React.createElement;

function ShadcnTabsDiAtasRadix() {
  const [pesan, setPesan] = useState("Belum ada perubahan disimpan.");

  return h("div", { className: "kartu" },
    h("span", { className: "lencana" }, "Tiruan shadcn/ui di atas Radix"),
    h("h1", null, "Pengaturan Akun"),
    h(Tabs.Root, { defaultValue: "profil" },
      h(Tabs.List, { className: "daftar-tab" },
        h(Tabs.Trigger, { value: "profil", className: "pemicu" }, "Profil"),
        h(Tabs.Trigger, { value: "keamanan", className: "pemicu" }, "Keamanan")
      ),
      h(Tabs.Content, { value: "profil", className: "isi" },
        h("p", null, "Ubah nama tampilan dan bio publik. Navigasi juga mendukung tombol panah keyboard."),
        h("button", { type: "button", className: "tombol", onClick: function () { setPesan("Profil diperbarui."); } }, "Simpan profil")
      ),
      h(Tabs.Content, { value: "keamanan", className: "isi" },
        h("p", null, "Kelola sesi aktif dan autentikasi dua faktor untuk akun kamu."),
        h("button", { type: "button", className: "tombol", onClick: function () { setPesan("Pengaturan keamanan disimpan."); } }, "Simpan keamanan")
      )
    ),
    h("div", { className: "status" }, pesan)
  );
}

createRoot(document.getElementById("akar")).render(h(ShadcnTabsDiAtasRadix));
<\/script>
</body>
</html>`
  },
  "Radix Primitives": {
    cocok: "Paling pas untuk membangun komponen React dengan aksesibilitas, fokus, dan navigasi keyboard yang lengkap sambil bebas menentukan CSS sendiri.",
    kurang: "Kurang cocok kalau kamu butuh komponen yang langsung punya tampilan siap pakai tanpa menulis gaya dari awal.",
    contoh: [
      "Accordion FAQ dengan atribut ARIA dan navigasi panah keyboard otomatis",
      "Modal dialog yang mengunci fokus keyboard di dalam jendela pop-up",
      "Menu dropdown bertingkat yang bisa dioperasikan penuh tanpa mouse"
    ],
    kode: `import { Accordion } from "radix-ui";

export function DaftarFaq() {
  return (
    <Accordion.Root type="single" collapsible defaultValue="satu">
      <Accordion.Item value="satu">
        <Accordion.Header>
          <Accordion.Trigger>Apa itu primitif tanpa gaya?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          Komponen mengurus logika dan aksesibilitas, gayanya kamu tulis sendiri.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p.sub{margin:0 0 12px;font-size:13px;color:#42605a}
.acc{max-width:520px;display:flex;flex-direction:column;gap:8px}
.item{background:#ffffff;border:1px solid #d5e5e0;border-radius:10px;overflow:hidden}
.item h3{margin:0}
.pemicu{width:100%;min-height:44px;padding:0 14px;border:0;background:#ffffff;color:#142824;font:inherit;font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:space-between;cursor:pointer;text-align:left}
.pemicu[data-state="open"]{background:#e7f3ef;color:#0f6b5c}
.pemicu:focus-visible{outline:2px solid #0f6b5c;outline-offset:-2px}
.konten{padding:10px 14px 12px;font-size:13px;color:#3c5752;border-top:1px solid #e6efec}
</style>
</head>
<body>
<div id="akar"></div>
<script type="module">
import React from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1";
import { Accordion } from "https://esm.sh/radix-ui@1.9.1?deps=react@19.3.1,react-dom@19.3.1";

const h = React.createElement;
const daftar = [
  { id: "a", tanya: "Bagaimana navigasi keyboard bekerja?", jawab: "Tekan Tab untuk fokus, lalu gunakan Panah Atas atau Bawah untuk berpindah antar judul." },
  { id: "b", tanya: "Apakah gaya bawaan ikut terpasang?", jawab: "Tidak. Semua tampilan warna dan jarak di demo ini ditulis sendiri lewat CSS." },
  { id: "c", tanya: "Bagaimana menandai item yang terbuka?", jawab: "Radix menambahkan atribut data-state bernilai open atau closed secara otomatis." }
];

function App() {
  return h("div", null,
    h("h1", null, "Accordion Radix Primitives"),
    h("p", { className: "sub" }, "Klik judul atau gunakan tombol panah di keyboard."),
    h(Accordion.Root, { type: "single", collapsible: true, defaultValue: "a", className: "acc" },
      daftar.map(function (baris) {
        return h(Accordion.Item, { key: baris.id, value: baris.id, className: "item" },
          h(Accordion.Header, null,
            h(Accordion.Trigger, { className: "pemicu" }, baris.tanya)
          ),
          h(Accordion.Content, { className: "konten" }, baris.jawab)
        );
      })
    )
  );
}

createRoot(document.getElementById("akar")).render(h(App));
<\/script>
</body>
</html>`
  },
  "Base UI": {
    cocok: "Paling pas untuk membangun komponen React tanpa gaya sebagai alternatif Radix dengan API render prop dan atribut status yang rapi.",
    kurang: "Kurang cocok kalau kamu butuh ekosistem komponen jadi yang sudah sangat luas di luar React.",
    contoh: [
      "Sakelar pengaturan dengan atribut data-checked untuk gaya kustom",
      "Slider rentang harga yang tetap bisa digeser lewat keyboard",
      "Popover dan tooltip dengan penempatan posisi otomatis"
    ],
    kode: `import { Switch } from "@base-ui/react/switch";

export function SakelarNotifikasi({ aktif, onUbah }) {
  return (
    <Switch.Root
      checked={aktif}
      onCheckedChange={onUbah}
      className="sakelar"
    >
      <Switch.Thumb className="bulatan" />
    </Switch.Root>
  );
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;padding:16px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;overflow:hidden}
h1{margin:0 0 4px;font-size:16px}
p.sub{margin:0 0 12px;font-size:13px;color:#42605a}
.daftar{max-width:460px;display:flex;flex-direction:column;gap:10px}
.baris{background:#ffffff;border:1px solid #d5e5e0;border-radius:12px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.label{font-size:13px;font-weight:600}
.sakelar{width:52px;min-height:40px;padding:6px 4px;border:0;background:transparent;display:inline-flex;align-items:center;cursor:pointer}
.rel{width:44px;height:26px;border-radius:999px;background:#c9dad5;padding:3px;display:flex;align-items:center;transition:background 0.2s}
.sakelar[data-checked] .rel{background:#0f6b5c}
.bulatan{width:20px;height:20px;border-radius:999px;background:#ffffff;box-shadow:0 1px 3px rgba(0,0,0,0.2);transition:transform 0.2s}
.sakelar[data-checked] .bulatan{transform:translateX(18px)}
.sakelar:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px;border-radius:10px}
.ringkas{margin-top:12px;font-size:13px;color:#0f6b5c;font-weight:600}
@media (prefers-reduced-motion: reduce){.rel,.bulatan{transition:none}}
</style>
</head>
<body>
<div id="akar"></div>
<script type="module">
import React, { useState } from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1";
import { Switch } from "https://esm.sh/@base-ui/react@1.10.0/switch?deps=react@19.3.1,react-dom@19.3.1";

const h = React.createElement;

function App() {
  const [opsi, setOpsi] = useState({ email: true, ringkas: false, suara: true });

  function ubah(kunci) {
    return function (nilai) {
      setOpsi(function (lama) {
        return Object.assign({}, lama, { [kunci]: nilai });
      });
    };
  }

  const daftar = [
    { kunci: "email", judul: "Notifikasi email" },
    { kunci: "ringkas", judul: "Mode tampilan ringkas" },
    { kunci: "suara", judul: "Suara klik antarmuka" }
  ];
  const aktif = Object.values(opsi).filter(Boolean).length;

  return h("div", null,
    h("h1", null, "Switch Base UI"),
    h("p", { className: "sub" }, "Klik sakelar atau tekan Spasi saat fokus untuk mengubah atribut data-checked."),
    h("div", { className: "daftar" },
      daftar.map(function (item) {
        return h("div", { key: item.kunci, className: "baris" },
          h("span", { className: "label" }, item.judul),
          h(Switch.Root, {
            checked: opsi[item.kunci],
            onCheckedChange: ubah(item.kunci),
            className: "sakelar",
            "aria-label": item.judul
          },
            h("span", { className: "rel" },
              h(Switch.Thumb, { className: "bulatan" })
            )
          )
        );
      })
    ),
    h("div", { className: "ringkas" }, "Pengaturan aktif: " + aktif + " dari 3")
  );
}

createRoot(document.getElementById("akar")).render(h(App));
<\/script>
</body>
</html>`
  },
  "daisyUI": {
    cocok: "Paling pas untuk membuat antarmuka rapi dengan cepat memakai class komponen Tailwind tanpa menambah JavaScript.",
    kurang: "Kurang cocok kalau kamu butuh komponen kompleks seperti combobox atau dialog yang memerlukan manajemen fokus JavaScript.",
    contoh: [
      "Halaman admin dengan tombol, kartu, dan lencana bergaya seragam",
      "Pergantian tema warna seluruh halaman cukup dengan mengubah atribut data-theme",
      "Accordion dan tab ringan yang bekerja hanya dengan HTML dan CSS"
    ],
    kode: `<div data-theme="emerald" class="card bg-base-100 shadow-sm">
  <div class="card-body">
    <h2 class="card-title">
      Paket Arsip
      <span class="badge badge-primary">Aktif</span>
    </h2>
    <p>Semua komponen dibentuk dari class CSS tanpa script tambahan.</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Simpan</button>
    </div>
  </div>
</div>`,
    demo: `<!doctype html>
<html lang="id" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/daisyui@5.8.3/daisyui.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/daisyui@5.8.3/themes.css">
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;font-family:system-ui,-apple-system,sans-serif;background:#f6faf8;color:#142824;height:340px;display:flex;flex-direction:column;gap:10px;overflow:hidden}
.bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.btn{min-height:40px}
.kartu-bungkus{max-width:520px;border-radius:14px;padding:14px;border:1px solid #d5e5e0}
.baris{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
.judul{margin:0;font-size:15px;font-weight:700}
</style>
</head>
<body>
<div class="bar">
  <button class="btn btn-sm" style="background:#0f6b5c;color:#fff;border-color:#0f6b5c" data-pilih="light" type="button">Tema Light</button>
  <button class="btn btn-sm btn-outline" data-pilih="emerald" type="button">Emerald</button>
  <button class="btn btn-sm btn-outline" data-pilih="cupcake" type="button">Cupcake</button>
  <button class="btn btn-sm btn-outline" data-pilih="dark" type="button">Dark</button>
</div>
<div id="area" data-theme="light" class="kartu-bungkus bg-base-100 text-base-content">
  <div class="baris">
    <h1 class="judul">Komponen daisyUI</h1>
    <span class="badge badge-primary">Tanpa JS</span>
  </div>
  <div class="collapse collapse-arrow bg-base-200" style="margin-bottom:10px">
    <input type="checkbox" checked>
    <div class="collapse-title" style="font-size:13px;font-weight:600;padding:10px 14px;min-height:40px">Accordion murni CSS</div>
    <div class="collapse-content" style="font-size:12px">
      <p style="margin:0">Klik judul di atas untuk membuka atau menutup isi tanpa kode JavaScript.</p>
    </div>
  </div>
  <div class="baris" style="margin-bottom:0">
    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer">
      <input type="checkbox" class="toggle toggle-primary" checked>
      <span>Mode aktif</span>
    </label>
    <button class="btn btn-primary btn-sm" type="button">Aksi utama</button>
  </div>
</div>
<script>
const area = document.getElementById("area");
document.querySelectorAll("[data-pilih]").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    area.setAttribute("data-theme", tombol.getAttribute("data-pilih"));
  });
});
<\/script>
</body>
</html>`
  }
});
