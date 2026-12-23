const BAGIAN = {
  motion: { label: "Motion", ikon: "M3 17c5 0 5-10 9-10s4 10 9 10", judul: "Motion CSS", intro: "Lihat gerakannya, lalu salin kodenya.", data: MOTION, kartu: kartuMotion },
  repo: { label: "Repo", ikon: "M6 8v8M18 10c0 4-6 3-11 6M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4", judul: "Repo AI", intro: "Repo yang berguna, cara pasang, dan cara pakainya.", data: REPO, kartu: kartuAlat, awal: penjelasanRepo },
  tier: { label: "Tier list", ikon: "M4 6h16M4 12h11M4 18h6", judul: "Tier list", intro: "Model AI, harness, dan repo skill, diurutkan dari data.", data: TIER, kartu: kartuTier, susun: papanTier },
  extension: { label: "Extension", ikon: "M4 4h6v6H4zM4 14h6v6H4zM14 14h6v6h-6zM17 4v6M14 7h6", judul: "Extension", intro: "Tambahan untuk editor dan browser.", data: EXTENSION, kartu: kartuAlat },
  harness: { label: "Harness", ikon: "M3 5h18v14H3zM7 10l3 2-3 2M13 14h4", judul: "AI harness", intro: "Aplikasi yang menjalankan AI agent di project kamu.", data: HARNESS, kartu: kartuAlat },
  library: { label: "Library", ikon: "M12 4l9 5-9 5-9-5zM3 14l9 5 9-5", judul: "Library", intro: "Paket siap pakai untuk animasi, tampilan, dan aplikasi AI.", data: LIBRARY, kartu: kartuAlat },
  vendor: { label: "Vendor", ikon: "M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.3 3.3 0 0 1 17 18z", judul: "Vendor", intro: "Penyedia model AI, API, hosting, dan database.", data: VENDOR, kartu: kartuAlat },
  video: { label: "Video", ikon: "M3 5h18v14H3zM10 9l5 3-5 3z", judul: "Video tips", intro: "Tutorial dari Instagram, dengan catatan singkat.", data: VIDEO, kartu: kartuVideo },
};

const $ = (id) => document.getElementById(id);
let aktif;
let kategori = "";
let gerak = !matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, props = {}, ...anak) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...anak);
  return node;
}

function tautan(url, teks) {
  return el("a", { href: url, target: "_blank", rel: "noopener", textContent: teks });
}

function ikon(d) {
  const wadah = el("template", { innerHTML: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>` });
  return wadah.content.firstChild;
}

function blokKode(judul, teks) {
  const status = el("span", { role: "status" });
  const tombol = el("button", { type: "button", className: "tombol", textContent: `Salin ${judul}` });
  tombol.style.minWidth = `${tombol.textContent.length + 4}ch`;
  let timer;
  tombol.onclick = async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(teks);
      tombol.textContent = "Tersalin";
      tombol.classList.add("tersalin");
    } catch {
      status.textContent = "Gagal, salin manual";
    }
    timer = setTimeout(() => {
      tombol.textContent = `Salin ${judul}`;
      tombol.classList.remove("tersalin");
      status.textContent = "";
    }, 1500);
  };
  const pre = el("pre", { tabIndex: 0 }, el("code", { textContent: teks }));
  pre.setAttribute("role", "region");
  pre.setAttribute("aria-label", `Kode ${judul}`);
  return el("div", { className: "kode" }, el("div", { className: "kode-atas" }, tombol, status), pre);
}

function kecepatan() {
  return Number(document.querySelector("input[name=kecepatan]:checked")?.value || 1);
}

function terapkanKecepatan(panggung) {
  const animasi = panggung.shadowRoot?.getAnimations?.({ subtree: true }) || panggung.getAnimations?.({ subtree: true }) || [];
  for (const animasiItem of animasi) animasiItem.playbackRate = kecepatan();
}

function putar(panggung) {
  const { html, css } = panggung.entri;
  const gaya = el("style", { textContent: `*{box-sizing:border-box}${css}` });
  const isi = el("template", { innerHTML: html });
  panggung.shadowRoot.replaceChildren(gaya, isi.content.cloneNode(true));
  terapkanKecepatan(panggung);
}

function diamkan(panggung) {
  panggung.shadowRoot.append(el("style", { textContent: "*,*::before,*::after{animation:none!important}" }));
}

const pengamat = new IntersectionObserver((daftar) => {
  for (const { isIntersecting, target } of daftar) {
    if (!isIntersecting) continue;
    pengamat.unobserve(target);
    if (gerak) putar(target);
    terapkanKecepatan(target);
  }
}, { threshold: 0.4 });

function kartuMotion(m) {
  const panggung = el("div", { className: "panggung", entri: { html: m.html, css: m.css } });
  panggung.attachShadow({ mode: "open" });
  putar(panggung);
  if (!gerak) diamkan(panggung);
  pengamat.observe(panggung);

  const aksi = el("div", { className: "aksi" });
  if (m.css.includes("@keyframes") && m.kategori !== "Scroll") {
    const ulang = el("button", { type: "button", className: "tombol", textContent: "Putar lagi" });
    ulang.setAttribute("aria-label", `Putar lagi ${m.nama}`);
    let timer;
    ulang.onclick = () => {
      clearTimeout(timer);
      putar(panggung);
      if (!gerak) timer = setTimeout(() => gerak || diamkan(panggung), 4000);
    };
    aksi.append(ulang);
  }
  const kode = el("code", {
    contentEditable: "plaintext-only",
    spellcheck: false,
    role: "textbox",
    textContent: panggung.entri.css,
  });
  kode.setAttribute("aria-multiline", "true");
  kode.setAttribute("aria-label", `Edit CSS ${m.nama}`);
  const salin = el("button", { type: "button", className: "tombol", textContent: "Salin CSS" });
  salin.style.minWidth = "9ch";
  const kembalikan = el("button", { type: "button", className: "tombol", textContent: "Kembalikan", hidden: true });
  const status = el("span", { role: "status" });
  let timer;
  const perbaruiKode = () => {
    panggung.entri.css = kode.textContent;
    kembalikan.hidden = panggung.entri.css === m.css;
    clearTimeout(timer);
    timer = setTimeout(() => {
      putar(panggung);
      if (!gerak) diamkan(panggung);
    }, 200);
  };
  kode.oninput = perbaruiKode;
  salin.onclick = async () => {
    try {
      await navigator.clipboard.writeText(kode.textContent);
      salin.textContent = "Tersalin";
      salin.classList.add("tersalin");
      setTimeout(() => { salin.textContent = "Salin CSS"; salin.classList.remove("tersalin"); }, 1500);
    } catch { status.textContent = "Gagal, salin manual"; }
  };
  kembalikan.onclick = () => {
    kode.textContent = m.css;
    perbaruiKode();
  };
  return el("article", { className: "motion" },
    panggung,
    el("h2", { textContent: m.nama }),
    el("p", { textContent: m.catatan }),
    aksi,
    el("details", {}, el("summary", { textContent: "Lihat kode" }), el("p", { className: "petunjuk-kode", textContent: "Ubah kodenya, contoh di atas ikut berubah." }), el("div", { className: "kode kode-edit" }, el("div", { className: "kode-atas" }, salin, kembalikan, status), el("pre", {}, kode)), blokKode("HTML", m.html)));
}

function penjelasanRepo() {
  const istilah = [
    ["Skill", "Folder berisi instruksi yang dibaca AI agent saat dibutuhkan. Isinya teks, jadi tidak terikat satu model."],
    ["Plugin", "Paket yang bisa berisi beberapa skill, perintah, dan pengaturan sekaligus."],
    ["MCP server", "Program yang memberi AI alat baru, misalnya membuka browser atau mencari di codebase."],
    ["CLI", "Program biasa yang dijalankan di terminal."],
  ];
  return el("details", { className: "baris" },
    el("summary", {}, el("h2", { textContent: "Skill, plugin, MCP, CLI: apa bedanya?" })),
    el("div", { className: "isi-alat" },
      el("dl", {}, ...istilah.flatMap(([nama, arti]) => [el("dt", { textContent: nama }), el("dd", { textContent: arti })])),
      el("p", { textContent: "Yang menentukan bisa atau tidaknya adalah aplikasinya, bukan modelnya. DeepSeek dan GLM bisa memakai skill yang sama kalau dijalankan lewat Claude Code atau OpenCode." })));
}

function kecocokan(a) {
  const lewat = (...nama) => {
    const ada = nama.filter((n) => a.agent?.includes(n));
    return ada.length ? `Bisa, lewat ${ada.join(" atau ")}` : "Tidak disebut di README-nya";
  };
  const api = lewat("Claude Code", "OpenCode");
  const baris = a.agent ? [
    ["Claude", lewat("Claude Code")],
    ["ChatGPT", lewat("Codex")],
    ["Gemini", lewat("Gemini CLI", "Antigravity")],
    ["DeepSeek", `${api}, pakai API key`],
    ["GLM", `${api}, pakai API key`],
  ] : [];
  baris.push(["Chat di web", a.web ?? "Tidak bisa langsung"]);
  return el("dl", { className: "cocok" }, ...baris.flatMap(([nama, isi]) => [el("dt", { textContent: nama }), el("dd", { textContent: isi })]));
}

function kartuTier(t) {
  let nama = t.nama;
  if (t.kategori === "Model AI") {
    nama = el("button", { type: "button", className: "model-buka", textContent: t.nama, onclick: () => bukaDetail(t) });
    nama.setAttribute("aria-haspopup", "dialog");
  }
  return el("li", { className: "kotak" },
    ...(t.logo ? [el("span", { className: "logo" }, el("img", { src: `logo/${t.logo}`, alt: "", loading: "lazy", width: 20, height: 20 }))] : []),
    el("strong", {}, nama),
    el("span", { className: "nilai", textContent: t.nilai }),
    ...(t.catatan ? [el("small", { textContent: t.catatan })] : []));
}

function papanTier(item) {
  return Object.entries(PAPAN).map(([kategori, papan]) => {
    const sumber = papan.sumber.startsWith("#") ? el("a", { href: papan.sumber, textContent: papan.namaSumber }) : tautan(papan.sumber, papan.namaSumber);
    return el("section", { className: "papan" },
      el("h2", { textContent: kategori }),
      el("p", {}, `${papan.penjelasan} `, sumber),
      ...["S", "A", "B", "C", "D"].map((tier) => {
        const daftar = el("ul", {}, ...item.filter((i) => i.data.kategori === kategori && i.data.tier === tier).map((i) => i.node));
        daftar.setAttribute("aria-label", `Tier ${tier}`);
        return el("div", { className: `tingkat tingkat-${tier}` }, el("span", { className: "huruf", textContent: tier }), daftar);
      }));
  });
}

const detail = $("detail");
const isiDetail = $("isi-detail");

function angka(nilai, maksimum = 2) {
  return nilai == null ? "Belum ada data" : Number(nilai).toLocaleString("id-ID", { maximumFractionDigits: maksimum });
}

function peringkat(nilai, daftar) {
  return 1 + daftar.filter((n) => n > nilai).length;
}

function daftarModel() {
  return TIER.filter((t) => t.kategori === "Model AI");
}

function barisDetail(label, nilai) {
  return [el("dt", { textContent: label }), el("dd", { textContent: nilai == null ? "Belum ada data" : nilai })];
}

function formatKonteks(nilai) {
  if (nilai == null) return "Belum ada data";
  if (nilai >= 1000000 && nilai % 1000000 === 0) return `${nilai / 1000000} juta token`;
  if (nilai >= 1000) return `${Math.round(nilai / 1000).toLocaleString("id-ID")} ribu token`;
  return `${angka(nilai)} token`;
}

function ringkasanBenchmark(id, benchmark, skor, urutan = 0) {
  const semua = Object.values(DETAIL).map((d) => d.skor[id]);
  const terendah = Math.min(...semua);
  const persen = benchmark.satuan === "%" ? skor : 5 + ((skor - terendah) / (Math.max(...semua) - terendah)) * 95;
  const isi = el("div", { className: "benchmark-isi" },
    el("div", { className: "benchmark-atas" }, el("span", { textContent: benchmark.nama }), el("span", { className: "benchmark-skor", textContent: `${angka(skor)}${benchmark.satuan === "%" ? "%" : " Elo"}` })),
    el("div", { className: "benchmark-batang", ariaHidden: "true" }, el("span", { style: `width: ${persen}%; --urutan: ${urutan}` })),
    el("small", { textContent: `Peringkat ${peringkat(skor, semua)} dari ${semua.length}` }));
  return el("details", { className: "baris" }, el("summary", {}, isi), el("div", { className: "benchmark-detail" },
    el("dl", {}, ...[["Yang diuji", benchmark.uji], ["Cara menilai", benchmark.nilai], ["Gunanya", benchmark.guna], ["Contoh", benchmark.contoh], ["Bobot di indeks", benchmark.bobot || "Tidak ikut dihitung"]].flatMap(([label, nilai]) => barisDetail(label, nilai))),
    tautan(benchmark.sumber, "Buka halaman benchmark")));
}

function bukaDetail(t) {
  const d = DETAIL[t.nama];
  const model = daftarModel();
  const nilai = Number(t.nilai.replace(",", "."));
  const nilaiModel = model.map((m) => Number(m.nilai.replace(",", ".")));
  const fields = [
    ["Mode yang dites", d.varian], ["Konteks", formatKonteks(d.konteks)], ["Kecepatan", d.kecepatan == null ? null : `${angka(d.kecepatan)} token/detik`],
    ["Jeda jawaban", d.jeda == null ? null : `${angka(d.jeda)} detik`], ["Biaya per tugas", d.biaya == null ? null : `$${angka(d.biaya)}`],
    ["Waktu per tugas", d.waktu == null ? null : `${angka(d.waktu)} menit`], ["Jenis", d.terbuka ? "Open-weight, bisa diunduh" : "Tertutup, lewat API"],
  ].filter(([label, value]) => label !== "Mode yang dites" || value);
  const bidang = {};
  const ids = Object.keys(BENCHMARK);
  for (const id of ids) (bidang[BENCHMARK[id].bidang] ??= []).push(id);
  isiDetail.replaceChildren(
    el("header", { className: "detail-kepala" }, ...(t.logo ? [el("img", { src: `logo/${t.logo}`, alt: "", width: 32, height: 32 })] : []), el("div", {}, el("h2", { id: "judul-detail", textContent: t.nama }), el("p", { textContent: t.catatan || "" }))),
    el("div", { className: "detail-indeks" }, el("strong", { className: "indeks-animasi", textContent: "0", ariaHidden: "true" }), el("span", { className: "sr-only", textContent: t.nilai }), el("div", {}, el("span", { textContent: "Skor indeks" }), el("small", { textContent: `Tier ${t.tier}, peringkat ${peringkat(nilai, nilaiModel)} dari ${model.length}` }))),
    el("dl", { className: "detail-data" }, ...fields.flatMap(([label, value]) => barisDetail(label, value))),
    el("h3", { textContent: "Skor benchmark" }), el("p", { className: "detail-pengantar", textContent: `Pencet benchmark untuk melihat penjelasannya. Peringkat dihitung dari ${model.length} model di halaman ini.` }),
    ...Object.entries(bidang).flatMap(([nama, daftar]) =>
      [el("h4", { textContent: nama }), ...daftar.map((id, urutan) => ringkasanBenchmark(id, BENCHMARK[id], d.skor[id], urutan))]),
  );
  detail.showModal();
  const angkaIndeks = isiDetail.querySelector(".indeks-animasi");
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const desimal = (t.nilai.split(",")[1] || "").length;
    const mulai = performance.now();
    const hitung = (waktu) => {
      const kemajuan = Math.min(1, (waktu - mulai) / 600);
      angkaIndeks.textContent = (nilai * kemajuan).toLocaleString("id-ID", { minimumFractionDigits: desimal, maximumFractionDigits: desimal });
      if (kemajuan < 1) requestAnimationFrame(hitung);
      else angkaIndeks.textContent = t.nilai;
    };
    requestAnimationFrame(hitung);
  } else angkaIndeks.textContent = t.nilai;
  isiDetail.scrollTop = 0;
  document.body.classList.add("dialog-buka");
}

$("tutup-detail").onclick = () => detail.close();
detail.addEventListener("close", () => document.body.classList.remove("dialog-buka"));
detail.addEventListener("click", (e) => { if (e.target === detail) detail.close(); });

function kartuAlat(a) {
  const isi = el("div", { className: "isi-alat" });
  if (a.jenis) isi.append(el("h3", { textContent: "Bisa dipakai di mana" }), kecocokan(a));
  if (a.baseUrl) isi.append(el("h3", { textContent: "Base URL" }), blokKode("alamat", a.baseUrl));
  if (a.pasang) isi.append(el("h3", { textContent: a.pasangWindows ? "Pasang di macOS / Linux" : "Pasang" }), blokKode("perintah", a.pasang));
  if (a.pasangWindows) isi.append(el("h3", { textContent: "Pasang di Windows (PowerShell)" }), blokKode("perintah Windows", a.pasangWindows));
  isi.append(
    el("h3", { textContent: "Cara pakai" }),
    el("ol", {}, ...a.pakai.map((langkah) => el("li", { textContent: langkah }))),
    tautan(a.url, `Buka halaman ${a.nama}`));
  return el("details", { className: "baris" },
    el("summary", {},
      el("h2", { textContent: a.nama }),
      el("span", { className: "kategori", textContent: a.jenis ? `${a.kategori}, ${a.jenis}` : a.kategori }),
      el("p", { textContent: a.fungsi })),
    isi);
}

function kartuVideo(v) {
  const layar = el("div", { className: "layar" });
  const muat = el("button", { type: "button", className: "tombol", textContent: "Tampilkan video" });
  muat.setAttribute("aria-label", `Tampilkan video ${v.judul}`);
  muat.onclick = () => {
    const alamat = new URL(v.url);
    layar.replaceChildren(el("iframe", {
      src: `https://www.instagram.com${alamat.pathname.replace(/\/?$/, "/")}embed/`,
      title: v.judul,
      allowFullscreen: true,
    }));
  };
  layar.append(muat);
  return el("article", { className: "motion" },
    layar,
    el("h2", { textContent: v.judul }),
    el("p", { textContent: v.catatan }),
    el("p", {}, `Oleh ${v.kreator}. `, tautan(v.url, "Buka di Instagram")));
}

for (const [id, b] of Object.entries(BAGIAN)) {
  b.item = b.data.map((data) => ({
    data,
    teks: Object.values(data).flat().join(" ").toLowerCase(),
    node: b.kartu(data),
  }));
  b.wadah = el("div", { className: b.susun ? "" : b.kartu === kartuAlat ? "daftar" : "grid", hidden: true },
    ...(b.awal ? [b.awal()] : []),
    ...(b.susun ? b.susun(b.item) : b.item.map((i) => i.node)));
  b.angka = el("span", { className: "angka" });
  b.link = el("a", { href: `#${id}` }, ikon(b.ikon), el("span", { textContent: b.label }), b.angka);
  const nama = [...new Set(b.data.map((d) => d.kategori))];
  b.kategori = (nama.length > 1 ? ["", ...nama] : []).map((k) => {
    const link = () => el("a", { href: k ? `#${id}/${encodeURIComponent(k)}` : `#${id}` },
      el("span", { textContent: k || "Semua" }), el("span", { className: "angka" }));
    return { nama: k, link: link(), opsi: link() };
  });
  b.sub = el("div", { className: "sub" }, ...b.kategori.filter((k) => k.nama).map((k) => k.link));
  $("nav").append(b.link, b.sub);
  $("isi").append(b.wadah);
}

function saring() {
  const kata = $("cari").value.toLowerCase().split(/\s+/).filter(Boolean);
  let tampil = 0;
  const lain = [];
  for (const b of Object.values(BAGIAN)) {
    const cocok = b.item.filter((i) => kata.every((k) => i.teks.includes(k)));
    b.angka.textContent = cocok.length;
    if (b !== aktif) {
      if (cocok.length) lain.push(`${b.label} (${cocok.length})`);
      continue;
    }
    for (const i of b.item) i.node.hidden = true;
    for (const i of cocok) {
      if (kategori && i.data.kategori !== kategori) continue;
      i.node.hidden = false;
      tampil++;
    }
    for (const k of b.kategori) {
      const n = k.nama ? cocok.filter((i) => i.data.kategori === k.nama).length : cocok.length;
      k.link.lastChild.textContent = k.opsi.lastChild.textContent = n;
    }
  }
  $("jumlah").textContent =
    !aktif.data.length ? "Belum ada isi. Kirim link reel pertama untuk mulai mengisi rak ini."
    : tampil ? `${tampil} dari ${aktif.data.length} ditampilkan`
    : `Tidak ada yang cocok di ${kategori || aktif.judul}. ${lain.length ? `Di bagian lain ada: ${lain.join(", ")}.` : "Coba kata lain."}`;
}

function animasikanMasuk() {
  document.querySelectorAll("#isi .grid:not([hidden]), #isi .daftar:not([hidden])").forEach((wadah) => {
    [...wadah.children].filter((node) => !node.hidden).slice(0, 10).forEach((node, i) => {
      node.style.setProperty("--urutan", i);
      node.classList.remove("masuk");
      void node.offsetWidth;
      node.classList.add("masuk");
    });
  });
  document.querySelectorAll("#isi .tingkat:not([hidden])").forEach((tingkat, i) => {
    tingkat.style.setProperty("--urutan", i);
    tingkat.classList.remove("masuk");
    void tingkat.offsetWidth;
    tingkat.classList.add("masuk");
  });
  for (const node of [$("judul"), $("intro")]) {
    node.classList.remove("masuk");
    void node.offsetWidth;
    node.classList.add("masuk");
  }
}

function tandai(link, ya, nilai = "page") {
  if (ya) link.setAttribute("aria-current", nilai);
  else link.removeAttribute("aria-current");
}

function buka() {
  const [id, kode] = location.hash.slice(1).split("/");
  aktif = Object.hasOwn(BAGIAN, id) ? BAGIAN[id] : BAGIAN.motion;
  kategori = aktif.kategori.find((k) => encodeURIComponent(k.nama) === kode)?.nama ?? "";
  for (const b of Object.values(BAGIAN)) {
    b.wadah.hidden = b.sub.hidden = b !== aktif;
    tandai(b.link, b === aktif, kategori ? "true" : "page");
  }
  for (const k of aktif.kategori) {
    tandai(k.link, k.nama === kategori);
    tandai(k.opsi, k.nama === kategori);
  }
  $("kategori").hidden = !aktif.kategori.length;
  $("opsi").replaceChildren(...aktif.kategori.map((k) => k.opsi));
  $("kategori").textContent = kategori || "Semua kategori";
  $("judul").textContent = aktif.judul;
  $("intro").textContent = aktif.intro;
  $("gerak").hidden = aktif !== BAGIAN.motion;
  $("kecepatan").hidden = aktif !== BAGIAN.motion;
  document.title = `${aktif.judul} | Perpustakaan AI`;
  saring();
  animasikanMasuk();
}

function labelGerak() {
  $("gerak").textContent = gerak ? "Hentikan gerakan" : "Jalankan gerakan";
}

$("gerak").onclick = () => {
  gerak = !gerak;
  labelGerak();
  for (const { node } of BAGIAN.motion.item) {
    const panggung = node.querySelector(".panggung");
    putar(panggung);
    if (!gerak) diamkan(panggung);
    terapkanKecepatan(panggung);
  }
};
document.querySelectorAll("input[name=kecepatan]").forEach((input) => input.addEventListener("change", () => {
  for (const { node } of BAGIAN.motion.item) terapkanKecepatan(node.querySelector(".panggung"));
}));
$("cari").oninput = saring;
$("nav").onclick = $("panel").onclick = (e) => {
  if (e.target.closest("a")) e.currentTarget.hidePopover?.();
};
window.addEventListener("hashchange", () => {
  const pindah = () => {
    const lama = aktif;
    buka();
    scrollTo(0, 0);
    if (aktif !== lama) $("judul").focus({ preventScroll: true });
  };
  if (document.startViewTransition) document.startViewTransition(pindah);
  else pindah();
});
labelGerak();
buka();
