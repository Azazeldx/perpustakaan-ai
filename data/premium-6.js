PREMIUM.push(
  {
    nama: "Aurora Bergerak Pelan",
    kategori: "Latar & cahaya",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai sebagai latar hero produk teknologi atau audio untuk memberi kesan tenang dan atmosferik tanpa video berat.",
    butuh: [
      "Palet 3 warna berdekatan dengan saturasi terkendali agar gradasi tidak tampak kusam",
      "Judul utama 3-6 kata dan subjudul maksimal 18 kata agar ruang gelap tetap lega",
      "Tanpa library tambahan, cukup CSS blur dan transform GPU",
      "Dukungan semua browser modern termasuk Safari dan Chrome seluler"
    ],
    prompt: "Buat latar hero aurora bergerak pelan dengan warna malam kutub gelap dan tiga pita cahaya hijau zamrud, pirus, serta biru es. Bungkus dalam wadah relatif dengan lapisan pita gradien radial yang diburamkan 40 sampai 70 piksel. Animasikan tiap pita memakai transform translate dan rotate dengan durasi berbeda 14 detik, 19 detik, dan 23 detik memakai easing ease-in-out bolak-balik agar gerak terasa organik. Tanpa aset gambar eksternal, cukup gradien CSS. Di layar HP, kurangi ukuran pita dan tingkat blur agar tetap ringan. Hormati prefers-reduced-motion dengan menghentikan animasi pada komposisi seimbang. Tidak memakai animation-timeline sehingga tampil konsisten di semua browser.",
    html: `<div class="layar">
  <div class="pita pita-a" aria-hidden="true"></div>
  <div class="pita pita-b" aria-hidden="true"></div>
  <div class="pita pita-c" aria-hidden="true"></div>
  <div class="isi">
    <span class="label">SERI KUTUB 02</span>
    <h2 class="judul">Hening yang terasa hidup</h2>
    <p class="sub">Sistem akustik adaptif dengan peredam ruang presisi untuk studio dan ruang kerja modern.</p>
    <div class="baris">
      <button class="tombol" type="button">Jelajahi Spesifikasi</button>
      <span class="angka">24 dB Redaman</span>
    </div>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #06131c;
  color: #ecfeff;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(16px, 6cqmin, 48px);
  box-sizing: border-box;
}
.pita {
  position: absolute;
  inset: -25%;
  border-radius: 50%;
  filter: blur(clamp(28px, 9cqmin, 68px));
  opacity: 0.58;
  will-change: transform;
}
.pita-a {
  background: radial-gradient(circle at 30% 35%, #10b981 0%, transparent 56%);
  animation: hanyut-a 14s ease-in-out infinite alternate;
}
.pita-b {
  background: radial-gradient(circle at 72% 40%, #06b6d4 0%, transparent 54%);
  animation: hanyut-b 19s ease-in-out infinite alternate;
}
.pita-c {
  background: radial-gradient(circle at 50% 75%, #38bdf8 0%, transparent 52%);
  opacity: 0.42;
  animation: hanyut-c 23s ease-in-out infinite alternate;
}
.isi {
  position: relative;
  z-index: 1;
  max-width: min(86cqw, 680px);
  text-align: center;
  display: grid;
  gap: clamp(8px, 2.6cqh, 20px);
  justify-items: center;
}
.label {
  font-size: clamp(10px, 1.8cqmin, 12px);
  letter-spacing: 0.22em;
  color: #a5f3fc;
  padding: clamp(4px, 0.9cqh, 7px) clamp(10px, 2.4cqw, 16px);
  border: 1px solid rgba(165, 243, 252, 0.28);
  border-radius: 999px;
  background: rgba(6, 19, 28, 0.45);
}
.judul {
  margin: 0;
  font-size: clamp(24px, 7.2cqmin, 60px);
  line-height: 1.06;
  letter-spacing: -0.03em;
  font-weight: 700;
}
.sub {
  margin: 0;
  max-width: 48ch;
  font-size: clamp(12px, 2.5cqmin, 18px);
  line-height: 1.5;
  color: #cffafe;
}
.baris {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 2.5cqw, 18px);
  margin-top: clamp(4px, 1.2cqh, 10px);
}
.tombol {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: clamp(9px, 1.8cqh, 14px) clamp(16px, 3.6cqw, 26px);
  background: #ecfeff;
  color: #06131c;
  font: 600 clamp(12px, 2.2cqmin, 15px)/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.tombol:hover,
.tombol:focus-visible {
  transform: translateY(-2px);
  outline: 2px solid #67e8f9;
  outline-offset: 3px;
}
.angka {
  font-size: clamp(11px, 2cqmin, 14px);
  color: #a5f3fc;
}
@keyframes hanyut-a {
  0% { transform: translate(-8cqw, -6cqh) rotate(-8deg) scale(0.95); }
  100% { transform: translate(10cqw, 8cqh) rotate(12deg) scale(1.12); }
}
@keyframes hanyut-b {
  0% { transform: translate(9cqw, 6cqh) rotate(10deg) scale(1.08); }
  100% { transform: translate(-11cqw, -7cqh) rotate(-14deg) scale(0.92); }
}
@keyframes hanyut-c {
  0% { transform: translate(-6cqw, 9cqh) scale(0.9); }
  100% { transform: translate(8cqw, -8cqh) scale(1.14); }
}
@media (prefers-reduced-motion: reduce) {
  .pita { animation: none; }
}`
  },
  {
    nama: "Lampu Sorot Ikuti Kursor",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada kisi fitur gelap atau etalase kartu produk agar perhatian langsung tertuju pada item yang disorot pengguna.",
    butuh: [
      "Kisi 3-6 kartu ringkas berisi judul 2-3 kata dan deskripsi 1 baris",
      "Latar sangat gelap dengan kontras teks terang minimal 4.5:1 di luar area sorot",
      "Listener pointermove ringan dengan requestAnimationFrame dan fallback fokus keyboard",
      "Dukungan desktop kursor serta perilaku ketuk kartu di perangkat sentuh"
    ],
    prompt: "Buat efek lampu sorot hangat yang mengikuti kursor di atas panggung gelap berisi tiga kartu fitur interaktif. Gunakan elemen cahaya radial yang digerakkan dengan transform translate3d melalui variabel CSS yang diperbarui di requestAnimationFrame saat pointermove terjadi. Tambahkan reaksi fokus dan klik pada setiap tombol kartu agar sorotan berpindah mulus ke tengah kartu yang dipilih saat memakai keyboard atau layar sentuh. Tanpa gambar eksternal, cukup gradasi warna hangat keemasan. Di layar HP, susun kartu menjadi satu kolom dan pindah sorotan saat kartu diketuk. Hormati prefers-reduced-motion dengan mematikan transisi gerak halus. Tidak bergantung pada animation-timeline sehingga aman di semua browser.",
    html: `<div class="layar">
  <div class="sorot" aria-hidden="true"></div>
  <div class="wadah">
    <div class="kepala">
      <span class="tag">SERI MONOLIT</span>
      <h2 class="judul">Presisi di setiap sudut</h2>
    </div>
    <div class="kisi">
      <button class="kartu" type="button">
        <span class="nomor">01</span>
        <strong class="nama">Rangka Titanium</strong>
        <span class="ket">Bobot ringan dengan kekakuan struktural tinggi.</span>
      </button>
      <button class="kartu" type="button">
        <span class="nomor">02</span>
        <strong class="nama">Pendingin Senyap</strong>
        <span class="ket">Aliran termal pasif tanpa getaran kipas.</span>
      </button>
      <button class="kartu" type="button">
        <span class="nomor">03</span>
        <strong class="nama">Layar Kalibrasi</strong>
        <span class="ket">Akurasi warna studio sejak hari pertama.</span>
      </button>
    </div>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #0d0c0b;
  color: #faf6ef;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 5cqmin, 40px);
  box-sizing: border-box;
  --x: 50cqw;
  --y: 52cqh;
}
.sorot {
  position: absolute;
  top: 0;
  left: 0;
  width: clamp(220px, 56cqmin, 460px);
  height: clamp(220px, 56cqmin, 460px);
  margin-left: calc(clamp(220px, 56cqmin, 460px) * -0.5);
  margin-top: calc(clamp(220px, 56cqmin, 460px) * -0.5);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(245, 199, 122, 0.34) 0%, rgba(245, 199, 122, 0.1) 38%, transparent 70%);
  transform: translate3d(var(--x), var(--y), 0);
  transition: transform 0.14s ease-out;
  pointer-events: none;
}
.wadah {
  position: relative;
  z-index: 1;
  width: min(92cqw, 820px);
  display: grid;
  gap: clamp(12px, 3.6cqh, 28px);
}
.kepala {
  display: grid;
  gap: clamp(4px, 1.2cqh, 10px);
}
.tag {
  font-size: clamp(10px, 1.7cqmin, 12px);
  letter-spacing: 0.2em;
  color: #f5c77a;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 5.8cqmin, 46px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(8px, 2cqw, 16px);
}
.kartu {
  appearance: none;
  text-align: left;
  background: rgba(255, 248, 235, 0.04);
  border: 1px solid rgba(245, 199, 122, 0.2);
  border-radius: clamp(10px, 2.2cqmin, 18px);
  padding: clamp(10px, 2.8cqmin, 22px);
  color: inherit;
  display: grid;
  gap: clamp(4px, 1.2cqh, 10px);
  cursor: pointer;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
}
.kartu:hover,
.kartu:focus-visible {
  transform: translateY(-2px);
  border-color: rgba(245, 199, 122, 0.72);
  background: rgba(245, 199, 122, 0.08);
  outline: none;
}
.nomor {
  font-size: clamp(10px, 1.8cqmin, 12px);
  color: #f5c77a;
  letter-spacing: 0.14em;
}
.nama {
  font-size: clamp(13px, 2.5cqmin, 18px);
  font-weight: 600;
}
.ket {
  font-size: clamp(11px, 2cqmin, 14px);
  line-height: 1.45;
  color: #d6cfc4;
}
@container (max-width: 520px) {
  .kisi {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sorot,
  .kartu {
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector(".layar");
const kartuList = akar.querySelectorAll(".kartu");
if (!layar) return;
let antre = 0;
let tx = 0;
let ty = 0;
const pasang = () => {
  antre = 0;
  layar.style.setProperty("--x", tx + "px");
  layar.style.setProperty("--y", ty + "px");
};
const gerakKe = (x, y) => {
  tx = x;
  ty = y;
  if (!antre) antre = requestAnimationFrame(pasang);
};
layar.addEventListener("pointermove", (e) => {
  const r = layar.getBoundingClientRect();
  gerakKe(e.clientX - r.left, e.clientY - r.top);
});
kartuList.forEach((btn) => {
  const pusatkan = () => {
    const r = layar.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    gerakKe(b.left - r.left + b.width * 0.5, b.top - r.top + b.height * 0.5);
  };
  btn.addEventListener("focus", pusatkan);
  btn.addEventListener("click", pusatkan);
});`
  },
  {
    nama: "Tekstur Grain Sinematik",
    kategori: "Latar & cahaya",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk halaman editorial, fotografi, atau merek kerajinan agar permukaan warna terasa hangat seperti film seluloid.",
    butuh: [
      "Filter SVG feTurbulence inline atau tekstur noise 256x256px yang bisa diulang",
      "Opasitas grain rendah 0.08-0.16 supaya teks tetap tajam terbaca",
      "Tipografi kontras tinggi dengan spasi lega agar tekstur tidak terlihat kotor",
      "Dukungan penuh CSS transform dan SVG filter di semua browser modern"
    ],
    prompt: "Buat hero editorial terang bergaya arsip film 35mm dengan tekstur grain sinematik yang hidup. Susun latar krem hangat, ilustrasi matahari senja sederhana dari gradien CSS, dan tipografi gelap berkontras tinggi. Tambahkan lapisan SVG inline di atasnya berukuran 120 persen dengan filter feTurbulence berfrekuensi 0.82 dan opasitas 0.14. Animasikan posisi SVG dengan transform translate melompat di empat titik setiap 0.45 detik memakai steps(2) agar menyerupai butiran film 24fps tanpa berkedip keras. Di layar HP, susun tata letak menjadi satu kolom rapi. Hormati prefers-reduced-motion dengan membekukan butiran film agar tetap bertekstur namun diam. Tidak memerlukan animation-timeline.",
    html: `<div class="layar">
  <div class="bingkai">
    <div class="atas">
      <span>EDISI ARSIP 35MM</span>
      <span>NO. 08 / SENJA</span>
    </div>
    <div class="tengah">
      <div class="teks">
        <h2 class="judul">Cahaya sore yang tak terulang</h2>
        <p class="sub">Monograf visual tentang arsitektur tropis dan bayangan panjang menjelang malam.</p>
      </div>
      <div class="bingkai-foto" aria-hidden="true">
        <div class="matahari"></div>
        <div class="bukit"></div>
      </div>
    </div>
    <div class="bawah">
      <span>ISO 400</span>
      <span>F/2.8</span>
      <span>BANDUNG — YOGYAKARTA</span>
    </div>
  </div>
  <svg class="butir" aria-hidden="true">
    <filter id="btr-film">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"></feTurbulence>
    </filter>
    <rect width="100%" height="100%" filter="url(#btr-film)"></rect>
  </svg>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f3ede2;
  color: #1b1714;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4.5cqmin, 36px);
  box-sizing: border-box;
  display: grid;
}
.bingkai {
  position: relative;
  z-index: 1;
  border: 1px solid rgba(27, 23, 20, 0.22);
  padding: clamp(12px, 3.6cqmin, 28px);
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: clamp(10px, 2.8cqh, 24px);
}
.atas,
.bawah {
  display: flex;
  justify-content: space-between;
  gap: clamp(8px, 2cqw, 16px);
  font-size: clamp(10px, 1.8cqmin, 12px);
  letter-spacing: 0.16em;
  color: #574a40;
}
.tengah {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: clamp(14px, 4cqw, 36px);
}
.teks {
  display: grid;
  gap: clamp(8px, 2.2cqh, 18px);
}
.judul {
  margin: 0;
  font-size: clamp(22px, 6.2cqmin, 52px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 700;
}
.sub {
  margin: 0;
  font-size: clamp(12px, 2.4cqmin, 17px);
  line-height: 1.5;
  color: #3f352e;
  max-width: 38ch;
}
.bingkai-foto {
  position: relative;
  height: clamp(110px, 42cqh, 280px);
  border-radius: clamp(4px, 1cqmin, 10px);
  overflow: hidden;
  background: linear-gradient(180deg, #e7c5a1 0%, #d98254 58%, #6d3121 100%);
}
.matahari {
  position: absolute;
  width: clamp(48px, 18cqmin, 120px);
  height: clamp(48px, 18cqmin, 120px);
  border-radius: 50%;
  background: radial-gradient(circle, #fff4df 0%, #f6c086 70%, transparent 100%);
  left: 50%;
  top: 44%;
  transform: translate(-50%, -50%);
}
.bukit {
  position: absolute;
  inset: 58% -10% -10%;
  background: linear-gradient(170deg, #3c1e16 0%, #1d120e 100%);
  border-radius: 55% 45% 0 0;
}
.butir {
  position: absolute;
  inset: -10%;
  width: 120%;
  height: 120%;
  opacity: 0.14;
  mix-blend-mode: multiply;
  pointer-events: none;
  z-index: 2;
  animation: getar-film 0.45s steps(2) infinite;
}
@keyframes getar-film {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-2%, 1.5%); }
  50% { transform: translate(1.5%, -2%); }
  75% { transform: translate(-1.5%, -1%); }
  100% { transform: translate(2%, 1%); }
}
@container (max-width: 520px) {
  .tengah {
    grid-template-columns: 1fr;
  }
  .bingkai-foto {
    height: clamp(80px, 24cqh, 130px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .butir { animation: none; }
}`
  },
  {
    nama: "Border Gradien Berputar",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk menyorot paket unggulan, kartu fitur utama, atau tombol aksi penting tanpa memenuhi layar dengan animasi ramai.",
    butuh: [
      "Aturan CSS @property bertipe angle agar sudut conic-gradient bisa dianimasikan mulus",
      "Latar dalam kartu yang solid agar isi tetap mudah dibaca dengan kontras tinggi",
      "Cadangan border gradien statis bagi browser lama yang belum mendukung @property",
      "Dukungan Chrome 85+, Edge 85+, Safari 16.4+, dan Firefox 128+"
    ],
    prompt: "Buat kartu produk unggulan di atas latar terang porselen dengan garis tepi gradien kerucut yang berputar halus memakai CSS @property. Daftarkan variabel sudut bertipe angle dengan nilai awal 0deg, lalu animasikan ke 360deg selama 5 detik linear berulang terus. Terapkan conic-gradient biru kobalt, sian, dan kuning hangat pada pembungkus dengan padding 2 piksel serta lapisan pendar lembut di belakangnya. Saat tombol di dalam kartu diarahkan kursor atau difokuskan, tingkatkan pendar tepi dengan transisi 0.3 detik. Tanpa aset gambar eksternal. Di layar HP, sesuaikan lebar kartu hingga 92 persen. Hormati prefers-reduced-motion dengan membekukan sudut gradien. Jika @property tidak didukung, tampilkan border gradien statis yang tetap rapi.",
    html: `<div class="layar">
  <div class="bungkus">
    <div class="pendar" aria-hidden="true"></div>
    <div class="kartu">
      <span class="lencana">PAKET STUDIO</span>
      <h2 class="judul">Mesin Sintesis Pro</h2>
      <p class="sub">Proses tata letak, warna, dan ekspor komponen siap produksi dalam satu alur kerja terpadu.</p>
      <div class="aksi">
        <button class="tombol" type="button">Mulai Uji Coba</button>
        <span class="harga">Rp189rb / bulan</span>
      </div>
    </div>
  </div>
</div>`,
    css: `@property --sudut {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(14px, 5cqmin, 40px);
  box-sizing: border-box;
}
.bungkus {
  position: relative;
  width: min(88cqw, 460px);
  padding: clamp(2px, 0.4cqmin, 3px);
  border-radius: clamp(16px, 3.4cqmin, 26px);
  background: conic-gradient(from var(--sudut, 45deg), #2563eb, #06b6d4, #f59e0b, #2563eb);
  animation: putar-tepi 5s linear infinite;
}
.pendar {
  position: absolute;
  inset: -6%;
  border-radius: inherit;
  background: conic-gradient(from var(--sudut, 45deg), #2563eb, #06b6d4, #f59e0b, #2563eb);
  filter: blur(clamp(16px, 4cqmin, 32px));
  opacity: 0.24;
  z-index: 0;
  animation: putar-tepi 5s linear infinite;
  transition: opacity 0.3s ease;
}
.bungkus:hover .pendar,
.bungkus:focus-within .pendar {
  opacity: 0.42;
}
.kartu {
  position: relative;
  z-index: 1;
  background: #ffffff;
  border-radius: clamp(14px, 3cqmin, 23px);
  padding: clamp(18px, 5cqmin, 36px);
  display: grid;
  gap: clamp(10px, 2.4cqh, 18px);
}
.lencana {
  width: fit-content;
  font-size: clamp(10px, 1.7cqmin, 12px);
  font-weight: 600;
  letter-spacing: 0.16em;
  color: #1d4ed8;
  background: #eff6ff;
  padding: clamp(4px, 0.8cqh, 6px) clamp(10px, 2cqw, 14px);
  border-radius: 999px;
}
.judul {
  margin: 0;
  font-size: clamp(20px, 5.2cqmin, 36px);
  line-height: 1.1;
  letter-spacing: -0.025em;
}
.sub {
  margin: 0;
  font-size: clamp(12px, 2.3cqmin, 16px);
  line-height: 1.5;
  color: #334155;
}
.aksi {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: clamp(8px, 2cqw, 16px);
  margin-top: clamp(4px, 1cqh, 8px);
}
.tombol {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: clamp(9px, 1.8cqh, 13px) clamp(16px, 3.4cqw, 24px);
  background: #0f172a;
  color: #f8fafc;
  font: 600 clamp(12px, 2.1cqmin, 14px)/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 0.25s ease;
}
.tombol:hover,
.tombol:focus-visible {
  transform: translateY(-2px);
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}
.harga {
  font-size: clamp(12px, 2.2cqmin, 15px);
  font-weight: 600;
  color: #1e293b;
}
@keyframes putar-tepi {
  to { --sudut: 360deg; }
}
@media (prefers-reduced-motion: reduce) {
  .bungkus,
  .pendar {
    animation: none;
  }
}`
  },
  {
    nama: "Berkas Cahaya Diagonal",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada hero peluncuran perangkat keras atau layanan kelas atas untuk memberi suasana panggung studio yang dramatis.",
    butuh: [
      "Latar grafit gelap pekat agar berkas cahaya putih-perak tampak bervolume",
      "Foto produk latar transparan atau siluet perangkat di sisi kanan panggung",
      "Maksimal 3 berkas cahaya dengan opasitas 0.15-0.35 agar tidak menyilaukan teks",
      "Dukungan penuh CSS linear-gradient, filter blur, dan transform"
    ],
    prompt: "Buat hero gelap bertema studio perangkat keras dengan tiga berkas cahaya diagonal yang turun dari sudut kiri atas. Bangun berkas cahaya dari elemen gradien linear putih-es yang diputar minus 28 derajat dan diburamkan 20 sampai 36 piksel. Animasikan tiap berkas dengan transform translate dan scaleX serta variasi opasitas selama 7 detik, 9.5 detik, dan 12 detik memakai ease-in-out bolak-balik agar terasa seperti sorotan panggung yang bernapas. Letakkan judul besar di sisi kiri dan objek monolit akustik dari gradien CSS di sisi kanan. Di layar HP, tumpuk teks di atas objek secara vertikal. Hormati prefers-reduced-motion dengan mematikan gerak berkas. Tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="berkas berkas-1" aria-hidden="true"></div>
  <div class="berkas berkas-2" aria-hidden="true"></div>
  <div class="berkas berkas-3" aria-hidden="true"></div>
  <div class="tata">
    <div class="kopi">
      <span class="seri">AKUSTIK STUDIO X1</span>
      <h2 class="judul">Suara sejernih ruang hampa</h2>
      <p class="sub">Dirancang dengan ruang resonansi monolitik untuk detail nada terhalus di setiap frekuensi.</p>
      <button class="tombol" type="button">Dengarkan Demo</button>
    </div>
    <div class="produk" aria-hidden="true">
      <div class="badan">
        <div class="cincin"></div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: radial-gradient(circle at 18% 12%, #182232 0%, #090b0f 62%);
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(16px, 5.5cqmin, 44px);
  box-sizing: border-box;
}
.berkas {
  position: absolute;
  top: -35cqh;
  left: -10cqw;
  width: 24cqw;
  height: 170cqh;
  background: linear-gradient(180deg, rgba(226, 232, 240, 0.34) 0%, rgba(125, 211, 252, 0.14) 55%, transparent 100%);
  filter: blur(clamp(16px, 4.5cqmin, 34px));
  transform-origin: top center;
  pointer-events: none;
}
.berkas-1 {
  left: 6cqw;
  animation: napas-1 7s ease-in-out infinite alternate;
}
.berkas-2 {
  left: 26cqw;
  width: 16cqw;
  opacity: 0.7;
  animation: napas-2 9.5s ease-in-out infinite alternate;
}
.berkas-3 {
  left: 44cqw;
  width: 12cqw;
  opacity: 0.45;
  animation: napas-3 12s ease-in-out infinite alternate;
}
.tata {
  position: relative;
  z-index: 1;
  width: min(92cqw, 900px);
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  align-items: center;
  gap: clamp(14px, 4cqw, 40px);
}
.kopi {
  display: grid;
  gap: clamp(8px, 2.4cqh, 18px);
  justify-items: start;
}
.seri {
  font-size: clamp(10px, 1.8cqmin, 12px);
  letter-spacing: 0.22em;
  color: #7dd3fc;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 6.2cqmin, 52px);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.sub {
  margin: 0;
  font-size: clamp(12px, 2.3cqmin, 17px);
  line-height: 1.5;
  color: #cbd5e1;
  max-width: 40ch;
}
.tombol {
  appearance: none;
  border: 1px solid rgba(248, 250, 252, 0.28);
  border-radius: 999px;
  padding: clamp(9px, 1.8cqh, 13px) clamp(16px, 3.4cqw, 24px);
  background: rgba(248, 250, 252, 0.1);
  color: #f8fafc;
  font: 600 clamp(12px, 2.1cqmin, 14px)/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 0.25s ease, background-color 0.25s ease;
}
.tombol:hover,
.tombol:focus-visible {
  transform: translateY(-2px);
  background: rgba(248, 250, 252, 0.2);
  outline: 2px solid #7dd3fc;
  outline-offset: 3px;
}
.produk {
  display: grid;
  place-items: center;
}
.badan {
  width: clamp(96px, 26cqmin, 210px);
  height: clamp(132px, 38cqmin, 290px);
  border-radius: clamp(18px, 4cqmin, 34px);
  background: linear-gradient(135deg, #2b3340 0%, #11161f 48%, #07090d 100%);
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.24), 0 24px 48px rgba(0, 0, 0, 0.6);
  display: grid;
  place-items: center;
}
.cincin {
  width: 56%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #334155 0%, #090b0f 70%);
  box-shadow: inset 0 0 0 2px rgba(125, 211, 252, 0.38);
}
@keyframes napas-1 {
  0% { transform: rotate(-28deg) translateX(-2cqw) scaleX(0.92); opacity: 0.72; }
  100% { transform: rotate(-25deg) translateX(3cqw) scaleX(1.1); opacity: 1; }
}
@keyframes napas-2 {
  0% { transform: rotate(-29deg) translateX(2cqw) scaleX(1.05); opacity: 0.55; }
  100% { transform: rotate(-26deg) translateX(-3cqw) scaleX(0.9); opacity: 0.85; }
}
@keyframes napas-3 {
  0% { transform: rotate(-27deg) translateX(-1cqw); opacity: 0.35; }
  100% { transform: rotate(-24deg) translateX(2cqw); opacity: 0.65; }
}
@container (max-width: 520px) {
  .tata {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .kopi {
    justify-items: center;
  }
  .badan {
    height: clamp(86px, 22cqh, 130px);
    width: clamp(120px, 34cqw, 170px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .berkas { animation: none; }
}`
  },
  {
    nama: "Grid Perspektif Cakrawala",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk halaman analitik spasial, komputasi awan, atau infrastruktur jaringan agar memberi kesan ruang mendalam dan cepat.",
    butuh: [
      "Garis grid dibuat dari repeating-linear-gradient tanpa gambar berat",
      "Lapisan kabut gradien di garis cakrawala agar tepi jauh lantai menyatu mulus",
      "Teks utama diletakkan di area langit atas agar tidak bertabrakan dengan garis bergerak",
      "Dukungan CSS 3D perspective dan transform di semua browser modern"
    ],
    prompt: "Buat latar hero dengan lantai grid perspektif 3D yang bergerak dari cakrawala ke arah penonton. Bagi panggung menjadi langit malam dengan pendar jingga dan area lantai di bawah menggunakan perspective 38cqh dengan titik pandang di tengah atas. Miringkan bidang lantai dengan rotateX 60 derajat dan animasikan background-position garis mendatar sejauh satu sel setiap 1,8 detik secara linear. Tambahkan kabut tipis agar garis jauh memudar. Letakkan teks di atas cakrawala. Hentikan gerak grid pada prefers-reduced-motion.",
    html: `<div class="layar">
  <div class="cakrawala" aria-hidden="true"></div>
  <div class="ruang" aria-hidden="true">
    <div class="bidang">
      <div class="jaring"></div>
    </div>
  </div>
  <div class="kabut" aria-hidden="true"></div>
  <div class="isi">
    <span class="label">TELEMETRI RUANG 4.0</span>
    <h2 class="judul">Kendali jaringan lintas zona</h2>
    <p class="sub">Pantau latensi, rute data, dan kapasitas node secara serentak dalam satu peta waktu nyata.</p>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(180deg, #090e1c 0%, #151c33 50%, #0b1020 100%);
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-content: start;
  justify-items: center;
  padding: clamp(18px, 6cqh, 52px) clamp(16px, 5cqw, 40px);
  box-sizing: border-box;
}
.cakrawala {
  position: absolute;
  left: -10cqw;
  right: -10cqw;
  top: 48cqh;
  height: 18cqh;
  background: radial-gradient(ellipse at 50% 50%, rgba(251, 146, 60, 0.52) 0%, rgba(56, 189, 248, 0.2) 45%, transparent 74%);
  filter: blur(clamp(12px, 3cqmin, 24px));
  pointer-events: none;
}
.ruang {
  position: absolute;
  inset: 46cqh 0 0 0;
  perspective: 38cqh;
  perspective-origin: center top;
  overflow: hidden;
  pointer-events: none;
}
.bidang {
  position: absolute;
  left: -40cqw;
  right: -40cqw;
  top: 0;
  height: 40cqh;
  transform-origin: top center;
  transform: rotateX(60deg);
}
.jaring {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(56, 189, 248, 0.62) 1.5px, transparent 1.5px),
    linear-gradient(to bottom, rgba(251, 146, 60, 0.7) 2px, transparent 2px);
  background-size: 9cqw 7cqh;
  background-position: center 0;
  animation: maju-grid 1.8s linear infinite;
}
.kabut {
  position: absolute;
  inset: 46cqh 0 26cqh 0;
  background: linear-gradient(180deg, rgba(19, 26, 48, 0.8), rgba(19, 26, 48, 0) 60%);
  pointer-events: none;
}
.isi {
  position: relative;
  z-index: 2;
  max-width: min(88cqw, 680px);
  text-align: center;
  display: grid;
  gap: clamp(8px, 2cqh, 16px);
  justify-items: center;
}
.label {
  font-size: clamp(10px, 1.8cqmin, 12px);
  letter-spacing: 0.22em;
  color: #fdba74;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 6.4cqmin, 54px);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.sub {
  margin: 0;
  max-width: 46ch;
  font-size: clamp(12px, 2.3cqmin, 17px);
  line-height: 1.5;
  color: #cbd5e1;
}
@keyframes maju-grid {
  to { background-position: center 0, center 7cqh; }
}
@media (prefers-reduced-motion: reduce) {
  .jaring { animation: none; }
}`
  },
  {
    nama: "Gumpalan Cair Filter SVG",
    kategori: "Latar & cahaya",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai untuk situs studio kreatif, sains material, atau identitas merek organik yang menonjolkan bentuk cair menyatu.",
    butuh: [
      "Filter SVG inline berisi feGaussianBlur dan feColorMatrix pada kanal alfa",
      "Jumlah lingkaran dijaga 4-6 buah agar rendering filter tetap 60fps di ponsel",
      "Kontras warna gumpalan dan latar belakang tinggi agar tepi cair tampak tajam",
      "Uji performa Safari karena filter SVG beresolusi besar cukup berat di GPU"
    ],
    prompt: "Buat komposisi gumpalan cair yang saling menyatu dan terpisah di atas latar terang alabaster memakai filter SVG inline. Di dalam elemen SVG, definisikan filter dengan feGaussianBlur stdDeviation 12 lalu feColorMatrix yang mempertajam kanal alfa dengan nilai 24 dan minus 10. Tempatkan lima lingkaran koral dan jingga dalam satu grup berfilter, lalu animasikan posisinya dengan CSS transform translate dan scale selama 7 sampai 11 detik ease-in-out bolak-balik agar saling melintasi inti tengah. Letakkan teks editorial gelap di sisi kiri dengan kontras tinggi. Di layar HP, perkecil skala SVG ke tengah bawah agar teks tidak terganggu. Hormati prefers-reduced-motion dengan membekukan posisi lingkaran. Tidak memakai animation-timeline.",
    html: `<div class="layar">
  <svg class="kanvas" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <filter id="cair-svg">
        <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="kabur"></feGaussianBlur>
        <feColorMatrix in="kabur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="cair"></feColorMatrix>
        <feComposite in="SourceGraphic" in2="cair" operator="atop"></feComposite>
      </filter>
    </defs>
    <g filter="url(#cair-svg)">
      <circle class="inti" cx="410" cy="200" r="64" fill="#e11d48"></circle>
      <circle class="tetes t1" cx="410" cy="200" r="44" fill="#f97316"></circle>
      <circle class="tetes t2" cx="410" cy="200" r="38" fill="#fb7185"></circle>
      <circle class="tetes t3" cx="410" cy="200" r="34" fill="#ea580c"></circle>
      <circle class="tetes t4" cx="410" cy="200" r="28" fill="#f43f5e"></circle>
    </g>
  </svg>
  <div class="isi">
    <span class="tag">LAB MATERI 09</span>
    <h2 class="judul">Bentuk yang selalu beradaptasi</h2>
    <p class="sub">Eksplorasi antarmuka organik yang merespons gerak dengan kelenturan menyerupai cairan nyata.</p>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #f6f4f0;
  color: #141413;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 6cqmin, 48px);
  box-sizing: border-box;
}
.kanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.inti,
.tetes {
  transform-box: fill-box;
  transform-origin: center;
}
.inti {
  animation: denyut 8s ease-in-out infinite alternate;
}
.t1 {
  animation: orbit-1 7s ease-in-out infinite alternate;
}
.t2 {
  animation: orbit-2 9s ease-in-out infinite alternate;
}
.t3 {
  animation: orbit-3 10.5s ease-in-out infinite alternate;
}
.t4 {
  animation: orbit-4 6.5s ease-in-out infinite alternate;
}
.isi {
  position: relative;
  z-index: 1;
  max-width: min(56cqw, 420px);
  display: grid;
  gap: clamp(8px, 2.2cqh, 16px);
  background: rgba(246, 244, 240, 0.78);
  padding: clamp(12px, 3cqmin, 24px);
  border-radius: clamp(12px, 2.4cqmin, 20px);
}
.tag {
  font-size: clamp(10px, 1.8cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #be123c;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 5.8cqmin, 48px);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.sub {
  margin: 0;
  font-size: clamp(12px, 2.3cqmin, 16px);
  line-height: 1.5;
  color: #3f3f3c;
}
@keyframes denyut {
  0% { transform: scale(0.94); }
  100% { transform: scale(1.08); }
}
@keyframes orbit-1 {
  0% { transform: translate(-78px, -46px) scale(0.9); }
  50% { transform: translate(12px, 10px) scale(1.05); }
  100% { transform: translate(86px, 54px) scale(0.88); }
}
@keyframes orbit-2 {
  0% { transform: translate(74px, -58px) scale(0.92); }
  50% { transform: translate(-10px, 8px) scale(1.04); }
  100% { transform: translate(-84px, 48px) scale(0.9); }
}
@keyframes orbit-3 {
  0% { transform: translate(-24px, 76px) scale(0.86); }
  100% { transform: translate(34px, -78px) scale(1.02); }
}
@keyframes orbit-4 {
  0% { transform: translate(58px, 46px) scale(0.85); }
  100% { transform: translate(-62px, -36px) scale(1); }
}
@container (max-width: 520px) {
  .isi {
    max-width: 90cqw;
  }
}
@media (prefers-reduced-motion: reduce) {
  .inti,
  .tetes {
    animation: none;
  }
}`
  },
  {
    nama: "Siang ke Malam Saat Scroll",
    kategori: "Latar & cahaya",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Dipakai pada halaman cerita produk pencahayaan pintar, jam, atau aplikasi cuaca yang menjelaskan perubahan sepanjang hari.",
    butuh: [
      "Ruang gulir setinggi 280-360cqh dengan panggung sticky 100cqh",
      "Lapisan langit pagi, senja, dan malam yang ditumpuk dan diatur opasitasnya",
      "Kartu teks gelap semi-transparan agar kontras tetap aman di fase terang maupun gelap",
      "Dukungan CSS scroll-driven animations serta tampilan statis rapi bila belum didukung"
    ],
    prompt: "Buat adegan langit yang berubah dari pagi cerah ke senja hangat lalu malam berbintang mengikuti guliran pengguna. Pasang scroll-timeline-name pada wadah bergulir dengan lintasan setinggi 320cqh dan panggung sticky setinggi 100cqh memakai overflow clip. Tumpuk lapisan langit pagi, senja, dan malam berbintang bersama matahari yang turun melengkung, bulan sabit yang terbit, serta siluet pegunungan berlapis. Bungkus seluruh animasi linear both dalam @supports animation-timeline scroll sehingga transisi berjalan mulus dari progres 0 hingga 100 persen. Sediakan kartu teks gelap berkontras tinggi yang mengganti label fase tanpa tumpang tindih. Di layar HP, jaga kartu tetap ringkas di bagian atas. Hormati prefers-reduced-motion dan tampilkan adegan pagi yang utuh bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="langit-senja" aria-hidden="true"></div>
      <div class="langit-malam" aria-hidden="true"></div>
      <div class="bintang" aria-hidden="true"></div>
      <div class="matahari" aria-hidden="true"></div>
      <div class="bulan" aria-hidden="true"></div>
      <div class="gunung g1" aria-hidden="true"></div>
      <div class="gunung g2" aria-hidden="true"></div>
      <div class="kartu">
        <span class="label">CAHAYA RITME HARIAN</span>
        <div class="fase-wadah">
          <h2 class="fase fase-pagi">07:00 — Cahaya Pagi</h2>
          <h2 class="fase fase-senja" aria-hidden="true">17:45 — Senja Hangat</h2>
          <h2 class="fase fase-malam" aria-hidden="true">22:30 — Mode Malam</h2>
        </div>
        <p class="sub">Temperatur warna lampu otomatis menyesuaikan gerak matahari sepanjang hari.</p>
        <div class="petunjuk">Gulir ke bawah untuk melihat transisi</div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --hari;
}
.jalur {
  position: relative;
  height: 320cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  background: linear-gradient(180deg, #60a5fa 0%, #bae6fd 58%, #fef3c7 100%);
  display: grid;
  align-content: start;
  justify-items: center;
  padding: clamp(16px, 5cqh, 40px) clamp(14px, 4cqw, 32px);
  box-sizing: border-box;
}
.langit-senja,
.langit-malam,
.bintang {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.langit-senja {
  background: linear-gradient(180deg, #312e81 0%, #c2410c 52%, #fb923c 100%);
  opacity: 0;
}
.langit-malam {
  background: linear-gradient(180deg, #050816 0%, #0f172a 60%, #1e293b 100%);
  opacity: 0;
}
.bintang {
  background-image:
    radial-gradient(2px 2px at 14% 18%, #ffffff, transparent),
    radial-gradient(1.5px 1.5px at 32% 12%, #e2e8f0, transparent),
    radial-gradient(2px 2px at 56% 22%, #ffffff, transparent),
    radial-gradient(1.5px 1.5px at 78% 16%, #cbd5e1, transparent),
    radial-gradient(2px 2px at 88% 30%, #ffffff, transparent),
    radial-gradient(1.5px 1.5px at 22% 34%, #e2e8f0, transparent);
  opacity: 0;
}
.matahari {
  position: absolute;
  left: 18cqw;
  top: 24cqh;
  width: clamp(44px, 13cqmin, 92px);
  height: clamp(44px, 13cqmin, 92px);
  border-radius: 50%;
  background: radial-gradient(circle, #fffbeb 0%, #fde047 65%, #f59e0b 100%);
  box-shadow: 0 0 clamp(24px, 7cqmin, 56px) rgba(253, 224, 71, 0.8);
}
.bulan {
  position: absolute;
  right: 16cqw;
  top: 20cqh;
  width: clamp(38px, 11cqmin, 76px);
  height: clamp(38px, 11cqmin, 76px);
  border-radius: 50%;
  box-shadow: inset -12px -4px 0 2px #f8fafc;
  opacity: 0;
  transform: translateY(34cqh) scale(0.8);
}
.gunung {
  position: absolute;
  left: -12cqw;
  right: -12cqw;
  bottom: -6cqh;
  pointer-events: none;
}
.g1 {
  height: 36cqh;
  background: linear-gradient(180deg, #334155 0%, #1e293b 100%);
  clip-path: polygon(0 100%, 0 58%, 24% 24%, 48% 52%, 74% 18%, 100% 48%, 100% 100%);
}
.g2 {
  height: 26cqh;
  background: linear-gradient(180deg, #1e293b 0%, #090d1a 100%);
  clip-path: polygon(0 100%, 0 42%, 30% 62%, 58% 28%, 85% 56%, 100% 34%, 100% 100%);
}
.kartu {
  position: relative;
  z-index: 2;
  width: min(88cqw, 460px);
  background: rgba(9, 13, 26, 0.78);
  border: 1px solid rgba(248, 250, 252, 0.18);
  border-radius: clamp(14px, 3cqmin, 22px);
  padding: clamp(14px, 3.6cqmin, 26px);
  color: #f8fafc;
  text-align: center;
  display: grid;
  gap: clamp(6px, 1.6cqh, 12px);
}
.label {
  font-size: clamp(10px, 1.7cqmin, 12px);
  letter-spacing: 0.2em;
  color: #fde68a;
}
.fase-wadah {
  display: grid;
}
.fase {
  grid-area: 1 / 1;
  margin: 0;
  font-size: clamp(18px, 4.8cqmin, 34px);
  line-height: 1.12;
  letter-spacing: -0.02em;
}
.fase-senja,
.fase-malam {
  opacity: 0;
}
.sub {
  margin: 0;
  font-size: clamp(11px, 2.2cqmin, 15px);
  line-height: 1.45;
  color: #e2e8f0;
}
.petunjuk {
  font-size: clamp(10px, 1.7cqmin, 12px);
  color: #93c5fd;
  letter-spacing: 0.08em;
}
@supports (animation-timeline: scroll()) {
  .langit-senja {
    animation: muncul-senja 1s linear both;
    animation-timeline: --hari;
  }
  .langit-malam {
    animation: muncul-malam 1s linear both;
    animation-timeline: --hari;
  }
  .bintang {
    animation: muncul-bintang 1s linear both;
    animation-timeline: --hari;
  }
  .matahari {
    animation: gerak-matahari 1s linear both;
    animation-timeline: --hari;
  }
  .bulan {
    animation: gerak-bulan 1s linear both;
    animation-timeline: --hari;
  }
  .fase-pagi {
    animation: teks-pagi 1s linear both;
    animation-timeline: --hari;
  }
  .fase-senja {
    animation: teks-senja 1s linear both;
    animation-timeline: --hari;
  }
  .fase-malam {
    animation: teks-malam 1s linear both;
    animation-timeline: --hari;
  }
}
@keyframes muncul-senja {
  0% { opacity: 0; }
  45% { opacity: 1; }
  75% { opacity: 0.35; }
  100% { opacity: 0; }
}
@keyframes muncul-malam {
  0%, 48% { opacity: 0; }
  88%, 100% { opacity: 1; }
}
@keyframes muncul-bintang {
  0%, 58% { opacity: 0; }
  92%, 100% { opacity: 0.95; }
}
@keyframes gerak-matahari {
  0% { transform: translate(0, 0) scale(1); opacity: 1; }
  50% { transform: translate(28cqw, 36cqh) scale(1.12); opacity: 0.95; }
  78%, 100% { transform: translate(42cqw, 64cqh) scale(0.85); opacity: 0; }
}
@keyframes gerak-bulan {
  0%, 55% { transform: translateY(34cqh) scale(0.8); opacity: 0; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes teks-pagi {
  0%, 26% { opacity: 1; }
  36%, 100% { opacity: 0; }
}
@keyframes teks-senja {
  0%, 34% { opacity: 0; }
  42%, 62% { opacity: 1; }
  72%, 100% { opacity: 0; }
}
@keyframes teks-malam {
  0%, 70% { opacity: 0; }
  80%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .langit-senja,
  .langit-malam,
  .bintang,
  .matahari,
  .bulan,
  .fase-pagi,
  .fase-senja,
  .fase-malam {
    animation: none;
  }
}`
  },
  {
    nama: "Kilau Logam Menyapu",
    kategori: "Latar & cahaya",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk kartu keanggotaan premium, lencana edisi terbatas, atau tombol aksi utama agar permukaan terasa seperti logam poles.",
    butuh: [
      "Permukaan logam dibuat dari repeating-linear-gradient halus dan gradasi perak-titanium",
      "Jeda antar sapuan kilau 3-5 detik agar tampak elegan dan tidak mengganggu bacaan",
      "Kontras teks gelap pada permukaan logam terang minimal 4.5:1",
      "Tanpa aset gambar atau JavaScript, murni CSS transform"
    ],
    prompt: "Buat kartu logam titanium poles di atas panggung studio gelap dengan kilau cahaya diagonal yang menyapu permukaan secara berkala. Susun tekstur goresan halus dari repeating-linear-gradient di atas gradasi perak abu-abu dengan teks gelap berkontras tinggi. Tambahkan pita kilau putih miring minus 24 derajat yang meluncur dari kiri ke kanan menggunakan transform translateX setiap 4.2 detik dengan jeda tenang di akhir siklus. Beri reaksi fokus dan hover pada tombol kartu agar tepi logam terasa responsif. Tanpa aset gambar eksternal. Di layar HP, sesuaikan rasio kartu hingga 90 persen lebar wadah. Hormati prefers-reduced-motion dengan mematikan sapuan kilau. Tidak memerlukan animation-timeline.",
    html: `<div class="layar">
  <button class="kartu" type="button">
    <div class="sapuan" aria-hidden="true"></div>
    <div class="atas">
      <span class="seri">TITANIUM SERI 04</span>
      <span class="chip" aria-hidden="true"></span>
    </div>
    <div class="tengah">
      <strong class="judul">Akses Studio Penuh</strong>
      <span class="sub">Keanggotaan tanpa batas untuk seluruh ruang kerja</span>
    </div>
    <div class="bawah">
      <span>4820 •••• •••• 0941</span>
      <span>VALID 2029</span>
    </div>
  </button>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: radial-gradient(circle at 50% 30%, #27272a 0%, #111113 75%);
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(16px, 5cqmin, 44px);
  box-sizing: border-box;
}
.kartu {
  position: relative;
  appearance: none;
  text-align: left;
  width: min(88cqw, 440px);
  aspect-ratio: 1.62;
  border-radius: clamp(14px, 3cqmin, 24px);
  border: 1px solid rgba(255, 255, 255, 0.55);
  padding: clamp(16px, 4.4cqmin, 30px);
  overflow: hidden;
  color: #18181b;
  cursor: pointer;
  display: grid;
  grid-template-rows: auto 1fr auto;
  background:
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.08) 0 1px, transparent 1px 3px),
    linear-gradient(135deg, #d4d4d8 0%, #f4f4f5 36%, #a1a1aa 68%, #e4e4e7 100%);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.8);
  transition: transform 0.3s ease;
}
.kartu:hover,
.kartu:focus-visible {
  transform: translateY(-3px) scale(1.015);
  outline: 2px solid #f4f4f5;
  outline-offset: 4px;
}
.sapuan {
  position: absolute;
  inset: -20% auto -20% -55%;
  width: 44%;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.82) 50%, transparent 100%);
  transform: translateX(0) skewX(-24deg);
  animation: kilau 4.2s ease-in-out infinite;
  pointer-events: none;
}
.atas,
.bawah {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: clamp(10px, 1.9cqmin, 13px);
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #27272a;
}
.chip {
  width: clamp(26px, 6.5cqmin, 42px);
  height: clamp(20px, 4.8cqmin, 30px);
  border-radius: clamp(4px, 1cqmin, 7px);
  background: linear-gradient(135deg, #52525b, #a1a1aa 50%, #3f3f46);
  border: 1px solid rgba(24, 24, 27, 0.35);
}
.tengah {
  position: relative;
  z-index: 1;
  align-self: center;
  display: grid;
  gap: clamp(3px, 0.9cqh, 8px);
}
.judul {
  font-size: clamp(18px, 4.8cqmin, 30px);
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.sub {
  font-size: clamp(11px, 2.1cqmin, 14px);
  color: #27272a;
}
@keyframes kilau {
  0%, 24% { transform: translateX(0) skewX(-24deg); }
  58%, 100% { transform: translateX(460%) skewX(-24deg); }
}
@media (prefers-reduced-motion: reduce) {
  .sapuan { animation: none; opacity: 0; }
  .kartu { transition: none; }
}`
  },
  {
    nama: "Gelombang Titik Halftone",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada halaman pemrosesan sinyal, tipografi modern, atau studio desain bergaya cetak Swiss yang bersih dan grafis.",
    butuh: [
      "Kisi titik 40-64 elemen dengan jeda animasi bertingkat tiap baris dan kolom",
      "Latar terang bersih dengan satu warna aksen pekat agar ritme titik langsung terbaca",
      "Animasi khusus pada transform scale dan opacity supaya halus di semua perangkat",
      "Tanpa library tambahan, cukup CSS Grid dan keyframes"
    ],
    prompt: "Buat komposisi bergaya cetak Swiss di atas latar gading terang dengan bidang gelombang titik halftone biru kobalt di sisi kanan. Susun 48 titik dalam CSS Grid 8 kolom kali 6 baris, lalu berikan jeda animasi bertingkat berdasarkan posisi kolom dan baris. Animasikan setiap titik memakai transform scale dari 0.25 ke 1 dan opasitas 0.25 ke 1 selama 2.4 detik ease-in-out berulang sehingga terbentuk gelombang diagonal yang mengalir mulus. Letakkan judul besar dan deskripsi singkat di sisi kiri dengan ruang lega. Di layar HP, susun teks di atas bidang titik agar tidak saling menimpa. Hormati prefers-reduced-motion dengan menampilkan pola titik statis. Tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="tata">
    <div class="kopi">
      <span class="label">SPEKTRUM 06</span>
      <h2 class="judul">Ritme data dalam satu pandangan</h2>
      <p class="sub">Visualisasi frekuensi tinggi yang terukur, bersih, dan langsung terbaca tanpa gangguan warna berlebih.</p>
    </div>
    <div class="bidang" aria-hidden="true">
      <span class="t d1"></span><span class="t d2"></span><span class="t d3"></span><span class="t d4"></span><span class="t d5"></span><span class="t d6"></span><span class="t d7"></span><span class="t d8"></span>
      <span class="t d2"></span><span class="t d3"></span><span class="t d4"></span><span class="t d5"></span><span class="t d6"></span><span class="t d7"></span><span class="t d8"></span><span class="t d9"></span>
      <span class="t d3"></span><span class="t d4"></span><span class="t d5"></span><span class="t d6"></span><span class="t d7"></span><span class="t d8"></span><span class="t d9"></span><span class="t d10"></span>
      <span class="t d4"></span><span class="t d5"></span><span class="t d6"></span><span class="t d7"></span><span class="t d8"></span><span class="t d9"></span><span class="t d10"></span><span class="t d11"></span>
      <span class="t d5"></span><span class="t d6"></span><span class="t d7"></span><span class="t d8"></span><span class="t d9"></span><span class="t d10"></span><span class="t d11"></span><span class="t d12"></span>
      <span class="t d6"></span><span class="t d7"></span><span class="t d8"></span><span class="t d9"></span><span class="t d10"></span><span class="t d11"></span><span class="t d12"></span><span class="t d13"></span>
    </div>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #faf9f5;
  color: #111111;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: clamp(16px, 5.5cqmin, 44px);
  box-sizing: border-box;
}
.tata {
  width: min(92cqw, 880px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(16px, 4.5cqw, 44px);
}
.kopi {
  display: grid;
  gap: clamp(8px, 2.2cqh, 16px);
}
.label {
  font-size: clamp(10px, 1.8cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #1d4ed8;
}
.judul {
  margin: 0;
  font-size: clamp(22px, 5.8cqmin, 48px);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.sub {
  margin: 0;
  font-size: clamp(12px, 2.3cqmin, 16px);
  line-height: 1.5;
  color: #3f3f46;
}
.bidang {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: clamp(6px, 1.8cqmin, 14px);
  place-items: center;
}
.t {
  width: clamp(10px, 2.6cqmin, 22px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #1d4ed8;
  animation: riak 2.4s ease-in-out infinite;
}
.d1 { animation-delay: 0s; }
.d2 { animation-delay: -0.18s; }
.d3 { animation-delay: -0.36s; }
.d4 { animation-delay: -0.54s; }
.d5 { animation-delay: -0.72s; }
.d6 { animation-delay: -0.9s; }
.d7 { animation-delay: -1.08s; }
.d8 { animation-delay: -1.26s; }
.d9 { animation-delay: -1.44s; }
.d10 { animation-delay: -1.62s; }
.d11 { animation-delay: -1.8s; }
.d12 { animation-delay: -1.98s; }
.d13 { animation-delay: -2.16s; }
@keyframes riak {
  0%, 100% { transform: scale(0.26); opacity: 0.26; }
  50% { transform: scale(1); opacity: 1; }
}
@container (max-width: 520px) {
  .tata {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .t {
    animation: none;
    transform: scale(0.7);
    opacity: 0.85;
  }
}`
  },
  {
    nama: "Cahaya Horizon Planet",
    kategori: "Latar & cahaya",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk hero peluncuran platform AI, satelit, atau infrastruktur global agar terasa megah dan fokus di tengah.",
    butuh: [
      "Latar hitam ruang angkasa pekat agar lengkung atmosfer biru-putih bersinar tajam",
      "Judul utama 2-5 kata berukuran besar di bagian atas-tengah ruang kosong",
      "Bola planet besar dengan border-radius 50 persen dan box-shadow berlapis",
      "Tanpa gambar eksternal, sepenuhnya CSS gradien dan transform halus"
    ],
    prompt: "Buat hero peluncuran produk bernuansa ruang angkasa dengan lengkung cahaya horizon planet di tepi bawah. Gunakan latar hitam pekat bertabur bintang halus dari radial-gradient, lalu tempatkan lengkung planet gelap berdiameter 140cqw di bagian bawah dengan tepi atmosfer biru safir, sian elektrik, dan kilau putih di puncaknya. Animasikan pendar atmosfer memakai transform translateX dan scale serta perubahan opasitas selama 9 detik ease-in-out bolak-balik agar terasa hidup dan tenang. Letakkan judul besar dan tombol aksi di ruang gelap atas agar kontras selalu maksimal. Di layar HP, perkecil lengkung planet agar teks tetap lega. Hormati prefers-reduced-motion dengan mematikan gerak pendar. Tidak memakai animation-timeline.",
    html: `<div class="layar">
  <div class="bintang" aria-hidden="true"></div>
  <div class="pendar" aria-hidden="true"></div>
  <div class="planet" aria-hidden="true"></div>
  <div class="isi">
    <span class="label">ORBIT GENERASI 5</span>
    <h2 class="judul">Skala global tanpa batas</h2>
    <p class="sub">Infrastruktur komputasi terdistribusi dengan keandalan tinggi di seluruh penjuru dunia.</p>
    <button class="tombol" type="button">Lihat Arsitektur</button>
  </div>
</div>`,
    css: `.layar {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: #03050a;
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-content: start;
  justify-items: center;
  padding: clamp(18px, 7cqh, 58px) clamp(16px, 5cqw, 40px);
  box-sizing: border-box;
}
.bintang {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(1.5px 1.5px at 12% 16%, rgba(255, 255, 255, 0.85), transparent),
    radial-gradient(1px 1px at 28% 26%, rgba(186, 230, 253, 0.7), transparent),
    radial-gradient(1.5px 1.5px at 46% 12%, rgba(255, 255, 255, 0.75), transparent),
    radial-gradient(1px 1px at 68% 22%, rgba(186, 230, 253, 0.75), transparent),
    radial-gradient(2px 2px at 84% 14%, rgba(255, 255, 255, 0.9), transparent),
    radial-gradient(1px 1px at 90% 34%, rgba(147, 197, 253, 0.65), transparent);
  pointer-events: none;
}
.pendar {
  position: absolute;
  left: 50%;
  bottom: -18cqh;
  width: 110cqw;
  height: 54cqh;
  margin-left: -55cqw;
  border-radius: 50%;
  background: radial-gradient(ellipse at 50% 42%, rgba(224, 242, 254, 0.85) 0%, rgba(56, 189, 248, 0.45) 28%, rgba(37, 99, 235, 0.16) 56%, transparent 74%);
  filter: blur(clamp(16px, 4.5cqmin, 38px));
  animation: pendar-orbit 9s ease-in-out infinite alternate;
  pointer-events: none;
}
.planet {
  position: absolute;
  left: 50%;
  bottom: -112cqh;
  width: 150cqw;
  height: 140cqh;
  margin-left: -75cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 6%, #0b162c 0%, #03050a 22%);
  box-shadow:
    inset 0 2px 6px rgba(240, 249, 255, 0.95),
    0 -2px 14px rgba(56, 189, 248, 0.85),
    0 -14px 48px rgba(37, 99, 235, 0.52);
  pointer-events: none;
}
.isi {
  position: relative;
  z-index: 2;
  max-width: min(88cqw, 660px);
  text-align: center;
  display: grid;
  gap: clamp(8px, 2.2cqh, 16px);
  justify-items: center;
}
.label {
  font-size: clamp(10px, 1.8cqmin, 12px);
  letter-spacing: 0.24em;
  color: #7dd3fc;
}
.judul {
  margin: 0;
  font-size: clamp(24px, 6.8cqmin, 58px);
  line-height: 1.04;
  letter-spacing: -0.035em;
}
.sub {
  margin: 0;
  max-width: 46ch;
  font-size: clamp(12px, 2.3cqmin, 17px);
  line-height: 1.5;
  color: #cbd5e1;
}
.tombol {
  appearance: none;
  border: 0;
  border-radius: 999px;
  margin-top: clamp(4px, 1cqh, 10px);
  padding: clamp(9px, 1.8cqh, 14px) clamp(18px, 3.6cqw, 26px);
  background: #f8fafc;
  color: #03050a;
  font: 600 clamp(12px, 2.1cqmin, 14px)/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 0.25s ease;
}
.tombol:hover,
.tombol:focus-visible {
  transform: translateY(-2px);
  outline: 2px solid #38bdf8;
  outline-offset: 3px;
}
@keyframes pendar-orbit {
  0% { transform: translateX(-4cqw) scale(0.95); opacity: 0.82; }
  100% { transform: translateX(4cqw) scale(1.08); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .pendar { animation: none; }
}`
  }
);
