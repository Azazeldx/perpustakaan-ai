PREMIUM.push(
  {
    nama: "Paragraf Nyala Kata",
    kategori: "Teks",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk bagian narasi visi produk agar pembaca mengikuti kalimat demi kalimat saat menggulir.",
    butuh: [
      "Naskah singkat 12-24 kata yang dipecah per kata atau frasa ke dalam elemen span",
      "Tinggi wadah gulir 250-350vh di halaman asli agar tempo menyala tidak terlalu cepat",
      "Dukungan CSS scroll-driven animations (Chrome 115+, Edge 115+, Safari 26+) dengan fallback teks penuh"
    ],
    prompt: "Buat seksi narasi produk bergaya editorial yang menyalakan paragraf kata per kata mengikuti progres gulir. Gunakan wadah luar setinggi 300vh dan panggung sticky 100vh di tengah. Pecah 14-20 kata ke dalam span yang awalnya beropasitas 0.24, lalu naik ke opasitas 1 secara linear menggunakan animation-timeline scroll dengan rentang bertahap 6% hingga 90% dan bilah progres skala horizontal di bawah. Tidak perlu aset gambar, cukup font sans-serif bersih berketebalan 600. Di layar HP kecilkan ukuran font dengan clamp dan tambah ruang tepi agar nyaman dibaca. Untuk prefers-reduced-motion atau browser tanpa dukungan animation-timeline, tampilkan seluruh paragraf dengan opasitas penuh sejak awal.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="wadah">
        <p class="label">ARSITEKTUR SUARA</p>
        <p class="naskah">
          <span style="--a:4%;--b:12%">Setiap</span>
          <span style="--a:10%;--b:18%">ruang</span>
          <span style="--a:16%;--b:24%">menyimpan</span>
          <span style="--a:22%;--b:30%">gema</span>
          <span style="--a:28%;--b:36%">halus</span>
          <span style="--a:34%;--b:42%">yang</span>
          <span style="--a:40%;--b:48%">membentuk</span>
          <span style="--a:46%;--b:54%">ketenangan,</span>
          <span style="--a:52%;--b:60%">kejernihan</span>
          <span style="--a:58%;--b:66%">vokal,</span>
          <span style="--a:64%;--b:72%">dan</span>
          <span style="--a:70%;--b:78%">kedalaman</span>
          <span style="--a:76%;--b:84%">nada</span>
          <span style="--a:82%;--b:92%">alami.</span>
        </p>
        <div class="rel"><div class="isi"></div></div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #111214;
  color: #f5f5f2;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  height: 300cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.wadah {
  width: min(82cqw, 110cqmin);
  display: grid;
  gap: 3.6cqh;
}
.label {
  margin: 0;
  font-size: clamp(2.1cqmin, 1.5cqw, 2.8cqmin);
  letter-spacing: 0.22em;
  color: #9ba3b0;
  font-weight: 600;
}
.naskah {
  margin: 0;
  font-size: clamp(4.8cqmin, 4.5cqw, 7.6cqmin);
  line-height: 1.26;
  font-weight: 600;
  letter-spacing: -0.025em;
  display: flex;
  flex-wrap: wrap;
  gap: 0.22em 0.3em;
}
.naskah span {
  opacity: 1;
}
.rel {
  height: 0.45cqmin;
  background: rgba(245, 245, 242, 0.14);
  border-radius: 99cqmin;
  overflow: clip;
}
.isi {
  height: 100%;
  background: #f5f5f2;
  transform-origin: left center;
}
@supports (animation-timeline: scroll()) {
  .naskah span {
    opacity: 0.24;
    animation: nyala 1s linear both;
    animation-timeline: --gulung;
    animation-range: var(--a) var(--b);
  }
  .isi {
    transform: scaleX(0);
    animation: maju 1s linear both;
    animation-timeline: --gulung;
  }
}
@keyframes nyala {
  from {
    opacity: 0.24;
  }
  to {
    opacity: 1;
  }
}
@keyframes maju {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .naskah span,
  .isi {
    animation: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Jendela Gradien Teks",
    kategori: "Teks",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Cocok untuk judul hero utama yang ingin tampil mencolok tanpa memuat video berat.",
    butuh: [
      "Judul sangat singkat 1-3 kata dengan ketebalan huruf 800-900 agar bidang warna terlihat luas",
      "Palet gradien minimal 3 warna berkontras tinggi terhadap warna latar halaman",
      "Dukungan background-clip: text di semua browser modern"
    ],
    prompt: "Buat blok hero tipografi raksasa yang berfungsi sebagai jendela ke gradien warna bergerak. Susun wadah terpusat dengan label atas, judul dua baris berketebalan 900 berukuran besar responsif, subjudul ringkas, dan tombol sakelar aksesibel untuk mengganti spektrum warna. Terapkan linear-gradient berlapis berukuran 240% pada judul dengan background-clip text dan animasi background-position berdurasi 7 detik ease-in-out bolak-balik tanpa henti. Tanpa aset foto eksternal, cukup komposisi gradien CSS. Di HP jaga ukuran huruf tetap muat dalam satu layar tanpa meluber ke samping. Untuk prefers-reduced-motion hentikan animasi gradien pada posisi statis, dan tanpa dukungan animation-timeline efek tetap bekerja penuh karena berbasis keyframes murni.",
    html: `<div class="layar">
  <div class="bingkai">
    <input type="checkbox" id="spektrum" class="cek">
    <span class="kapsul">SPEKTRUM OPTIK</span>
    <h1 class="judul">CAHAYA<br>ALAMI</h1>
    <p class="sub">Permukaan kaca berlapis yang membiaskan warna mengikuti sudut pandang.</p>
    <label for="spektrum" class="tombol">Ganti Spektrum</label>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  background: #f7f6f2;
  color: #16181d;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.bingkai {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 2.8cqh;
  max-width: 88cqw;
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kapsul {
  font-size: clamp(2cqmin, 1.4cqw, 2.6cqmin);
  letter-spacing: 0.24em;
  font-weight: 700;
  color: #4b5563;
}
.judul {
  margin: 0;
  font-size: clamp(11cqmin, 14.5cqw, 22cqmin);
  line-height: 0.9;
  font-weight: 900;
  letter-spacing: -0.045em;
  color: #0f4c81;
  background-image: linear-gradient(125deg, #0b3954 0%, #0e7c7b 28%, #d97706 54%, #b91c1c 78%, #0b3954 100%);
  background-size: 240% 240%;
  background-position: 0% 50%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: alir 7s ease-in-out infinite alternate;
}
.cek:checked ~ .judul {
  background-image: linear-gradient(125deg, #1e3a8a 0%, #0f766e 32%, #4d7c0f 62%, #0369a1 100%);
}
.sub {
  margin: 0;
  max-width: 56cqw;
  font-size: clamp(2.8cqmin, 2cqw, 3.6cqmin);
  line-height: 1.45;
  color: #374151;
}
.tombol {
  display: inline-block;
  padding: 1.5cqmin 3.6cqmin;
  border-radius: 99cqmin;
  border: 0.22cqmin solid #16181d;
  font-size: clamp(2.3cqmin, 1.6cqw, 3cqmin);
  font-weight: 600;
  color: #16181d;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
}
.tombol:hover,
.cek:focus-visible ~ .tombol {
  background: #16181d;
  color: #f7f6f2;
  transform: translateY(-0.3cqmin);
}
@keyframes alir {
  0% {
    background-position: 0% 35%;
  }
  100% {
    background-position: 100% 65%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .judul {
    animation: none;
    background-position: 50% 50%;
  }
}`
  },
  {
    nama: "Tembus Huruf O",
    kategori: "Teks",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Cocok untuk transisi dramatis dari judul pembuka menuju foto atau adegan produk utama.",
    butuh: [
      "Kata singkat berhuruf O di posisi tengah (misal 5 huruf seperti BIOMA) agar pusat zoom tepat",
      "Visual adegan berikutnya beresolusi minimal 1920px atau SVG berlapis yang tajam saat membesar",
      "Dukungan CSS scroll-driven animations dengan tata letak tumpuk vertikal sebagai cadangan"
    ],
    prompt: "Buat transisi scroll yang menembus lubang huruf O pada judul menuju adegan berikutnya. Gunakan wadah gulir 320vh dan panggung sticky 100vh dengan dua lapisan: adegan lanskap berlapis plus teks bab di belakang, dan tirai SVG mask gelap di depan bertuliskan kata berhuruf O tepat di pusat. Saat scroll 0% hingga 72%, perbesar tirai dari scale 1 ke scale 22 secara linear dengan transform-origin tepat di lubang O lalu pudarkan di 60% hingga 78%, sementara teks bab muncul di 65% hingga 92%. Pakai lanskap SVG atau foto 1920px. Di HP jaga rasio SVG pakai slice agar lubang tetap di tengah. Untuk prefers-reduced-motion atau tanpa animation-timeline, tampilkan kedua adegan berurutan tanpa mask penutup.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="dunia">
        <svg class="alam" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0b2d4d"/>
              <stop offset="55%" stop-color="#1e6091"/>
              <stop offset="100%" stop-color="#e9c46a"/>
            </linearGradient>
          </defs>
          <rect width="1000" height="600" fill="url(#langit)"/>
          <circle cx="500" cy="270" r="95" fill="#fff3c4" opacity="0.9"/>
          <path d="M0 430 Q240 310 520 395 T1000 360 L1000 600 L0 600 Z" fill="#163a4a"/>
          <path d="M0 495 Q320 400 660 470 T1000 440 L1000 600 L0 600 Z" fill="#0d222e"/>
        </svg>
        <div class="bab">
          <span class="tag">BAB BERIKUTNYA</span>
          <h2>EKOSISTEM TERBUKA</h2>
          <p>Dirancang menyatu dengan lanskap alami tanpa batas ruang.</p>
        </div>
      </div>
      <div class="tirai" aria-hidden="true">
        <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="bolong">
              <rect width="1000" height="600" fill="#ffffff"/>
              <ellipse cx="500" cy="300" rx="34" ry="52" fill="#000000"/>
            </mask>
          </defs>
          <rect width="1000" height="600" fill="#0c0d10" mask="url(#bolong)"/>
          <g fill="#f4f4f0" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="178" text-anchor="middle">
            <text x="275" y="362">BI</text>
            <text x="735" y="362">MA</text>
          </g>
          <ellipse cx="500" cy="300" rx="52" ry="70" fill="none" stroke="#f4f4f0" stroke-width="34"/>
        </svg>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #0c0d10;
  color: #f4f4f0;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  min-height: 100cqh;
}
.panggung {
  position: relative;
  min-height: 100cqh;
  display: grid;
}
.dunia {
  position: relative;
  min-height: 100cqh;
  display: grid;
  place-items: center;
  overflow: clip;
}
.alam {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.bab {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 4.5cqmin 6cqmin;
  border-radius: 3cqmin;
  background: rgba(11, 24, 34, 0.72);
  max-width: 74cqw;
  display: grid;
  gap: 1.8cqh;
}
.tag {
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  letter-spacing: 0.24em;
  color: #f4d35e;
  font-weight: 700;
}
.bab h2 {
  margin: 0;
  font-size: clamp(5.5cqmin, 5cqw, 8.5cqmin);
  letter-spacing: -0.02em;
  line-height: 1.05;
}
.bab p {
  margin: 0;
  font-size: clamp(2.8cqmin, 2cqw, 3.6cqmin);
  color: #e5eef5;
}
.tirai {
  display: none;
}
@supports (animation-timeline: scroll()) {
  .ruang {
    height: 320cqh;
  }
  .panggung {
    position: sticky;
    top: 0;
    height: 100cqh;
    overflow: clip;
  }
  .dunia {
    position: absolute;
    inset: 0;
    min-height: 0;
  }
  .alam {
    animation: dekat 1s linear both;
    animation-timeline: --gulung;
    animation-range: 0% 85%;
  }
  .bab {
    opacity: 0;
    animation: tampil 1s linear both;
    animation-timeline: --gulung;
    animation-range: 64% 92%;
  }
  .tirai {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    transform-origin: 50% 50%;
    animation: tembus 1s linear both;
    animation-timeline: --gulung;
    animation-range: 0% 78%;
  }
  .tirai svg {
    width: 100%;
    height: 100%;
    display: block;
  }
}
@keyframes tembus {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  78% {
    transform: scale(19);
    opacity: 1;
  }
  100% {
    transform: scale(24);
    opacity: 0;
  }
}
@keyframes dekat {
  from {
    transform: scale(1.14);
  }
  to {
    transform: scale(1);
  }
}
@keyframes tampil {
  from {
    opacity: 0;
    transform: translateY(4cqh) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tirai {
    display: none;
  }
  .alam,
  .bab {
    animation: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Isi Warna Judul",
    kategori: "Teks",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Cocok untuk pernyataan manifesto singkat agar setiap baris judul terasa terisi tinta saat digulir.",
    butuh: [
      "Judul 2-4 baris pendek dengan maksimum 3 kata per baris agar pengisian warna merata",
      "Dua warna teks: warna dasar redup dan warna isi kontras minimal 4.5:1 terhadap latar",
      "Dukungan CSS scroll-driven animations dengan cadangan teks terisi penuh sejak awal"
    ],
    prompt: "Buat judul manifesto tiga baris yang terisi warna solid dari kiri ke kanan mengikuti scroll. Gunakan wadah gulir 260vh dan panggung sticky 100vh di tengah. Setiap baris memiliki lapisan dasar berwarna abu hangat dan lapisan atas berwarna hijau zamrud tua yang dipotong dengan clip-path inset dari 100% ke 0% di sisi kanan secara linear lewat animation-timeline scroll pada rentang berurutan 6%-36%, 34%-66%, dan 64%-94%. Tanpa gambar, cukup tipografi tebal bersih. Di HP gunakan ukuran huruf responsif clamp agar setiap baris tidak terpotong ke bawah. Untuk prefers-reduced-motion atau tanpa dukungan animation-timeline, hapus clip-path sehingga seluruh judul tampil penuh dengan kontras tinggi.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="daftar">
        <p class="kecil">MANIFESTO MATERIAL</p>
        <div class="baris" style="--a:6%;--b:36%">
          <span class="dasar">BENTUK JUJUR</span>
          <span class="isi" aria-hidden="true">BENTUK JUJUR</span>
        </div>
        <div class="baris" style="--a:34%;--b:66%">
          <span class="dasar">TAHAN WAKTU</span>
          <span class="isi" aria-hidden="true">TAHAN WAKTU</span>
        </div>
        <div class="baris" style="--a:64%;--b:94%">
          <span class="dasar">TANPA BERLEBIH</span>
          <span class="isi" aria-hidden="true">TANPA BERLEBIH</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f4efe6;
  color: #0f3d3e;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  height: 260cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.daftar {
  display: grid;
  gap: 1.4cqh;
  width: min(86cqw, 120cqmin);
}
.kecil {
  margin: 0 0 1.4cqh;
  font-size: clamp(2cqmin, 1.4cqw, 2.6cqmin);
  letter-spacing: 0.24em;
  color: #5c574f;
  font-weight: 700;
}
.baris {
  position: relative;
  font-size: clamp(6.6cqmin, 7.2cqw, 12cqmin);
  font-weight: 900;
  line-height: 1.02;
  letter-spacing: -0.035em;
  width: fit-content;
}
.dasar {
  color: #cfc6b8;
}
.isi {
  position: absolute;
  inset: 0;
  color: #0f3d3e;
}
@supports (animation-timeline: scroll()) {
  .isi {
    clip-path: inset(0 100% 0 0);
    animation: isi-warna 1s linear both;
    animation-timeline: --gulung;
    animation-range: var(--a) var(--b);
  }
}
@keyframes isi-warna {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0% 0 0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .isi {
    animation: none;
    clip-path: none;
  }
}`
  },
  {
    nama: "Judul Naik Dari Garis",
    kategori: "Teks",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Cocok untuk pembuka halaman editorial atau tajuk bagian yang ingin muncul rapi dan berwibawa.",
    butuh: [
      "Judul 2-4 baris terpisah yang masing-masing dibungkus elemen overflow clip",
      "Jarak antar jeda baris 100-160ms agar irama terasa tegas namun tidak lambat",
      "Tanpa library tambahan, cukup CSS transform dan easing kubik"
    ],
    prompt: "Buat animasi judul editorial tiga baris yang naik berurutan dari balik garis horizontal tipis. Bungkus setiap baris di dalam kotak dengan overflow clip dan garis bawah tipis. Animasikan setiap baris dari translateY 115% ke 0% dengan durasi siklus 5 detik dan easing cubic-bezier(0.22, 1, 0.36, 1), jeda bertahap 0.14 detik antar baris, diam terbaca penuh di 24% hingga 78% siklus, lalu turun halus sebelum mengulang. Sediakan tombol sakelar aksesibel untuk mengunci teks pada posisi diam. Tanpa aset gambar. Di HP pastikan ukuran huruf tidak memotong kata di tiap baris. Untuk prefers-reduced-motion tampilkan semua baris diam di posisi akhir, dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="editorial">
    <input type="checkbox" id="diam" class="cek">
    <div class="atas">
      <span class="edisi">EDISI STUDIO 04</span>
      <label for="diam" class="pil">Kunci Teks</label>
    </div>
    <div class="judul-blok">
      <div class="topeng"><span class="baris" style="--i:0">RUANG KERJA</span></div>
      <div class="topeng"><span class="baris" style="--i:1">YANG TENANG</span></div>
      <div class="topeng"><span class="baris" style="--i:2">DAN TERUKUR</span></div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  background: #ffffff;
  color: #141414;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.editorial {
  width: min(86cqw, 118cqmin);
  display: grid;
  gap: 3.4cqh;
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.atas {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2cqw;
}
.edisi {
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #b83320;
}
.pil {
  font-size: clamp(2.1cqmin, 1.4cqw, 2.6cqmin);
  font-weight: 600;
  padding: 1cqmin 2.6cqmin;
  border-radius: 99cqmin;
  border: 0.2cqmin solid #141414;
  cursor: pointer;
}
.cek:checked ~ .atas .pil,
.cek:focus-visible ~ .atas .pil,
.pil:hover {
  background: #141414;
  color: #ffffff;
}
.judul-blok {
  display: grid;
  gap: 1.6cqh;
}
.topeng {
  overflow: clip;
  border-bottom: 0.2cqmin solid rgba(20, 20, 20, 0.22);
  padding-bottom: 0.8cqh;
}
.baris {
  display: block;
  font-size: clamp(6.6cqmin, 7.2cqw, 12cqmin);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.035em;
  animation: naik 5.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  animation-delay: calc(var(--i) * 0.14s);
}
.cek:checked ~ .judul-blok .baris {
  animation: none;
  transform: translateY(0);
}
@keyframes naik {
  0%, 6% {
    transform: translateY(115%);
  }
  24%, 78% {
    transform: translateY(0%);
  }
  92%, 100% {
    transform: translateY(-115%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .baris {
    animation: none;
    transform: translateY(0);
  }
}`
  },
  {
    nama: "Huruf Sebar Menyatu",
    kategori: "Teks",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk menonjolkan kata kunci rekayasa atau keunggulan teknis yang mengunci di tengah layar.",
    butuh: [
      "Satu kata kunci 5-8 huruf yang dipecah per karakter dengan variabel posisi sebaran masing-masing",
      "Ruang gulir 260-320vh dengan panggung sticky 100vh tanpa overflow hidden di antara keduanya",
      "Dukungan CSS scroll-driven animations dengan cadangan kata tersusun rapi sejak awal"
    ],
    prompt: "Buat animasi tipografi satu kata kunci 7 huruf yang awalnya tersebar melayang dengan sudut rotasi berbeda lalu menyatu rapi ke titik tengah saat digulir. Gunakan wadah gulir 280vh dan panggung sticky 100vh berlatar biru malam dengan garis bidik tipis di belakang. Beri tiap huruf variabel jarak X, Y, dan rotasi, lalu gerakkan ke posisi nol secara linear lewat animation-timeline scroll pada rentang 0% hingga 62%, diikuti munculnya subjudul pada 56% hingga 84%. Tanpa aset gambar, cukup SVG atau garis CSS. Di HP perkecil jarak sebaran dengan unit cqw/cqh agar huruf tidak keluar layar. Untuk prefers-reduced-motion atau tanpa dukungan animation-timeline, tampilkan kata dan subjudul dalam posisi menyatu sempurna.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="bidik" aria-hidden="true"></div>
      <div class="pusat">
        <div class="kata" aria-label="PRESISI">
          <span style="--x:-20cqw;--y:-18cqh;--r:-20deg">P</span>
          <span style="--x:-12cqw;--y:16cqh;--r:14deg">R</span>
          <span style="--x:-5cqw;--y:-20cqh;--r:-12deg">E</span>
          <span style="--x:2cqw;--y:18cqh;--r:18deg">S</span>
          <span style="--x:9cqw;--y:-16cqh;--r:-16deg">I</span>
          <span style="--x:15cqw;--y:15cqh;--r:12deg">S</span>
          <span style="--x:22cqw;--y:-14cqh;--r:-22deg">I</span>
        </div>
        <p class="ket">Setiap toleransi bertemu tepat pada titik nol.</p>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #0b1320;
  color: #e8effa;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  height: 280cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  place-items: center;
  overflow: clip;
  padding: 6cqmin;
  box-sizing: border-box;
}
.bidik {
  position: absolute;
  width: 56cqmin;
  height: 56cqmin;
  border-radius: 50%;
  border: 0.2cqmin solid rgba(232, 239, 250, 0.14);
  background:
    linear-gradient(rgba(232, 239, 250, 0.08), rgba(232, 239, 250, 0.08)) center / 0.2cqmin 100% no-repeat,
    linear-gradient(rgba(232, 239, 250, 0.08), rgba(232, 239, 250, 0.08)) center / 100% 0.2cqmin no-repeat;
}
.pusat {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 3.2cqh;
}
.kata {
  display: flex;
  gap: 0.8cqw;
  font-size: clamp(8.5cqmin, 10.5cqw, 16cqmin);
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0.04em;
}
.kata span {
  display: inline-block;
}
.ket {
  margin: 0;
  font-size: clamp(2.6cqmin, 1.9cqw, 3.4cqmin);
  color: #a9bbd4;
  text-align: center;
}
@supports (animation-timeline: scroll()) {
  .kata span {
    animation: satu 1s linear both;
    animation-timeline: --gulung;
    animation-range: 0% 62%;
  }
  .ket {
    animation: muncul 1s linear both;
    animation-timeline: --gulung;
    animation-range: 56% 84%;
  }
  .bidik {
    animation: kunci 1s linear both;
    animation-timeline: --gulung;
    animation-range: 0% 65%;
  }
}
@keyframes satu {
  from {
    transform: translate(var(--x), var(--y)) rotate(var(--r)) scale(1.12);
    opacity: 0.42;
  }
  to {
    transform: translate(0, 0) rotate(0deg) scale(1);
    opacity: 1;
  }
}
@keyframes muncul {
  from {
    opacity: 0;
    transform: translateY(3cqh);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes kunci {
  from {
    transform: scale(1.38) rotate(-25deg);
    opacity: 0.35;
  }
  to {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .kata span,
  .ket,
  .bidik {
    animation: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Teks Lintasan Lengkung",
    kategori: "Teks",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Cocok untuk lencana edisi khusus, penanda koleksi kerajinan, atau bingkai visual produk melingkar.",
    butuh: [
      "Elemen SVG textPath dengan panjang kalimat yang pas mengelilingi keliling lingkaran",
      "Objek pusat atau ilustrasi berformat SVG atau PNG transparan agar komposisi seimbang",
      "Tanpa JavaScript, cukup rotasi CSS pada grup SVG agar hemat baterai"
    ],
    prompt: "Buat komposisi teks berjalan di sepanjang lintasan melengkung melingkar yang mengelilingi objek pusat. Gunakan SVG responsif berisi path lingkaran dan elemen textPath dengan spasi huruf merata agar seluruh keliling terisi penuh tanpa celah janggal. Putar grup lintasan teks 360 derajat secara linear selama 22 detik tanpa henti menggunakan CSS transform rotate, dan sediakan tombol sakelar aksesibel untuk menjeda putaran. Letakkan ilustrasi produk sederhana atau foto berlatar transparan di pusat lingkaran. Di HP skala SVG otomatis memakai satuan cqmin agar tetap bulat sempurna. Untuk prefers-reduced-motion hentikan rotasi pada sudut nol, dan tidak memerlukan dukungan animation-timeline.",
    html: `<div class="layar">
  <div class="wadah">
    <input type="checkbox" id="jeda-putar" class="cek">
    <svg class="cincin" viewBox="0 0 400 400" role="img" aria-label="Teks melengkung Atelier Tanah">
      <defs>
        <path id="jalur" d="M 200,200 m -146,0 a 146,146 0 1,1 292,0 a 146,146 0 1,1 -292,0"/>
        <linearGradient id="vas" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e7d6b9"/>
          <stop offset="100%" stop-color="#a67c52"/>
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="118" fill="#163329" stroke="#c8a96a" stroke-width="1.5"/>
      <path d="M174 146 L226 146 L218 168 C242 192 246 238 224 264 L176 264 C154 238 158 192 182 168 Z" fill="url(#vas)"/>
      <ellipse cx="200" cy="146" rx="26" ry="6" fill="#f3ead8"/>
      <g class="putar">
        <text fill="#f3ead8" font-size="18.5" font-weight="700" textLength="896" lengthAdjust="spacingAndGlyphs">
          <textPath href="#jalur">KERAMIK TANGAN  -  BAKARAN KAYU  -  ATELIER TANAH  -  EDISI STUDIO  -</textPath>
        </text>
      </g>
    </svg>
    <label for="jeda-putar" class="tombol">Jeda Putaran</label>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  background: #0f241d;
  color: #f3ead8;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 5cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.wadah {
  display: grid;
  justify-items: center;
  gap: 2.6cqh;
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.cincin {
  width: min(74cqmin, 84cqw);
  height: auto;
  overflow: visible;
}
.putar {
  transform-box: view-box;
  transform-origin: 50% 50%;
  animation: keliling 22s linear infinite;
}
.cek:checked ~ .cincin .putar {
  animation-play-state: paused;
}
.tombol {
  font-size: clamp(2.1cqmin, 1.5cqw, 2.7cqmin);
  font-weight: 600;
  padding: 1.1cqmin 3cqmin;
  border-radius: 99cqmin;
  border: 0.2cqmin solid #c8a96a;
  color: #f3ead8;
  cursor: pointer;
}
.cek:checked ~ .tombol,
.cek:focus-visible ~ .tombol,
.tombol:hover {
  background: #c8a96a;
  color: #0f241d;
}
@keyframes keliling {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .putar {
    animation: none;
  }
}`
  },
  {
    nama: "Bobot Huruf Dinamis",
    kategori: "Teks",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk menonjolkan perubahan karakter produk dari ringan ke kokoh seiring pembaca menggulir.",
    butuh: [
      "Variable font WOFF2 (seperti Inter atau Plus Jakarta Sans) dengan sumbu wght 100-900",
      "Judul pendek 2-4 kata agar perubahan bobot tidak memicu loncatan baris tak terduga",
      "Dukungan CSS scroll-driven animations dengan cadangan bobot 700 statis"
    ],
    prompt: "Buat tajuk besar yang ketebalan hurufnya berubah mulus dari tipis ke sangat tebal saat pengguna menggulir. Susun wadah gulir 260vh dan panggung sticky 100vh di tengah berisi judul dua baris dan penggaris indikator bobot 200 hingga 900 di bawah. Animasikan font-weight dan font-variation-settings sumbu wght dari 200 ke 900, letter-spacing dari 0.06em ke -0.03em, serta pergeseran penanda skala secara linear lewat animation-timeline scroll dari 5% hingga 95%. Gunakan variable font WOFF2 berrentang 100-900. Di HP jaga ukuran font dengan clamp agar tidak meluber saat huruf menebal. Untuk prefers-reduced-motion atau tanpa dukungan animation-timeline, tampilkan judul statis pada bobot 700.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="kartu">
        <span class="label">STRUKTUR RANGKA</span>
        <h2 class="judul">RINGAN<br>JADI TEGAS</h2>
        <div class="skala">
          <div class="jarum"></div>
          <div class="angka">
            <span>200</span>
            <span>550</span>
            <span>900</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #eceef2;
  color: #121418;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  height: 260cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.kartu {
  width: min(84cqw, 114cqmin);
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 3.4cqh;
}
.label {
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  letter-spacing: 0.24em;
  font-weight: 700;
  color: #1d4ed8;
}
.judul {
  margin: 0;
  font-size: clamp(8cqmin, 9.5cqw, 15cqmin);
  line-height: 0.98;
  font-weight: 700;
  font-variation-settings: "wght" 700;
  letter-spacing: -0.01em;
}
.skala {
  width: min(64cqw, 78cqmin);
  display: grid;
  gap: 1.4cqh;
}
.jarum {
  position: relative;
  height: 0.45cqmin;
  background: rgba(18, 20, 24, 0.16);
  border-radius: 99cqmin;
  overflow: clip;
}
.jarum::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #1d4ed8;
  transform-origin: left center;
  transform: scaleX(0.5);
}
.angka {
  display: flex;
  justify-content: space-between;
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  font-weight: 600;
  color: #4b5563;
}
@supports (animation-timeline: scroll()) {
  .judul {
    animation: bobot 1s linear both;
    animation-timeline: --gulung;
    animation-range: 5% 95%;
  }
  .jarum::after {
    animation: geser 1s linear both;
    animation-timeline: --gulung;
    animation-range: 5% 95%;
  }
}
@keyframes bobot {
  from {
    font-weight: 200;
    font-variation-settings: "wght" 200;
    letter-spacing: 0.06em;
    transform: scale(0.95);
  }
  to {
    font-weight: 900;
    font-variation-settings: "wght" 900;
    letter-spacing: -0.03em;
    transform: scale(1.04);
  }
}
@keyframes geser {
  from {
    transform: scaleX(0.06);
  }
  to {
    transform: scaleX(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .judul,
  .jarum::after {
    animation: none;
  }
  .judul {
    font-weight: 700;
    font-variation-settings: "wght" 700;
    letter-spacing: -0.01em;
    transform: none;
  }
  .jarum::after {
    transform: scaleX(0.5);
  }
}`
  },
  {
    nama: "Marquee Berlawanan",
    kategori: "Teks",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Cocok sebagai pemisah dinamis antar bagian untuk menampilkan nilai produk atau daftar fitur kunci.",
    butuh: [
      "Dua baris teks berulang selebar minimal 180% lebar layar agar ujung baris tidak pernah kosong",
      "Pembungkus dengan overflow clip pada panggung sticky supaya tidak memunculkan scrollbar horizontal",
      "Dukungan CSS scroll-driven animations dengan tampilan pita statis rapi sebagai cadangan"
    ],
    prompt: "Buat dua baris marquee tipografi besar yang bergerak berlawanan arah mengikuti scroll. Susun wadah gulir 280vh dan panggung sticky 100vh dengan overflow clip, berisi pita atas dan pita bawah berjarak lega yang masing-masing menampung rangkaian frasa berulang selebar lebih dari 180% layar. Gerakkan pita atas dari translateX 0% ke -34% dan pita bawah dari -34% ke 0% secara linear lewat animation-timeline scroll sepanjang rentang 0% hingga 100%. Tanpa aset gambar, gunakan kontras warna hangat di latar gelap. Di HP perkecil ukuran huruf dengan clamp agar dua baris tetap lega. Untuk prefers-reduced-motion atau tanpa dukungan animation-timeline, tampilkan kedua baris diam terpusat.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="panggung">
      <div class="pita atas">
        <span>MATERIAL MURNI</span>
        <span class="titik"></span>
        <span>PRESISI TINGGI</span>
        <span class="titik"></span>
        <span>TAHAN LAMA</span>
        <span class="titik"></span>
        <span>MATERIAL MURNI</span>
        <span class="titik"></span>
        <span>PRESISI TINGGI</span>
      </div>
      <div class="pita bawah">
        <span>PROSES TENANG</span>
        <span class="titik"></span>
        <span>BENTUK JUJUR</span>
        <span class="titik"></span>
        <span>RUANG LEGA</span>
        <span class="titik"></span>
        <span>PROSES TENANG</span>
        <span class="titik"></span>
        <span>BENTUK JUJUR</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #1f1714;
  color: #f7efe2;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline: --gulung y;
}
.ruang {
  height: 280cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3.2cqh;
  overflow: clip;
}
.pita {
  display: flex;
  align-items: center;
  gap: 4cqw;
  width: max-content;
  white-space: nowrap;
  font-size: clamp(7.2cqmin, 8.2cqw, 13.5cqmin);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.03em;
  padding: 2.2cqh 0;
  border-top: 0.2cqmin solid rgba(247, 239, 226, 0.16);
  border-bottom: 0.2cqmin solid rgba(247, 239, 226, 0.16);
}
.bawah {
  color: #e0a96d;
}
.titik {
  width: 1.6cqmin;
  height: 1.6cqmin;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.55;
  flex: none;
}
@supports (animation-timeline: scroll()) {
  .atas {
    animation: ke-kiri 1s linear both;
    animation-timeline: --gulung;
  }
  .bawah {
    animation: ke-kanan 1s linear both;
    animation-timeline: --gulung;
  }
}
@keyframes ke-kiri {
  from {
    transform: translateX(0%);
  }
  to {
    transform: translateX(-34%);
  }
}
@keyframes ke-kanan {
  from {
    transform: translateX(-34%);
  }
  to {
    transform: translateX(0%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .atas,
  .bawah {
    animation: none;
    transform: translateX(-10%);
  }
}`
  },
  {
    nama: "Muncul Dari Blur",
    kategori: "Teks",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Cocok untuk pengenalan fitur optik, kamera, atau layar tajam dengan kesan fokus halus.",
    butuh: [
      "Judul pendek 1-2 kata (maksimal 12 huruf) agar beban filter blur per huruf tetap ringan",
      "Jeda animasi antar huruf 60-90ms supaya gelombang fokus terasa mengalir alami",
      "Tanpa library tambahan, cukup CSS filter blur, opacity, dan transform"
    ],
    prompt: "Buat judul pendek yang muncul dari kondisi buram menjadi tajam huruf demi huruf layaknya lensa yang menemukan fokus. Pecah 6 hingga 10 huruf ke dalam elemen span berindeks, lalu animasikan setiap huruf dari filter blur 2cqmin, opacity 0.1, dan translateY 2.5cqh menuju blur 0, opacity 1, dan translateY 0 dalam siklus 5.2 detik dengan easing cubic-bezier(0.22, 1, 0.36, 1) serta jeda 0.07 detik per huruf. Sediakan sakelar aksesibel untuk mengunci fokus. Tanpa gambar eksternal, gunakan latar gradien radial terang lembut. Di HP kecilkan radius blur agar tetap 60fps. Untuk prefers-reduced-motion tampilkan huruf langsung tajam, dan tidak memerlukan animation-timeline.",
    html: `<div class="layar">
  <div class="bingkai">
    <input type="checkbox" id="kunci-fokus" class="cek">
    <span class="kecil">OPTIK PRESISI</span>
    <h1 class="judul" aria-label="FOKUS BARU">
      <span style="--i:0">F</span><span style="--i:1">O</span><span style="--i:2">K</span><span style="--i:3">U</span><span style="--i:4">S</span><span class="spasi"> </span><span style="--i:5">B</span><span style="--i:6">A</span><span style="--i:7">R</span><span style="--i:8">U</span>
    </h1>
    <p class="ket">Ketajaman sudut ke sudut dalam satu tarikan cahaya.</p>
    <label for="kunci-fokus" class="tombol">Kunci Fokus</label>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  background: radial-gradient(circle at 50% 34%, #ffffff 0%, #e1eaf4 100%);
  color: #0f1e36;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.bingkai {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 2.6cqh;
  max-width: 88cqw;
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kecil {
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  letter-spacing: 0.24em;
  font-weight: 700;
  color: #2563eb;
}
.judul {
  margin: 0;
  font-size: clamp(7.4cqmin, 8.8cqw, 14cqmin);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.02em;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
.judul span {
  display: inline-block;
  animation: tajam 5.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  animation-delay: calc(var(--i) * 0.07s);
}
.judul .spasi {
  width: 0.32em;
  animation: none;
}
.cek:checked ~ .judul span {
  animation: none;
  filter: blur(0);
  opacity: 1;
  transform: none;
}
.ket {
  margin: 0;
  font-size: clamp(2.8cqmin, 2cqw, 3.6cqmin);
  color: #334155;
  max-width: 56cqw;
}
.tombol {
  font-size: clamp(2.1cqmin, 1.5cqw, 2.7cqmin);
  font-weight: 600;
  padding: 1.1cqmin 3cqmin;
  border-radius: 99cqmin;
  border: 0.2cqmin solid #0f1e36;
  cursor: pointer;
}
.cek:checked ~ .tombol,
.cek:focus-visible ~ .tombol,
.tombol:hover {
  background: #0f1e36;
  color: #ffffff;
}
@keyframes tajam {
  0%, 8% {
    filter: blur(2.2cqmin);
    opacity: 0.08;
    transform: translateY(2.5cqh) scale(1.08);
  }
  28%, 78% {
    filter: blur(0);
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  92%, 100% {
    filter: blur(1.8cqmin);
    opacity: 0.08;
    transform: translateY(-1.5cqh) scale(0.96);
  }
}
@media (prefers-reduced-motion: reduce) {
  .judul span {
    animation: none;
    filter: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Roda Kata 3D",
    kategori: "Teks",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Cocok untuk meringkas 4-6 keunggulan utama produk dalam satu kalimat tajuk yang ringkas.",
    butuh: [
      "Daftar 6 kata dengan panjang karakter serupa agar keseimbangan tata letak terjaga",
      "Jarak translateZ disesuaikan dengan tinggi huruf (sekitar 1.3x tinggi baris) agar sisi tidak saling bertabrakan",
      "Dukungan CSS 3D transforms dengan backface-visibility hidden di semua browser modern"
    ],
    prompt: "Buat daftar 6 kata yang berputar vertikal menyerupai roda silinder 3D di samping kalimat pembuka statis. Gunakan wadah berperspektif 90cqmin dengan silinder transform-style preserve-3d yang menempatkan tiap kata pada sudut kelipatan 60 derajat dan translateZ 12cqmin dengan backface-visibility hidden. Animasikan rotasi X dari 0 ke -360 derajat selama 12 detik dengan easing cubic-bezier(0.65, 0, 0.35, 1) dan jeda diam di setiap kata agar nyaman dibaca, disertai sakelar aksesibel untuk menjeda roda. Tanpa aset gambar. Di HP susun kalimat pembuka di atas roda secara vertikal agar tidak sempit. Untuk prefers-reduced-motion hentikan roda di kata pertama, dan tidak bergantung pada animation-timeline.",
    html: `<div class="layar">
  <div class="wadah">
    <input type="checkbox" id="jeda-roda" class="cek">
    <span class="kecil">STANDAR PERFORMA</span>
    <div class="kalimat">
      <span class="tetap">Dirancang untuk</span>
      <div class="klip-roda">
        <div class="jendela" aria-live="off">
          <div class="roda">
            <span class="sisi" style="--i:0">Kecepatan</span>
            <span class="sisi" style="--i:1">Ketepatan</span>
            <span class="sisi" style="--i:2">Kejernihan</span>
            <span class="sisi" style="--i:3">Ketenangan</span>
            <span class="sisi" style="--i:4">Ketahanan</span>
            <span class="sisi" style="--i:5">Keindahan</span>
          </div>
        </div>
      </div>
    </div>
    <label for="jeda-roda" class="tombol">Jeda Roda</label>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  background: #10121a;
  color: #f4f2ec;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  place-items: center;
  padding: 6cqmin;
  overflow: clip;
  box-sizing: border-box;
}
.wadah {
  display: grid;
  justify-items: center;
  gap: 4cqh;
  width: 100%;
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kecil {
  font-size: clamp(2cqmin, 1.4cqw, 2.5cqmin);
  letter-spacing: 0.24em;
  font-weight: 700;
  color: #9aa3b2;
}
.kalimat {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.8cqmin 2.4cqw;
  font-size: clamp(5.8cqmin, 5.8cqw, 8.8cqmin);
  font-weight: 800;
  letter-spacing: -0.025em;
}
.tetap {
  color: #f4f2ec;
}
.klip-roda {
  overflow: clip;
  mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);
}
.jendela {
  perspective: 90cqmin;
  height: 18cqmin;
  min-width: 62cqmin;
  display: grid;
  place-items: center;
}
.roda {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  animation: putar-roda 12s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
.cek:checked ~ .kalimat .roda {
  animation-play-state: paused;
}
.sisi {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #f0b429;
  backface-visibility: hidden;
  transform: rotateX(calc(var(--i) * 60deg)) translateZ(12cqmin);
  white-space: nowrap;
}
.tombol {
  font-size: clamp(2.1cqmin, 1.5cqw, 2.7cqmin);
  font-weight: 600;
  padding: 1.1cqmin 3cqmin;
  border-radius: 99cqmin;
  border: 0.2cqmin solid rgba(244, 242, 236, 0.45);
  color: #f4f2ec;
  cursor: pointer;
}
.cek:checked ~ .tombol,
.cek:focus-visible ~ .tombol,
.tombol:hover {
  background: #f0b429;
  border-color: #f0b429;
  color: #10121a;
}
@keyframes putar-roda {
  0%, 12% {
    transform: rotateX(0deg);
  }
  16.6%, 28.6% {
    transform: rotateX(-60deg);
  }
  33.3%, 45.3% {
    transform: rotateX(-120deg);
  }
  50%, 62% {
    transform: rotateX(-180deg);
  }
  66.6%, 78.6% {
    transform: rotateX(-240deg);
  }
  83.3%, 95.3% {
    transform: rotateX(-300deg);
  }
  100% {
    transform: rotateX(-360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .roda {
    animation: none;
    transform: rotateX(0deg);
  }
}`
  }
);
