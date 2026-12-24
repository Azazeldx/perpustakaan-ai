const $ = (id) => document.getElementById(id);
const RUMPUN = { "Bikin aplikasi": "merah", "Desain dan game": "merah-muda", "Data dan AI": "biru-muda", "Sistem dan kualitas": "kuning" };
const KAIN = { merah: "#d9432f", "merah-muda": "#f2a7b5", "biru-muda": "#6fb7d6", kuning: "#e5b93c" };
const ARTI_TAHAP = ["Fondasi yang menopang semuanya", "Alat utama yang dipakai tiap hari", "Mulai mengerjakan hal sungguhan", "Naik kelas dan lebih mandiri", "Siap dilihat orang lain"];
const IKON = {
  frontend: "M3 5h18v14H3zM3 9h18M9 12l-2 2 2 2M15 12l2 2-2 2",
  backend: "M5 6c0-2 14-2 14 0v12c0 2-14 2-14 0zM5 6c0 2 14 2 14 0M5 12c0 2 14 2 14 0",
  fullstack: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  mobile: "M7 2h10v20H7zM11 18h2",
  uiux: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  game: "M7 7h10a5 5 0 0 1 0 10c-2 0-3-2-5-2s-3 2-5 2A5 5 0 0 1 7 7zM8 10v4M6 12h4M16 11h.01M17.5 13h.01",
  "data-analyst": "M5 20v-8M11 20V5M17 20v-6M21 20H3",
  "data-scientist": "M3 3v18h18M7 16l4-5 3 3 5-8",
  "ai-engineer": "M8 8h8v8H8zM10 8V3M14 8V3M10 21v-5M14 21v-5M8 10H3M8 14H3M21 10h-5M21 14h-5",
  devops: "M7 8a4 4 0 1 0 0 8c4 0 6-8 10-8a4 4 0 1 1 0 8c-4 0-6-8-10-8z",
  keamanan: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4",
  qa: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15 15l6 6M7 10l2 2 4-4",
};
const SUSUNAN = {
  lebar: {
    ukuran: [1000, 760], tengah: 500, dahan: [15, 4], gumpal: 92,
    batang: "M440 742C474 640 472 420 485 236L515 236C528 420 526 640 560 742Z",
    buku: [500, 742, 1],
    titik: {
      uiux: [262, 88, 330], game: [424, 44, 262], "data-analyst": [576, 44, 262], "data-scientist": [738, 88, 330],
      frontend: [92, 214, 455], fullstack: [272, 262, 440], devops: [728, 262, 440], "ai-engineer": [908, 214, 455],
      backend: [122, 418, 612], mobile: [314, 452, 625], qa: [686, 452, 625], keamanan: [878, 418, 612],
    },
  },
  sempit: {
    ukuran: [390, 1240], tengah: 195, dahan: [10, 3], gumpal: 62,
    batang: "M163 1216C184 1000 186 400 190 40L200 40C204 400 206 1000 227 1216Z",
    buku: [195, 1216, 0.62],
    titik: {
      uiux: [82, 40, 150], "data-analyst": [308, 96, 210], game: [82, 216, 330], "data-scientist": [308, 272, 390],
      frontend: [82, 396, 510], "ai-engineer": [308, 452, 570], backend: [82, 580, 690], devops: [308, 636, 750],
      fullstack: [82, 764, 875], keamanan: [308, 820, 935], mobile: [82, 948, 1060], qa: [308, 1004, 1115],
    },
  },
};

const kurangi = matchMedia("(prefers-reduced-motion: reduce)");
const sempit = matchMedia("(max-width: 759px)");
let diam = false;
const tenang = () => diam || kurangi.matches;

function el(tag, props = {}, ...anak) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...anak);
  return e;
}
function svg(tag, atribut = {}, ...anak) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(atribut)) e.setAttribute(k, v);
  e.append(...anak);
  return e;
}
const ikon = (id) => svg("svg", { viewBox: "0 0 24 24", class: "ikon", "aria-hidden": "true" }, svg("path", { d: IKON[id] }));
const acak = (benih) => {
  const x = Math.sin(benih * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const jepit = (n, a, b) => Math.min(b, Math.max(a, n));

const urutan = Object.fromEntries(Object.entries(KARIR).map(([id, k]) => [id, k.jalur.flat()]));
let catatan = bacaCatatan();

function bacaCatatan() {
  const hasil = {};
  try {
    const data = JSON.parse(localStorage.getItem("karir"));
    for (const [id, s] of Object.entries(SKILL)) {
      const isi = data?.[id];
      if (Array.isArray(isi)) hasil[id] = [...new Set(isi)].filter((i) => Number.isInteger(i) && i >= 0 && i < s.poin.length);
    }
  } catch {}
  return hasil;
}
function simpan() {
  try { localStorage.setItem("karir", JSON.stringify(catatan)); } catch {}
}
const centang = (id) => catatan[id]?.length ?? 0;
const selesai = (id) => centang(id) === SKILL[id].poin.length;
function persen(karir) {
  let ada = 0;
  let total = 0;
  for (const id of urutan[karir]) {
    ada += centang(id);
    total += SKILL[id].poin.length;
  }
  return Math.floor(100 * ada / total);
}

const terbang = new Set();
function tebar(x, y, jumlah, warna, { jauh = 120, jatuh = 180, lama = 1500, bentuk = "daun" } = {}) {
  if (tenang()) return;
  const induk = document.querySelector("dialog[open]") ?? document.body;
  for (let i = 0; i < jumlah && terbang.size < 60; i++) {
    const e = el("i", { className: `serpih ${bentuk}` });
    e.style.cssText = `left:${x}px;top:${y}px;background:${warna[i % warna.length]}`;
    induk.append(e);
    terbang.add(e);
    const arah = Math.random() * Math.PI * 2;
    const jarak = jauh * (0.35 + Math.random() * 0.65);
    const dx = Math.cos(arah) * jarak;
    const dy = Math.sin(arah) * jarak * 0.7;
    const putar = (Math.random() - 0.5) * 720;
    const buang = () => { e.remove(); terbang.delete(e); };
    e.animate([
      { translate: "0 0", rotate: "0deg", scale: 0.3, opacity: 1 },
      { translate: `${dx}px ${dy}px`, rotate: `${putar / 2}deg`, scale: 1, opacity: 1, offset: 0.35, easing: "ease-in" },
      { translate: `${dx * 1.35}px ${dy + jatuh}px`, rotate: `${putar}deg`, scale: 0.8, opacity: 0 },
    ], { duration: lama * (0.7 + Math.random() * 0.6), easing: "cubic-bezier(.15,.8,.3,1)" }).finished.then(buang, buang);
  }
}
function pusat(e) {
  const r = e.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
}

let dahan = [];
let hasilKuis = "";
let sudahTumbuh = false;
let skala = 1;

function lengkung([ax, ay, dasar], cx) {
  const jarak = ax - cx;
  const p = [[cx, dasar], [cx + jarak * 0.28, dasar - 24], [ax - jarak * 0.3, ay - 34], [ax, ay]];
  return (t) => {
    const u = 1 - t;
    const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((s) => b.reduce((n, k, i) => n + k * p[i][s], 0));
  };
}
function normal(titik, t) {
  const [x1, y1] = titik(Math.max(0, t - 0.02));
  const [x2, y2] = titik(Math.min(1, t + 0.02));
  const panjang = Math.hypot(x2 - x1, y2 - y1) || 1;
  return [-(y2 - y1) / panjang, (x2 - x1) / panjang];
}
function runcing(titik, [awal, akhir]) {
  const atas = [];
  const bawah = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const [x, y] = titik(t);
    const [nx, ny] = normal(titik, t);
    const w = awal + (akhir - awal) * t;
    atas.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`);
    bawah.unshift(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
  }
  return `M${atas.concat(bawah).join("L")}Z`;
}

function gambarPohon() {
  const s = sempit.matches ? SUSUNAN.sempit : SUSUNAN.lebar;
  const [lebar, tinggi] = s.ukuran;
  const kebun = document.querySelector(".kebun");
  kebun.style.aspectRatio = `${lebar} / ${tinggi}`;
  const kecil = lebar < 500 ? 0.72 : 1;
  const rimbun = svg("g", { class: "rimbun" });
  const lapis = svg("g");
  const daftarBuah = [];
  dahan = Object.entries(s.titik).map(([id, posisi], n) => {
    const titik = lengkung(posisi, s.tengah);
    const maju = persen(id) / 100;
    for (const [t, besar] of [[0.62, 0.86], [0.95, 1]]) {
      const [x, y] = titik(t);
      const c = svg("circle", { cx: x, cy: y - 6, r: s.gumpal * besar * (0.88 + acak(n + t) * 0.24), fill: n % 2 ? "#0f5a4e" : "#0e5045" });
      c.style.setProperty("--n", n);
      rimbun.append(c);
    }
    const isi = svg("g", { class: "isi-dahan" }, svg("path", { d: runcing(titik, s.dahan), fill: "#aa771e" }));
    isi.style.transformOrigin = `${s.tengah}px ${posisi[2]}px`;
    isi.style.setProperty("--n", n);
    const tambahan = Math.ceil(24 * maju);
    for (let i = 0; i < 16 + tambahan; i++) {
      const baru = i >= 16;
      const benih = n * 41 + i;
      const t = 0.24 + acak(benih) * 0.74;
      const [x, y] = titik(t);
      const [nx, ny] = normal(titik, t);
      const sisi = acak(benih + 0.5) > 0.5 ? 1 : -1;
      const jauh = (5 + acak(benih + 0.2) * 12) * kecil * sisi;
      const sudut = Math.atan2(ny * sisi, nx * sisi) * 180 / Math.PI + (acak(benih + 0.7) - 0.5) * 70;
      const daun = svg("path", { d: "M0 0C7-11 21-12 31 0C21 12 7 11 0 0Z", fill: baru ? "#a9dccf" : ["#17806d", "#2a9480", "#12705f"][i % 3], class: "daun" });
      daun.style.setProperty("--jeda", `${(-acak(benih + 0.9) * 4).toFixed(2)}s`);
      daun.style.setProperty("--n", n + i * 0.4);
      isi.append(svg("g", { transform: `translate(${(x + nx * jauh).toFixed(1)} ${(y + ny * jauh).toFixed(1)}) rotate(${sudut.toFixed(0)}) scale(${(kecil * (0.75 + acak(benih + 0.3) * 0.5)).toFixed(2)})` }, daun));
    }
    const grup = svg("g", {}, isi);
    lapis.append(grup);

    const k = KARIR[id];
    const angka = persen(id);
    const cincin = svg("svg", { viewBox: "0 0 100 100", class: "cincin", "aria-hidden": "true" },
      svg("circle", { cx: 50, cy: 50, r: 46, pathLength: 100, "stroke-dasharray": `${angka} 100` }));
    const bulat = el("span", { className: "bulat" }, ikon(id), ...(angka ? [cincin] : []));
    const tautan = el("a", { href: `#${id}`, className: `buah kain-${RUMPUN[k.rumpun]}` },
      el("span", { className: "tangkai" }), bulat,
      el("span", { className: "nama-buah", textContent: k.nama }),
      ...(angka ? [el("span", { className: "angka-buah", textContent: `${angka}%` })] : []),
      ...(id === hasilKuis ? [el("span", { className: "cocok-buah", textContent: "Cocok buatmu" })] : []));
    const li = el("li", {}, tautan);
    li.style.left = `${100 * posisi[0] / lebar}%`;
    li.style.top = `${100 * posisi[1] / tinggi}%`;
    li.style.setProperty("--n", n);
    daftarBuah.push([id, li]);
    const d = { id, posisi, grup, li, tautan, bulat, sudut: 0, laju: 0, ayun: 0, lajuAyun: 0, fase: n * 1.7 };
    const tunjuk = () => {
      tampilkanInfo(id);
      d.lajuAyun += tenang() ? 0 : 3.2 * (n % 2 ? 1 : -1);
      d.laju += tenang() ? 0 : 0.35;
      tebar(...pusat(bulat), 5, ["#2a9480", "#a9dccf", "#17806d"], { jauh: 60, jatuh: 220, lama: 2200 });
      hidupkan();
    };
    tautan.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") tunjuk(); });
    tautan.addEventListener("focus", () => { if (tautan.matches(":focus-visible")) tunjuk(); });
    return d;
  });
  const [bx, by, bs] = s.buku;
  const buku = svg("g", { transform: `translate(${bx} ${by}) scale(${bs})` },
    svg("path", { d: "M-190 18L-178-22L0-6L178-22L190 18Z", fill: "#912d21" }),
    svg("path", { d: "M0 8C-50-26-120-30-172-18L-180 8C-120-2-50 0 0 14Z", fill: "#f6faf8" }),
    svg("path", { d: "M0 8C50-26 120-30 172-18L180 8C120-2 50 0 0 14Z", fill: "#e3ebe6" }));
  const batang = svg("path", { d: s.batang, fill: "#aa771e", class: "batang" });
  const gambar = svg("svg", { viewBox: `0 0 ${lebar} ${tinggi}`, "aria-hidden": "true" }, rimbun, batang, lapis, buku);
  $("gambar-pohon").replaceChildren(gambar);
  const peringkat = Object.keys(KARIR);
  $("buah").replaceChildren(...daftarBuah.sort((a, b) => peringkat.indexOf(a[0]) - peringkat.indexOf(b[0])).map(([, li]) => li));
  skala = kebun.clientWidth / lebar;
  $("pohon").classList.toggle("tumbuh", !sudahTumbuh && !tenang());
  sudahTumbuh = true;
}

function tampilkanInfo(id) {
  const k = KARIR[id];
  const info = $("info");
  if (info.dataset.id === id) return;
  info.dataset.id = id;
  info.replaceChildren(
    el("h2", { textContent: k.nama }),
    el("p", { textContent: k.ringkas }),
    el("a", { href: `#${id}`, textContent: `Lihat ${urutan[id].length} hal yang dipelajari` }));
  if (!tenang()) info.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 260, easing: "ease-out" });
}

let berjalan = 0;
let sebelumnya = 0;
function hidupkan() {
  if (!berjalan && !$("pohon").hidden && !tenang()) {
    sebelumnya = performance.now();
    berjalan = requestAnimationFrame(angin);
  }
}
function angin(waktu) {
  berjalan = 0;
  if ($("pohon").hidden || tenang()) return;
  const langkah = Math.min(2.5, (waktu - sebelumnya) / 16.7);
  sebelumnya = waktu;
  for (const d of dahan) {
    const tiup = Math.sin(waktu / 1500 + d.fase) * 0.7 + Math.sin(waktu / 3700 + d.fase * 0.4) * 0.6;
    d.laju = (d.laju + (tiup - d.sudut) * 0.012 * langkah) * 0.94 ** langkah;
    d.sudut = jepit(d.sudut + d.laju * langkah, -9, 9);
    d.lajuAyun = (d.lajuAyun - (d.ayun * 0.022 + d.laju * 0.55) * langkah) * 0.965 ** langkah;
    d.ayun = jepit(d.ayun + d.lajuAyun * langkah, -38, 38);
    pasang(d);
  }
  berjalan = requestAnimationFrame(angin);
}
function pasang(d) {
  const s = sempit.matches ? SUSUNAN.sempit : SUSUNAN.lebar;
  const [ax, ay, dasar] = d.posisi;
  const r = d.sudut * Math.PI / 180;
  const x = ax - s.tengah;
  const y = ay - dasar;
  d.grup.setAttribute("transform", `rotate(${d.sudut.toFixed(3)} ${s.tengah} ${dasar})`);
  const dx = (x * Math.cos(r) - y * Math.sin(r) - x) * skala;
  const dy = (x * Math.sin(r) + y * Math.cos(r) - y) * skala;
  d.tautan.style.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) rotate(${d.ayun.toFixed(2)}deg)`;
}
function tenangkanPohon() {
  for (const d of dahan) {
    Object.assign(d, { sudut: 0, laju: 0, ayun: 0, lajuAyun: 0 });
    pasang(d);
  }
}

document.querySelector(".kebun").addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || tenang()) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / skala;
  const y = (e.clientY - r.top) / skala;
  for (const d of dahan) {
    const dekat = 1 - Math.hypot(d.posisi[0] - x, d.posisi[1] + 40 - y) / 230;
    if (dekat > 0) {
      const dorong = jepit(e.movementX, -30, 30) * dekat;
      d.laju += dorong * 0.004;
      d.lajuAyun -= dorong * 0.035;
    }
  }
});
$("guncang").onclick = (e) => {
  if (tenang()) return;
  for (const d of dahan) {
    const arah = Math.random() > 0.5 ? 1 : -1;
    d.laju += arah * (0.5 + Math.random() * 0.4);
    d.lajuAyun += arah * (3 + Math.random() * 3);
    if (d.li.getBoundingClientRect().top < innerHeight) tebar(...pusat(d.bulat), 4, ["#2a9480", "#a9dccf", KAIN[RUMPUN[KARIR[d.id].rumpun]]], { jauh: 90, jatuh: 320, lama: 2400 });
  }
  hidupkan();
};

function bunga(id, warna) {
  const { poin } = SKILL[id];
  const g = svg("svg", { viewBox: "-50 -50 100 100", class: "bunga", "aria-hidden": "true" });
  g.style.setProperty("--warna", warna);
  poin.forEach((_, i) => {
    const kelopak = svg("ellipse", { cx: 0, cy: -27, rx: 90 / (poin.length + 1.2), ry: 21, class: "kelopak" });
    kelopak.dataset.buka = Boolean(catatan[id]?.includes(i));
    g.append(svg("g", { transform: `rotate(${i * 360 / poin.length})` }, kelopak));
  });
  g.append(svg("circle", { r: 11, class: "putik" }));
  return g;
}
function segarkanBunga(g, id) {
  g.querySelectorAll(".kelopak").forEach((k, i) => { k.dataset.buka = Boolean(catatan[id]?.includes(i)); });
}

let aktif = "";
let sulur = null;

function gambarJalur(id) {
  const k = KARIR[id];
  const kain = RUMPUN[k.rumpun];
  const warna = KAIN[kain];
  let urut = 0;
  const tombol = {};
  const tahap = k.jalur.map((daftar, i) => {
    const bagian = el("section", { className: "tahap" }, el("div", { className: "nama-tahap" },
      el("h2", { textContent: TAHAP[i] }), el("p", { textContent: ARTI_TAHAP[i] })));
    bagian.classList.toggle("balik", i % 2 === 1);
    for (const s of daftar) {
      const b = el("button", { type: "button", className: "kuncup", onclick: () => bukaSkill(s) },
        bunga(s, warna), el("span", { className: "kuncup-teks" }, el("strong", { textContent: SKILL[s].nama }), el("span", { className: "keadaan" })));
      b.style.setProperty("--urut", urut++);
      tombol[s] = b;
      bagian.append(b);
    }
    return bagian;
  });
  const jalan = svg("g", { class: "jalan" });
  const bayang = svg("path", { class: "sulur-bayang" });
  const garis = svg("svg", { class: "sulur-gambar", "aria-hidden": "true" }, bayang);
  const garisIsi = svg("svg", { class: "sulur-gambar sulur-isi", "aria-hidden": "true" }, jalan);
  const kumbang = el("div", { className: "kumbang", ariaHidden: "true" });
  kumbang.append(svg("svg", { viewBox: "-20 -24 40 48", width: 40, height: 48 },
    svg("path", { d: "M-15-4l-5-4M-15 4h-5M-14 11l-5 5M15-4l5-4M15 4h5M14 11l5 5", class: "kaki-kumbang" }),
    svg("circle", { cy: 14, r: 7, fill: "#14211e" }),
    svg("ellipse", { rx: 15, ry: 17, cy: -2, fill: "#d9432f" }),
    svg("path", { d: "M0-19V15", stroke: "#14211e", "stroke-width": 2 }),
    svg("circle", { cx: -7, cy: -8, r: 3, fill: "#14211e" }), svg("circle", { cx: 7, cy: -8, r: 3, fill: "#14211e" }),
    svg("circle", { cx: -7, cy: 4, r: 3, fill: "#14211e" }), svg("circle", { cx: 7, cy: 4, r: 3, fill: "#14211e" })));
  const wadah = el("div", { className: "sulur" }, garis, garisIsi, kumbang, ...tahap);
  const angka = el("strong", { className: "persen", textContent: `${persen(id)}%` });
  const bulat = el("span", { className: "kepala-bulat" }, ikon(id));
  const kepala = el("header", { className: `kepala-karir kain-${kain}` },
    el("div", { className: "kepala-atas" }, bulat,
      el("div", {}, el("h1", { id: "nama-karir", tabIndex: -1, textContent: k.nama }), el("p", { className: "ringkas-karir", textContent: k.ringkas })),
      el("p", { className: "kotak-persen" }, angka, el("span", { textContent: "sudah kamu kuasai" }))),
    el("div", { className: "kepala-bawah" },
      el("div", {}, el("h2", { textContent: "Sehari-hari" }), el("p", { textContent: k.harian })),
      el("div", {}, el("h2", { textContent: "Cocok kalau" }), el("p", { textContent: k.cocok }))));
  const tamat = el("p", { className: "tamat", textContent: "Kamu sudah melewati seluruh jalur ini. Sekarang tunjukkan lewat portofolio." });
  const lain = Object.keys(KARIR).filter((x) => x !== id)
    .map((x) => ({ x, sama: urutan[x].filter((s) => tombol[s]).length }))
    .sort((a, b) => b.sama - a.sama || persen(b.x) - persen(a.x)).slice(0, 3);
  const dekat = el("section", { className: "dekat" }, el("h2", { textContent: "Jalur yang paling dekat" }),
    el("ul", {}, ...lain.map(({ x, sama }) => el("li", {}, el("a", { href: `#${x}`, className: `kain-${RUMPUN[KARIR[x].rumpun]}` },
      el("span", { className: "bulat" }, ikon(x)), el("strong", { textContent: KARIR[x].nama }), el("span", { textContent: `${sama} skill sama` }))))));
  $("jalur").replaceChildren(kepala, wadah, tamat, dekat);
  sulur = { id, warna, wadah, bayang, jalan, isi: garisIsi, kumbang, tombol, angka, tamat, bulat, nilai: persen(id), kini: 0, arah: 1, tinggi: 0, frame: 0 };
  segarkanJalur();
}

function segarkanJalur() {
  const berikut = urutan[sulur.id].find((s) => !selesai(s));
  const mulai = urutan[sulur.id].some((s) => centang(s));
  for (const [s, b] of Object.entries(sulur.tombol)) {
    const n = centang(s);
    const total = SKILL[s].poin.length;
    b.dataset.keadaan = n === total ? "selesai" : n ? "sedang" : "belum";
    b.classList.toggle("berikut", s === berikut);
    b.querySelector(".keadaan").textContent = n === total ? "Sudah dikuasai" : s === berikut ? (mulai ? "Lanjut di sini" : "Mulai dari sini") + (n ? `, ${n} dari ${total}` : "") : n ? `${n} dari ${total}` : `${total} hal`;
    segarkanBunga(b.querySelector(".bunga"), s);
  }
  sulur.tamat.hidden = Boolean(berikut);
}

function hitungNaik(e, dari, ke) {
  if (tenang() || dari === ke) { e.textContent = `${ke}%`; return; }
  const mulai = performance.now();
  const jalan = (t) => {
    const p = Math.min(1, (t - mulai) / 700);
    e.textContent = `${Math.round(dari + (ke - dari) * (1 - (1 - p) ** 3))}%`;
    if (p < 1 && e.isConnected) requestAnimationFrame(jalan);
  };
  requestAnimationFrame(jalan);
}

const liuk = (y) => sulur.tengah + sulur.ayun * Math.sin(y / 150);
function ukurJalur() {
  if (!sulur || $("jalur").hidden) return;
  const { wadah, tombol, bayang, jalan } = sulur;
  const kecil = sempit.matches;
  sulur.tinggi = wadah.offsetHeight;
  sulur.tengah = kecil ? 30 : wadah.offsetWidth / 2;
  sulur.ayun = kecil ? 7 : 26;
  const akhir = sulur.tinggi - 30;
  let d = `M${liuk(0).toFixed(1)} 0`;
  for (let y = 10; y <= akhir; y += 10) d += `L${liuk(y).toFixed(1)} ${y}`;
  bayang.setAttribute("d", d);
  const cabang = Object.values(tombol).map((b) => {
    const y = b.offsetTop + b.offsetHeight / 2;
    const kanan = b.offsetLeft > sulur.tengah;
    const x = kanan ? b.offsetLeft + 8 : b.offsetLeft + b.offsetWidth - 8;
    const y0 = Math.max(0, y - (kecil ? 26 : 58));
    const x0 = liuk(y0);
    b.dataset.y = y0;
    const ranting = svg("path", { d: `M${x0} ${y0}Q${(x0 + x) / 2} ${y0} ${x} ${y}`, class: "ranting", pathLength: 1 });
    ranting.classList.toggle("mekar", b.classList.contains("mekar"));
    b.ranting = ranting;
    return ranting;
  });
  jalan.replaceChildren(svg("path", { d, class: "sulur-utama" }), ...cabang);
  gerakJalur();
}
function tujuan() {
  const r = sulur.wadah.getBoundingClientRect();
  const mentok = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  return mentok ? sulur.tinggi : jepit(innerHeight * 0.66 - r.top, 0, sulur.tinggi);
}
function gerakJalur() {
  if (sulur && !sulur.frame && !$("jalur").hidden) sulur.frame = requestAnimationFrame(langkahJalur);
}
function langkahJalur() {
  if (!sulur) return;
  sulur.frame = 0;
  const ke = tenang() ? sulur.tinggi : tujuan();
  const beda = ke - sulur.kini;
  if (Math.abs(beda) > 1.5) sulur.arah = Math.sign(beda);
  sulur.kini = tenang() || Math.abs(beda) < 0.6 ? ke : sulur.kini + beda * 0.14;
  const y = sulur.kini;
  sulur.isi.style.clipPath = `inset(0 0 ${Math.max(0, sulur.tinggi - y).toFixed(1)}px 0)`;
  const yk = jepit(y, 0, sulur.tinggi - 34);
  const miring = -Math.atan(sulur.ayun / 150 * Math.cos(yk / 150)) * 180 / Math.PI + (sulur.arah < 0 ? 180 : 0);
  sulur.kumbang.style.transform = `translate(${(liuk(yk) - 20).toFixed(1)}px,${(yk - 24).toFixed(1)}px) rotate(${miring.toFixed(1)}deg)`;
  for (const b of Object.values(sulur.tombol)) {
    if (!b.classList.contains("mekar") && y >= Number(b.dataset.y)) mekarkan(b);
  }
  if (sulur.kini !== ke) gerakJalur();
}
function mekarkan(b) {
  b.classList.add("mekar");
  b.ranting?.classList.add("mekar");
}
$("jalur").addEventListener("focusin", (e) => { if (e.target.classList.contains("kuncup")) mekarkan(e.target); });

const laci = $("skill");
let skillBuka = "";
function bukaSkill(id, arah = 0) {
  skillBuka = id;
  const s = SKILL[id];
  const daftar = urutan[sulur.id];
  const di = daftar.indexOf(id);
  const besar = bunga(id, sulur.warna);
  const poin = s.poin.map((teks, i) => {
    const kotak = el("input", { type: "checkbox", checked: Boolean(catatan[id]?.includes(i)) });
    kotak.onchange = () => ubahPoin(id, i, kotak, besar);
    return el("li", {}, el("label", {}, kotak, el("span", { textContent: teks })));
  });
  const juga = Object.keys(KARIR).filter((k) => k !== sulur.id && urutan[k].includes(id));
  const geser = (n, teks) => el("button", { type: "button", textContent: teks, disabled: !daftar[di + n], onclick: () => bukaSkill(daftar[di + n], n) });
  const isi = el("div", { className: "laci-isi" },
    el("div", { className: "laci-kepala" }, besar, el("h1", { id: "judul-skill", tabIndex: -1, textContent: s.nama })),
    el("p", { className: "inti", textContent: s.inti }),
    el("h2", { textContent: "Yang perlu dikuasai" }), el("ul", { className: "poin" }, ...poin),
    el("h2", { textContent: "Coba bikin" }), el("p", { className: "latihan", textContent: s.latihan }),
    el("h2", { textContent: "Belajar gratis di" }),
    el("ul", { className: "belajar" }, ...s.belajar.map((b) => el("li", {}, el("a", { href: b.url, target: "_blank", rel: "noopener", textContent: `${b.nama} ↗` })))),
    ...(juga.length ? [el("h2", { textContent: "Dipakai juga di" }), el("ul", { className: "juga" }, ...juga.map((k) => el("li", {}, el("a", { href: `#${k}`, className: `kain-${RUMPUN[KARIR[k].rumpun]}`, textContent: KARIR[k].nama, onclick: () => laci.close() }))))] : []));
  laci.replaceChildren(
    el("button", { type: "button", className: "tutup", textContent: "Tutup", onclick: () => laci.close() }), isi,
    el("div", { className: "laci-kaki" }, geser(-1, "← Sebelumnya"), geser(1, "Berikutnya →")));
  if (!laci.open) laci.showModal();
  else if (!tenang()) isi.animate([{ opacity: 0, translate: `${arah * 40}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 240, easing: "ease-out" });
  isi.scrollTop = 0;
  $("judul-skill").focus({ preventScroll: true });
}

function ubahPoin(id, i, kotak, besar) {
  const lama = new Set(catatan[id]);
  if (kotak.checked) lama.add(i); else lama.delete(i);
  catatan[id] = [...lama].sort((a, b) => a - b);
  simpan();
  segarkanBunga(besar, id);
  segarkanJalur();
  const nilai = persen(sulur.id);
  hitungNaik(sulur.angka, sulur.nilai, nilai);
  const penuh = nilai === 100 && sulur.nilai < 100;
  sulur.nilai = nilai;
  const tuntas = kotak.checked && selesai(id);
  if (kotak.checked) tebar(...pusat(kotak), 4, ["#2a9480", "#a9dccf"], { jauh: 60, jatuh: 60, lama: 900 });
  if (tuntas) tebar(...pusat(besar), 22, [sulur.warna, "#f6faf8", "#e5b93c"], { jauh: 170, bentuk: "helai" });
  if (penuh) {
    laci.close();
    for (let n = 0; n < 6; n++) setTimeout(() => tebar(innerWidth * (0.1 + Math.random() * 0.8), innerHeight * 0.12, 10, [sulur?.warna ?? "#e5b93c", "#a9dccf", "#f6faf8", "#e5b93c"], { jauh: 150, jatuh: innerHeight * 0.8, lama: 2800, bentuk: n % 2 ? "helai" : "daun" }), n * 260);
    sulur.tamat.scrollIntoView({ block: "center", behavior: tenang() ? "instant" : "smooth" });
  }
  $("kabar").textContent = penuh ? sulur.tamat.textContent : `${tuntas ? `${SKILL[id].nama} sudah dikuasai. ` : ""}${KARIR[sulur.id].nama} ${nilai} persen.`;
}
laci.addEventListener("close", () => { sulur?.tombol[skillBuka]?.focus({ preventScroll: true }); });

const lembar = $("kuis");
let jawaban = [];
function gambarKuis(arah = 0) {
  const n = jawaban.length;
  let isi;
  if (n < KUIS.length) {
    const { tanya, pilihan } = KUIS[n];
    isi = el("div", { className: "kuis-isi" },
      el("progress", { max: KUIS.length, value: n, ariaLabel: "Kemajuan kuis" }),
      el("h1", { id: "judul-kuis", tabIndex: -1, textContent: tanya }),
      el("div", { className: "jawaban" }, ...pilihan.map((p) => el("button", { type: "button", textContent: p.teks, onclick: () => { jawaban.push(p); gambarKuis(1); } }))),
      ...(n ? [el("button", { type: "button", className: "polos", textContent: "← Pertanyaan sebelumnya", onclick: () => { jawaban.pop(); gambarKuis(-1); } })] : []));
  } else {
    const nilai = Object.fromEntries(Object.keys(KARIR).map((k) => [k, 0]));
    for (const { untuk } of jawaban) for (const k of untuk) nilai[k]++;
    const [satu, ...dua] = Object.keys(KARIR).sort((a, b) => nilai[b] - nilai[a]).slice(0, 3);
    hasilKuis = satu;
    const ke = (k, teks) => el("a", { href: `#${k}`, className: `kain-${RUMPUN[KARIR[k].rumpun]}`, onclick: () => { hasilDibuka = true; lembar.close(); } }, el("span", { className: "bulat" }, ikon(k)), el("strong", { textContent: KARIR[k].nama }), el("span", { textContent: teks }));
    isi = el("div", { className: "kuis-isi" },
      el("h1", { id: "judul-kuis", tabIndex: -1, textContent: "Kamu cocok jadi…" }),
      el("div", { className: "hasil" }, ke(satu, KARIR[satu].cocok), ...dua.map((k) => ke(k, "Dekat juga"))),
      el("p", { textContent: "Ini cuma gambaran awal, bukan tes resmi." }),
      el("button", { type: "button", className: "polos", textContent: "Ulangi kuis", onclick: () => { jawaban = []; gambarKuis(-1); } }));
  }
  lembar.replaceChildren(el("button", { type: "button", className: "tutup", textContent: "Tutup", onclick: () => lembar.close() }), isi);
  if (arah && !tenang()) isi.animate([{ opacity: 0, translate: `${arah * 70}px 0`, rotate: `${arah * 2}deg` }, { opacity: 1, translate: "0 0", rotate: "0deg" }], { duration: 320, easing: "cubic-bezier(.2,.8,.3,1)" });
  if (n === KUIS.length) requestAnimationFrame(() => tebar(...pusat(lembar.querySelector(".hasil a .bulat")), 24, Object.values(KAIN), { jauh: 190, bentuk: "helai" }));
  if (lembar.open) $("judul-kuis").focus({ preventScroll: true });
}
let hasilDibuka = false;
$("buka-kuis").onclick = () => {
  jawaban = [];
  hasilDibuka = false;
  gambarKuis();
  lembar.showModal();
  $("judul-kuis").focus({ preventScroll: true });
};
lembar.addEventListener("close", () => {
  if (jawaban.length < KUIS.length || hasilDibuka || $("pohon").hidden) return;
  gambarPohon();
  tampilkanInfo(hasilKuis);
  const d = dahan.find((x) => x.id === hasilKuis);
  d.lajuAyun = tenang() ? 0 : 6;
  d.li.scrollIntoView({ block: "nearest", behavior: tenang() ? "instant" : "smooth" });
  hidupkan();
});

let gulirPohon = 0;
function tampil(awal) {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
  if (!Object.hasOwn(KARIR, id)) id = "";
  if (!awal && id === aktif) return;
  const asal = aktif;
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  if (!asal && !awal) gulirPohon = scrollY;
  const buahnya = (k) => dahan.find((d) => d.id === k)?.bulat;
  const ganti = () => {
    if (sulur) cancelAnimationFrame(sulur.frame);
    aktif = id;
    $("pohon").hidden = Boolean(id);
    $("jalur").hidden = !id;
    document.body.classList.toggle("di-jalur", Boolean(id));
    $("kembali").textContent = id ? "← Semua karir" : "← Koleksi";
    $("kembali").href = id ? "#" : "koleksi.html";
    document.title = `${id ? KARIR[id].nama : "Pohon karir"} | Perpustakaan AI`;
    if (id) {
      gambarJalur(id);
      scrollTo({ top: 0, behavior: "instant" });
      ukurJalur();
      if (!awal) $("nama-karir").focus({ preventScroll: true });
    } else {
      sulur = null;
      $("jalur").replaceChildren();
      gambarPohon();
      tampilkanInfo(asal || hasilKuis || "frontend");
      scrollTo({ top: awal ? 0 : gulirPohon, behavior: "instant" });
      if (asal) dahan.find((d) => d.id === asal).tautan.focus({ preventScroll: true });
      hidupkan();
    }
  };
  if (awal || tenang() || !document.startViewTransition) return ganti();
  const lama = asal ? sulur.bulat : buahnya(id);
  if (lama) lama.style.viewTransitionName = "karir";
  document.startViewTransition(() => {
    if (lama) lama.style.viewTransitionName = "";
    ganti();
    const baru = id ? sulur.bulat : buahnya(asal);
    if (baru) baru.style.viewTransitionName = "karir";
  }).finished.finally(() => {
    for (const e of document.querySelectorAll(".bulat, .kepala-bulat")) e.style.viewTransitionName = "";
  });
}

$("gerak").onclick = () => {
  diam = !diam;
  terapkanGerak();
};
function terapkanGerak() {
  $("gerak").hidden = kurangi.matches;
  $("gerak").textContent = diam ? "Jalankan gerakan" : "Hentikan gerakan";
  document.body.classList.toggle("diam", tenang());
  if (tenang()) tenangkanPohon();
  hidupkan();
  gerakJalur();
}
$("hapus").onclick = () => {
  if (!confirm("Hapus semua centang di perangkat ini?")) return;
  catatan = {};
  simpan();
  if (aktif) {
    segarkanJalur();
    hitungNaik(sulur.angka, sulur.nilai, 0);
    sulur.nilai = 0;
  } else {
    gambarPohon();
    hidupkan();
  }
  $("kabar").textContent = "Kemajuan dihapus.";
};

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const luar = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const d of [laci, lembar]) {
    let tekan = false;
    d.addEventListener("pointerdown", (e) => { tekan = luar(e, d); });
    d.addEventListener("pointerup", (e) => { if (tekan && luar(e, d)) d.close(); });
  }
}

history.scrollRestoration = "manual";
kurangi.addEventListener("change", terapkanGerak);
sempit.addEventListener("change", () => { if (!aktif) gambarPohon(); });
addEventListener("hashchange", () => tampil());
addEventListener("scroll", gerakJalur, { passive: true });
new ResizeObserver(() => {
  skala = document.querySelector(".kebun").clientWidth / (sempit.matches ? SUSUNAN.sempit : SUSUNAN.lebar).ukuran[0];
  ukurJalur();
}).observe(document.querySelector("main"));
terapkanGerak();
tampil(true);
