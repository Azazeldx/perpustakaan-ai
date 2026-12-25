import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const akar = new URL("./", import.meta.url);

export function halamanBerversi() {
  return readdirSync(akar).filter((f) => f.endsWith(".html")).map((nama) => {
    const lama = readFileSync(new URL(nama, akar), "utf8");
    const baru = lama.replace(/\b(src|href)="([\w./-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, atribut, berkas) => {
      const isi = readFileSync(new URL(berkas, akar), "utf8").replaceAll("\r\n", "\n");
      return `${atribut}="${berkas}?v=${createHash("sha256").update(isi).digest("hex").slice(0, 8)}"`;
    });
    return { nama, lama, baru };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const { nama, lama, baru } of halamanBerversi()) {
    if (lama === baru) continue;
    writeFileSync(new URL(nama, akar), baru);
    console.log(`${nama} diperbarui`);
  }
}
