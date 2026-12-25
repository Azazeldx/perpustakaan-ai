const MAKS_BERKAS = 10 * 1024 * 1024;
const MAKS_BONGKAR = 24 * 1024 * 1024;
const MAKS_MEDIA = 50 * 1024 * 1024;
const RUMIT = "Isinya terlalu besar atau rumit untuk dipindai.";
const RUSAK = "Berkasnya rusak atau isinya tidak sesuai jenisnya.";

class Tolak extends Error {}

function tolak(alasan) {
  throw new Tolak(alasan);
}

function latin1(data) {
  let hasil = "";
  for (let i = 0; i < data.length; i += 32768) hasil += String.fromCharCode(...data.subarray(i, i + 32768));
  return hasil;
}

function bongkar(Inflate, data, batas, cukup = Infinity) {
  if (!data.length) tolak(RUSAK);
  const potongan = [];
  let ukuran = 0;
  const mesin = new Inflate((bagian) => {
    if (!bagian.length) return;
    ukuran += bagian.length;
    if (ukuran > batas) tolak(RUMIT);
    potongan.push(bagian.slice());
  });
  const langkah = cukup < Infinity ? 256 : 4096;
  for (let i = 0; i < data.length && ukuran < cukup; i += langkah) {
    mesin.push(data.subarray(i, i + langkah), cukup === Infinity && i + langkah >= data.length);
  }
  const hasil = new Uint8Array(ukuran);
  let posisi = 0;
  for (const bagian of potongan) {
    hasil.set(bagian, posisi);
    posisi += bagian.length;
  }
  return hasil;
}

const TANDA_PDF = [
  [/\/JavaScript(?![A-Za-z])/, "PDF berisi JavaScript."],
  [/\/Launch(?![A-Za-z])/, "PDF berisi perintah menjalankan program."],
  [/\/EmbeddedFiles?(?![A-Za-z])|\/EF(?:\s|%[^\r\n]*[\r\n])*(?:<<|\d+\s+\d+\s+R)/, "PDF berisi berkas lain di dalamnya."],
  [/\/(?:RichMedia|Rendition)(?![A-Za-z])/, "PDF berisi media aktif."],
  [/\/XFA(?=[\s[(<\/%>\d])/, "PDF berisi formulir aktif (XFA)."],
  [/\/(?:SubmitForm|ImportData)(?![A-Za-z])/, "PDF berisi formulir yang mengirim data."],
  [/\/GoTo[RE](?![A-Za-z])/, "PDF membuka berkas lain."],
  [/\/Encrypt(?![A-Za-z])/, "PDF terkunci sandi, jadi isinya tidak bisa dipindai."],
];

const TERSEMBUNYI = "PDF menyembunyikan sebagian isinya, jadi tidak bisa dipindai.";
const POLA_OBJSTM = /\/ObjStm(?![A-Za-z])/;

function bukaKode(teks) {
  return teks.replace(/#([0-9a-fA-F]{2})/g, (_, kode) => String.fromCharCode(parseInt(kode, 16)));
}

function cekTandaPdf(teks) {
  const normal = bukaKode(teks);
  for (const [pola, alasan] of TANDA_PDF) if (pola.test(normal)) tolak(alasan);
  return normal;
}

function cekObjStm(mentah, adaSebelum) {
  const jeda = adaSebelum ? mentah.indexOf("endstream") : -1;
  if (adaSebelum && jeda < 0) {
    if (POLA_OBJSTM.test(bukaKode(mentah))) tolak(TERSEMBUNYI);
    return false;
  }
  const antar = jeda < 0 ? mentah : mentah.slice(jeda + 9);
  if (!POLA_OBJSTM.test(bukaKode(antar))) return false;
  const tutup = antar.lastIndexOf(">>");
  if (tutup < 0 || !/^[\s\0]*$/.test(antar.slice(tutup + 2))) tolak(TERSEMBUNYI);
  const buka = antar.lastIndexOf("<<", tutup);
  if (buka < 0) tolak(TERSEMBUNYI);
  const kamusMentah = antar.slice(buka, tutup + 2);
  if (/[()%]/.test(kamusMentah) || kamusMentah.slice(2).includes("<<") || kamusMentah.slice(0, -2).includes(">>")) tolak(TERSEMBUNYI);
  const kamus = bukaKode(kamusMentah);
  if (!POLA_OBJSTM.test(kamus) || /\/(?:DecodeParms|DP|Predictor|Crypt|F|FFilter|FDecodeParms)(?![A-Za-z])/.test(kamus)) tolak(TERSEMBUNYI);
  const filter = kamus.match(/\/Filter(?![A-Za-z])/g)?.length ?? 0;
  if (!filter) return false;
  if (filter !== 1 || !/\/Filter\s*(?:\/FlateDecode(?![A-Za-z])|\[\s*\/FlateDecode\s*\])/.test(kamus)) tolak(TERSEMBUNYI);
  return true;
}

function periksaPdf(data, Inflate) {
  const teks = latin1(data);
  if (!/^%PDF-\d\.\d/.test(teks) || !teks.slice(-2048).includes("%%EOF")) tolak(RUSAK);
  cekTandaPdf(teks);
  let sisa = MAKS_BONGKAR;
  let jumlah = 0;
  let sebelumnya = 0;
  for (const cocok of teks.matchAll(/(?<!end)stream[ \t]*(?:\r\n|\n|\r)/g)) {
    if (++jumlah > 20000) tolak(RUMIT);
    const awal = cocok.index + cocok[0].length;
    const wajib = cekObjStm(teks.slice(sebelumnya, cocok.index), sebelumnya > 0);
    sebelumnya = awal;
    if ((data[awal] & 15) !== 8 || (data[awal + 1] & 32) || ((data[awal] << 8) | data[awal + 1]) % 31) {
      if (wajib) tolak(TERSEMBUNYI);
      continue;
    }
    const akhir = teks.indexOf("endstream", awal);
    const isi = data.subarray(awal + 2, akhir < 0 ? data.length : akhir);
    if (!wajib) {
      let contoh;
      try {
        contoh = bongkar(Inflate, isi.subarray(0, 2048), sisa, 64);
      } catch (galat) {
        if (galat instanceof Tolak) throw galat;
        continue;
      }
      sisa -= contoh.length;
      if (sisa < 0) tolak(RUMIT);
      if (!/^[\s\0]*[\d%]/.test(latin1(contoh.subarray(0, 64)))) continue;
    }
    let penuh;
    try {
      penuh = bongkar(Inflate, isi, sisa);
    } catch (galat) {
      if (galat instanceof Tolak) throw galat;
      tolak(RUSAK);
    }
    sisa -= penuh.length;
    if (POLA_OBJSTM.test(cekTandaPdf(latin1(penuh)))) tolak(TERSEMBUNYI);
  }
  const akhirSebelumnya = sebelumnya > 0 ? teks.indexOf("endstream", sebelumnya) : -1;
  const sisaAkhir = akhirSebelumnya >= 0 ? teks.slice(akhirSebelumnya + 9) : teks.slice(sebelumnya);
  if (POLA_OBJSTM.test(bukaKode(sisaAkhir))) tolak(TERSEMBUNYI);
}

function daftarZip(data) {
  const lihat = new DataView(data.buffer, data.byteOffset, data.byteLength);
  if (data.length < 22 || lihat.getUint32(0, true) !== 0x04034b50) tolak(RUSAK);
  let akhir = -1;
  for (let i = data.length - 22; i >= Math.max(0, data.length - 65557); i--) {
    if (lihat.getUint32(i, true) === 0x06054b50 && i + 22 + lihat.getUint16(i + 20, true) === data.length) {
      akhir = i;
      break;
    }
  }
  if (akhir < 0) tolak(RUSAK);
  if (lihat.getUint16(akhir + 4, true) !== 0 || lihat.getUint16(akhir + 6, true) !== 0) tolak(RUSAK);
  const jumlah = lihat.getUint16(akhir + 10, true);
  if (lihat.getUint16(akhir + 8, true) !== jumlah) tolak(RUSAK);
  const ukuranCd = lihat.getUint32(akhir + 12, true);
  const cdMulai = lihat.getUint32(akhir + 16, true);
  if (!jumlah || jumlah > 2000 || cdMulai === 0xffffffff || ukuranCd === 0xffffffff) tolak(RUMIT);
  if (cdMulai + ukuranCd !== akhir) tolak(RUSAK);
  let posisi = cdMulai;
  let totalUkuran = 0;
  const hasil = new Map();
  for (let i = 0; i < jumlah; i++) {
    if (posisi + 46 > akhir || lihat.getUint32(posisi, true) !== 0x02014b50) tolak(RUSAK);
    const [bendera, metode] = [lihat.getUint16(posisi + 8, true), lihat.getUint16(posisi + 10, true)];
    const [padat, ukuran] = [lihat.getUint32(posisi + 20, true), lihat.getUint32(posisi + 24, true)];
    const panjangNama = lihat.getUint16(posisi + 28, true);
    const lokal = lihat.getUint32(posisi + 42, true);
    const selanjutnya = posisi + 46 + panjangNama + lihat.getUint16(posisi + 30, true) + lihat.getUint16(posisi + 32, true);
    if (padat === 0xffffffff || ukuran === 0xffffffff || lokal === 0xffffffff) tolak(RUMIT);
    if (selanjutnya > akhir) tolak(RUSAK);
    const nama = latin1(data.subarray(posisi + 46, posisi + 46 + panjangNama));
    if (bendera & 1) tolak("Berkasnya terkunci sandi, jadi isinya tidak bisa dipindai.");
    if (metode !== 0 && metode !== 8) tolak(RUSAK);
    if (metode === 0 && padat !== ukuran) tolak(RUSAK);
    if (!/^[\x20-\x7e]+$/.test(nama) || /\\|^\/|(^|\/)\.\.(\/|$)|:/.test(nama) || hasil.has(nama.toLowerCase())) tolak(RUSAK);
    if (nama.endsWith("/") && (padat > 0 || ukuran > 0)) tolak(RUSAK);
    if (lokal + 30 > cdMulai || lihat.getUint32(lokal, true) !== 0x04034b50) tolak(RUSAK);
    if (lihat.getUint16(lokal + 6, true) & 1) tolak("Berkasnya terkunci sandi, jadi isinya tidak bisa dipindai.");
    const namaLokal = lihat.getUint16(lokal + 26, true);
    if (lokal + 30 + namaLokal > cdMulai || latin1(data.subarray(lokal + 30, lokal + 30 + namaLokal)) !== nama || lihat.getUint16(lokal + 8, true) !== metode) tolak(RUSAK);
    const awal = lokal + 30 + namaLokal + lihat.getUint16(lokal + 28, true);
    if (awal + padat > cdMulai) tolak(RUSAK);
    totalUkuran += ukuran;
    if (totalUkuran > MAKS_MEDIA) tolak(RUMIT);
    hasil.set(nama.toLowerCase(), { nama, metode, ukuran, isi: data.subarray(awal, awal + padat) });
    posisi = selanjutnya;
  }
  if (posisi !== akhir) tolak(RUSAK);
  return hasil;
}

function bukaEntitas(teks, semua = false) {
  const hasil = teks.replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (asli, heks, angka) => {
    const kode = heks ? parseInt(heks, 16) : Number(angka);
    if (kode === 0) tolak(RUSAK);
    if (!Number.isFinite(kode) || kode > 0x10ffff) return asli;
    if (!semua && (kode === 34 || kode === 38 || kode === 39 || kode === 60 || kode === 62)) return asli;
    return String.fromCodePoint(kode);
  });
  if (!semua) return hasil;
  return hasil.replace(/&(?:quot|apos|lt|gt|amp);/gi, (e) => {
    const k = e.toLowerCase();
    return k === "&quot;" ? '"' : k === "&apos;" ? "'" : k === "&lt;" ? "<" : k === "&gt;" ? ">" : "&";
  });
}

function atribut(tag, nama) {
  const cocok = tag.match(new RegExp(`\\s(?:[\\w.-]+:)?${nama}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return cocok ? bukaEntitas(cocok[2] ?? cocok[3], true).trim() : "";
}

function bacaXml(entri, Inflate, batas) {
  let isi = entri.isi;
  if (entri.ukuran > batas) tolak(RUMIT);
  if (entri.metode === 8) {
    try {
      isi = bongkar(Inflate, isi, batas);
    } catch (galat) {
      if (galat instanceof Tolak) throw galat;
      tolak(RUSAK);
    }
  }
  if (isi.length !== entri.ukuran) tolak(RUSAK);
  let teks;
  try {
    teks = new TextDecoder("utf-8", { fatal: true }).decode(isi);
  } catch {
    tolak(RUSAK);
  }
  if (teks.includes("\0") || /<!(?:DOCTYPE|ENTITY)/i.test(teks) || /^\s*<\?xml[^>]*encoding\s*=\s*["'](?!utf-8["'])/i.test(teks)) tolak(RUSAK);
  teks = teks.replace(/<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->/g, (bagian) => bagian.startsWith("<!--") ? "" : bagian);
  return { ukuran: isi.length, teks: bukaEntitas(teks, false) };
}

const POLA_FIELD = /DDEAUTO|(?:^|[^A-Z])DDE(?:[^A-Z]|$)|INCLUDETEXT|INCLUDEPICTURE/i;
const POLA_TAG = `(?:"[^"]*"|'[^']*'|[^>"'])*`;

function periksaDocx(data, Inflate) {
  const entri = daftarZip(data);
  if (!entri.has("[content_types].xml") || !entri.has("word/document.xml")) tolak(RUSAK);
  for (const nama of entri.keys()) {
    if (nama.endsWith("/")) continue;
    if (/vba|macro/.test(nama)) tolak("Dokumen berisi macro.");
    if (/activex|embeddings\/|\.(?:bin|ole)$/.test(nama)) tolak("Dokumen berisi objek tersemat, misalnya Excel atau ActiveX.");
    if (!/\.(?:xml|rels|png|jpe?g|gif|bmp|tiff?|webp|svg|odttf)$/.test(nama)) tolak(`Dokumen berisi berkas yang tidak diizinkan: ${nama.split("/").pop().slice(0, 60)}`);
  }
  let sisa = MAKS_BONGKAR;
  let sisaMedia = MAKS_MEDIA;
  for (const [nama, satu] of entri) {
    if (nama.endsWith("/")) continue;
    if (!/\.(?:xml|rels|svg)$/.test(nama)) {
      if (satu.metode === 8) {
        let isi;
        try {
          isi = bongkar(Inflate, satu.isi, sisaMedia);
        } catch (galat) {
          if (galat instanceof Tolak) throw galat;
          tolak(RUSAK);
        }
        if (isi.length !== satu.ukuran) tolak(RUSAK);
        sisaMedia -= isi.length;
      } else {
        sisaMedia -= satu.ukuran;
        if (sisaMedia < 0) tolak(RUMIT);
      }
      continue;
    }
    const { ukuran, teks } = bacaXml(satu, Inflate, sisa);
    sisa -= ukuran;
    sisaMedia -= ukuran;
    if (sisaMedia < 0) tolak(RUMIT);
    if (nama === "[content_types].xml") {
      if (/macroEnabled|vbaProject|vbaData/i.test(teks)) tolak("Dokumen berisi macro.");
      if (/oleObject|activeX/i.test(teks)) tolak("Dokumen berisi objek tersemat, misalnya Excel atau ActiveX.");
      if (!teks.includes("wordprocessingml.document.main+xml")) tolak(RUSAK);
    } else if (nama.endsWith(".rels")) {
      for (const [tag] of teks.matchAll(new RegExp(`<(?:[\\w.-]+:)?Relationship\\s${POLA_TAG}>`, "gi"))) {
        const jenis = atribut(tag, "Type").split("/").pop().toLowerCase();
        if (/vba|macro/.test(jenis)) tolak("Dokumen berisi macro.");
        if (/oleobject|activex|afchunk|package$|^control$/.test(jenis)) tolak("Dokumen berisi objek tersemat, misalnya Excel atau ActiveX.");
        const tujuan = atribut(tag, "Target");
        const keluar = atribut(tag, "TargetMode").toLowerCase() === "external" || /^(?:[a-z][a-z0-9+.-]*:|\\\\|\/\/)/i.test(tujuan);
        if (keluar && !(jenis === "hyperlink" && /^(?:https?:\/\/|mailto:|#)/i.test(tujuan))) tolak("Dokumen mengambil isi dari luar, misalnya template atau gambar online.");
      }
    } else if (nama.endsWith(".svg")) {
      if (/<(?:[\w.-]+:)?(?:script|foreignObject|iframe|object|embed|handler)[\s>\/]|[\s\/]on\w+\s*=|j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|v\s*b\s*s\s*c\s*r\s*i\s*p\s*t\s*:|data\s*:\s*(?:text\/html|image\/svg)|\b(?:[\w.-]+:)?href\s*=\s*["']\s*(?:https?:|\/\/|\\\\)|url\(\s*["']?\s*(?:https?:|\/\/)/i.test(teks)) tolak("Dokumen berisi gambar SVG aktif.");
    } else {
      if (/<(?:[\w.-]+:)?(?:altChunk|OLEObject|control)[\s>\/]/i.test(teks)) tolak("Dokumen berisi objek tersemat, misalnya Excel atau ActiveX.");
      const field = teks.replace(new RegExp(`<(?:[\\w.-]+:)?fldChar\\s${POLA_TAG}>`, "gi"), (tag) => (
        atribut(tag, "fldCharType").toLowerCase() === "begin" ? "\n<b>" : tag
      ))
        .split("\n<b>")
        .map((bagian) => [...bagian.matchAll(new RegExp(`<(?:[\\w.-]+:)?instrText(?:\\s${POLA_TAG})?(?<!/)>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?instrText>`, "gi"))]
          .map((m) => bukaEntitas(m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1"), true))
          .join(""));
      const sederhana = [...teks.matchAll(new RegExp(`<(?:[\\w.-]+:)?fldSimple\\s${POLA_TAG}>`, "gi"))].map(([tag]) => atribut(tag, "instr"));
      if ([...field, ...sederhana].some((f) => POLA_FIELD.test(f))) tolak("Dokumen berisi perintah yang mengambil data dari luar.");
    }
  }
}

function periksaTxt(data) {
  const utf16 = data[0] === 0xff && data[1] === 0xfe ? "utf-16le" : data[0] === 0xfe && data[1] === 0xff ? "utf-16be" : null;
  let teks;
  try {
    teks = new TextDecoder(utf16 ?? "utf-8", { fatal: true }).decode(data);
  } catch {
    tolak("Berkas TXT ini bukan teks biasa. Simpan ulang sebagai UTF-8.");
  }
  if (/[\0-\x08\x0b\x0e-\x1f\x7f]/.test(teks)) tolak("Berkas TXT ini bukan teks biasa. Simpan ulang sebagai UTF-8.");
}

export function periksa(data, jenis, Inflate) {
  try {
    if (!data.length) tolak("Berkasnya kosong.");
    if (data.length > MAKS_BERKAS) tolak("Berkas lebih dari 10 MB.");
    if (jenis === "pdf") periksaPdf(data, Inflate);
    else if (jenis === "docx") periksaDocx(data, Inflate);
    else if (jenis === "txt") periksaTxt(data);
    else tolak("Jenis berkas ini tidak diterima.");
    return null;
  } catch (galat) {
    if (galat instanceof Tolak) return galat.message;
    throw galat;
  }
}
