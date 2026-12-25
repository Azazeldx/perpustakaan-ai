import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import vm from "node:vm";
import { halamanBerversi } from "./versi.mjs";

const folderData = new URL("data/", import.meta.url);
const halaman = readFileSync(new URL("koleksi.html", import.meta.url), "utf8");
assert.doesNotMatch(halaman, /<script\b[^>]*\bsrc=["']data\/(?:premium|komponen|demo)(?:-\d+)?\.js["'?]/,
  "Data Premium, Komponen, dan demo Library harus dimuat belakangan");
const berkas = readdirSync(folderData).sort((a, b) => a.localeCompare(b, "id", { numeric: true }));
const premium = berkas.filter((f) => /^premium.*\.js$/.test(f) && f !== "premium.js");
const kode = [
  "motion.js", "alat.js", ...berkas.filter((f) => /^repo-.*\.js$/.test(f)),
  ...(berkas.includes("premium.js") ? ["premium.js"] : []), ...premium,
  "komponen.js", ...Array.from({ length: 6 }, (_, i) => `komponen-${i + 1}.js`), "pilihan.js",
  ...["status.js", "opini.js", "kontributor.js", "logo.js"].filter((f) => berkas.includes(f)),
  "tier.js", "tier-stack.js", "library.js", "vendor.js", "video.js", "referensi.js", "benchmark.js", "model.js",
  "guna.js", "guna-1.js", "guna-2.js", "guna-3.js", "guna-4.js",
  "demo.js", "demo-1.js", "demo-2.js", "demo-3.js", "stack.js", "hosting.js", "kasus.js",
].map((f) => readFileSync(new URL(f, folderData), "utf8")).join("\n;\n");
const { PENGIRIM, STATUS: status, OPINI: opini, KONTRIBUTOR: kontributor, LOGO: logo, TIER_STACK, GUNA, DEMO, COCOK_HOSTING, KASUS_HOSTING, ...data } = vm.runInNewContext(`${kode}\n;({
  PENGIRIM, MOTION, REPO, TIER, TIER_STACK, EXTENSION, HARNESS, LIBRARY, VENDOR, VIDEO, REFERENSI, KOMPONEN, PILIHAN, BENCHMARK, DETAIL, GUNA, DEMO, STACK, HOSTING, COCOK_HOSTING, KASUS_HOSTING,
  PREMIUM: typeof PREMIUM === "undefined" ? undefined : PREMIUM,
  STATUS: typeof STATUS === "undefined" ? undefined : STATUS,
  OPINI: typeof OPINI === "undefined" ? undefined : OPINI,
  KONTRIBUTOR: typeof KONTRIBUTOR === "undefined" ? undefined : KONTRIBUTOR,
  LOGO: typeof LOGO === "undefined" ? undefined : LOGO,
})`);

const wajibDemo = ["nama", "kategori", "tingkat", "catatan", "prompt", "html", "css"];
const model = data.TIER.filter((d) => d.kategori === "Model AI");
const namaModel = new Set(model.map((d) => d.nama));
const wajib = {
  MOTION: ["nama", "kategori", "catatan", "html", "css"],
  PREMIUM: wajibDemo,
  KOMPONEN: wajibDemo,
  PILIHAN: ["nama", "cocok", "dasar", "tips"],
  REPO: ["nama", "kategori", "url", "fungsi", "jenis"],
  TIER: ["nama", "kategori", "tier", "nilai"],
  LIBRARY: ["nama", "kategori", "url", "fungsi"],
  VENDOR: ["nama", "kategori", "url", "fungsi"],
  STACK: ["nama", "kategori", "cocok", "alasan", "mulai", "hindari", "naik"],
  HOSTING: ["nama", "kategori", "url", "cocok", "kurang", "catatan"],
  EXTENSION: ["nama", "kategori", "url", "fungsi"],
  HARNESS: ["nama", "kategori", "url", "fungsi"],
  VIDEO: ["judul", "kategori", "kreator", "url", "dari", "catatan"],
  REFERENSI: ["nama", "kategori", "url", "gambar", "alasan", "tiru", "mirip"],
};
const kategoriPremium = new Set(data.PREMIUM.map((d) => d.kategori));

function teksTerisi(teks) {
  return typeof teks === "string" && teks.trim();
}

function cekTeks(di, d, kolom) {
  assert.ok(d && typeof d === "object" && !Array.isArray(d), `${di}: harus berupa objek`);
  for (const k of kolom) assert.ok(teksTerisi(d[k]), `${di}: "${k}" belum diisi`);
}

for (const [bagian, daftar] of Object.entries(data)) {
  if (bagian === "BENCHMARK" || bagian === "DETAIL") continue;
  if (bagian === "PREMIUM" && daftar === undefined) continue;
  assert.ok(Array.isArray(daftar), `${bagian}: harus berupa array`);
  const nama = daftar.map((d) => (bagian === "TIER" ? `${d.kategori}: ${d.nama}` : d.nama ?? d.judul));
  assert.equal(new Set(nama).size, nama.length, `${bagian}: ada nama yang dobel`);
  daftar.forEach((d, i) => {
    const di = `${bagian} "${nama[i] ?? `ke-${i + 1}`}"`;
    cekTeks(di, d, wajib[bagian]);
    if (d.url) assert.match(d.url, /^https:\/\//, `${di}: url harus diawali https://`);
    if (bagian === "VIDEO") {
      assert.match(d.url, /^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/?(\?.*)?$/, `${di}: pakai link https://www.instagram.com/reel/KODE/`);
      assert.ok(Object.hasOwn(PENGIRIM, d.dari), `${di}: "${d.dari}" belum ada di PENGIRIM`);
      if (d.poin) cekDaftarTeks(di, d, "poin");
    } else if (bagian === "REFERENSI") {
      cekDaftarTeks(di, d, "teknik");
      assert.ok(kategoriPremium.has(d.mirip), `${di}: "${d.mirip}" bukan kategori Premium`);
      assert.ok(statSync(new URL(`referensi/${encodeURIComponent(d.gambar)}`, import.meta.url), { throwIfNoEntry: false })?.isFile(), `${di}: gambar "${d.gambar}" tidak ada di folder referensi`);
    } else if (bagian === "PREMIUM" || bagian === "KOMPONEN") {
      assert.ok(["Mudah", "Sedang", "Sulit"].includes(d.tingkat), `${di}: tingkat harus Mudah, Sedang, atau Sulit`);
      assert.equal(typeof d.gulung, "boolean", `${di}: gulung harus boolean`);
      if (d.js !== undefined) assert.equal(typeof d.js, "string", `${di}: js harus berupa teks`);
      assert.ok(Array.isArray(d.butuh) && d.butuh.length >= 2 && d.butuh.every((teks) => typeof teks === "string" && teks.trim()), `${di}: butuh harus berisi minimal dua teks`);
      assert.ok(d.html.trimStart().startsWith('<div class="layar"'), `${di}: html harus diawali <div class="layar"`);
      for (const k of ["html", "css"]) {
        assert.doesNotMatch(d[k], /\d(?:vw|vh|dvh|svh)\b|\bposition\s*:\s*fixed\b|https?:/i, `${di}: ${k} memuat satuan viewport, position: fixed, atau http`);
      }
    } else if (bagian === "PILIHAN") {
      assert.ok(Array.isArray(d.pilihan) && d.pilihan.length === 3, `${di}: isi tiga rekomendasi`);
      for (const { model, peran, alasan } of d.pilihan) {
        assert.ok(namaModel.has(model), `${di}: model "${model}" tidak ada di Model AI`);
        assert.ok([peran, alasan].every((teks) => typeof teks === "string" && teks.trim()), `${di}: peran dan alasan "${model}" harus diisi`);
      }
      if (d.awas != null) assert.equal(typeof d.awas, "string", `${di}: awas harus berupa teks`);
      assert.ok(Array.isArray(d.sumber), `${di}: sumber harus berupa array`);
      for (const { nama, url } of d.sumber) {
        assert.ok(typeof nama === "string" && nama.trim(), `${di}: nama sumber harus diisi`);
        assert.match(url, /^https:\/\//, `${di}: url sumber harus diawali https://`);
      }
    } else if (bagian === "TIER") {
      assert.match(d.tier, /^[SABCD]$/, `${di}: tier harus S, A, B, C, atau D`);
      assert.ok(["Model AI", "Harness"].includes(d.kategori), `${di}: kategori harus Model AI atau Harness`);
    } else if (bagian === "STACK") {
      assert.ok(Array.isArray(d.bagian) && d.bagian.length, `${di}: "bagian" harus berisi susunan stack`);
      d.bagian.forEach((b, i) => cekTeks(`${di}, bagian ke-${i + 1}`, b, ["peran", "nama", "alasan"]));
    } else if (bagian === "HOSTING") {
      cekDaftarTeks(di, d, "stack");
      assert.ok(Array.isArray(d.paket) && d.paket.length, `${di}: "paket" belum diisi`);
      d.paket.forEach((p, i) => cekTeks(`${di}, paket ke-${i + 1}`, p, ["nama", "harga", "spek", "untuk"]));
      assert.equal(new Set(d.paket.map((p) => p.nama)).size, d.paket.length, `${di}: ada paket yang dobel`);
    } else if (bagian !== "MOTION") {
      assert.ok(Array.isArray(d.pakai) && d.pakai.length, `${di}: "pakai" belum diisi`);
    }
    if (d.logo) cekLogo(di, d.logo);
  });
  console.log(`${bagian}: ${daftar.length} oke`);
}

function cekDaftarTeks(di, data, k) {
  assert.ok(Array.isArray(data[k]) && data[k].length && data[k].every(teksTerisi), `${di}: "${k}" harus berisi teks`);
}

for (const [nama, foto] of Object.entries(PENGIRIM)) {
  assert.ok(!foto || statSync(new URL(`foto/${encodeURIComponent(foto)}`, import.meta.url), { throwIfNoEntry: false })?.isFile(), `PENGIRIM "${nama}": foto "${foto}" tidak ada di folder foto`);
}

const paketHosting = new Map(data.HOSTING.map((h) => [h.nama, new Set(h.paket.map((p) => p.nama))]));
for (const [bagian, daftar, kolom] of [
  ["COCOK_HOSTING", COCOK_HOSTING, ["kebutuhan", "stack", "tempat", "paket", "biaya", "alasan"]],
  ["KASUS_HOSTING", KASUS_HOSTING, ["nama", "url", "ukuran", "tempat", "paket", "biaya", "hasil"]],
]) {
  assert.ok(Array.isArray(daftar) && daftar.length, `${bagian}: harus berupa array terisi`);
  daftar.forEach((d, i) => {
    const di = `${bagian} ke-${i + 1}`;
    cekTeks(di, d, kolom);
    assert.ok(paketHosting.get(d.tempat)?.has(d.paket), `${di}: paket "${d.paket}" tidak ditemukan di "${d.tempat}"`);
    if (bagian === "KASUS_HOSTING") {
      assert.match(d.url, /^https:\/\//, `${di}: url harus diawali https://`);
      cekDaftarTeks(di, d, "stack");
      cekDaftarTeks(di, d, "pelajaran");
    }
  });
  console.log(`${bagian}: ${daftar.length} oke`);
}

function cekLogo(nama, berkas) {
  const ada = typeof berkas === "string" && berkas.trim()
    && statSync(new URL(`logo/${encodeURIComponent(berkas)}`, import.meta.url), { throwIfNoEntry: false })?.isFile();
  assert.ok(ada, `${nama}: logo "${berkas}" tidak ditemukan`);
}

const namaRepo = new Set(data.REPO.map((r) => r.nama));
const namaLibrary = new Set(data.LIBRARY.map((l) => l.nama));
for (const [bagian, daftar, namaSah, kolom] of [
  ["GUNA", GUNA, namaRepo, ["alasan", "lewati"]],
  ["DEMO", DEMO, namaLibrary, ["cocok", "kurang", "kode"]],
]) {
  assert.ok(daftar && typeof daftar === "object" && !Array.isArray(daftar), `${bagian}: harus berupa objek`);
  for (const [nama, d] of Object.entries(daftar)) {
    const di = `${bagian} "${nama}"`;
    assert.ok(namaSah.has(nama), `${di}: nama tidak ditemukan di katalog`);
    cekTeks(di, d, kolom);
    assert.ok(Array.isArray(d.contoh) && d.contoh.length && d.contoh.every(teksTerisi), `${di}: "contoh" harus berisi teks`);
    if (bagian === "DEMO") {
      assert.ok(teksTerisi(d.demo) || teksTerisi(d.keluaran), `${di}: isi demo atau keluaran`);
      for (const k of ["demo", "keluaran"]) {
        if (d[k] !== undefined) assert.ok(teksTerisi(d[k]), `${di}: "${k}" harus berupa teks terisi`);
      }
      if (d.demo) cekVersiCDN(di, d.demo);
    }
  }
  console.log(`${bagian}: ${Object.keys(daftar).length} oke`);
}

function cekVersiCDN(di, demo) {
  const versi = /^v?\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/;
  const versiBerkas = /(?:^|[.-])v?\d+\.\d+\.\d+(?:\.min)?\.(?:[cm]?js|css)$/i;
  for (const alamat of demo.match(/(?:https?:)?\/\/[\w.-]+(?::\d+)?[^\s"'\x60<>\\)]*/gi) ?? []) {
    const { hostname, pathname } = new URL(alamat, "https://localhost");
    const npm = /(^|\.)(?:jsdelivr\.net|unpkg\.com|esm\.sh|esm\.run|skypack\.dev)$/.test(hostname);
    const cdn = /(^|\.)(?:cdn[\w-]*|jsdelivr\.net|jspm\.io)(\.|$)/.test(hostname);
    if (!npm && !cdn && !/\.[cm]?js$|\.css$/i.test(pathname)) continue;
    const jalur = decodeURIComponent(pathname);
    const paket = jalur.match(/^\/(?:npm\/|gh\/[^/]+\/)?(?:@[^/]+\/)?[^/@]+@([^/]+)/);
    const tersemat = npm ? versi.test(paket?.[1] ?? "")
      : versiBerkas.test(jalur) || jalur.split("/").some((segmen) => versi.test(segmen.split("@").at(-1)));
    assert.ok(tersemat, `${di}: versi CDN harus eksplisit di ${alamat}`);
  }
}

if (status) {
  for (const nama of namaRepo) assert.ok(status.repo && Object.hasOwn(status.repo, nama) && status.repo[nama], `STATUS: "${nama}" belum dicatat`);
}
for (const nama of Object.keys(opini ?? {})) assert.ok(namaRepo.has(nama), `OPINI: repo "${nama}" tidak ditemukan`);
for (const { repo } of kontributor ?? []) assert.ok(namaRepo.has(repo), `KONTRIBUTOR: repo "${repo}" tidak ditemukan`);
for (const [nama, berkas] of Object.entries(logo ?? {})) cekLogo(nama, berkas);

assert.deepEqual(Object.keys(data.DETAIL).sort(), Array.from(model, (d) => d.nama).sort(), "DETAIL dan Model AI harus sama");
for (const [nama, d] of Object.entries(data.DETAIL)) {
  assert.deepEqual(Object.keys(d.skor).sort(), Object.keys(data.BENCHMARK).sort(), `${nama}: skor harus persis mengikuti benchmark`);
  for (const nilai of Object.values(d.skor)) assert.equal(typeof nilai, "number", `${nama}: skor harus angka`);
}
for (const [id, b] of Object.entries(data.BENCHMARK)) {
  for (const k of ["nama", "bidang", "satuan", "uji", "nilai", "guna", "contoh", "sumber"]) assert.ok(typeof b[k] === "string" && b[k].trim(), `BENCHMARK "${id}": "${k}" belum diisi`);
  assert.ok(b.satuan === "%" || b.satuan === "Elo", `BENCHMARK "${id}": satuan harus % atau Elo`);
  assert.match(b.sumber, /^https:\/\//, `BENCHMARK "${id}": sumber harus diawali https://`);
}
assert.equal(new Set(TIER_STACK.map((k) => k.kasus)).size, TIER_STACK.length, "TIER_STACK: ada kasus yang dobel");
for (const k of TIER_STACK) {
  cekTeks(`TIER_STACK "${k.kasus}"`, k, ["kasus", "butuh"]);
  assert.equal(new Set(k.pilihan.map((p) => p.nama)).size, k.pilihan.length, `TIER_STACK "${k.kasus}": ada pilihan yang dobel`);
  for (const p of k.pilihan) {
    const di = `TIER_STACK "${k.kasus}: ${p.nama}"`;
    cekTeks(di, p, ["nama", "tier", "biaya", "catatan"]);
    assert.match(p.tier, /^[SABCD]$/, `${di}: tier harus S, A, B, C, atau D`);
    if (p.logo) cekLogo(p.nama, Object.hasOwn(logo, p.logo) ? logo[p.logo] : p.logo);
  }
}
for (const { nama, lama, baru } of halamanBerversi()) assert.ok(lama === baru, `${nama}: versi berkasnya sudah lama, jalankan node versi.mjs`);
const { MODEL_LAIN, FRAMEWORK, HARNESS_LAIN, SKILL_LAIN } = vm.runInNewContext(`${["model-lain.js", "framework.js", "harness-lain.js", "skill-lain.js"].map((f) => readFileSync(new URL(f, folderData), "utf8")).join("\n;\n")}\n;({ MODEL_LAIN, FRAMEWORK, HARNESS_LAIN, SKILL_LAIN })`);
const skillRepo = data.REPO.filter((r) => /skill/i.test(r.jenis)).map((r) => ({ nama: r.nama, catatan: r.kategori }));
const harnessPapan = data.TIER.filter((d) => d.kategori === "Harness").map((d) => ({ ...d, catatan: d.catatan ?? d.nilai }));
for (const [bagian, daftar] of [["MODEL_LAIN", [...model, ...MODEL_LAIN]], ["FRAMEWORK", FRAMEWORK], ["HARNESS_LAIN", [...harnessPapan, ...HARNESS_LAIN]], ["SKILL_LAIN", [...skillRepo, ...SKILL_LAIN]]]) {
  assert.equal(new Set(daftar.map((d) => d.nama.toLowerCase())).size, daftar.length, `${bagian}: ada nama yang dobel`);
  for (const d of daftar) {
    cekTeks(`${bagian} "${d.nama}"`, d, ["nama", "catatan"]);
    assert.ok(d.nama.length <= 60, `${bagian} "${d.nama}": nama maksimal 60 karakter`);
    if (d.logo) cekLogo(d.nama, d.logo);
  }
  console.log(`${bagian}: ${daftar.length} oke`);
}
const { SKILL, TAHAP, KARIR, KUIS } = vm.runInNewContext(`${["karir.js", "karir-1.js", "karir-2.js"].map((f) => readFileSync(new URL(f, folderData), "utf8")).join("\n;\n")}\n;({ SKILL, TAHAP, KARIR, KUIS })`);
const tampilanKarir = readFileSync(new URL("karir.js", import.meta.url), "utf8");
const skillTerpakai = new Set();
for (const [id, k] of Object.entries(KARIR)) {
  const di = `KARIR "${id}"`;
  cekTeks(di, k, ["nama", "rumpun", "ringkas", "harian", "cocok"]);
  assert.equal(k.jalur.length, TAHAP.length, `${di}: jalur harus berisi ${TAHAP.length} tahap`);
  const skill = k.jalur.flat();
  assert.equal(new Set(skill).size, skill.length, `${di}: ada skill yang dobel`);
  for (const s of skill) {
    assert.ok(Object.hasOwn(SKILL, s), `${di}: skill "${s}" belum ditulis`);
    skillTerpakai.add(s);
  }
  assert.ok(tampilanKarir.includes(`"${k.rumpun}": "`), `${di}: rumpun "${k.rumpun}" belum punya warna di karir.js`);
  assert.equal(tampilanKarir.match(new RegExp(`(?<=[{,\\n]\\s*)"?${id}"?: [\\["]`, "g"))?.length, 3, `${di}: butuh satu ikon dan dua posisi buah di karir.js`);
}
for (const [id, s] of Object.entries(SKILL)) {
  const di = `SKILL "${id}"`;
  assert.ok(skillTerpakai.has(id), `${di}: tidak dipakai karir mana pun`);
  cekTeks(di, s, ["nama", "inti", "latihan"]);
  cekDaftarTeks(di, s, "poin");
  assert.ok(Array.isArray(s.belajar) && s.belajar.length, `${di}: "belajar" belum diisi`);
  for (const b of s.belajar) {
    cekTeks(di, b, ["nama", "url"]);
    assert.match(b.url, /^https:\/\//, `${di}: url harus diawali https://`);
  }
}
for (const { tanya, pilihan } of KUIS) {
  for (const p of pilihan) for (const k of p.untuk) assert.ok(Object.hasOwn(KARIR, k), `KUIS "${tanya}": karir "${k}" tidak ada`);
}
console.log(`KARIR: ${Object.keys(KARIR).length} oke`);
console.log(`SKILL: ${skillTerpakai.size} oke`);
console.log(`TIER_STACK: ${TIER_STACK.length} oke`);
console.log(`BENCHMARK: ${Object.keys(data.BENCHMARK).length} oke`);
console.log(`DETAIL: ${Object.keys(data.DETAIL).length} oke`);
