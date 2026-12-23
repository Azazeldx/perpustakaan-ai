import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const kode = ["motion", "alat", "tier", "library", "vendor", "video", "benchmark", "model"].map((f) => readFileSync(new URL(`data/${f}.js`, import.meta.url), "utf8")).join("\n");
const data = vm.runInNewContext(`${kode}\n;({ MOTION, REPO, TIER, EXTENSION, HARNESS, LIBRARY, VENDOR, VIDEO, BENCHMARK, DETAIL })`);

const wajib = {
  MOTION: ["nama", "kategori", "catatan", "html", "css"],
  REPO: ["nama", "kategori", "url", "fungsi", "jenis"],
  TIER: ["nama", "kategori", "tier", "nilai"],
  LIBRARY: ["nama", "kategori", "url", "fungsi"],
  VENDOR: ["nama", "kategori", "url", "fungsi"],
  EXTENSION: ["nama", "kategori", "url", "fungsi"],
  HARNESS: ["nama", "kategori", "url", "fungsi"],
  VIDEO: ["judul", "kategori", "kreator", "url", "catatan"],
};

for (const [bagian, daftar] of Object.entries(data)) {
  if (bagian === "BENCHMARK" || bagian === "DETAIL") continue;
  const nama = daftar.map((d) => (bagian === "TIER" ? `${d.kategori}: ${d.nama}` : d.nama ?? d.judul));
  assert.equal(new Set(nama).size, nama.length, `${bagian}: ada nama yang dobel`);
  daftar.forEach((d, i) => {
    const di = `${bagian} "${nama[i] ?? `ke-${i + 1}`}"`;
    for (const k of wajib[bagian]) assert.ok(typeof d[k] === "string" && d[k].trim(), `${di}: "${k}" belum diisi`);
    if (d.url) assert.match(d.url, /^https:\/\//, `${di}: url harus diawali https://`);
    if (bagian === "VIDEO") {
      assert.match(d.url, /^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/?(\?.*)?$/, `${di}: pakai link https://www.instagram.com/reel/KODE/`);
    } else if (bagian === "TIER") {
      assert.match(d.tier, /^[SABCD]$/, `${di}: tier harus S, A, B, C, atau D`);
      assert.ok(["Model AI", "Harness", "Repo skill"].includes(d.kategori), `${di}: kategori harus Model AI, Harness, atau Repo skill`);
      if (["Model AI", "Harness"].includes(d.kategori)) assert.ok(d.logo?.trim(), `${di}: "logo" belum diisi`);
      if (d.logo) assert.ok(existsSync(new URL(`logo/${d.logo}`, import.meta.url)), `${di}: logo "${d.logo}" tidak ditemukan`);
    } else if (bagian !== "MOTION") {
      assert.ok(Array.isArray(d.pakai) && d.pakai.length, `${di}: "pakai" belum diisi`);
    }
  });
  console.log(`${bagian}: ${daftar.length} oke`);
}

const model = data.TIER.filter((d) => d.kategori === "Model AI");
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
console.log(`BENCHMARK: ${Object.keys(data.BENCHMARK).length} oke`);
console.log(`DETAIL: ${Object.keys(data.DETAIL).length} oke`);
