const TINGKAT = ["S", "A", "B", "C", "D"];
const STATUS_LIST = { menunggu: "Menunggu dicek", tampil: "Tampil", ditolak: "Ditolak" };
const KATEGORI = {
  model: { label: "Model AI", isi: "Claude, GPT, Gemini, dan ratusan lainnya", logo: ["Claude Opus 5.6", "GPT-6.3 Astra", "Gemini 4 Neon"], cari: "Cari Claude, GPT, atau Kimi", judul: "AI buat ngerjain tugas", angka: "Angka: skor kecerdasan Artificial Analysis, model lama tidak punya" },
  skill: { label: "Skill", isi: "Skill dan plugin untuk AI agent", logo: ["ponytail", "superpowers", "taste-skill"], cari: "Cari ponytail atau superpowers", judul: "Skill yang wajib dipasang", angka: "Angka: bintang GitHub untuk repo, skill satuan memakai jumlah pemasangan" },
  framework: { label: "Framework", isi: "Web, backend, CSS, mobile, game, dan AI", logo: ["Next.js", "Laravel", "Vue"], cari: "Cari Next.js atau Laravel", judul: "Framework buat web portofolio", angka: "" },
  harness: { label: "Agent harness", isi: "Aplikasi yang menjalankan AI agent", logo: ["Claude Code", "Codex", "OpenCode"], cari: "Cari Claude Code atau Codex", judul: "Harness paling enak dipakai", angka: "Angka: tugas coding yang selesai, sisanya belum dites" },
};
const KOLOM = "id,nama,foto,kategori,judul,keterangan,isi,status,diubah_pada";
const PER_MUAT = 30;
const logoNama = new Map([...SKILL_LAIN.map((s) => [s.nama, s.logo]), ...Object.entries(LOGO), ...[...MODEL_LAIN, ...FRAMEWORK, ...HARNESS_LAIN, ...TIER].map((t) => [t.nama, t.logo])]
  .filter(([, berkas]) => berkas).map(([nama, berkas]) => [nama.toLowerCase(), berkas]));
const cari = (id) => document.getElementById(id);
const formList = cari("form-list");
const formItem = cari("form-item");
const papanSusun = cari("papan-susun");
const bolehGerak = matchMedia("(prefers-reduced-motion: no-preference)");
const inputNama = cari("nama-item");
const kotakSaran = cari("kotak-saran");
const daftarSaran = cari("saran-item");
const drafKosong = (kategori = "") => ({ id: null, kategori, judul: "", keterangan: "", isi: [] });
let draf = drafKosong();
let saran = [];
let saranAktif = null;
let kategoriSaran = "";
let saringan = "";
let muatanPublik = 0;
let kartuSusun = new Map();
let disunting = null;
let diseret = null;
let jumlahPublik = 0;

function ubin(nama) {
  const berkas = logoNama.get(nama.toLowerCase());
  const hasil = elemen("span", berkas ? undefined : [...nama][0].toUpperCase(), "ubin");
  hasil.ariaHidden = "true";
  if (berkas) {
    const gambar = document.createElement("img");
    gambar.loading = "lazy";
    gambar.src = `logo/${encodeURIComponent(berkas)}`;
    gambar.alt = "";
    hasil.append(gambar);
  }
  return hasil;
}

function kartuItem(item) {
  const kartu = elemen("li", undefined, "item");
  kartu.append(ubin(item.nama), elemen("strong", item.nama), elemen("p", item.alasan));
  return kartu;
}

function papan(isi, buatKartu = kartuItem) {
  const hasil = elemen("div", undefined, "papan-tier");
  for (const tier of TINGKAT) {
    const lajur = elemen("div", undefined, `lajur lajur-${tier}`);
    lajur.dataset.tier = tier;
    const daftar = elemen("ul");
    daftar.setAttribute("aria-label", `Tier ${tier}`);
    daftar.append(...isi.filter((item) => item.tier === tier).map(buatKartu));
    lajur.append(elemen("span", tier, "huruf-tier"), daftar);
    hasil.append(lajur);
  }
  return hasil;
}

function kunciDraf() {
  return `tierlist-${pengguna.id}`;
}

function simpanDraf() {
  draf.judul = formList.elements.judul.value;
  draf.keterangan = formList.elements.keterangan.value;
  try {
    localStorage.setItem(kunciDraf(), JSON.stringify(draf));
  } catch {
    cari("ket-kirim").textContent = "Browser ini tidak bisa menyimpan draf, jadi kirim sebelum menutup halaman.";
  }
}

function bacaDraf() {
  try {
    const isi = JSON.parse(localStorage.getItem(kunciDraf()));
    if (Array.isArray(isi?.isi) && isi.isi.every((i) => typeof i?.nama === "string" && i.nama && typeof i.alasan === "string" && TINGKAT.includes(i.tier))) {
      return { ...isi, kategori: Object.hasOwn(KATEGORI, isi.kategori ?? "") ? isi.kategori : isi.isi.length ? "model" : "" };
    }
  } catch {}
  return drafKosong();
}

function bersihkanKata(teks) {
  return teks.toLowerCase().replace(/[^\p{L}\p{N}\s#+]+/gu, "");
}

function muatSkrip(src) {
  return new Promise((resolve, reject) => {
    document.head.append(Object.assign(document.createElement("script"), { src, onload: resolve, onerror: () => reject(new Error("Daftar skill gagal dimuat. Refresh halaman ini.")) }));
  });
}

let skillDimuat;
async function daftarSkill() {
  skillDimuat ??= (async () => {
    for (const berkas of ["alat", "repo-1", "repo-2", "repo-3", "repo-4", "status"]) await muatSkrip(`data/${berkas}.js`);
  })();
  await skillDimuat;
  const angka = new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 0 });
  const pilihan = REPO.filter((r) => /skill/i.test(r.jenis))
    .map((r) => ({ nama: r.nama, catatan: r.kategori, bintang: STATUS.repo[r.nama]?.bintang ?? 0 }))
    .sort((a, b) => b.bintang - a.bintang)
    .map((r) => ({ ...r, nilai: r.bintang ? angka.format(r.bintang) : "" }));
  return [...pilihan, ...SKILL_LAIN];
}

function daftarPilihan(kategori) {
  const skor = (m) => Number.parseFloat(m.nilai.replace(",", ".")) || 0;
  if (kategori === "model") return [...TIER.filter((t) => t.kategori === "Model AI"), ...MODEL_LAIN].sort((a, b) => skor(b) - skor(a));
  if (kategori === "harness") return [...TIER.filter((t) => t.kategori === "Harness"), ...HARNESS_LAIN];
  return kategori === "framework" ? FRAMEWORK : daftarSkill();
}

async function siapkanSaran(kategori) {
  if (kategoriSaran === kategori) return;
  kategoriSaran = kategori;
  saran = [];
  daftarSaran.replaceChildren();
  try {
    const pilihan = await daftarPilihan(kategori);
    if (kategoriSaran !== kategori) return;
    saran = pilihan.map((p, i) => {
      const node = elemen("li");
      node.id = `saran-${i}`;
      node.role = "option";
      const teks = elemen("span", undefined, "saran-teks");
      teks.append(elemen("strong", p.nama), elemen("span", p.catatan ?? "", "meta"));
      node.append(ubin(p.nama), teks, elemen("span", p.nilai ?? "", "saran-nilai"));
      node.addEventListener("click", () => pilihSaran(satu));
      const satu = { nama: p.nama, node, kunci: bersihkanKata(`${p.nama} ${p.catatan ?? ""}`), versi: [...p.nama.matchAll(/(?<![\d.])\d/g)].map((m) => p.nama.slice(m.index).toLowerCase()) };
      return satu;
    });
    daftarSaran.append(...saran.map((s) => s.node));
    if (!kotakSaran.hidden) bukaSaran();
  } catch (error) {
    kategoriSaran = "";
    pesan(error.message, true);
  }
}

function perbaruiLogo() {
  const nama = inputNama.value.trim();
  cari("logo-item").replaceChildren(nama ? ubin(nama) : "");
}

function tandaiSaran(baru) {
  saranAktif?.node.classList.remove("aktif");
  saranAktif = baru ?? null;
  saranAktif?.node.classList.add("aktif");
  if (saranAktif) {
    inputNama.setAttribute("aria-activedescendant", saranAktif.node.id);
    saranAktif.node.scrollIntoView({ block: "nearest" });
  } else inputNama.removeAttribute("aria-activedescendant");
}

function bukaSaran() {
  const semuanya = kotakSaran.hidden && saran.some((s) => s.nama === inputNama.value);
  const kata = semuanya ? [] : inputNama.value.toLowerCase().split(/\s+/).filter(bersihkanKata);
  const terpakai = new Set(draf.isi.filter((i) => i !== disunting).map((i) => i.nama.toLowerCase()));
  let jumlah = 0;
  for (const s of saran) {
    s.node.hidden = !kata.every((k) => /^\d/.test(k) ? s.versi.some((v) => v.startsWith(k)) : s.kunci.includes(bersihkanKata(k)));
    s.node.ariaDisabled = String(terpakai.has(s.nama.toLowerCase()));
    s.node.ariaSelected = String(s.nama === inputNama.value);
    jumlah += !s.node.hidden;
  }
  const { label, angka } = KATEGORI[draf.kategori];
  cari("ket-saran").textContent = !saran.length ? "Memuat daftar…"
    : !jumlah ? "Tidak ada di daftar, tapi nama ini tetap bisa dipakai."
    : `${jumlah} ${label.toLowerCase().replace("ai", "AI")}${angka ? `. ${angka}` : ""}`;
  kotakSaran.hidden = false;
  inputNama.ariaExpanded = "true";
  tandaiSaran();
}

function tutupSaran() {
  kotakSaran.hidden = true;
  inputNama.ariaExpanded = "false";
  tandaiSaran();
}

function pilihSaran(s) {
  if (s.node.ariaDisabled === "true") return;
  inputNama.value = s.nama;
  perbaruiLogo();
  tutupSaran();
}

function tombolSaran(event) {
  if (event.key === "Escape" && !kotakSaran.hidden) {
    event.preventDefault();
    return tutupSaran();
  }
  if (event.key === "Enter" && saranAktif) {
    event.preventDefault();
    return pilihSaran(saranAktif);
  }
  const arah = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!arah) return;
  event.preventDefault();
  if (kotakSaran.hidden) bukaSaran();
  const terlihat = saran.filter((s) => !s.node.hidden && s.node.ariaDisabled !== "true");
  const posisi = terlihat.indexOf(saranAktif);
  tandaiSaran(terlihat.at(posisi < 0 ? (arah > 0 ? 0 : -1) : (posisi + arah) % terlihat.length));
}

function gantiKategori(event) {
  const kategori = event.target.value;
  if (draf.isi.length && !confirm("Papan akan dikosongkan karena kategorinya berbeda. Lanjut?")) {
    cari("pilih-kategori").querySelector(`[value="${draf.kategori}"]`).checked = true;
    return;
  }
  simpanDraf();
  pakaiDraf({ ...draf, kategori, isi: [] });
}

function pakaiDraf(baru) {
  draf = baru;
  formList.elements.judul.value = draf.judul ?? "";
  formList.elements.keterangan.value = draf.keterangan ?? "";
  cari("penyusun").hidden = !draf.kategori;
  cari("pilih-kategori").querySelectorAll("input").forEach((input) => { input.checked = input.value === draf.kategori; });
  if (draf.kategori) {
    const { label, cari: contohCari, judul } = KATEGORI[draf.kategori];
    cari("label-nama").textContent = `Nama ${label.toLowerCase().replace("ai", "AI")}`;
    inputNama.placeholder = contohCari;
    formList.elements.judul.placeholder = `Misalnya: ${judul}`;
    siapkanSaran(draf.kategori);
  }
  cari("judul-buat").textContent = draf.id ? "Edit tier list" : "Buat tier list";
  cari("kirim-list").textContent = draf.id ? "Simpan perubahan" : "Kirim tier list";
  cari("kosongkan").textContent = draf.id ? "Batal mengedit" : "Mulai dari kosong";
  selesaiSunting();
  simpanDraf();
  gambarPapan();
}

function kartuSunting(item) {
  const kartu = kartuItem(item);
  const buka = elemen("button", item.nama, "item-buka");
  buka.type = "button";
  buka.setAttribute("aria-label", `Ubah ${item.nama}, tier ${item.tier}`);
  kartu.addEventListener("click", () => sunting(item));
  buka.addEventListener("keydown", (event) => {
    const teman = draf.isi.filter((i) => i.tier === item.tier);
    const posisi = teman.indexOf(item);
    const tujuan = TINGKAT[TINGKAT.indexOf(item.tier) + { ArrowUp: -1, ArrowDown: 1 }[event.key]];
    if (tujuan) pindah(item, tujuan);
    else if (event.key === "ArrowLeft" && posisi > 0) pindah(item, item.tier, teman[posisi - 1]);
    else if (event.key === "ArrowRight" && posisi < teman.length - 1) pindah(item, item.tier, teman[posisi + 2]);
    else return;
    event.preventDefault();
    kartuSusun.get(item).querySelector("button").focus();
  });
  kartu.querySelector("strong").replaceChildren(buka);
  kartu.classList.toggle("disunting", item === disunting);
  kartu.draggable = true;
  kartu.addEventListener("dragstart", (event) => {
    diseret = item;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", item.nama);
    requestAnimationFrame(() => kartu.classList.add("diseret"));
  });
  kartu.addEventListener("dragend", () => {
    diseret = null;
    kartu.classList.remove("diseret");
    tandaiSasaran();
  });
  kartuSusun.set(item, kartu);
  return kartu;
}

function tandaiSasaran(lajur) {
  papanSusun.querySelectorAll(".sasaran").forEach((l) => l !== lajur && l.classList.remove("sasaran"));
  lajur?.classList.add("sasaran");
}

function pindah(item, tier, sebelum) {
  if (sebelum === item) return;
  draf.isi = draf.isi.filter((i) => i !== item);
  item.tier = tier;
  draf.isi.splice(sebelum ? draf.isi.indexOf(sebelum) : draf.isi.length, 0, item);
  if (item === disunting) formItem.elements.tier.value = tier;
  simpanDraf();
  gambarPapan();
}

function gambarPapan() {
  const lama = new Map([...kartuSusun].map(([item, kartu]) => [item, kartu.getBoundingClientRect()]));
  kartuSusun = new Map();
  papanSusun.replaceChildren(papan(draf.isi, kartuSunting));
  cari("ket-papan").textContent = ["Papan masih kosong. Itemmu muncul di sini setelah kamu menekan Taruh di papan.", "Tambah minimal satu item lagi, baru bisa dikirim."][draf.isi.length]
    ?? "Tekan item untuk mengubahnya. Di laptop bisa digeser, atau pakai tombol panah.";
  if (!bolehGerak.matches) return;
  for (const [item, kartu] of kartuSusun) {
    const dari = lama.get(item);
    const ke = kartu.getBoundingClientRect();
    if (!dari) kartu.animate([{ opacity: 0, scale: .6, rotate: "-6deg" }, { opacity: 1, scale: 1, rotate: "0deg" }], { duration: 380, easing: "cubic-bezier(.3, 1.6, .5, 1)" });
    else if (dari.x !== ke.x || dari.y !== ke.y) kartu.animate([{ translate: `${dari.x - ke.x}px ${dari.y - ke.y}px` }, { translate: "0 0" }], { duration: 260, easing: "cubic-bezier(.2, .8, .2, 1)" });
  }
}

function sunting(item) {
  disunting = item;
  for (const kolom of ["nama", "tier", "alasan"]) formItem.elements[kolom].value = item[kolom];
  perbaruiLogo();
  cari("judul-item").textContent = `Ubah ${item.nama}`;
  cari("simpan-item").textContent = "Simpan item";
  cari("batal-item").hidden = cari("hapus-item").hidden = false;
  kartuSusun.forEach((kartu, i) => kartu.classList.toggle("disunting", i === item));
  formItem.scrollIntoView({ block: "nearest" });
  formItem.elements.alasan.focus({ preventScroll: true });
}

function selesaiSunting() {
  disunting = null;
  formItem.reset();
  perbaruiLogo();
  cari("judul-item").textContent = "Tambah item";
  cari("simpan-item").textContent = "Taruh di papan";
  cari("batal-item").hidden = cari("hapus-item").hidden = true;
  kartuSusun.forEach((kartu) => kartu.classList.remove("disunting"));
}

function simpanItem(event) {
  event.preventDefault();
  const nama = formItem.elements.nama.value.trim();
  const alasan = formItem.elements.alasan.value.trim();
  const tier = formItem.elements.tier.value;
  if (!nama || !alasan) return pesan("Nama dan alasan wajib diisi.", true);
  if (draf.isi.some((i) => i !== disunting && i.nama.toLowerCase() === nama.toLowerCase())) return pesan(`${nama} sudah ada di papan.`, true);
  if (!disunting && draf.isi.length >= 40) return pesan("Maksimal 40 item.", true);
  if (disunting) {
    Object.assign(disunting, { nama, alasan });
    if (disunting.tier !== tier) pindah(disunting, tier);
  } else {
    draf.isi.push({ nama, tier, alasan });
  }
  selesaiSunting();
  simpanDraf();
  gambarPapan();
  formItem.elements.nama.focus();
}

function kosongkan() {
  if (draf.isi.length && !confirm(draf.id ? "Batal mengedit? Perubahanmu hilang, versi yang sudah terkirim tetap ada." : "Hapus semua isi draf ini?")) return;
  pakaiDraf(drafKosong());
}

async function kirim(event) {
  event.preventDefault();
  const judul = formList.elements.judul.value.trim();
  if (!judul) return pesan("Judul wajib diisi.", true);
  if (disunting || formItem.elements.nama.value.trim() || formItem.elements.alasan.value.trim()) {
    formItem.scrollIntoView({ block: "nearest" });
    return pesan("Masih ada item yang belum disimpan ke papan. Simpan atau kosongkan dulu.", true);
  }
  if (draf.isi.length < 2) return pesan("Isi minimal 2 item.", true);
  const tombolKirim = cari("kirim-list");
  const isi = { kategori: draf.kategori, judul, keterangan: formList.elements.keterangan.value.trim(), isi: TINGKAT.flatMap((tier) => draf.isi.filter((i) => i.tier === tier)) };
  tombolKirim.disabled = true;
  try {
    if (draf.id) {
      const { data, error } = await klien.from("tierlist").update(isi).eq("id", draf.id).select("id");
      if (error) throw error;
      if (!data.length) {
        pakaiDraf({ ...draf, id: null });
        return pesan("Tier list itu sudah tidak ada. Tekan Kirim lagi untuk mengirimnya sebagai yang baru.", true);
      }
    } else {
      const { error } = await klien.from("tierlist").insert(isi);
      if (error) throw error;
    }
    pakaiDraf(drafKosong());
    pesan(admin ? "Tier list kamu sudah tampil." : "Terkirim. Tier list kamu tampil setelah dicek admin.");
    await muatSemua();
    cari("milikku").scrollIntoView();
  } catch (error) {
    pesan(pesanError(error), true);
  } finally {
    tombolKirim.disabled = false;
  }
}

async function ubahData(permintaan, berhasil, gagal) {
  const { data, error } = await permintaan.select("id");
  if (error) return pesan(pesanError(error), true);
  pesan(data.length ? berhasil : gagal, !data.length);
  await muatSemua();
}

function ubahStatus(list, status) {
  return ubahData(klien.from("tierlist").update({ status }).eq("id", list.id).eq("diubah_pada", list.diubah_pada),
    status === "tampil" ? "Sekarang tampil untuk semua orang." : "Ditolak. Hanya pembuatnya yang masih bisa melihat.",
    "Isinya baru diubah pembuatnya. Cek lagi versi terbarunya.");
}

function editList(list) {
  if (draf.isi.length && draf.id !== list.id && !confirm("Draf yang belum terkirim akan diganti. Lanjut?")) return;
  pakaiDraf({ id: list.id, kategori: list.kategori, judul: list.judul, keterangan: list.keterangan, isi: structuredClone(list.isi) });
  cari("buat").scrollIntoView();
}

async function hapusList(list) {
  if (!confirm(`Hapus tier list "${list.judul}"? Tidak bisa dikembalikan.`)) return;
  if (draf.id === list.id) pakaiDraf({ ...draf, id: null });
  await ubahData(klien.from("tierlist").delete().eq("id", list.id), "Tier list dihapus.", "Tier list itu sudah tidak ada.");
}

async function salinLink(list, pemicu) {
  const alamat = new URL(`#${list.id}`, location.href).href;
  try {
    await navigator.clipboard.writeText(alamat);
    pesan("Link tersalin.");
  } catch {
    pesan(alamat);
  }
}

function kartuList(list, milikSendiri) {
  const kartu = elemen("details", undefined, "daftar-tier");
  const ringkas = elemen("summary");
  const oleh = elemen("p", undefined, "oleh");
  oleh.append(fotoAkun(list.foto), elemen("span", list.nama), elemen("span", `${KATEGORI[list.kategori].label}, ${formatTanggal(list.diubah_pada)}`, "meta"));
  const puncak = TINGKAT.find((tier) => list.isi.some((i) => i.tier === tier));
  const unggulan = list.isi.filter((i) => i.tier === puncak);
  const jagoan = elemen("p", undefined, "jagoan");
  jagoan.append(elemen("span", puncak, `huruf-tier lajur-${puncak}`), ...unggulan.slice(0, 3).map((i) => {
    const satu = elemen("span");
    satu.append(ubin(i.nama), i.nama);
    return satu;
  }));
  if (unggulan.length > 3) jagoan.append(elemen("span", `+${unggulan.length - 3}`));
  ringkas.append(elemen("h3", list.judul), oleh, jagoan);
  if (milikSendiri || list.status !== "tampil") ringkas.append(elemen("span", STATUS_LIST[list.status], `cap cap-${list.status}`));
  const aksi = elemen("div", undefined, "aksi");
  if (list.status === "tampil") aksi.append(tombol("Salin link", () => salinLink(list)));
  if (admin && list.status !== "tampil") aksi.append(tombol("Tampilkan", () => ubahStatus(list, "tampil")));
  if (admin && list.status !== "ditolak") aksi.append(tombol("Tolak", () => ubahStatus(list, "ditolak")));
  if (milikSendiri) aksi.append(tombol("Edit", () => editList(list)), tombol("Hapus", () => hapusList(list)));
  kartu.append(ringkas);
  if (list.keterangan) kartu.append(elemen("p", list.keterangan, "keterangan"));
  kartu.append(papan(list.isi), aksi);
  return kartu;
}

function ambilList() {
  return klien.from("tierlist").select(KOLOM).order("diubah_pada", { ascending: false });
}

function isiDaftar(id, { data, error }, kosong, milikSendiri = false) {
  cari(id).replaceChildren(...(error || !data.length
    ? [elemen("p", error ? pesanError(error, "Tier list gagal dimuat. Refresh halaman ini.") : kosong)]
    : data.map((list) => kartuList(list, milikSendiri))));
}

function ambilPublik(mulaiDari) {
  const permintaan = ambilList().eq("status", "tampil").range(mulaiDari, mulaiDari + PER_MUAT - 1);
  return saringan ? permintaan.eq("kategori", saringan) : permintaan;
}

async function muatPublik() {
  const urutan = ++muatanPublik;
  const publik = await ambilPublik(0);
  if (urutan !== muatanPublik) return;
  isiDaftar("daftar-publik", publik, `Belum ada tier list${saringan ? ` ${KATEGORI[saringan].label}` : ""}. Punyamu bisa jadi yang pertama.`);
  jumlahPublik = publik.data?.length ?? 0;
  cari("muat-lagi").hidden = jumlahPublik < PER_MUAT;
}

async function muatSemua() {
  const [milikku, moderasi] = await Promise.all([
    pengguna ? ambilList().eq("pengguna", pengguna.id) : null,
    admin ? ambilList().eq("status", "menunggu") : null,
    muatPublik(),
  ]);
  if (milikku) isiDaftar("daftar-milikku", milikku, "Kamu belum mengirim tier list.", true);
  if (moderasi) isiDaftar("daftar-moderasi", moderasi, "Tidak ada yang menunggu.");
}

async function muatLagi() {
  const tombolMuat = cari("muat-lagi");
  const urutan = muatanPublik;
  tombolMuat.disabled = true;
  const { data, error } = await ambilPublik(jumlahPublik);
  tombolMuat.disabled = false;
  if (urutan !== muatanPublik) return;
  if (error) return pesan(pesanError(error), true);
  cari("daftar-publik").append(...data.map((list) => kartuList(list)));
  jumlahPublik += data.length;
  tombolMuat.hidden = data.length < PER_MUAT;
}

async function bukaDariLink() {
  const id = location.hash.slice(1);
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/.test(id)) return;
  const { data, error } = await ambilList().eq("id", id).eq("status", "tampil");
  if (error) return pesan(pesanError(error), true);
  if (!data.length) return pesan("Tier list itu tidak ada atau sedang dicek admin.", true);
  const kartu = kartuList(data[0]);
  kartu.open = true;
  const bagian = elemen("section");
  bagian.id = "dibagikan";
  bagian.setAttribute("aria-label", "Tier list yang dibagikan");
  bagian.append(kartu);
  cari("dibagikan")?.remove();
  document.querySelector("main").prepend(bagian);
  bagian.scrollIntoView();
}

function pilihanRadio(nama, nilai) {
  const label = elemen("label");
  label.append(Object.assign(document.createElement("input"), { type: "radio", name: nama, value: nilai }));
  return label;
}

function siapkanPenyusun() {
  const metadata = pengguna.user_metadata || {};
  const baris = elemen("p", undefined, "oleh");
  baris.append(fotoAkun(metadata.avatar_url), elemen("span", `Tampil atas nama ${metadata.full_name || metadata.name || "akun Google-mu"}`), tombolKeluar());
  cari("akun").replaceChildren(baris);
  cari("pilih-kategori").append(...Object.entries(KATEGORI).map(([id, k]) => {
    const pilihan = pilihanRadio("kategori", id);
    const logo = elemen("span", undefined, "deret-logo");
    logo.append(...k.logo.map(ubin));
    pilihan.append(logo, elemen("strong", k.label), elemen("span", k.isi, "meta"));
    return pilihan;
  }));
  cari("ket-kirim").textContent = admin ? "Kamu admin, jadi langsung tampil." : "Dicek admin dulu sebelum tampil. Kalau diedit, dicek lagi.";
  cari("pilih-kategori").hidden = cari("milikku").hidden = false;
  cari("moderasi").hidden = !admin;
  pakaiDraf(bacaDraf());
}

function tampilkanMasuk() {
  cari("akun").replaceChildren(
    elemen("p", "Masuk dulu untuk menyusun punyamu. Nama dan foto Google-mu ikut tampil di tier list, emailmu tidak.", "pengantar"),
    tombolGoogle(() => sessionStorage.setItem("tujuan-login", "tierlist")));
}

async function mulai() {
  cari("saring").append(...[["", { label: "Semua" }], ...Object.entries(KATEGORI)].map(([id, { label }]) => {
    const pilihan = pilihanRadio("saring", id);
    pilihan.firstChild.checked = !id;
    pilihan.append(label);
    return pilihan;
  }));
  cari("contoh").append(papan([
    { nama: "Astro", tier: "S", alasan: "Hasilnya ringan, pas buat halaman yang jarang berubah." },
    { nama: "Next.js", tier: "A", alasan: "Enak kalau nanti mau tambah blog atau login." },
    { nama: "Svelte", tier: "B", alasan: "Kodenya singkat, tapi contohnya lebih sedikit." },
    { nama: "React", tier: "C", alasan: "Router dan build-nya harus kamu atur sendiri." },
    { nama: "Laravel", tier: "D", alasan: "Butuh server PHP cuma untuk beberapa halaman." },
  ]));
  if (!await ambilAkun()) {
    cari("akun").replaceChildren();
    return cari("daftar-publik").replaceChildren(elemen("p", "Tier list gagal dimuat. Refresh halaman ini."));
  }
  if (pengguna) siapkanPenyusun();
  else tampilkanMasuk();
  await Promise.all([muatSemua(), bukaDariLink()]);
  if (["#buat", "#moderasi"].includes(location.hash)) document.querySelector(location.hash).scrollIntoView();
}

papanSusun.addEventListener("dragover", (event) => {
  const lajur = event.target.closest(".lajur");
  if (!diseret || !lajur) return;
  event.preventDefault();
  tandaiSasaran(lajur);
});
papanSusun.addEventListener("drop", (event) => {
  const lajur = event.target.closest(".lajur");
  if (!diseret || !lajur) return;
  event.preventDefault();
  const teman = draf.isi.filter((i) => i.tier === lajur.dataset.tier && i !== diseret);
  pindah(diseret, lajur.dataset.tier, teman.find((i) => {
    const kotak = kartuSusun.get(i).getBoundingClientRect();
    return event.clientY < kotak.top || (event.clientY <= kotak.bottom && event.clientX < kotak.left + kotak.width / 2);
  }));
  diseret = null;
});
inputNama.addEventListener("input", () => {
  perbaruiLogo();
  bukaSaran();
});
inputNama.addEventListener("click", () => kotakSaran.hidden && bukaSaran());
inputNama.addEventListener("keydown", tombolSaran);
inputNama.addEventListener("blur", tutupSaran);
kotakSaran.addEventListener("mousedown", (event) => event.preventDefault());
cari("pilih-kategori").addEventListener("change", gantiKategori);
cari("saring").addEventListener("change", (event) => {
  saringan = event.target.value;
  if (klien) muatPublik();
});
formItem.addEventListener("submit", simpanItem);
formList.addEventListener("submit", kirim);
formList.addEventListener("input", simpanDraf);
cari("batal-item").addEventListener("click", selesaiSunting);
cari("hapus-item").addEventListener("click", () => {
  draf.isi = draf.isi.filter((i) => i !== disunting);
  selesaiSunting();
  simpanDraf();
  gambarPapan();
});
cari("kosongkan").addEventListener("click", kosongkan);
cari("muat-lagi").addEventListener("click", muatLagi);
addEventListener("hashchange", () => klien && bukaDariLink());
document.addEventListener("pointerdown", () => { statusEl.textContent = ""; });
mulai();
