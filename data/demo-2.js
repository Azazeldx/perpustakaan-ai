Object.assign(DEMO, {
  "Swiper": {
    cocok: "Swiper paling pas untuk galeri atau carousel yang perlu nyaman digeser di layar sentuh.",
    kurang: "Pilih gulir bawaan CSS kalau daftar horizontal hanya perlu digeser dan berhenti di tiap kartu.",
    contoh: ["Galeri foto kamar hotel", "Kartu promo yang bisa digeser", "Pratinjau halaman katalog"],
    kode: `import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';

new Swiper('.galeri', {
  modules: [Navigation],
  slidesPerView: 1.25,
  spaceBetween: 12,
  navigation: { nextEl: '#berikut', prevEl: '#sebelum' }
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Geser galeri</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@14.5.0/swiper-bundle.min.css">
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.swiper-slide{display:grid;place-items:center;height:135px;border-radius:14px;background:#0f6b5c;color:white;font-weight:700}
.swiper-slide:nth-child(2){background:#2f6252}
.swiper-slide:nth-child(3){background:#345e70}
.swiper-button-disabled{opacity:.5}
</style>
</head>
<body>
<h1>Geser galeri</h1>
<div class="swiper" aria-label="Galeri destinasi">
<div class="swiper-wrapper">
<div class="swiper-slide">Pantai</div>
<div class="swiper-slide">Hutan</div>
<div class="swiper-slide">Gunung</div>
</div>
</div>
<div class="controls"><button id="sebelum">Sebelumnya</button><button id="berikut">Berikutnya</button></div>
<script src="https://cdn.jsdelivr.net/npm/swiper@14.5.0/swiper-bundle.min.js"><\/script>
<script>
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const galeri = new Swiper(".swiper", {
  slidesPerView: 1.25, spaceBetween: 10, speed: motion.matches ? 0 : 300,
  navigation: {prevEl: "#sebelum", nextEl: "#berikut"}
});
motion.addEventListener("change", () => { galeri.params.speed = motion.matches ? 0 : 300; });
<\/script>
</body>
</html>`
  },
  "Tailwind CSS": {
    cocok: "Tailwind CSS paling pas untuk menyusun tampilan responsif langsung di markup komponen.",
    kurang: "Pilih CSS biasa kalau proyek kecil sudah punya sedikit aturan yang mudah dipakai ulang.",
    contoh: ["Kisi produk yang menyesuaikan layar", "Tombol dengan gaya fokus", "Panel yang beralih ke mode gelap"],
    kode: `const tataLetak = {
  kisi: 'grid grid-cols-2 gap-3',
  daftar: 'grid grid-cols-1 gap-2'
};

function aturTataLetak(mode) {
  document.querySelector('#produk').className = tataLetak[mode];
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atur tampilan produk</title>
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"><\/script>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}

</style>
</head>
<body>
<h1>Atur tampilan produk</h1>
<div class="controls"><button aria-pressed="true" data-layout="kisi">Kisi</button><button aria-pressed="false" data-layout="daftar">Daftar</button></div>
<div id="produk" class="grid grid-cols-2 gap-3">
<div class="rounded-xl bg-[#0f6b5c] p-3 font-semibold text-white hover:bg-[#084d42]">Kopi</div>
<div class="rounded-xl bg-[#0f6b5c] p-3 font-semibold text-white hover:bg-[#084d42]">Teh</div>
<div class="rounded-xl bg-[#0f6b5c] p-3 font-semibold text-white hover:bg-[#084d42]">Kakao</div>
<div class="rounded-xl bg-[#0f6b5c] p-3 font-semibold text-white hover:bg-[#084d42]">Susu</div>
</div>
<script>
const kelas = {kisi: "grid grid-cols-2 gap-3", daftar: "grid grid-cols-1 gap-2"};
const tombol = document.querySelectorAll("[data-layout]");
for (const pilihan of tombol) pilihan.onclick = () => {
  document.querySelector("#produk").className = kelas[pilihan.dataset.layout];
  for (const opsi of tombol) opsi.setAttribute("aria-pressed", opsi === pilihan);
};
<\/script>
</body>
</html>`
  },
  "Open Props": {
    cocok: "Open Props paling pas untuk memberi komponen CSS skala ukuran, warna, dan bayangan yang konsisten.",
    kurang: "Pilih token buatan sendiri kalau sistem desain sudah menentukan semua nilai visualnya.",
    contoh: ["Kartu dengan bayangan seragam", "Jarak antarbagian formulir", "Panel yang muncul dengan gerak lembut"],
    kode: `@import 'open-props/style';

.kartu {
  padding: var(--size-4);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
  transition: box-shadow .2s var(--ease-out-3);
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ubah bayangan kartu</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/open-props@1.7.23/open-props.min.css">
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#kartu{margin:var(--size-4) var(--size-2);padding:var(--size-4);border-radius:var(--radius-3);background:white;border-top:4px solid #0f6b5c;box-shadow:var(--kedalaman,var(--shadow-3));transition:box-shadow .3s var(--ease-out-3)}
@media(prefers-reduced-motion:reduce){#kartu{transition:none}}
</style>
</head>
<body>
<h1>Ubah bayangan kartu</h1>
<div class="controls"><button data-shadow="3" aria-pressed="true">Rendah</button><button data-shadow="5" aria-pressed="false">Tinggi</button></div>
<div id="kartu"><strong>Ringkasan pesanan</strong><br>3 barang siap dikirim</div>
<script>
const kartu = document.querySelector("#kartu");
const tombol = document.querySelectorAll("[data-shadow]");
for (const pilihan of tombol) pilihan.onclick = () => {
  kartu.style.setProperty("--kedalaman", "var(--shadow-" + pilihan.dataset.shadow + ")");
  for (const opsi of tombol) opsi.setAttribute("aria-pressed", opsi === pilihan);
};
<\/script>
</body>
</html>`
  },
  "Animate.css": {
    cocok: "Animate.css paling pas untuk menambahkan animasi singkat pada elemen dengan beberapa kelas CSS.",
    kurang: "Pilih animasi JavaScript kalau geraknya perlu mengikuti posisi gulir atau tarikan jari.",
    contoh: ["Notifikasi yang masuk dari samping", "Dialog yang muncul perlahan", "Kolom salah isi yang bergetar"],
    kode: `import 'animate.css';

const pesan = document.querySelector('.notifikasi');
pesan.classList.add('animate__animated', 'animate__fadeInUp');
pesan.addEventListener('animationend', () => {
  pesan.classList.remove('animate__animated', 'animate__fadeInUp');
}, { once: true });`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pilih gerak notifikasi</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css">
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#pesan{margin:12px 18px;padding:14px;border-radius:10px;background:#0f6b5c;color:white;--animate-duration:.55s}
</style>
</head>
<body>
<h1>Pilih gerak notifikasi</h1>
<div class="controls"><button data-gerak="fadeInUp">Muncul</button><button data-gerak="shakeX">Goyang</button></div>
<p id="pesan" role="status">Pesanan tersimpan</p>
<script>
const pesan = document.querySelector("#pesan");
for (const tombol of document.querySelectorAll("[data-gerak]")) tombol.onclick = () => {
  pesan.className = "";
  void pesan.offsetWidth;
  pesan.classList.add("animate__animated", "animate__" + tombol.dataset.gerak);
  pesan.textContent = tombol.dataset.gerak === "fadeInUp" ? "Pesanan tersimpan" : "Periksa alamat pengiriman";
};
<\/script>
</body>
</html>`
  },
  "Lucide": {
    cocok: "Lucide paling pas untuk antarmuka yang membutuhkan ikon garis seragam dengan ukuran dan ketebalan yang mudah diatur.",
    kurang: "Pilih pustaka ikon lain kalau desain memerlukan ikon penuh sebagai gaya utama.",
    contoh: ["Ikon pencarian di kolom filter", "Ikon bel untuk notifikasi", "Ikon keranjang pada tombol belanja"],
    kode: `import { createElement } from 'react';
import { Bell, BellOff } from 'lucide-react';

export function IkonNotifikasi({ aktif }) {
  return createElement(aktif ? Bell : BellOff, {
    size: 24, strokeWidth: 1.75, 'aria-hidden': true
  });
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atur notifikasi</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.panel{padding:16px;text-align:center;border-radius:12px;background:white;color:#0f6b5c}
.panel p{margin:4px 0 12px}
</style>
</head>
<body>
<h1>Atur notifikasi</h1>
<div id="root"></div>
<script type="module">
import React from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1,react-dom@19.3.1";
const h = React.createElement;
import { Bell, BellOff } from "https://esm.sh/lucide-react@1.96.0?deps=react@19.3.1,react-dom@19.3.1";
function Notifikasi() {
  const [aktif, ubah] = React.useState(true);
  return h("div", {className: "panel"},
    h(aktif ? Bell : BellOff, {size: 64, strokeWidth: aktif ? 1.5 : 2, "aria-hidden": true}),
    h("p", {role: "status"}, aktif ? "Notifikasi aktif" : "Notifikasi nonaktif"),
    h("button", {onClick: () => ubah(!aktif)}, aktif ? "Bisukan" : "Aktifkan")
  );
}
createRoot(document.querySelector("#root")).render(h(Notifikasi));
<\/script>
</body>
</html>`
  },
  "Phosphor Icons": {
    cocok: "Phosphor Icons paling pas saat ikon yang sama perlu berganti ketebalan untuk membedakan keadaan antarmuka.",
    kurang: "Pilih SVG kecil buatan sendiri kalau halaman hanya membutuhkan satu atau dua ikon tetap.",
    contoh: ["Ikon hati yang terisi saat disukai", "Tab aktif dengan ikon lebih tebal", "Ikon tipis pada kartu ringkasan"],
    kode: `<link rel="stylesheet" href="/vendor/phosphor/regular/style.css">
<link rel="stylesheet" href="/vendor/phosphor/fill/style.css">
<button aria-pressed="false" type="button">
  <i class="ph ph-heart" aria-hidden="true"></i>
  Favorit
</button>`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ubah ketebalan ikon</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/thin/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/light/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/bold/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/fill/style.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/duotone/style.css">
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#pratinjau{text-align:center;color:#0f6b5c;padding:10px;background:white;border-radius:12px}
#ikon{font-size:58px}
#status{margin:4px 0}
</style>
</head>
<body>
<h1>Ubah ketebalan ikon</h1>
<div class="controls" id="pilihan">
<button data-weight="ph-thin">Tipis</button><button data-weight="ph-light">Ringan</button><button data-weight="ph" aria-pressed="true">Biasa</button><button data-weight="ph-bold">Tebal</button><button data-weight="ph-fill">Penuh</button><button data-weight="ph-duotone">Dua nada</button>
</div>
<div id="pratinjau"><i id="ikon" class="ph ph-heart" aria-hidden="true"></i><p id="status" role="status">Ikon hati, gaya biasa</p></div>
<script>
const tombol = document.querySelectorAll("[data-weight]");
for (const pilihan of tombol) {
  if (!pilihan.hasAttribute("aria-pressed")) pilihan.setAttribute("aria-pressed", false);
  pilihan.onclick = () => {
    document.querySelector("#ikon").className = pilihan.dataset.weight + " ph-heart";
    document.querySelector("#status").textContent = "Ikon hati, gaya " + pilihan.textContent.toLowerCase();
    for (const opsi of tombol) opsi.setAttribute("aria-pressed", opsi === pilihan);
  };
}
<\/script>
</body>
</html>`
  },
  "Three.js": {
    cocok: "Three.js paling pas untuk menampilkan model dan adegan 3D interaktif langsung di browser.",
    kurang: "Pilih CSS atau SVG kalau tampilannya datar dan tidak membutuhkan kamera atau pencahayaan 3D.",
    contoh: ["Pratinjau produk dari berbagai sisi", "Model bangunan yang bisa diputar", "Peta ruang pamer tiga dimensi"],
    kode: `const adegan = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(45, lebar / tinggi, 0.1, 100);
const kubus = new THREE.Mesh(
  new THREE.BoxGeometry(),
  new THREE.MeshNormalMaterial()
);
kamera.position.z = 4;
adegan.add(kubus);
perender.render(adegan, kamera);`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Putar kubus 3D</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#panggung{height:195px;border-radius:12px;background:#e2f2ec;overflow:hidden}
canvas{display:block}
</style>
</head>
<body>
<h1>Putar kubus 3D</h1>
<div id="panggung"></div>
<div class="controls"><button id="putar">Putar kubus</button></div>
<script type="module">
import * as THREE from "https://esm.sh/three@0.188.0";
const panggung = document.querySelector("#panggung");
const adegan = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(42, 1, 0.1, 30);
kamera.position.z = 4;
const kubus = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.MeshStandardMaterial({color: 0x0f6b5c, roughness: 0.45}));
kubus.rotation.set(0.45, 0.55, 0);
adegan.add(kubus, new THREE.HemisphereLight(0xffffff, 0x526865, 1.7));
const lampu = new THREE.DirectionalLight(0xffffff, 2.4);
lampu.position.set(3, 4, 5);
adegan.add(lampu);
const perender = new THREE.WebGLRenderer({antialias: true, alpha: true});
perender.setPixelRatio(Math.min(devicePixelRatio, 2));
perender.domElement.setAttribute("aria-label", "Kubus hijau tiga dimensi");
perender.domElement.setAttribute("role", "img");
panggung.append(perender.domElement);
function gambar() {
  kamera.aspect = panggung.clientWidth / panggung.clientHeight;
  kamera.updateProjectionMatrix();
  perender.setSize(panggung.clientWidth, panggung.clientHeight);
  perender.render(adegan, kamera);
}
new ResizeObserver(gambar).observe(panggung);
document.querySelector("#putar").onclick = () => {
  kubus.rotation.y += Math.PI / 5;
  kubus.rotation.x += 0.12;
  gambar();
};
gambar();
<\/script>
</body>
</html>`
  },
  "React Three Fiber": {
    cocok: "React Three Fiber paling pas untuk membuat adegan Three.js yang mengikuti state dan susunan komponen React.",
    kurang: "Pilih Three.js langsung kalau aplikasi tidak menggunakan React dan hanya perlu satu adegan mandiri.",
    contoh: ["Konfigurator warna sepatu", "Kartu produk dengan model 3D", "Peta ruangan yang menyorot pilihan"],
    kode: `import { createElement as h } from 'react';
import { Canvas } from '@react-three/fiber';

export function Pratinjau({ warna }) {
  return h(Canvas, { frameloop: 'demand' },
    h('mesh', null,
      h('boxGeometry'),
      h('meshBasicMaterial', { color: warna })
    )
  );
}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ganti bahan objek 3D</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.panggung{height:195px;overflow:hidden;background:#e2f2ec;border-radius:12px}
</style>
</head>
<body>
<h1>Ganti bahan objek 3D</h1>
<div id="root"></div>
<script type="module">
import React from "https://esm.sh/react@19.3.1";
import { createRoot } from "https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1,react-dom@19.3.1";
const h = React.createElement;
import { Canvas } from "https://esm.sh/@react-three/fiber@9.8.2?deps=react@19.3.1,react-dom@19.3.1,three@0.188.0";
function Benda({warna}) {
  return h("mesh", {rotation: [0.42, 0.55, 0]},
    h("boxGeometry", {args: [1.4, 1.4, 1.4]}),
    h("meshStandardMaterial", {color: warna})
  );
}
function Pratinjau() {
  const [warna, ubah] = React.useState("#0f6b5c");
  return h(React.Fragment, null,
    h("div", {className: "panggung", role: "img", "aria-label": warna === "#0f6b5c" ? "Kubus hijau" : "Kubus jingga"},
      h(Canvas, {frameloop: "demand", camera: {position: [0, 0, 4], fov: 45}},
        h("ambientLight", {intensity: 1.35}),
        h("directionalLight", {position: [2, 3, 4], intensity: 2.3}),
        h(Benda, {warna})
      )
    ),
    h("div", {className: "controls"},
      h("button", {"aria-pressed": warna === "#0f6b5c", onClick: () => ubah("#0f6b5c")}, "Hijau"),
      h("button", {"aria-pressed": warna === "#b45522", onClick: () => ubah("#b45522")}, "Jingga")
    )
  );
}
createRoot(document.querySelector("#root")).render(h(Pratinjau));
<\/script>
</body>
</html>`
  },
  "Chart.js": {
    cocok: "Chart.js paling pas untuk membuat grafik batang, garis, atau donat dari data laporan.",
    kurang: "Pilih D3 kalau visualisasi memerlukan bentuk atau interaksi yang tidak mengikuti grafik standar.",
    contoh: ["Grafik penjualan mingguan", "Garis jumlah kunjungan harian", "Donat pembagian pengeluaran"],
    kode: `import Chart from 'chart.js/auto';

const grafik = new Chart(document.querySelector('#penjualan'), {
  type: 'bar',
  data: {
    labels: ['Sen', 'Sel', 'Rab'],
    datasets: [{ label: 'Pesanan', data: [12, 18, 15] }]
  }
});`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pesanan per hari</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#wadah{height:195px;padding:6px;background:white;border-radius:12px}
</style>
</head>
<body>
<h1>Pesanan per hari</h1>
<div class="controls"><button data-minggu="0" aria-pressed="true">Pekan ini</button><button data-minggu="1" aria-pressed="false">Pekan lalu</button></div>
<div id="wadah"><canvas id="grafik" role="img" aria-label="Grafik pesanan pekan ini"></canvas></div>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.3/dist/chart.umd.min.js"><\/script>
<script>
const ringkasan = [[12, 18, 15, 22, 19], [8, 14, 11, 17, 15]];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const kanvas = document.querySelector("#grafik");
const grafik = new Chart(kanvas, {
  type: "bar",
  data: {labels: ["Sen", "Sel", "Rab", "Kam", "Jum"], datasets: [
    {label: "Pesanan", data: ringkasan[0], backgroundColor: "#0f6b5c", borderRadius: 5}
  ]},
  options: {maintainAspectRatio: false, animation: motion.matches ? false : {duration: 300},
    plugins: {legend: {display: false}}, scales: {y: {beginAtZero: true, suggestedMax: 25}}}
});
motion.addEventListener("change", () => {
  grafik.options.animation = motion.matches ? false : {duration: 300};
  grafik.update("none");
});
const tombol = document.querySelectorAll("[data-minggu]");
for (const pilihan of tombol) pilihan.onclick = () => {
  grafik.data.datasets[0].data = ringkasan[pilihan.dataset.minggu];
  kanvas.setAttribute("aria-label", "Grafik pesanan " + pilihan.textContent.toLowerCase());
  for (const opsi of tombol) opsi.setAttribute("aria-pressed", opsi === pilihan);
  grafik.update();
};
<\/script>
</body>
</html>`
  },
  "D3": {
    cocok: "D3 paling pas untuk visualisasi yang posisi, bentuk, dan interaksinya perlu mengikuti data secara langsung.",
    kurang: "Pilih Chart.js kalau jenis grafik standar sudah cukup dan waktu pengembangannya terbatas.",
    contoh: ["Peta dengan warna sesuai kepadatan", "Diagram aliran pengguna", "Peringkat produk yang bisa diurutkan"],
    kode: `const skala = d3.scaleLinear()
  .domain([0, d3.max(data, d => d.jumlah)])
  .range([0, 280]);

d3.select('svg').selectAll('rect')
  .data(data, d => d.nama)
  .join('rect')
  .attr('y', (d, i) => i * 32)
  .attr('height', 24)
  .attr('width', d => skala(d.jumlah));`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Urutkan hasil panen</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:14px;background:#f6faf8;color:#16332e;font:15px/1.4 system-ui,sans-serif}
h1{font-size:19px;margin:0 0 10px}
button{min-height:40px;padding:6px 12px;border:1px solid #0f6b5c;border-radius:8px;background:#fff;color:#0f6b5c;font:inherit;cursor:pointer}
button:focus-visible{outline:2px solid #0f6b5c;outline-offset:2px}
[aria-pressed="true"]{background:#0f6b5c;color:#fff}
.controls{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
svg{display:block;width:100%;max-width:480px;height:174px;background:white;border-radius:12px}
svg text{font:14px system-ui,sans-serif;fill:#16332e}
</style>
</head>
<body>
<h1>Urutkan hasil panen</h1>
<div class="controls"><button id="nama" aria-pressed="true">Nama</button><button id="jumlah" aria-pressed="false">Jumlah</button></div>
<svg viewBox="0 0 320 168" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Hasil panen per buah"></svg>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.2/dist/d3.min.js"><\/script>
<script>
const data = [{nama:"Apel", jumlah:18}, {nama:"Jeruk", jumlah:28}, {nama:"Mangga", jumlah:12}, {nama:"Pisang", jumlah:23}];
const svg = d3.select("svg");
const skala = d3.scaleLinear().domain([0, d3.max(data, d => d.jumlah)]).range([0, 188]);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
function gambar(bandingkan) {
  const baris = svg.selectAll("g").data([...data].sort(bandingkan), d => d.nama)
    .join(masuk => {
      const grup = masuk.append("g");
      grup.append("rect").attr("x", 71).attr("y", 3).attr("height", 26).attr("rx", 5).attr("fill", "#0f6b5c");
      grup.append("text").attr("x", 4).attr("y", 21).text(d => d.nama);
      grup.append("text").attr("x", d => 79 + skala(d.jumlah)).attr("y", 21).text(d => d.jumlah);
      return grup;
    });
  baris.select("rect").attr("width", d => skala(d.jumlah));
  const posisi = (d, i) => "translate(0," + (i * 40 + 5) + ")";
  baris.interrupt();
  if (motion.matches || !baris.attr("transform")) baris.attr("transform", posisi);
  else baris.transition().duration(280).attrTween("transform", function(d, i) {
    return d3.interpolateString(this.getAttribute("transform") || posisi(d, i), posisi(d, i));
  });
  svg.attr("aria-label", "Hasil panen: " + baris.data().map(d => d.nama + " " + d.jumlah).join(", "));
}
const nama = document.querySelector("#nama");
const jumlah = document.querySelector("#jumlah");
const menurutNama = (a, b) => d3.ascending(a.nama, b.nama);
const menurutJumlah = (a, b) => d3.descending(a.jumlah, b.jumlah);
function urutkan(pakaiNama) {
  nama.setAttribute("aria-pressed", pakaiNama);
  jumlah.setAttribute("aria-pressed", !pakaiNama);
  gambar(pakaiNama ? menurutNama : menurutJumlah);
}
nama.onclick = () => urutkan(true);
jumlah.onclick = () => urutkan(false);
motion.addEventListener("change", () => urutkan(nama.getAttribute("aria-pressed") === "true"));
urutkan(true);
<\/script>
</body>
</html>`
  }
});
