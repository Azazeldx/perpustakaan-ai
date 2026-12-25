const statusRepo = typeof STATUS === "undefined" ? {} : STATUS;
const opiniRepo = typeof OPINI === "undefined" ? {} : OPINI;
const kontributor = typeof KONTRIBUTOR === "undefined" ? [] : KONTRIBUTOR;
const logo = typeof LOGO === "undefined" ? {} : LOGO;
const tierStack = TIER_STACK.flatMap(({ kasus, butuh, pilihan }) => pilihan.map(({ biaya, logo: l, ...p }) => ({
  ...p, butuh, kategori: `Stack: ${kasus}`, nilai: biaya, logo: Object.hasOwn(logo, l) ? logo[l] : l,
})));
const agentRepo = typeof AGENT === "undefined" ? {} : AGENT;
const gunaRepo = typeof GUNA === "undefined" ? {} : GUNA;
const formatTanggal = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });
const formatBintang = new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 0 });
const tierRepo = REPO.filter((r) => /skill/i.test(r.jenis) && statusRepo.repo?.[r.nama]?.bintang != null)
  .map((r) => ({ ...r, bintang: statusRepo.repo[r.nama].bintang }))
  .sort((a, b) => b.bintang - a.bintang)
  .map(({ nama, kategori, logo, bintang }) => ({
    nama, kategori: "Repo skill", logo, catatan: kategori, nilai: formatBintang.format(bintang),
    tier: bintang >= 200000 ? "S" : bintang >= 100000 ? "A" : bintang >= 50000 ? "B" : "C",
  }));

const BAGIAN = {
  motion: { label: "Motion", ikon: "M3 17c5 0 5-10 9-10s4 10 9 10", judul: "Motion CSS", intro: "Lihat gerakannya, lalu salin kodenya.", data: MOTION, kartu: kartuMotion },
  premium: { label: "Premium", ikon: "M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z", judul: "Premium", intro: "Animasi ala situs produk besar, lengkap dengan prompt dan kebutuhannya.", berkas: berkasData("premium", 10), ambil: () => PREMIUM, kartu: kartuPremium },
  komponen: { label: "Komponen", ikon: "M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z", judul: "Komponen", intro: "Komponen antarmuka siap pakai, bisa langsung dicoba dan diedit.", berkas: berkasData("komponen", 6), ambil: () => KOMPONEN, kartu: kartuPremium },
  referensi: { label: "Referensi", ikon: "M3 5h18v14H3zM3 9h18M7 13h5M7 16h8", judul: "Referensi website", intro: "Situs keren untuk ide desain, dan apa yang bisa ditiru.", data: REFERENSI, kartu: kartuReferensi },
  repo: { label: "Repo", ikon: "M6 8v8M18 10c0 4-6 3-11 6M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4", judul: "Repo AI", intro: "Repo yang berguna, cara pasang, dan cara pakainya.", data: REPO, kartu: kartuAlat, awal: penjelasanRepo },
  "pilih-ai": { label: "Pilih AI", ikon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z", judul: "Pilih AI", intro: "AI yang cocok untuk tiap kebutuhan, beserta alasannya.", data: typeof PILIHAN === "undefined" ? [] : PILIHAN, kartu: kartuPilihan, awal: catatanPilihan },
  tier: { label: "Tier list", ikon: "M4 6h16M4 12h11M4 18h6", judul: "Tier list", intro: "Model AI, harness, repo skill, dan tech stack untuk tiap kebutuhan klien.", data: [...TIER, ...tierRepo, ...tierStack], kartu: kartuTier, awal: ajakanTier, susun: papanTier },
  extension: { label: "Extension", ikon: "M4 4h6v6H4zM4 14h6v6H4zM14 14h6v6h-6zM17 4v6M14 7h6", judul: "Extension", intro: "Tambahan untuk editor dan browser.", data: EXTENSION, kartu: kartuAlat },
  harness: { label: "Harness", ikon: "M3 5h18v14H3zM7 10l3 2-3 2M13 14h4", judul: "AI harness", intro: "Aplikasi yang menjalankan AI agent di project kamu.", data: HARNESS, kartu: kartuAlat },
  library: { label: "Library", ikon: "M12 4l9 5-9 5-9-5zM3 14l9 5 9-5", judul: "Library", intro: "Paket siap pakai untuk animasi, tampilan, dan aplikasi AI.", berkas: berkasData("demo", 3), ambil: () => LIBRARY, kartu: kartuAlat },
  vendor: { label: "Vendor", ikon: "M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.3 3.3 0 0 1 17 18z", judul: "Vendor", intro: "Penyedia model AI, API, hosting, dan database.", data: VENDOR, kartu: kartuAlat },
  stack: { label: "Tech stack", ikon: "M4 17h16v3H4zM6 11h12v3H6zM8 5h8v3H8z", judul: "Tech stack", intro: "Kombinasi library dan vendor yang saling cocok, per kebutuhan.", data: typeof STACK === "undefined" ? [] : STACK, kartu: kartuStack },
  hosting: { label: "Hosting", ikon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01", judul: "Hosting", intro: "Tempat dan paket hosting yang pas untuk tiap tech stack.", data: typeof HOSTING === "undefined" ? [] : HOSTING, kartu: kartuHosting, awal: awalHosting },
  video: { label: "Video", ikon: "M3 5h18v14H3zM10 9l5 3-5 3z", judul: "Video tips", intro: "Tutorial dari Instagram, dengan catatan singkat.", data: VIDEO, kartu: kartuVideo },
};

const $ = (id) => document.getElementById(id);
let aktif;
let kategori = "";
const gerakTerbatas = matchMedia("(prefers-reduced-motion: reduce)");
let gerak = !gerakTerbatas.matches;
let pengirim = "";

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

function animasiPanggung(panggung) {
  return new Set([
    ...panggung.getAnimations({ subtree: true }),
    ...Array.from(panggung.shadowRoot.children).flatMap((node) => node.getAnimations({ subtree: true })),
  ]);
}

function terapkanKecepatan(panggung) {
  for (const animasi of animasiPanggung(panggung)) {
    if (animasi.timeline === document.timeline) animasi.playbackRate = kecepatan();
  }
}

function putar(panggung, jalankan = gerak) {
  const { nama, html, css, js } = panggung.entri;
  const premium = panggung.classList.contains("panggung-premium");
  const dasar = premium ? ":host{display:block}.layar{overscroll-behavior:contain}@media(hover:hover) and (pointer:fine){.layar::-webkit-scrollbar{width:10px;height:10px}.layar::-webkit-scrollbar-track{background:transparent}.layar::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:10px;background:#8fa59d content-box}.layar::-webkit-scrollbar-thumb:hover{background-color:#0f6b5c}}" : "";
  const gaya = el("style", { textContent: `${dasar}*{box-sizing:border-box}${css}` });
  const isi = el("template", { innerHTML: html });
  panggung.shadowRoot.replaceChildren(gaya, isi.content.cloneNode(true));
  if (js) {
    try {
      new Function("akar", js)(panggung.shadowRoot);
    } catch (galat) {
      console.error(`Demo Premium ${nama} gagal dijalankan`, galat);
    }
  }
  terapkanKecepatan(panggung);
  if (premium && !jalankan) diamkan(panggung);
}

function diamkan(panggung) {
  const premium = panggung.classList.contains("panggung-premium");
  const tambahan = premium ? ";transition:none!important" : "";
  panggung.shadowRoot.append(el("style", { textContent: `*,*::before,*::after{animation:none!important${tambahan}}` }));
  if (premium) {
    for (const animasi of animasiPanggung(panggung)) {
      if (animasi.timeline === document.timeline) animasi.pause();
    }
  }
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
  return el("article", { className: "motion" },
    panggung,
    el("h2", { textContent: m.nama }),
    el("p", { textContent: m.catatan }),
    aksi,
    el("details", {}, el("summary", { textContent: "Lihat kode" }), el("p", { className: "petunjuk-kode", textContent: "Ubah kodenya, contoh di atas ikut berubah." }), editorCSS(m, panggung, () => {
      putar(panggung);
      if (!gerak) diamkan(panggung);
    }), blokKode("HTML", m.html)));
}

function editorCSS(m, panggung, perbaruiDemo) {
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
    timer = setTimeout(perbaruiDemo, 200);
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
  return el("div", { className: "kode kode-edit" }, el("div", { className: "kode-atas" }, salin, kembalikan, status), el("pre", {}, kode));
}

const premiumPenuh = $("premium-penuh");
const isiPremium = $("isi-premium");
isiPremium.attachShadow({ mode: "open" });
const premiumTerlihat = new Set();
let gulirPremium;

function hentikanGulir() {
  if (!gulirPremium) return;
  cancelAnimationFrame(gulirPremium.bingkai);
  gulirPremium.kendali.abort();
  gulirPremium.panggung.tombolPutar.textContent = "Putar otomatis";
  gulirPremium = undefined;
}

function putarGulir(panggung) {
  hentikanGulir();
  if (!panggung.shadowRoot.firstChild) putar(panggung);
  const layar = panggung.shadowRoot.querySelector(".layar");
  if (!layar) return;
  const akhir = layar.scrollHeight - layar.clientHeight;
  if (akhir <= 0) return;
  const kendali = new AbortController();
  const mulai = performance.now();
  panggung.pernahPutar = true;
  panggung.tombolPutar.textContent = "Hentikan putar otomatis";
  gulirPremium = { panggung, kendali, bingkai: 0 };
  const aturGulir = (top) => layar.scrollTo({ top, behavior: "instant" });
  aturGulir(0);
  for (const acara of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    layar.addEventListener(acara, hentikanGulir, { signal: kendali.signal, passive: true });
  }
  const langkah = (waktu) => {
    const bagian = Math.min((waktu - mulai) / 6000, 1);
    aturGulir(akhir * bagian);
    gulirPremium.bingkai = requestAnimationFrame(bagian < 1 ? langkah : () => {
      aturGulir(0);
      hentikanGulir();
      lanjutOtomatis();
    });
  };
  gulirPremium.bingkai = requestAnimationFrame(langkah);
}

function lanjutOtomatis() {
  if (!gerak || gerakTerbatas.matches || gulirPremium || premiumPenuh.open) return;
  for (const panggung of premiumTerlihat) {
    if (panggung.pernahPutar || panggung.closest("[hidden]")) continue;
    putarGulir(panggung);
    if (gulirPremium) break;
  }
}

const dekatPremium = new IntersectionObserver((daftar) => {
  for (const { isIntersecting, target } of daftar) {
    if (isIntersecting) {
      if (!target.shadowRoot.firstChild) putar(target);
    } else {
      if (gulirPremium?.panggung === target) hentikanGulir();
      clearTimeout(target.timerPutar);
      target.shadowRoot.replaceChildren();
    }
  }
}, { rootMargin: "200px" });

const lihatPremium = new IntersectionObserver((daftar) => {
  for (const { isIntersecting, intersectionRatio, target } of daftar) {
    if (isIntersecting && intersectionRatio >= 0.4) premiumTerlihat.add(target);
    else {
      premiumTerlihat.delete(target);
      if (gulirPremium?.panggung === target) hentikanGulir();
    }
  }
  lanjutOtomatis();
}, { threshold: 0.4 });

$("tutup-premium").onclick = () => premiumPenuh.close();
premiumPenuh.addEventListener("close", () => {
  isiPremium.shadowRoot.replaceChildren();
  isiPremium.entri = undefined;
  document.body.classList.remove("dialog-buka");
  lanjutOtomatis();
});

function kartuPremium(m) {
  const panggung = el("div", { className: "panggung-premium", entri: { ...m } });
  panggung.attachShadow({ mode: "open" });
  const ulang = el("button", { type: "button", className: "tombol", textContent: m.gulung ? "Putar otomatis" : "Putar lagi" });
  panggung.tombolPutar = ulang;
  ulang.onclick = () => {
    if (m.gulung) {
      if (gulirPremium?.panggung === panggung) hentikanGulir();
      else putarGulir(panggung);
    } else {
      clearTimeout(panggung.timerPutar);
      putar(panggung, true);
      if (!gerak) panggung.timerPutar = setTimeout(() => gerak || diamkan(panggung), 4000);
    }
  };
  const penuh = el("button", { type: "button", className: "tombol", textContent: "Layar penuh" });
  penuh.setAttribute("aria-haspopup", "dialog");
  penuh.onclick = () => {
    hentikanGulir();
    isiPremium.entri = panggung.entri;
    $("judul-premium").textContent = m.nama;
    premiumPenuh.showModal();
    document.body.classList.add("dialog-buka");
    putar(isiPremium);
  };
  dekatPremium.observe(panggung);
  if (m.gulung) lihatPremium.observe(panggung);
  return el("article", { className: "motion premium" }, panggung,
    el("h2", { textContent: m.nama }),
    el("p", { textContent: m.catatan }),
    el("small", { textContent: m.tingkat }),
    el("div", { className: "aksi" }, ulang, penuh, ...(m.gulung ? [el("small", { textContent: "Gulir di dalam kotak" })] : [])),
    el("details", {}, el("summary", { textContent: "Yang dibutuhkan" }), el("ul", {}, ...m.butuh.map((teks) => el("li", { textContent: teks })))),
    el("details", { className: "prompt-premium" }, el("summary", { textContent: "Prompt" }), blokKode("prompt", m.prompt)),
    el("details", {}, el("summary", { textContent: "Lihat kode" }),
      el("p", { className: "petunjuk-kode", textContent: "Di halaman asli, ganti cqh menjadi svh dan cqw menjadi vw, lalu pindahkan scroll dari .layar ke halaman." }),
      editorCSS(m, panggung, () => {
        if (gulirPremium?.panggung === panggung) hentikanGulir();
        if (panggung.shadowRoot.firstChild) putar(panggung);
      }), blokKode("HTML", m.html), ...(m.js ? [blokKode("JS", m.js)] : [])));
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
  const aplikasi = Object.hasOwn(agentRepo, a.nama) ? agentRepo[a.nama] : [];
  const tidakDisebut = "Tidak disebut di README-nya";
  const model = [
    ["Claude", "claude.svg", "Claude Code"],
    ["ChatGPT", "openai.svg", "Codex"],
    ["Gemini", "gemini.svg", "Gemini CLI", "Antigravity"],
    ["Grok", "grok.svg", "Grok Build", "OpenCode"],
    ["DeepSeek", "deepseek.svg", "OpenCode", "Claude Code"],
    ["GLM", "zai.svg", "ZCode", "OpenCode", "Claude Code"],
    ["Kimi", "kimi.svg", "Kimi Code", "OpenCode", "Claude Code"],
    ["Qwen", "qwen.svg", "Qwen Code", "OpenCode", "Claude Code"],
    ["MiniMax", "minimax.svg", "MiniMax Code", "OpenCode", "Claude Code"],
    ["Mistral", "mistral.svg", "Mistral Vibe", "OpenCode"],
    ["Muse", "meta.svg", "OpenCode"],
    ["Model lokal lewat Ollama", "x-ollama.svg", "OpenCode"],
  ];
  const baris = (nama, logoModel, bisa, isi) => [
    el("dt", {}, logoModel, nama),
    el("dd", { className: bisa ? "cocok-ya" : "" }, ikon(bisa ? "M5 12l4 4L19 6" : "M5 12h14"), isi),
  ];
  const web = a.web ?? "Tidak bisa langsung";
  return [
    el("dl", { className: "cocok" }, ...model.flatMap(([nama, berkas, ...lewat]) => {
      const ada = lewat.filter((app) => aplikasi.includes(app)).slice(0, nama === "Grok" ? 1 : 2);
      const apiKey = ada.length && !["Claude", "Model lokal lewat Ollama"].includes(nama)
        && ada.every((app) => ["OpenCode", "Claude Code"].includes(app));
      const syarat = apiKey ? ", pakai API key" : berkas === "x-ollama.svg" ? " (pakai model lokal)" : "";
      const awalan = nama === "Grok" && ada[0] === "OpenCode" ? "lewat " : "Bisa, lewat ";
      return baris(nama, el("img", { src: `logo/${berkas}`, width: 20, height: 20, alt: "", loading: "lazy" }),
        ada.length > 0, ada.length ? `${awalan}${ada.join(" atau ")}${syarat}` : tidakDisebut);
    }), ...baris("Chat di web", ikon("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a16 16 0 0 0 0 18 16 16 0 0 0 0-18z"),
      /^bisa\b/i.test(web.trim()), web)),
    el("h3", { textContent: "Aplikasi yang disebut di README" }),
    aplikasi.length ? el("ul", { className: "label-aplikasi" }, ...aplikasi.map((nama) => el("li", { textContent: nama })))
      : el("p", { className: "catatan-aplikasi", textContent: /skill/i.test(a.jenis)
        ? "README tidak menyebut aplikasi. Skill berformat SKILL.md umumnya bisa dipasang lewat npx skills add."
        : tidakDisebut }),
  ];
}

function ubinLogo(t) {
  const berkas = t.logo ?? (Object.hasOwn(logo, t.nama) ? logo[t.nama] : undefined);
  return el("span", { className: berkas ? "logo" : "logo logo-huruf", ariaHidden: "true" },
    berkas ? el("img", { src: `logo/${encodeURIComponent(berkas)}`, alt: "", loading: "lazy" }) : [...t.nama][0].toUpperCase());
}

function catatanPilihan() {
  return el("p", { className: "catatan-pilihan", textContent: "Berdasarkan skor per 23-24 Desember 2026. Model terbaik berubah cepat, jadi anggap ini titik awal." });
}

function kartuPilihan(p) {
  const model = daftarModel();
  const pilihan = p.pilihan.map((saran) => ({ ...saran, tier: model.find((t) => t.nama === saran.model) }));
  return el("details", { className: "baris pilih-kartu" },
    el("summary", {}, el("h2", { textContent: p.nama }),
      el("div", { className: "pilih-logo" }, ...pilihan.map(({ tier, model }) => ubinLogo(tier ?? { nama: model }))),
      el("p", { textContent: p.cocok })),
    el("div", { className: "isi-alat pilih-isi" },
      el("h3", { textContent: "Rekomendasi" }),
      el("ul", { className: "pilih-rekomendasi" }, ...pilihan.map(({ tier, model, peran, alasan }) => {
        const nama = tier ? el("button", { type: "button", className: "model-buka", textContent: model, onclick: () => bukaDetail(tier) }) : model;
        if (tier) nama.setAttribute("aria-haspopup", "dialog");
        return el("li", { className: "kotak" }, ubinLogo(tier ?? { nama: model }), el("strong", {}, nama),
          el("span", { className: "pilih-peran", textContent: peran }), el("p", { textContent: alasan }));
      })),
      el("h3", { textContent: "Dasar penilaian" }), el("p", { textContent: p.dasar }),
      el("h3", { textContent: "Tips" }), el("p", { textContent: p.tips }),
      ...(p.awas?.trim() ? [el("p", { className: "pilih-awas" }, ikon("M12 3l10 18H2zM12 9v4m0 4h.01"), p.awas)] : []),
      el("h3", { textContent: "Sumber" }),
      el("ul", {}, ...p.sumber.map(({ nama, url }) => el("li", {}, tautan(url, nama))))));
}

function kartuTier(t) {
  let nama = t.nama;
  if (t.kategori === "Model AI") {
    nama = el("button", { type: "button", className: "model-buka", textContent: t.nama, onclick: () => bukaDetail(t) });
    nama.setAttribute("aria-haspopup", "dialog");
  }
  return el("li", { className: "kotak" },
    ubinLogo(t),
    el("strong", {}, nama),
    el("span", { className: "nilai", textContent: t.nilai }),
    ...(t.catatan ? [el("small", { textContent: t.catatan })] : []));
}

function ajakanTier() {
  return el("p", { className: "catatan-pilihan" }, "Punya urutan sendiri? ", el("a", { href: "tierlist.html", textContent: "Lihat dan buat tier list kontributor" }));
}

function papanTier(item) {
  const papanRepo = {
    penjelasan: `Diurutkan dari jumlah bintang GitHub per ${tanggal(statusRepo.tanggal)}. Ini mengukur popularitas, bukan kualitas. S mulai 200 ribu, A mulai 100 ribu, B mulai 50 ribu, sisanya C.`,
    sumber: "#repo",
    namaSumber: "Penjelasan tiap repo ada di bagian Repo",
  };
  const papanStack = Object.fromEntries(TIER_STACK.map(({ kasus, butuh }) => [`Stack: ${kasus}`, {
    penjelasan: `${butuh} Urutannya penilaian kami dari biaya, kemudahan klien, dan perawatan, bukan hasil tes. Label kanan: biaya berjalan di luar domain.`,
    sumber: "#hosting",
    namaSumber: "Cek harga paket di Hosting",
  }]));
  return Object.entries({ ...PAPAN, "Repo skill": papanRepo, ...papanStack }).map(([kategori, papan]) => {
    const sumber = papan.sumber.startsWith("#") ? el("a", { href: papan.sumber, textContent: papan.namaSumber }) : tautan(papan.sumber, papan.namaSumber);
    return el("section", { className: Object.hasOwn(papanStack, kategori) ? "papan papan-stack" : "papan" },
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
      const kemajuan = Math.min(1, Math.max(0, waktu - mulai) / 600);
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

function pasangDrawer(drawer, kepala, tutup) {
  const ponsel = matchMedia("(max-width: 760px)");
  const pegangan = drawer.querySelector(".pegangan");
  let tinggiAwal, sentuh, animasi, abaikanKlik;

  function ukuran(penuh) {
    drawer.classList.toggle("drawer-penuh", penuh);
    pegangan.setAttribute("aria-label", penuh ? "Perkecil" : "Perbesar");
    pegangan.setAttribute("aria-expanded", String(penuh));
  }

  function bersihkanGerak() {
    animasi?.cancel();
    animasi = undefined;
    drawer.classList.remove("drawer-gerak");
    for (const properti of ["height", "transform", "border-radius"]) drawer.style.removeProperty(properti);
  }

  function posisi() {
    const gaya = getComputedStyle(drawer);
    return { height: gaya.height, transform: gaya.transform, borderRadius: gaya.borderRadius };
  }

  function selesaikan(penuh, menutup = false) {
    tinggiAwal ??= drawer.offsetHeight;
    const asal = posisi();
    bersihkanGerak();
    ukuran(penuh);
    const akhir = posisi();
    if (!penuh) tinggiAwal = drawer.offsetHeight;
    if (menutup) akhir.transform = "translateY(100%)";
    const selesai = () => {
      bersihkanGerak();
      if (menutup) {
        drawer.classList.add("drawer-tutup-geser");
        tutup();
      }
    };
    if (gerakTerbatas.matches) selesai();
    else {
      drawer.classList.add("drawer-gerak");
      animasi = drawer.animate([asal, akhir], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });
      animasi.onfinish = selesai;
    }
  }

  function reset() {
    sentuh = tinggiAwal = abaikanKlik = undefined;
    bersihkanGerak();
    ukuran(false);
  }

  drawer.addEventListener("beforetoggle", ({ newState }) => {
    if (newState === "open") {
      reset();
      drawer.classList.remove("drawer-tutup-geser");
    } else if (!drawer.classList.contains("drawer-tutup-geser")) {
      sentuh = undefined;
      bersihkanGerak();
    }
  });
  ponsel.addEventListener("change", reset);
  pegangan.onclick = (e) => {
    if (ponsel.matches && !(e.detail && abaikanKlik)) selesaikan(!drawer.classList.contains("drawer-penuh"));
  };
  drawer.addEventListener("pointerdown", (e) => {
    if (!ponsel.matches || !e.isPrimary || e.button !== 0 || sentuh) return;
    const zona = e.target.closest(`.pegangan, ${kepala}`);
    if (!zona || (zona !== pegangan && e.target.closest("button, a"))) return;
    abaikanKlik = false;
    const penuh = drawer.classList.contains("drawer-penuh");
    if (!penuh && !animasi) tinggiAwal = drawer.offsetHeight;
    const gaya = getComputedStyle(drawer);
    const geser = gaya.transform === "none" ? 0 : new DOMMatrixReadOnly(gaya.transform).m42;
    sentuh = {
      id: e.pointerId, penuh, y: e.clientY, tinggi: drawer.getBoundingClientRect().height, geser,
      terakhir: e.clientY, waktu: e.timeStamp, laju: 0, bergerak: false,
    };
    zona.setPointerCapture(e.pointerId);
  });
  drawer.addEventListener("pointermove", (e) => {
    if (sentuh?.id !== e.pointerId) return;
    const delta = e.clientY - sentuh.y;
    if (!sentuh.bergerak && Math.abs(delta) < 5) return;
    if (!sentuh.bergerak) {
      sentuh.bergerak = abaikanKlik = true;
      bersihkanGerak();
      drawer.classList.add("drawer-gerak");
    }
    const tarik = sentuh.tinggi - sentuh.geser - delta;
    const tinggi = Math.max(tinggiAwal, Math.min(innerHeight, tarik));
    const geser = sentuh.penuh ? 0 : Math.max(0, tinggiAwal - tarik);
    const sudut = (innerHeight - tinggi) / Math.max(1, innerHeight - tinggiAwal) * 16;
    drawer.style.height = `${tinggi}px`;
    drawer.style.transform = `translateY(${geser}px)`;
    drawer.style.borderRadius = `${sudut}px ${sudut}px 0 0`;
    if (e.clientY !== sentuh.terakhir) {
      sentuh.laju = (e.clientY - sentuh.terakhir) / Math.max(1, e.timeStamp - sentuh.waktu);
      sentuh.terakhir = e.clientY;
      sentuh.waktu = e.timeStamp;
    }
  });
  function lepas(e) {
    if (sentuh?.id !== e.pointerId) return;
    const { penuh, y, bergerak, laju, waktu } = sentuh;
    sentuh = undefined;
    if (!bergerak) return;
    const delta = e.clientY - y;
    const cepat = e.timeStamp - waktu < 100 && Math.abs(delta) > 12 && Math.abs(laju) > .5 && delta * laju > 0;
    if (e.type !== "pointerup") selesaikan(penuh);
    else if (penuh) selesaikan(!(delta > 40 || (delta > 0 && cepat)));
    else if (delta < -40 || (delta < 0 && cepat)) selesaikan(true);
    else selesaikan(false, delta > tinggiAwal * .25 || (delta > 0 && cepat));
  }
  for (const acara of ["pointerup", "pointercancel", "lostpointercapture"]) drawer.addEventListener(acara, lepas);
}

pasangDrawer(detail, ".detail-kepala", () => detail.close());
pasangDrawer($("panel"), "#judul-panel", () => $("panel").hidePopover());

function tanggal(teks) {
  const waktu = Date.parse(teks);
  return Number.isFinite(waktu) ? formatTanggal.format(waktu) : "Belum ada data";
}

function ringkasRepo(status, hitung) {
  const hari = (teks) => Math.floor(Date.parse(teks) / 86400000);
  const umur = hari(statusRepo.tanggal) - hari(status?.diperbarui);
  let label = "Status belum tercatat";
  let warna = "";
  if (status?.arsip) [label, warna] = ["Diarsipkan", "merah"];
  else if (umur <= 30) [label, warna] = ["Aktif", "hijau"];
  else if (umur <= 180) [label, warna] = ["Jarang diperbarui", "kuning"];
  else if (umur > 180) [label, warna] = ["Lama tidak diperbarui", "merah"];
  const total = hitung?.reduce((jumlah, n) => jumlah + n, 0);
  const opini = total == null ? "Opini belum terhitung" : total < 20 ? `${angka(total)} opini, masih sedikit` : `${Math.round(hitung[0] / total * 100)}% positif dari ${angka(total)} opini`;
  return el("div", { className: "ringkas-repo" },
    el("span", {}, ikon("M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"), status?.bintang == null ? "Bintang belum tercatat" : formatBintang.format(status.bintang)),
    el("span", { className: `status-repo ${warna}`, textContent: label }), opini);
}

function opiniPublik(opini = {}) {
  const isi = el("section", { className: "opini-repo" }, el("h3", { textContent: "Opini publik" }));
  const label = [["positif", "Positif"], ["biasa", "Biasa saja"], ["negatif", "Negatif"]];
  if (opini.hitung) {
    const batang = el("div", { className: "batang-opini", ariaHidden: "true" },
      ...opini.hitung.map((n) => el("span", { style: `flex-grow: ${n}` })));
    const legenda = opini.hitung.map((n, i) => `${angka(n)} ${label[i][1].toLowerCase()}`).join(", ");
    isi.append(batang, el("p", { textContent: legenda }));
  }
  for (const [kunci, judul] of [["dipuji", "Sering dipuji"], ["dikeluhkan", "Sering dikeluhkan"]]) {
    const teks = Array.isArray(opini[kunci]) ? opini[kunci].join(", ") : opini[kunci];
    if (teks?.trim()) isi.append(el("p", {}, el("strong", { textContent: `${judul}: ` }), teks));
  }
  for (const [kunci, judul] of label) {
    if (!opini[kunci]?.length) continue;
    isi.append(el("h4", { textContent: judul }), el("ul", {}, ...opini[kunci].map(({ teks, url }) =>
      el("li", {}, `${teks} `, tautan(url, "Sumber")))));
  }
  if (opini.sumber) isi.append(el("small", {}, tautan(opini.sumber, "Dihitung dari Reddit dan Hacker News oleh SI Plugins")));
  if (isi.children.length === 1) isi.append(el("p", { textContent: "Belum ada opini publik yang bisa dicek." }));
  return isi;
}

function rincianRepo(nama, status) {
  const daftarStatus = [["Bintang", angka(status?.bintang, 0)]];
  if (status?.diperbarui) daftarStatus.push(["Terakhir diperbarui", tanggal(status.diperbarui)]);
  if (status?.rilis) daftarStatus.push(["Rilis terakhir", tanggal(status.rilis)]);
  daftarStatus.push(["Lisensi", status?.lisensi ?? (status ? "Tidak standar, cek repo" : "Belum ada data")]);
  const daftarOpini = kontributor.filter((k) => k.repo === nama);
  const url = new URL("https://github.com/azazeldx/perpustakaan-ai/issues/new");
  url.searchParams.set("title", `Opini: ${nama}`);
  url.searchParams.set("body", "Nama: \nNilai (Positif / Biasa saja / Negatif): \nOpini: \n");
  const tulis = tautan(url.href, "Tulis opini");
  tulis.className = "tombol tulis-opini";
  return [
    el("section", { className: "opini-repo" }, el("h3", { textContent: "Status repo" }),
      el("dl", {}, ...daftarStatus.flatMap(([label, nilai]) => barisDetail(label, nilai))),
      ...(status && statusRepo.tanggal ? [el("small", { textContent: `Dicek ${tanggal(statusRepo.tanggal)}` })] : [])),
    opiniPublik(opiniRepo[nama]),
    el("section", { className: "opini-repo" }, el("h3", { textContent: "Opini kontributor" }),
      daftarOpini.length ? el("ul", {}, ...daftarOpini.map((k) => el("li", {},
        el("strong", { textContent: k.nama }), ` · ${k.nilai} · ${tanggal(k.tanggal)}`, el("p", { textContent: k.teks }))))
        : el("p", { textContent: "Belum ada opini. Jadilah yang pertama." }), tulis),
  ];
}

function daftarContoh(contoh) {
  return el("ul", {}, ...contoh.map((teks) => el("li", { textContent: teks })));
}

function rincianDemo(nama, d, kartu) {
  const hasil = el("div", { className: "hasil-demo" });
  if (d.demo) {
    const muat = el("button", { type: "button", className: "tombol", textContent: "Coba langsung" });
    const panggung = el("div");
    muat.onclick = () => {
      const bingkai = el("iframe", { title: `Demo ${nama}` });
      bingkai.setAttribute("sandbox", "allow-scripts");
      bingkai.srcdoc = d.demo;
      panggung.replaceChildren(bingkai);
      muat.textContent = "Muat ulang";
    };
    kartu.addEventListener("toggle", () => {
      if (kartu.open) return;
      panggung.replaceChildren();
      muat.textContent = "Coba langsung";
    });
    hasil.append(muat, el("small", { textContent: "Memuat library asli dari CDN, butuh internet." }), panggung);
  } else {
    hasil.append(el("strong", { textContent: "Contoh keluaran" }),
      el("small", { textContent: "Ilustrasi, bukan hasil sungguhan." }),
      el("pre", { className: "keluaran-demo", textContent: d.keluaran, tabIndex: 0 }));
  }
  return el("section", { className: "tambahan-alat" },
    el("h3", { textContent: "Cocok untuk" }), el("p", { textContent: d.cocok }),
    daftarContoh(d.contoh),
    el("dl", {}, ...barisDetail("Kurang cocok kalau", d.kurang)),
    el("h3", { textContent: "Hasilnya" }), hasil, blokKode("kode", d.kode));
}

function kartuAlat(a, bagian) {
  const repo = bagian === "repo";
  const kartu = el("details", { className: repo ? "baris baris-repo" : "baris" });
  const isi = el("div", { className: "isi-alat" });
  const status = repo ? statusRepo.repo?.[a.nama] : undefined;
  if (repo) {
    if (Object.hasOwn(gunaRepo, a.nama)) {
      const g = gunaRepo[a.nama];
      isi.append(el("section", { className: "tambahan-alat" },
        el("h3", { textContent: "Kenapa pakai ini" }), el("p", { textContent: g.alasan }),
        el("h3", { textContent: "Contoh pemakaian" }), daftarContoh(g.contoh),
        el("dl", {}, ...barisDetail("Tidak perlu kalau", g.lewati))));
    }
    isi.append(...rincianRepo(a.nama, status), el("h3", { textContent: "Bisa dipakai di mana" }), ...kecocokan(a));
  }
  if (bagian === "library" && Object.hasOwn(DEMO, a.nama)) {
    isi.append(rincianDemo(a.nama, DEMO[a.nama], kartu));
  }
  if (a.baseUrl) isi.append(el("h3", { textContent: "Base URL" }), blokKode("alamat", a.baseUrl));
  if (a.pasang) isi.append(el("h3", { textContent: a.pasangWindows ? "Pasang di macOS / Linux" : "Pasang" }), blokKode("perintah", a.pasang));
  if (a.pasangWindows) isi.append(el("h3", { textContent: "Pasang di Windows (PowerShell)" }), blokKode("perintah Windows", a.pasangWindows));
  isi.append(
    el("h3", { textContent: "Cara pakai" }),
    el("ol", {}, ...a.pakai.map((langkah) => el("li", { textContent: langkah }))),
    tautan(a.url, `Buka halaman ${a.nama}`));
  kartu.append(
    el("summary", {},
      el("h2", { className: "judul-alat" }, ubinLogo(a), el("span", { textContent: a.nama })),
      el("span", { className: "kategori", textContent: a.jenis ? `${a.kategori}, ${a.jenis}` : a.kategori }),
      el("p", { textContent: a.fungsi }),
      ...(repo ? [ringkasRepo(status, opiniRepo[a.nama]?.hitung)] : [])),
    isi);
  return kartu;
}

function kartuStack(s) {
  const namaBerlogo = s.bagian.filter(({ nama }) => Object.hasOwn(logo, nama) && logo[nama]).slice(0, 6);
  const daftar = el("ul", { className: "bagian-stack" }, ...s.bagian.map(({ nama, peran, alasan }) => {
    const tujuan = LIBRARY.some((a) => a.nama === nama) ? "library"
      : VENDOR.some((a) => a.nama === nama) ? "vendor" : "";
    const judul = tujuan ? el("a", { href: `#${tujuan}//${encodeURIComponent(nama)}`, textContent: nama }) : nama;
    return el("li", {}, ubinLogo({ nama }), el("div", {},
      el("small", { textContent: peran }), el("strong", {}, judul), el("p", { textContent: alasan })));
  }));
  return el("details", { className: "baris stack" },
    el("summary", {}, el("h2", { textContent: s.nama }), el("span", { className: "kategori", textContent: s.kategori }),
      el("p", { textContent: s.cocok }),
      ...(namaBerlogo.length ? [el("div", { className: "logo-stack" }, ...namaBerlogo.map(({ nama }) => ubinLogo({ nama })))] : [])),
    el("div", { className: "isi-alat pilih-isi" },
      el("p", { textContent: s.alasan }),
      el("h3", { textContent: "Susunannya" }), daftar,
      el("h3", { textContent: "Mulai" }), blokKode("langkah", s.mulai),
      el("dl", {}, ...barisDetail("Jangan dipakai kalau", s.hindari), ...barisDetail("Kalau sudah ramai", s.naik))));
}

function tautanHosting(tempat, paket) {
  const teks = `${tempat}, ${paket}`;
  if (!BAGIAN.hosting.data.some((h) => h.nama === tempat)) return teks;
  return el("a", { href: `#hosting//${encodeURIComponent(tempat)}`, textContent: teks, onclick: (e) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && location.hash === e.currentTarget.hash) buka();
  } });
}

function labelStack(stack) {
  return el("ul", { className: "label-aplikasi" }, ...stack.map((textContent) => el("li", { textContent })));
}

function awalHosting() {
  const awal = document.createDocumentFragment();
  if (typeof COCOK_HOSTING !== "undefined" && COCOK_HOSTING.length) {
    awal.append(el("details", { className: "baris", open: true },
      el("summary", {}, el("h2", { textContent: "Mulai dari kebutuhanmu" })),
      el("div", { className: "isi-alat" },
        el("ul", { className: "kotak-hosting" }, ...COCOK_HOSTING.map((h) => el("li", { className: "kotak" },
          el("strong", { textContent: h.kebutuhan }), el("p", { textContent: h.stack }),
          el("p", {}, tautanHosting(h.tempat, h.paket)), el("p", { textContent: h.biaya }),
          el("p", { textContent: h.alasan })))))));
  }
  for (const k of typeof KASUS_HOSTING === "undefined" ? [] : KASUS_HOSTING) {
    awal.append(el("details", { className: "baris" },
      el("summary", {}, el("h2", { textContent: k.nama }), el("span", { className: "kategori", textContent: "Contoh nyata" }),
        el("p", { textContent: k.hasil })),
      el("div", { className: "isi-alat isi-hosting" },
        labelStack(k.stack), el("p", { textContent: k.ukuran }), el("p", {}, tautanHosting(k.tempat, k.paket)),
        el("p", { textContent: k.biaya }), el("h3", { textContent: "Pelajaran" }), daftarContoh(k.pelajaran),
        tautan(k.url, `Buka situs ${k.nama}`))));
  }
  return awal;
}

function kartuHosting(h) {
  return el("details", { className: "baris" },
    el("summary", {}, el("h2", { className: "judul-alat" }, ubinLogo(h), el("span", { textContent: h.nama })),
      el("span", { className: "kategori", textContent: h.kategori }), el("p", { textContent: h.cocok })),
    el("div", { className: "isi-alat isi-hosting" },
      el("dl", {}, ...barisDetail("Kurang cocok kalau", h.kurang)),
      el("h3", { textContent: "Stack" }), labelStack(h.stack),
      el("h3", { textContent: "Paket" }),
      el("ul", { className: "kotak-hosting" }, ...h.paket.map((p) => el("li", { className: "kotak" },
        el("strong", { textContent: p.nama }), el("strong", { className: "nilai", textContent: p.harga }),
        el("p", { textContent: p.spek }), el("p", { textContent: p.untuk })))),
      el("p", { className: "pilih-awas" }, ikon("M12 3l10 18H2zM12 9v4m0 4h.01"), h.catatan),
      tautan(h.url, `Buka situs ${h.nama}`),
      el("small", { textContent: "Harga dicek 24 Desember 2026, bisa berubah." })));
}

function kartuReferensi(r) {
  const gambar = tautan(r.url, "");
  gambar.className = "tangkapan";
  gambar.tabIndex = -1;
  gambar.ariaHidden = "true";
  gambar.append(el("img", { src: `referensi/${r.gambar}`, alt: "", width: 720, height: 450, loading: "lazy" }));
  return el("article", { className: "motion referensi" },
    gambar,
    el("h2", { textContent: r.nama }),
    el("p", { textContent: r.alasan }),
    el("p", { className: "tiru" }, el("strong", { textContent: "Yang bisa ditiru: " }), r.tiru),
    labelStack(r.teknik),
    el("p", { className: "aksi-referensi" },
      tautan(r.url, `Buka ${r.nama}`),
      el("a", { href: `#premium/${encodeURIComponent(r.mirip)}`, textContent: `Demo ${r.mirip}` })));
}

addEventListener("message", ({ origin, source, data }) => {
  if (origin !== "https://www.instagram.com" || typeof data !== "string") return;
  let pesan;
  try { pesan = JSON.parse(data); } catch { return; }
  const tinggi = pesan?.type === "MEASURE" && Number(pesan.details?.height);
  if (!(tinggi > 0)) return;
  const bingkai = [...document.querySelectorAll(".layar iframe")].find((f) => f.contentWindow === source);
  if (bingkai) bingkai.style.height = `${tinggi}px`;
});

let pernahDiputar = false;

function hentikanVideo(semua) {
  if (!pernahDiputar) return;
  for (const bingkai of document.querySelectorAll(".layar iframe")) {
    if (!bingkai.style.height || (!semua && bingkai.checkVisibility())) continue;
    const baru = bingkai.cloneNode();
    baru.style.height = "";
    bingkai.replaceWith(baru);
  }
  if (semua) pernahDiputar = false;
}

window.addEventListener("blur", () => setTimeout(() => {
  if (document.activeElement?.matches(".layar iframe")) pernahDiputar = true;
}));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) hentikanVideo(true);
});

function pengirimVideo(nama) {
  const foto = PENGIRIM[nama];
  return el("p", { className: "pengirim" },
    foto ? el("img", { src: `foto/${foto}`, alt: "", width: 32, height: 32, loading: "lazy" })
      : el("span", { textContent: nama[0], ariaHidden: "true" }),
    `Dibagikan oleh ${nama}`);
}

function kartuVideo(v) {
  return el("article", { className: "motion" },
    el("div", { className: "layar" }, el("iframe", {
      loading: "lazy",
      title: v.judul,
      allow: "autoplay; encrypted-media; fullscreen; picture-in-picture",
      src: `https://www.instagram.com${new URL(v.url).pathname.replace(/\/?$/, "/")}embed/`,
    })),
    pengirimVideo(v.dari),
    el("h2", { textContent: v.judul }),
    el("p", { textContent: v.catatan }),
    ...(v.poin ? [el("details", {}, el("summary", { textContent: `Isi lengkap (${v.poin.length})` }),
      el("ol", {}, ...v.poin.map((textContent) => el("li", { textContent }))))] : []),
    el("p", {}, `Oleh ${v.kreator}. `, tautan(v.url, "Buka di Instagram")));
}

function isiBagian(id, b) {
  const tambahan = id === "repo" ? gunaRepo : id === "library" ? DEMO : {};
  b.item = b.data.map((data) => {
    const rincian = Object.hasOwn(tambahan, data.nama) ? Object.values(tambahan[data.nama]) : [];
    return {
      data,
      teks: [...Object.values(data), ...rincian,
        ...(data.pilihan?.flatMap(({ model, alasan }) => [model, alasan]) ?? []),
        ...(id === "stack" ? data.bagian.flatMap((b) => Object.values(b)) : []),
        ...(id === "hosting" ? data.paket.flatMap((p) => Object.values(p)) : [])].flat().join(" ").toLowerCase(),
      node: b.kartu(data, id),
    };
  });
  b.wadah.replaceChildren(
    ...(b.awal ? [b.awal()] : []),
    ...(b.susun ? b.susun(b.item) : b.item.map((i) => i.node)));
  const nama = [...new Set(b.data.map((d) => d.kategori))];
  b.kategori = (nama.length > 1 ? ["", ...nama] : []).map((k) => {
    const link = () => el("a", { href: k ? `#${id}/${encodeURIComponent(k)}` : `#${id}` },
      el("span", { textContent: k || "Semua" }), el("span", { className: "angka" }));
    return { nama: k, link: link(), opsi: link() };
  });
  b.sub.replaceChildren(...b.kategori.filter((k) => k.nama).map((k) => k.link));
}

for (const [id, b] of Object.entries(BAGIAN)) {
  const daftar = [kartuAlat, kartuPilihan, kartuStack, kartuHosting].includes(b.kartu);
  b.wadah = el("div", { className: b.susun ? "" : b.kartu === kartuPremium ? "grid grid-premium" : daftar ? "daftar" : "grid", hidden: true });
  b.angka = el("span", { className: "angka" });
  b.link = el("a", { href: `#${id}` }, ikon(b.ikon), el("span", { textContent: b.label }), b.angka);
  b.sub = el("div", { className: "sub" });
  b.kategori = [];
  if (!b.berkas) isiBagian(id, b);
  $("nav").append(b.link, b.sub);
  $("isi").append(b.wadah);
}
$("nav").prepend(el("a", { href: "karir.html", title: "Jalur belajar untuk 12 karir" }, ikon("M12 21v-9M12 17l-4-3M12 15l4-3M12 3a5 5 0 0 1 5 5 4 4 0 0 1-1 7H8a4 4 0 0 1-1-7 5 5 0 0 1 5-5z"), el("span", { textContent: "Pohon karir" })));
$("nav").append(el("a", { href: "tierlist.html", title: "Tier list buatan kontributor" }, ikon("M4 5h4v4H4zM11 7h9M4 15h4v4H4zM11 17h5M19 14v6M16 17h6"), el("span", { textContent: "Tier kontributor" })));
$("nav").append(el("a", { href: "kontribusi.html", title: "Kirim isi untuk perpustakaan" }, ikon("M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"), el("span", { textContent: "Kontribusi" })));

function berkasData(nama, jumlah) {
  return [`data/${nama}.js`, ...Array.from({ length: jumlah }, (_, i) => `data/${nama}-${i + 1}.js`)];
}

function muatSkrip(src) {
  return new Promise((selesai, gagal) => {
    const skrip = el("script", { src, onload: selesai, onerror: () => {
      skrip.remove();
      gagal();
    } });
    document.head.append(skrip);
  });
}

function muatBagian(id, b) {
  if (b.item || b.gagal) return;
  if (b.muat) return b.muat;
  b.wadah.replaceChildren(...Array.from({ length: 3 }, () => el("div", { className: "kerangka", ariaHidden: "true" })));
  b.muat = (async () => {
    while (b.berkas.length) {
      try {
        await muatSkrip(b.berkas[0]);
      } catch {
        b.gagal = true;
        b.wadah.replaceChildren(el("button", { className: "tombol", type: "button", textContent: "Coba lagi", onclick: () => {
          b.gagal = false;
          muatBagian(id, b);
          saring();
        } }));
        return;
      }
      b.berkas.shift();
    }
    b.data = b.ambil();
    isiBagian(id, b);
  })().finally(() => {
    b.muat = undefined;
    if (b === aktif && b.item) buka();
    else saring();
  });
  return b.muat;
}

async function muatBelakangan() {
  for (const [id, b] of Object.entries(BAGIAN)) {
    if (b.berkas) await muatBagian(id, b);
  }
}

function saring() {
  const kata = $("cari").value.toLowerCase().split(/\s+/).filter(Boolean);
  let tampil = 0;
  const lain = [];
  for (const b of Object.values(BAGIAN)) {
    if (!b.item) continue;
    const dari = b === aktif && b === BAGIAN.video ? pengirim : "";
    const cocok = b.item.filter((i) => (!dari || i.data.dari === dari) && kata.every((k) => i.teks.includes(k)));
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
    !aktif.item ? (aktif.gagal ? "Gagal memuat. Cek koneksi." : "Memuat...")
    : !aktif.data.length ? (aktif === BAGIAN.video ? "Belum ada isi. Kirim link reel pertama untuk mulai mengisi rak ini." : "Belum ada isi.")
    : tampil ? `${tampil} dari ${aktif.data.length} ditampilkan`
    : aktif === BAGIAN.video && pengirim && !VIDEO.some((v) => v.dari === pengirim) ? `Belum ada video dari ${pengirim}.`
    : `Tidak ada yang cocok di ${kategori || aktif.judul}. ${lain.length ? `Di bagian lain ada: ${lain.join(", ")}.` : "Coba kata lain."}`;
  hentikanVideo(false);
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
  const [id, kode, nama] = location.hash.slice(1).split("/");
  aktif = Object.hasOwn(BAGIAN, id) ? BAGIAN[id] : BAGIAN.motion;
  if (!aktif.item) muatBagian(id, aktif);
  const tujuan = nama && [BAGIAN.library, BAGIAN.vendor, BAGIAN.hosting].includes(aktif)
    ? aktif.item?.find((i) => encodeURIComponent(i.data.nama) === nama) : undefined;
  kategori = tujuan ? "" : aktif.kategori.find((k) => encodeURIComponent(k.nama) === kode)?.nama ?? "";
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
  $("gerak").hidden = $("kecepatan").hidden = !aktif.item || (aktif !== BAGIAN.motion && aktif.kartu !== kartuPremium);
  $("pengirim").hidden = aktif !== BAGIAN.video;
  document.title = `${aktif.judul} | Perpustakaan AI`;
  saring();
  if (tujuan?.node.hidden) {
    $("cari").value = "";
    saring();
  }
  animasikanMasuk();
  if (tujuan) {
    tujuan.node.open = true;
    const summary = tujuan.node.querySelector("summary");
    summary.scrollIntoView({ block: "center" });
    summary.focus({ preventScroll: true });
    return true;
  }
}

function labelGerak() {
  $("gerak").textContent = gerak ? "Hentikan gerakan" : "Jalankan gerakan";
}

$("gerak").onclick = () => {
  gerak = !gerak;
  labelGerak();
  if (!gerak) hentikanGulir();
  for (const { node } of BAGIAN.motion.item) {
    const panggung = node.querySelector(".panggung");
    putar(panggung);
    if (!gerak) diamkan(panggung);
  }
  for (const panggung of document.querySelectorAll(".panggung-premium")) {
    if (!panggung.shadowRoot.firstChild) continue;
    clearTimeout(panggung.timerPutar);
    if (gerak) putar(panggung);
    else diamkan(panggung);
  }
  lanjutOtomatis();
};
document.querySelectorAll("input[name=kecepatan]").forEach((input) => input.addEventListener("change", () => {
  for (const panggung of document.querySelectorAll(".panggung, .panggung-premium")) {
    if (panggung.shadowRoot.firstChild) terapkanKecepatan(panggung);
  }
}));
$("pengirim").append(...["", ...Object.keys(PENGIRIM)].map((nama) => el("label", {},
  el("input", { type: "radio", name: "pengirim", value: nama, checked: !nama, onchange: () => {
    pengirim = nama;
    saring();
  } }), nama || "Semua")));
function lipatSisi(ringkas) {
  document.body.classList.toggle("ringkas", ringkas);
  const nama = ringkas ? "Buka sidebar" : "Lipat sidebar";
  $("lipat").title = nama;
  $("lipat").setAttribute("aria-label", nama);
  $("lipat").setAttribute("aria-expanded", String(!ringkas));
  for (const b of Object.values(BAGIAN)) b.link.title = ringkas ? b.label : "";
}

lipatSisi(document.body.classList.contains("ringkas"));
$("lipat").onclick = () => {
  const ringkas = !document.body.classList.contains("ringkas");
  lipatSisi(ringkas);
  try { localStorage.setItem("sidebar", ringkas ? "ringkas" : "lebar"); } catch {}
};
$("cari").oninput = saring;
$("nav").onclick = $("panel").onclick = (e) => {
  if (e.target.closest("a")) e.currentTarget.hidePopover?.();
};
window.addEventListener("hashchange", () => {
  const pindah = () => {
    const lama = aktif;
    if (buka()) return;
    scrollTo(0, 0);
    if (aktif !== lama) $("judul").focus({ preventScroll: true });
  };
  if (document.startViewTransition && matchMedia("(min-width: 761px)").matches) document.startViewTransition(pindah);
  else pindah();
});
labelGerak();
buka();
window.addEventListener("load", () => {
  if ("requestIdleCallback" in window) requestIdleCallback(muatBelakangan);
  else setTimeout(muatBelakangan, 1500);
}, { once: true });
