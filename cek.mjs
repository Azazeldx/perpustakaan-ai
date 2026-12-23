import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const kode = ["motion", "alat", "video"].map((f) => readFileSync(new URL(`data/${f}.js`, import.meta.url), "utf8")).join("\n");
const data = vm.runInNewContext(`${kode}\n;({ MOTION, REPO, EXTENSION, HARNESS, VIDEO })`);

const wajib = {
  MOTION: ["nama", "kategori", "catatan", "html", "css"],
  REPO: ["nama", "kategori", "url", "fungsi"],
  EXTENSION: ["nama", "kategori", "url", "fungsi"],
  HARNESS: ["nama", "kategori", "url", "fungsi"],
  VIDEO: ["judul", "kategori", "kreator", "url", "catatan"],
};

for (const [bagian, daftar] of Object.entries(data)) {
  const nama = daftar.map((d) => d.nama ?? d.judul);
  assert.equal(new Set(nama).size, nama.length, `${bagian}: ada nama yang dobel`);
  daftar.forEach((d, i) => {
    const di = `${bagian} "${nama[i] ?? `ke-${i + 1}`}"`;
    for (const k of wajib[bagian]) assert.ok(typeof d[k] === "string" && d[k].trim(), `${di}: "${k}" belum diisi`);
    if (d.url) assert.match(d.url, /^https:\/\//, `${di}: url harus diawali https://`);
    if (bagian === "VIDEO") {
      assert.match(d.url, /^https:\/\/www\.instagram\.com\/(reel|p)\/[\w-]+\/?(\?.*)?$/, `${di}: pakai link https://www.instagram.com/reel/KODE/`);
    } else if (bagian !== "MOTION") {
      assert.ok(Array.isArray(d.pakai) && d.pakai.length, `${di}: "pakai" belum diisi`);
    }
  });
  console.log(`${bagian}: ${daftar.length} oke`);
}
