import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const gh = (alamat) => {
  try {
    return JSON.parse(execFileSync("gh", ["api", alamat], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
  } catch (e) {
    if (/HTTP 404/.test(e.stderr)) return null;
    throw e;
  }
};
const berkas = ["alat.js", ...readdirSync("data").filter((f) => /^repo-\d+\.js$/.test(f))];
const REPO = vm.runInNewContext(`${berkas.map((f) => readFileSync(`data/${f}`, "utf8")).join("\n")};REPO`);
const repo = {};
for (const { nama, url } of REPO) {
  const alamat = `repos/${new URL(url).pathname.split("/").slice(1, 3).join("/")}`;
  const r = gh(alamat);
  if (!r) throw new Error(`${nama}: repo tidak ditemukan di ${url}`);
  repo[nama] = {
    bintang: r.stargazers_count,
    arsip: r.archived,
    diperbarui: r.pushed_at.slice(0, 10),
    rilis: gh(`${alamat}/releases/latest`)?.published_at.slice(0, 10) ?? null,
    lisensi: r.license && r.license.spdx_id !== "NOASSERTION" ? r.license.spdx_id : null,
  };
}
const isi = Object.entries(repo).map(([nama, r]) => `    ${JSON.stringify(nama)}: ${JSON.stringify(r)},`).join("\n");
writeFileSync("data/status.js", `const STATUS = {\n  tanggal: "${new Date().toISOString().slice(0, 10)}",\n  repo: {\n${isi}\n  },\n};\n`);
console.log(`${Object.keys(repo).length} repo diperbarui`);
