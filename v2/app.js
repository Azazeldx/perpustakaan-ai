const $ = (id) => document.getElementById(id);

const el = (tag, props = {}, ...anak) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in n ? (n[k] = v) : n.setAttribute(k, v);
  n.append(...anak);
  return n;
};

const denganKode = (teks) => teks.split("`").map((t, i) => (i % 2 ? el("code", {}, t) : t));

const linkLuar = (url, ...isi) => el("a", { href: url, target: "_blank", rel: "noopener" }, ...isi);

function tombolSalin(label, teks, nama) {
  const tombol = el("button", { type: "button", className: "tombol", "aria-label": `${label}: ${nama}` }, label);
  const status = el("span", { className: "sr", role: "status" });
  let jeda;
  tombol.onclick = async () => {
    let pesan = "Tersalin";
    try {
      await navigator.clipboard.writeText(teks);
    } catch {
      pesan = "Gagal salin";
    }
    clearTimeout(jeda);
    tombol.textContent = status.textContent = pesan;
    jeda = setTimeout(() => {
      tombol.textContent = label;
      status.textContent = "";
    }, 2000);
  };
  return el("span", { className: "salin" }, tombol, status);
}

const dialog = $("dialog");
$("dialog-tutup").onclick = () => dialog.close();
dialog.onclose = () => $("dialog-isi").replaceChildren();

function bukaDialog(judul, ...isi) {
  $("dialog-judul").textContent = judul;
  $("dialog-isi").replaceChildren(...isi);
  dialog.showModal();
}

const DASAR = `
  *, ::before, ::after { box-sizing: border-box; }
  .isi { display: grid; place-items: center; height: 100%; overflow: hidden; color: #ffe14d; }
  button { cursor: pointer; }
  :focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  .kotak { width: 72px; height: 72px; padding: 0; border: 0; border-radius: 16px; background: #ffe14d; }
  .kotak.kecil { width: 36px; height: 36px; border-radius: 8px; }
  .kotak.lebar { width: 160px; }
  .deret { display: flex; gap: 10px; }
  .tumpuk { display: grid; gap: 10px; }
  .besar { font-size: 24px; font-weight: 600; }
  .panel { padding: 12px 16px; border: 0; border-radius: 12px; background: #444; color: #fff; }
  .panel p { margin: 8px 0 0; }
  .tombol { padding: 10px 20px; border: 0; border-radius: 999px; background: #ffe14d; color: #111; font: inherit; font-weight: 500; }
  .polos { padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  .gulir { width: 100%; height: 100%; overflow: auto; outline-offset: -2px; color: inherit; }
  .gulir p { margin: 0; padding: 36px 24px; color: #fff; text-align: center; }
  .gulir .kotak { margin: 0 auto 32px; }
`;

const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)");

const kodeMotion = (m) =>
  m.gerak
    ? `${m.css}\n@media (prefers-reduced-motion: reduce) {\n  ${m.gerak} { animation: none; transition: none; }\n}`
    : m.css;

const pengamat = new IntersectionObserver(
  (daftar) => {
    for (const { isIntersecting, target } of daftar) {
      if (!isIntersecting) continue;
      pengamat.unobserve(target);
      target.mulai(kurangiGerak.matches);
    }
  },
  { threshold: 0.5 },
);

function kartuMotion(m) {
  const panggung = el("div", { className: "panggung" });
  const akar = panggung.attachShadow({ mode: "open" });
  akar.innerHTML = `<style>${DASAR}${m.css}</style><div class="isi">${m.html}</div>`;

  let jeda;
  panggung.mulai = (diam) => {
    clearTimeout(jeda);
    akar.lastChild.innerHTML = m.html;
    const animasi = akar.getAnimations();
    const terus = animasi.filter((a) => a.effect.getComputedTiming().endTime === Infinity);
    if (diam) for (const a of animasi) terus.includes(a) ? a.pause() : a.finish();
    else jeda = setTimeout(() => terus.forEach((a) => a.pause()), 4500);
  };
  if (!m.coba) pengamat.observe(panggung);

  const kode = kodeMotion(m);
  const lihat = () =>
    bukaDialog(
      m.nama,
      ...[["HTML", m.html], ["CSS", kode]].map(([jenis, isi]) =>
        el(
          "section",
          { className: "kode" },
          el("header", {}, el("h3", {}, jenis), tombolSalin(`Salin ${jenis}`, isi, m.nama)),
          el("pre", { tabIndex: 0, role: "region", "aria-label": `Kode ${jenis}` }, el("code", {}, isi)),
        ),
      ),
    );

  return el(
    "article",
    { className: "kartu" },
    panggung,
    el("h2", {}, m.nama),
    el("p", {}, m.kapan),
    el(
      "div",
      { className: "aksi" },
      m.coba
        ? el("span", { className: "petunjuk" }, m.coba)
        : el("button", { type: "button", className: "tombol", "aria-label": `Ulangi: ${m.nama}`, onclick: () => panggung.mulai(false) }, "Ulangi"),
      el("button", { type: "button", className: "tombol", "aria-label": `Lihat kode: ${m.nama}`, onclick: lihat }, "Lihat kode"),
      tombolSalin("Salin CSS", kode, m.nama),
    ),
  );
}

const tempatKetik = (perintah) =>
  perintah.startsWith("/") ? "Di chat agent" : /^(irm |Invoke-|Unblock-|\.\\)/.test(perintah) ? "Di PowerShell" : "Di terminal";

function barisAlat(a) {
  const pasang = a.pasang.flatMap((p, i) => {
    const tempat = tempatKetik(p);
    const baris = el("div", { className: "perintah" }, el("code", {}, p), tombolSalin("Salin", p, p));
    return i && tempatKetik(a.pasang[i - 1]) === tempat ? [baris] : [el("h3", {}, tempat), baris];
  });
  return el(
    "article",
    { className: "baris" },
    el("header", {}, el("h2", {}, linkLuar(a.url, a.nama)), el("p", {}, a.kategori)),
    el(
      "div",
      {},
      el("p", {}, a.isi),
      ...pasang,
      el("h3", {}, "Cara pakai"),
      el("ol", {}, ...a.pakai.map((p) => el("li", {}, ...denganKode(p)))),
      ...(a.catatan ? [el("p", { className: "catatan" }, ...denganKode(a.catatan))] : []),
    ),
  );
}

function barisVideo(v) {
  const [, jenis, id] = v.url.match(/instagram\.com\/(reel|p)\/([\w-]+)/);
  const putar = () =>
    bukaDialog(
      v.nama,
      el("iframe", { src: `https://www.instagram.com/${jenis}/${id}/embed/`, title: `Video Instagram dari ${v.kreator}`, allow: "encrypted-media; fullscreen" }),
    );
  return el(
    "article",
    { className: "baris" },
    el("header", {}, el("h2", {}, v.nama), el("p", {}, linkLuar(`https://www.instagram.com/${v.kreator}/`, `@${v.kreator}`))),
    el(
      "div",
      {},
      el("p", {}, v.catatan),
      el(
        "div",
        { className: "aksi" },
        el("button", { type: "button", className: "tombol utama", "aria-label": `Putar: ${v.nama}`, onclick: putar }, "Putar di sini"),
        linkLuar(v.url, "Buka di Instagram"),
      ),
    ),
  );
}

const BAGIAN = {
  motion: { judul: "Motion CSS", sub: "Contoh hidup, tinggal salin kodenya.", data: MOTION, buat: kartuMotion, kelas: "grid" },
  repo: { judul: "Repo AI", sub: "Yang berguna buat agent, dikelompokkan menurut kegunaannya.", data: REPO, buat: barisAlat, kelas: "daftar" },
  extension: { judul: "Extension", sub: "Untuk VS Code dan browser.", data: EXTENSION, buat: barisAlat, kelas: "daftar" },
  harness: { judul: "AI harness", sub: "Aplikasi yang menjalankan model AI buat baca, edit, dan jalankan kode.", data: HARNESS, buat: barisAlat, kelas: "daftar" },
  video: { judul: "Video tips", sub: "Dari Instagram, lengkap dengan inti isinya.", data: VIDEO, buat: barisVideo, kelas: "daftar" },
};

for (const [id, b] of Object.entries(BAGIAN)) {
  b.kategori = "Semua";
  b.nav = document.querySelector(`nav a[href="#${id}"]`);
  b.item = b.data.map((d) => ({
    kategori: d.kategori,
    teks: Object.values(d).flat().join(" ").toLowerCase(),
    el: b.buat(d),
  }));
  b.chip = ["Semua", ...new Set(b.data.map((d) => d.kategori))].map((k) => {
    const angka = el("span");
    const tombol = el("button", { type: "button", className: "chip" }, k, angka);
    tombol.onclick = () => {
      b.kategori = k;
      perbarui();
    };
    return { k, tombol, angka };
  });
  b.wadah = el(
    "div",
    { hidden: true },
    el("div", { className: "chips", role: "group", "aria-label": "Kategori" }, ...b.chip.map((c) => c.tombol)),
    el("div", { className: b.kelas }, ...b.item.map((i) => i.el)),
  );
  $("isi").append(b.wadah);
}

const bagianAktif = () => BAGIAN[location.hash.slice(1)] ?? BAGIAN.motion;

function perbarui() {
  const aktif = bagianAktif();
  const kata = $("cari").value.toLowerCase().split(/\s+/).filter(Boolean);

  const lain = [];
  for (const b of Object.values(BAGIAN)) {
    const cocok = b.item.filter((i) => kata.every((k) => i.teks.includes(k)));
    if (b !== aktif && cocok.length) lain.push(`${b.judul} (${cocok.length})`);
    for (const i of b.item) i.el.hidden = !(cocok.includes(i) && (b.kategori === "Semua" || b.kategori === i.kategori));
    for (const c of b.chip) {
      c.angka.textContent = c.k === "Semua" ? cocok.length : cocok.filter((i) => i.kategori === c.k).length;
      c.tombol.setAttribute("aria-pressed", c.k === b.kategori);
    }
    b.wadah.hidden = b !== aktif;
    b.nav.ariaCurrent = b === aktif ? "page" : null;
    b.nav.lastChild.textContent = kata.length ? cocok.length : "";
  }

  $("judul").textContent = aktif.judul;
  $("sub").textContent = aktif.sub;
  document.title = `${aktif.judul} · Perpustakaan AI`;
  $("kosong").textContent = aktif.item.some((i) => !i.el.hidden)
    ? ""
    : `Tidak ada yang cocok di ${aktif.judul}${aktif.kategori === "Semua" ? "" : `, kategori ${aktif.kategori}`}. ${lain.length ? `Adanya di ${lain.join(", ")}.` : "Coba kata lain."}`;
}

$("cari").oninput = perbarui;
addEventListener("hashchange", () => {
  perbarui();
  scrollTo(0, 0);
});
perbarui();
