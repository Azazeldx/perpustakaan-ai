PREMIUM.push(
  {
    nama: "Pegunungan Lima Lapis",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk hero halaman wisata, alam, atau kisah perjalanan yang ingin langsung menghadirkan kesan luas dan mendalam.",
    butuh: [
      "5 gambar lanskap berlapis berformat WebP atau SVG berlatar transparan, lebar minimal 2400px untuk layar lebar",
      "Gradasi kabut atmosfer antar lapisan agar pemisahan jarak terasa alami",
      "Judul utama 2-4 kata dan satu kalimat penutup singkat agar langit tidak penuh",
      "Dukungan CSS scroll-driven animations (Chrome 115+, Edge 115+, Safari 26+) dengan fallback tata letak statis"
    ],
    prompt: "Buat hero parallax pegunungan lima kedalaman berbasis scroll dengan satu wadah sticky setinggi layar di dalam trek setinggi 300% tinggi layar. Susun matahari dan lima lapisan bukit dari paling jauh ke paling dekat menggunakan SVG atau PNG transparan. Saat digulir dari 0% ke 100% dengan easing linear, geser matahari turun 26% sementara lapisan 1 sampai 5 naik bertingkat dari 4% hingga 38% dengan sedikit perbesaran pada lapisan terdepan. Pudarkan judul pembuka di rentang 0-45% dan tampilkan judul penutup di 58-100%. Di layar HP kecilkan tinggi trek menjadi 220% dan kurangi pergeseran vertikal setengahnya. Hormati prefers-reduced-motion dengan mematikan gerak dan tampilkan komposisi statis yang terbaca bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="surya"></div>
      <svg class="lapis l1" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path d="M0 320 L140 210 L290 270 L470 150 L660 245 L840 135 L1030 230 L1200 175 L1200 500 L0 500 Z" fill="#6d6082"/>
      </svg>
      <svg class="lapis l2" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path d="M0 355 L180 235 L360 305 L560 190 L760 285 L950 200 L1110 270 L1200 235 L1200 500 L0 500 Z" fill="#4f4968"/>
      </svg>
      <svg class="lapis l3" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path d="M0 385 L150 295 L320 350 L520 250 L710 335 L910 245 L1090 325 L1200 285 L1200 500 L0 500 Z" fill="#363954"/>
      </svg>
      <svg class="lapis l4" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path d="M0 415 L210 320 L410 385 L620 305 L830 375 L1040 310 L1200 365 L1200 500 L0 500 Z" fill="#212b3d"/>
      </svg>
      <svg class="lapis l5" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path d="M0 445 L190 370 L390 430 L610 360 L820 425 L1020 355 L1200 410 L1200 500 L0 500 Z" fill="#111722"/>
      </svg>
      <div class="tajuk awal">
        <span class="label">EKSPEDISI DATARAN TINGGI</span>
        <h1>Puncak Merbabu</h1>
        <p>Gulir pelan untuk merasakan lima kedalaman lembah saat senja turun.</p>
      </div>
      <div class="tajuk akhir">
        <span class="label">KETINGGIAN 3.145 MDPL</span>
        <h2>Di Atas Kabut Senja</h2>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #111722;
  color: #f8f5f0;
}
.jejak {
  height: 300cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  background: linear-gradient(180deg, #1f223d 0%, #5c4668 38%, #c97c74 70%, #f1be86 100%);
}
.surya {
  position: absolute;
  left: 50%;
  top: 26cqh;
  width: 24cqmin;
  height: 24cqmin;
  border-radius: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, #fff7e2 0%, #f7cb8b 58%, rgba(247, 203, 139, 0) 100%);
}
.lapis {
  position: absolute;
  left: -4cqw;
  bottom: -18cqh;
  width: 108cqw;
  height: 76cqh;
  display: block;
}
.tajuk {
  position: absolute;
  left: 50%;
  top: 10cqh;
  width: 84cqw;
  transform: translateX(-50%);
  text-align: center;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.8cqmin, 13px);
  letter-spacing: 0.22em;
  color: #f6d4a8;
  margin-bottom: 1.5cqh;
}
.tajuk h1,
.tajuk h2 {
  font-size: clamp(26px, 7.5cqmin, 64px);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-shadow: 0 0.6cqh 2.4cqh rgba(17, 23, 34, 0.55);
}
.tajuk p {
  margin: 2cqh auto 0;
  max-width: 56cqw;
  font-size: clamp(12px, 2.3cqmin, 16px);
  line-height: 1.5;
  color: #f3ebe2;
}
.akhir {
  opacity: 0;
}
@supports (animation-timeline: scroll()) {
  .surya {
    animation: turun-surya 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .l1 {
    animation: gerak-l1 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .l2 {
    animation: gerak-l2 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .l3 {
    animation: gerak-l3 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .l4 {
    animation: gerak-l4 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .l5 {
    animation: gerak-l5 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .awal {
    animation: pudar-awal 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .akhir {
    animation: muncul-akhir 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes turun-surya {
  from { transform: translate(-50%, 0); opacity: 1; }
  to { transform: translate(-50%, 26cqh); opacity: 0.72; }
}
@keyframes gerak-l1 {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-4cqh) scale(1.02); }
}
@keyframes gerak-l2 {
  from { transform: translateY(2cqh); }
  to { transform: translateY(-9cqh); }
}
@keyframes gerak-l3 {
  from { transform: translateY(5cqh); }
  to { transform: translateY(-16cqh); }
}
@keyframes gerak-l4 {
  from { transform: translateY(9cqh); }
  to { transform: translateY(-25cqh); }
}
@keyframes gerak-l5 {
  from { transform: translateY(14cqh) scale(1); }
  to { transform: translateY(-34cqh) scale(1.06); }
}
@keyframes pudar-awal {
  0% { opacity: 1; transform: translate(-50%, 0); }
  45% { opacity: 0; transform: translate(-50%, -6cqh); }
  100% { opacity: 0; transform: translate(-50%, -8cqh); }
}
@keyframes muncul-akhir {
  0%, 55% { opacity: 0; transform: translate(-50%, 5cqh); }
  100% { opacity: 1; transform: translate(-50%, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .surya, .lapis, .awal, .akhir {
    animation: none;
  }
}`
  },
  {
    nama: "Judul Di Antara Dua Lapis",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk hero majalah digital, pameran arsitektur, atau peluncuran produk ikonik agar judul menyatu dengan objek foto.",
    butuh: [
      "Foto latar penuh resolusi minimal 2000px dan potongan objek depan (PNG/WebP transparan) yang presisi di tepi",
      "Judul sangat singkat 1 kata dengan huruf tebal agar tetap terbaca meski sebagian tertutup objek",
      "Penyelarasan ukuran dan titik jangkar yang identik antara foto latar dan objek depan",
      "Fallback statis yang menjaga judul tetap terlihat jelas bila animation-timeline tidak didukung"
    ],
    prompt: "Buat hero editorial dengan judul raksasa yang berada di antara lapisan latar dan objek depan berlatar transparan. Gunakan trek scroll setinggi 260% dan panggung sticky setinggi 100%. Susun z-index berurutan: latar lengkungan arsitektur di 1, tipografi raksasa 1 kata di 2, dan siluet objek depan di 3. Saat digulir 0-100% secara linear, geser latar naik 6% sambil memperbesar ke 1.05, turunkan judul sejauh 28% sehingga meluncur di belakang objek, dan naikkan objek depan 12% sambil membesar ke 1.08. Di HP kecilkan ukuran huruf dengan clamp dan kurangi jarak gerak 40%. Matikan animasi pada prefers-reduced-motion dan pertahankan posisi awal terbaca saat animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="latar">
        <div class="lengkung"></div>
      </div>
      <div class="bar-atas">
        <span>EDISI ARSITEKTUR 04</span>
        <span>GULIR KE BAWAH</span>
      </div>
      <h1 class="judul">MONOLIT</h1>
      <svg class="depan" viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id="batu" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c96b47"/>
            <stop offset="55%" stop-color="#9b462a"/>
            <stop offset="100%" stop-color="#5c2616"/>
          </linearGradient>
          <linearGradient id="kilau" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e59b78" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#9b462a" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M235 120 C235 90 365 90 365 120 L385 215 C445 275 455 390 420 510 L435 600 L165 600 L180 510 C145 390 155 275 215 215 Z" fill="url(#batu)"/>
        <path d="M265 130 C285 118 320 118 340 130 L355 225 C395 275 400 375 375 485 L270 485 C255 365 250 260 265 130 Z" fill="url(#kilau)"/>
        <ellipse cx="300" cy="118" rx="64" ry="16" fill="#70301c"/>
      </svg>
      <div class="keterangan">
        <p>Bentuk tanah liat bakar dalam dialog cahaya pagi dan ruang hening.</p>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #f2ede4;
  color: #191614;
}
.jejak {
  height: 260cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  place-items: center;
}
.latar {
  position: absolute;
  inset: -6cqh -6cqw;
  z-index: 1;
  background: radial-gradient(circle at 50% 34%, #fbf8f1 0%, #e7dfd0 62%, #d8ccb9 100%);
  display: grid;
  place-items: center;
}
.lengkung {
  width: 64cqmin;
  height: 78cqh;
  border-radius: 32cqmin 32cqmin 0 0;
  border: 0.35cqmin solid rgba(25, 22, 20, 0.14);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.65), rgba(216, 204, 185, 0.15));
  transform: translateY(8cqh);
}
.bar-atas {
  position: absolute;
  top: 5cqh;
  left: 6cqw;
  right: 6cqw;
  z-index: 4;
  display: flex;
  justify-content: space-between;
  font-size: clamp(10px, 1.7cqmin, 13px);
  letter-spacing: 0.18em;
  color: #3a322c;
}
.judul {
  position: relative;
  z-index: 2;
  font-size: clamp(46px, 17cqw, 168px);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.9;
  color: #191614;
  transform: translateY(-14cqh);
  user-select: none;
}
.depan {
  position: absolute;
  bottom: -6cqh;
  left: 50%;
  width: clamp(190px, 56cqmin, 440px);
  height: auto;
  z-index: 3;
  transform: translateX(-50%);
  filter: drop-shadow(0 2.5cqh 3cqh rgba(48, 22, 12, 0.22));
  pointer-events: none;
}
.keterangan {
  position: absolute;
  right: 5cqw;
  bottom: 5cqh;
  z-index: 4;
  max-width: 34cqw;
  padding: 2cqmin 2.6cqmin;
  background: rgba(242, 237, 228, 0.92);
  border-left: 0.45cqmin solid #9b462a;
}
.keterangan p {
  font-size: clamp(11px, 1.9cqmin, 14px);
  line-height: 1.45;
  color: #26201c;
}
@supports (animation-timeline: scroll()) {
  .latar {
    animation: gerak-latar 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .judul {
    animation: gerak-judul 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .depan {
    animation: gerak-depan 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes gerak-latar {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-5cqh) scale(1.06); }
}
@keyframes gerak-judul {
  from { transform: translateY(-18cqh); }
  to { transform: translateY(14cqh); }
}
@keyframes gerak-depan {
  from { transform: translate(-50%, 6cqh) scale(0.96); }
  to { transform: translate(-50%, -6cqh) scale(1.06); }
}
@media (prefers-reduced-motion: reduce) {
  .latar, .judul, .depan {
    animation: none;
  }
}`
  },
  {
    nama: "Foto Bergeser Dalam Bingkai",
    kategori: "Parallax",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai pada artikel editorial, portofolio fotografi, dan halaman cerita merek agar foto terasa hidup saat melintasi layar.",
    butuh: [
      "Foto beresolusi tinggi dengan ruang ekstra vertikal sekitar 25-35% agar tidak terpotong saat digeser",
      "Rasio bingkai tetap (misalnya 16:10 atau 4:3) dengan overflow hidden",
      "Dukungan animation-timeline: view() dengan fallback tampilan foto statis terpusat"
    ],
    prompt: "Buat bagian editorial dengan dua kartu foto yang bingkainya diam di aliran halaman sementara isi fotonya bergeser vertikal di dalam bingkai saat melintasi layar. Bungkus setiap visual dalam bingkai berrasio 16:10 dengan overflow hidden dan perbesar tinggi visual di dalamnya ke 136% atau skala 1.25. Pasang CSS scroll-driven animation memakai animation-timeline: view() dengan easing linear agar gambar bergeser dari translateY(-14%) di tepi masuk ke translateY(14%) di tepi keluar. Di HP ubah tata letak menjadi satu kolom penuh dengan jarak pergeseran 8%. Matikan animasi pada prefers-reduced-motion dan tampilkan gambar terpusat saat animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="halaman">
    <header class="kepala">
      <span class="tag">JURNAL RUANG</span>
      <h1>Cahaya Di Balik Bingkai</h1>
      <p>Gulir halaman untuk melihat komposisi gambar meluncur tenang di dalam jendela yang diam.</p>
    </header>
    <article class="kartu">
      <div class="bingkai">
        <div class="foto f1">
          <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="langit1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2c5364"/>
                <stop offset="55%" stop-color="#6b93a3"/>
                <stop offset="100%" stop-color="#e9d8be"/>
              </linearGradient>
            </defs>
            <rect width="800" height="640" fill="url(#langit1)"/>
            <circle cx="590" cy="170" r="56" fill="#fff5df"/>
            <path d="M0 370 L240 270 L490 360 L800 250 L800 640 L0 640 Z" fill="#354f52"/>
            <path d="M0 445 L290 385 L540 440 L800 395 L800 640 L0 640 Z" fill="#1e3136"/>
            <rect x="90" y="340" width="150" height="260" fill="#d9cbb8"/>
            <rect x="125" y="385" width="44" height="90" fill="#22343a"/>
          </svg>
        </div>
      </div>
      <div class="teks">
        <span class="nomor">01</span>
        <h2>Paviliun Tepi Teluk</h2>
        <p>Bidang beton hangat menangkap pantulan air pagi tanpa mengganggu garis cakrawala.</p>
      </div>
    </article>
    <article class="kartu balik">
      <div class="bingkai">
        <div class="foto f2">
          <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="langit2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d49b72"/>
                <stop offset="50%" stop-color="#9e5a44"/>
                <stop offset="100%" stop-color="#3c2627"/>
              </linearGradient>
            </defs>
            <rect width="800" height="640" fill="url(#langit2)"/>
            <circle cx="240" cy="210" r="82" fill="#f7dec2" opacity="0.85"/>
            <path d="M0 410 Q220 310 460 390 T800 350 L800 640 L0 640 Z" fill="#5e3730"/>
            <path d="M0 480 Q280 410 560 475 T800 445 L800 640 L0 640 Z" fill="#2a1a1b"/>
          </svg>
        </div>
      </div>
      <div class="teks">
        <span class="nomor">02</span>
        <h2>Bukit Pasir Senja</h2>
        <p>Siluet bukit bergerak pelan di dalam bingkai, memberi kesan pengamatan dari jendela kereta.</p>
      </div>
    </article>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #faf8f4;
  color: #171614;
}
.halaman {
  padding: 10cqh 7cqw 16cqh;
  display: flex;
  flex-direction: column;
  gap: 12cqh;
}
.kepala {
  max-width: 68cqw;
}
.tag {
  display: inline-block;
  font-size: clamp(10px, 1.7cqmin, 13px);
  letter-spacing: 0.2em;
  color: #6f5b49;
  margin-bottom: 1.8cqh;
}
.kepala h1 {
  font-size: clamp(24px, 6.2cqmin, 52px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}
.kepala p {
  margin-top: 2cqh;
  font-size: clamp(12px, 2.2cqmin, 16px);
  line-height: 1.55;
  color: #46413b;
}
.kartu {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 5cqw;
  align-items: center;
}
.kartu.balik {
  grid-template-columns: 1fr 1.4fr;
}
.kartu.balik .bingkai {
  order: 2;
}
.bingkai {
  position: relative;
  overflow: hidden;
  border-radius: 2.2cqmin;
  aspect-ratio: 16 / 10;
  background: #d9d3c9;
}
.foto {
  width: 100%;
  height: 138%;
  transform: translateY(-14%);
}
.foto svg {
  width: 100%;
  height: 100%;
  display: block;
}
.nomor {
  display: block;
  font-size: clamp(11px, 1.8cqmin, 13px);
  font-weight: 700;
  color: #8c4f35;
  margin-bottom: 1.4cqh;
}
.teks h2 {
  font-size: clamp(18px, 3.8cqmin, 30px);
  line-height: 1.18;
  margin-bottom: 1.6cqh;
}
.teks p {
  font-size: clamp(12px, 2.1cqmin, 15px);
  line-height: 1.55;
  color: #443f39;
}
@supports (animation-timeline: view()) {
  .foto {
    animation: geser-foto 1s linear both;
    animation-timeline: view();
  }
}
@keyframes geser-foto {
  from { transform: translateY(-24%); }
  to { transform: translateY(0%); }
}
@media (prefers-reduced-motion: reduce) {
  .foto {
    animation: none;
    transform: translateY(-14%);
  }
}`
  },
  {
    nama: "Lapisan Ikuti Kursor",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk hero produk interaktif atau kartu pameran desktop yang ingin bereaksi langsung terhadap gerak kursor dan sentuhan.",
    butuh: [
      "Render produk utama dan 2-4 elemen latar/label terpisah dengan latar transparan",
      "Skrip ringan untuk memperbarui variabel CSS lewat requestAnimationFrame tanpa polling",
      "Tombol sudut pandang alternatif agar pengguna keyboard dan layar sentuh tetap bisa mencoba",
      "Batasan kemiringan maksimal 8 derajat agar teks tetap tajam dan nyaman dibaca"
    ],
    prompt: "Buat panggung produk 3D interaktif yang menggerakkan tiga lapisan kedalaman mengikuti posisi kursor. Di latar belakang letakkan kisi cahaya yang bergeser berlawanan arah hingga 14px, di tengah letakkan kartu produk utama yang miring maksimal 8 derajat dengan perspective 900px, dan di depan letakkan dua lencana spesifikasi yang bergeser searah kursor hingga 26px. Gunakan JavaScript untuk menangkap pointermove dan pointerleave lalu memperbarui variabel CSS --px dan --py melalui requestAnimationFrame dengan transisi 180ms ease-out. Sediakan tombol sudut pandang Kiri, Tengah, dan Kanan untuk HP serta keyboard. Nonaktifkan kemiringan bila prefers-reduced-motion aktif.",
    html: `<div class="layar">
  <div class="panggung">
    <div class="lapis-jauh">
      <div class="cahaya"></div>
      <div class="kisi"></div>
    </div>
    <div class="kepala">
      <span class="label">SERI AKUSTIK S1</span>
      <h1>Presisi Ruang Suara</h1>
    </div>
    <div class="kartu-produk">
      <svg class="dial" viewBox="0 0 260 260" aria-hidden="true">
        <defs>
          <radialGradient id="logam" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stop-color="#3c4b62"/>
            <stop offset="55%" stop-color="#192231"/>
            <stop offset="100%" stop-color="#0d131d"/>
          </radialGradient>
        </defs>
        <circle cx="130" cy="130" r="118" fill="url(#logam)" stroke="#e2a86b" stroke-width="2.5" stroke-opacity="0.55"/>
        <circle cx="130" cy="130" r="88" fill="none" stroke="#8ab4d8" stroke-width="1.5" stroke-dasharray="4 9"/>
        <circle cx="130" cy="130" r="56" fill="#121a26" stroke="#e2a86b" stroke-width="2"/>
        <circle cx="130" cy="130" r="14" fill="#e2a86b"/>
        <line x1="130" y1="130" x2="182" y2="88" stroke="#f5cfa0" stroke-width="3" stroke-linecap="round"/>
      </svg>
      <div class="chip c1">
        <strong>24-bit</strong>
        <span>Resolusi Studio</span>
      </div>
      <div class="chip c2">
        <strong>38 Jam</strong>
        <span>Daya Putar</span>
      </div>
    </div>
    <div class="kontrol" role="group" aria-label="Pilih sudut pandang">
      <button type="button" data-x="-0.85" data-y="-0.35">Kiri</button>
      <button type="button" data-x="0" data-y="0" class="aktif">Tengah</button>
      <button type="button" data-x="0.85" data-y="0.35">Kanan</button>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow: hidden;
  font-family: system-ui, sans-serif;
  background: #0d131d;
  color: #f3f6fb;
  --px: 0;
  --py: 0;
}
.panggung {
  position: relative;
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr auto;
  place-items: center;
  padding: 5cqh 6cqw;
  perspective: 120cqmin;
}
.lapis-jauh {
  position: absolute;
  inset: -8cqmin;
  transform: translate3d(calc(var(--px) * -2.2cqw), calc(var(--py) * -2.2cqh), 0);
  transition: transform 0.2s ease-out;
  pointer-events: none;
}
.cahaya {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 72cqmin;
  height: 72cqmin;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(226, 168, 107, 0.22) 0%, rgba(127, 183, 217, 0.1) 45%, rgba(13, 19, 29, 0) 72%);
}
.kisi {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(243, 246, 251, 0.16) 1px, transparent 1px);
  background-size: 5cqmin 5cqmin;
}
.kepala {
  position: relative;
  z-index: 2;
  text-align: center;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.7cqmin, 12px);
  letter-spacing: 0.22em;
  color: #e2a86b;
  margin-bottom: 1cqh;
}
.kepala h1 {
  font-size: clamp(20px, 4.8cqmin, 40px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.kartu-produk {
  position: relative;
  z-index: 2;
  width: clamp(190px, 44cqmin, 320px);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--px) * 10deg)) rotateX(calc(var(--py) * -10deg));
  transition: transform 0.18s ease-out;
}
.dial {
  width: 82%;
  height: 82%;
  filter: drop-shadow(0 2.5cqh 4cqh rgba(0, 0, 0, 0.55));
}
.chip {
  position: absolute;
  padding: 1.6cqmin 2.4cqmin;
  border-radius: 1.8cqmin;
  background: rgba(24, 34, 49, 0.92);
  border: 0.25cqmin solid rgba(226, 168, 107, 0.45);
  box-shadow: 0 1.4cqh 3cqh rgba(0, 0, 0, 0.4);
  transition: transform 0.18s ease-out;
}
.chip strong {
  display: block;
  font-size: clamp(12px, 2.4cqmin, 18px);
  color: #f6d3a7;
}
.chip span {
  font-size: clamp(10px, 1.6cqmin, 12px);
  color: #d6e0ec;
}
.c1 {
  top: 6%;
  left: -12%;
  transform: translate3d(calc(var(--px) * 3.4cqw), calc(var(--py) * 2.8cqh), 6cqmin);
}
.c2 {
  bottom: 8%;
  right: -12%;
  transform: translate3d(calc(var(--px) * 4.2cqw), calc(var(--py) * 3.2cqh), 8cqmin);
}
.kontrol {
  position: relative;
  z-index: 3;
  display: flex;
  gap: 1.5cqw;
}
.kontrol button {
  padding: 1.2cqmin 2.6cqmin;
  border-radius: 99px;
  border: 0.25cqmin solid rgba(243, 246, 251, 0.25);
  background: rgba(20, 29, 43, 0.85);
  color: #eef3fa;
  font-size: clamp(11px, 1.8cqmin, 13px);
  cursor: pointer;
}
.kontrol button.aktif,
.kontrol button:hover,
.kontrol button:focus-visible {
  background: #e2a86b;
  color: #101620;
  border-color: #e2a86b;
  outline: none;
}
@media (prefers-reduced-motion: reduce) {
  .lapis-jauh, .kartu-produk, .chip {
    transform: none;
    transition: none;
  }
}`,
    js: `const layar = akar.querySelector(".layar");
const tombol = akar.querySelectorAll(".kontrol button");
let raf = 0;
let tx = 0;
let ty = 0;
const terapkan = () => {
  raf = 0;
  layar.style.setProperty("--px", tx.toFixed(3));
  layar.style.setProperty("--py", ty.toFixed(3));
};
const jadwalkan = (x, y) => {
  tx = x;
  ty = y;
  if (!raf) raf = requestAnimationFrame(terapkan);
};
layar.addEventListener("pointermove", (e) => {
  const r = layar.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const x = ((e.clientX - r.left) / r.width) * 2 - 1;
  const y = ((e.clientY - r.top) / r.height) * 2 - 1;
  jadwalkan(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
});
layar.addEventListener("pointerleave", () => jadwalkan(0, 0));
tombol.forEach((btn) => {
  btn.addEventListener("click", () => {
    tombol.forEach((b) => b.classList.remove("aktif"));
    btn.classList.add("aktif");
    jadwalkan(Number(btn.dataset.x), Number(btn.dataset.y));
  });
});`
  },
  {
    nama: "Teks Raksasa Di Belakang Produk",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk halaman peluncuran perangkat elektronik, sepatu, atau jam tangan agar nama seri terasa megah tanpa menutupi produk.",
    butuh: [
      "Foto atau render produk PNG/WebP transparan resolusi minimal 1600px dengan bayangan jatuh terpisah",
      "Dua baris kata pendek (1-2 kata per baris) berhuruf kapital tebal",
      "Latar netral kontras tinggi agar siluet produk dan huruf sama-sama tajam",
      "Fallback posisi statis yang rapi jika animation-timeline belum didukung"
    ],
    prompt: "Buat seksi pameran produk dengan dua baris teks raksasa yang meluncur berlawanan arah secara horizontal di belakang objek produk saat halaman digulir. Gunakan trek 280% dan panggung sticky 100% dengan overflow clip. Tempatkan dua baris tipografi raksasa di z-index 1, ilustrasi produk di tengah pada z-index 2, dan kartu spesifikasi kecil di z-index 3. Pada rentang scroll 0-100% dengan easing linear, geser baris atas dari 10% ke -26%, baris bawah dari -10% ke 26%, dan perbesar produk dari skala 0.92 ke 1.07. Di HP kecilkan huruf ke 18cqw dan kurangi geseran horizontal menjadi 14%. Matikan animasi pada prefers-reduced-motion dan tampilkan posisi terpusat bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="kertas-teks" aria-hidden="true">
        <div class="baris b1">AKUSTIK</div>
        <div class="baris b2">PRESISI</div>
      </div>
      <div class="produk">
        <svg viewBox="0 0 360 360" aria-hidden="true">
          <defs>
            <linearGradient id="bando" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3a4149"/>
              <stop offset="50%" stop-color="#191d22"/>
              <stop offset="100%" stop-color="#4e5660"/>
            </linearGradient>
            <linearGradient id="cangkir" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f7f9fb"/>
              <stop offset="55%" stop-color="#cfd6dd"/>
              <stop offset="100%" stop-color="#8b95a0"/>
            </linearGradient>
          </defs>
          <path d="M74 202 C74 102 286 102 286 202" fill="none" stroke="url(#bando)" stroke-width="24" stroke-linecap="round"/>
          <path d="M90 198 C90 122 270 122 270 198" fill="none" stroke="#d94e1f" stroke-width="4" stroke-linecap="round"/>
          <rect x="46" y="182" width="58" height="114" rx="28" fill="url(#cangkir)" stroke="#23282e" stroke-width="4"/>
          <rect x="256" y="182" width="58" height="114" rx="28" fill="url(#cangkir)" stroke="#23282e" stroke-width="4"/>
          <rect x="96" y="194" width="22" height="90" rx="11" fill="#23282e"/>
          <rect x="242" y="194" width="22" height="90" rx="11" fill="#23282e"/>
          <circle cx="75" cy="239" r="11" fill="#d94e1f"/>
          <circle cx="285" cy="239" r="11" fill="#d94e1f"/>
        </svg>
      </div>
      <div class="info atas">
        <span>SERI STUDIO 09</span>
        <strong>Driver Planar 50mm</strong>
      </div>
      <div class="info bawah">
        <span>BOBOT RINGAN</span>
        <strong>248 Gram Aluminium</strong>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #e9edf0;
  color: #161a1e;
}
.jejak {
  height: 280cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 50%, #f8fafb 0%, #e1e6eb 72%, #d3dae1 100%);
}
.kertas-teks {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1cqh;
  pointer-events: none;
}
.baris {
  font-size: clamp(54px, 21cqw, 200px);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 0.88;
  white-space: nowrap;
  color: #1f252b;
  opacity: 0.16;
}
.b2 {
  color: transparent;
  -webkit-text-stroke: 0.35cqmin #1f252b;
  opacity: 0.32;
}
.produk {
  position: relative;
  z-index: 2;
  width: clamp(190px, 52cqmin, 380px);
  filter: drop-shadow(0 3cqh 4cqh rgba(22, 26, 30, 0.24));
}
.produk svg {
  width: 100%;
  height: auto;
  display: block;
}
.info {
  position: absolute;
  z-index: 3;
  padding: 1.6cqmin 2.4cqmin;
  border-radius: 1.6cqmin;
  background: rgba(255, 255, 255, 0.88);
  border: 0.25cqmin solid rgba(22, 26, 30, 0.12);
}
.info span {
  display: block;
  font-size: clamp(9px, 1.5cqmin, 11px);
  letter-spacing: 0.18em;
  color: #b23f18;
  margin-bottom: 0.5cqh;
}
.info strong {
  font-size: clamp(12px, 2.2cqmin, 16px);
  color: #161a1e;
}
.atas {
  top: 5cqh;
  left: 5cqw;
}
.bawah {
  bottom: 5cqh;
  right: 5cqw;
}
@supports (animation-timeline: scroll()) {
  .b1 {
    animation: geser-kiri 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .b2 {
    animation: geser-kanan 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .produk {
    animation: perbesar-produk 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes geser-kiri {
  from { transform: translateX(12cqw); }
  to { transform: translateX(-24cqw); }
}
@keyframes geser-kanan {
  from { transform: translateX(-12cqw); }
  to { transform: translateX(24cqw); }
}
@keyframes perbesar-produk {
  from { transform: translateY(4cqh) scale(0.9); }
  to { transform: translateY(-3cqh) scale(1.08); }
}
@media (prefers-reduced-motion: reduce) {
  .b1, .b2, .produk {
    animation: none;
  }
}`
  },
  {
    nama: "Kamera Menembus Lapisan",
    kategori: "Parallax",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Dipakai untuk transisi pembuka yang dramatis menuju pesan inti atau ruang pameran utama di halaman kampanye besar.",
    butuh: [
      "3 lapisan gerbang berlubang (SVG path evenodd atau PNG berlubang tengah) agar lapisan belakang terlihat",
      "Latar tujuan akhir beresolusi tinggi yang tetap tajam saat membesar",
      "Pengaturan opacity halus di akhir pembesaran setiap gerbang agar tidak menutupi sudut layar",
      "Fallback yang langsung menampilkan tujuan inti bila animation-timeline tidak didukung"
    ],
    prompt: "Buat efek kamera menembus tiga lapisan gerbang lengkung saat pengguna menggulir halaman. Gunakan trek setinggi 320% dan panggung sticky 100% dengan overflow clip. Buat tiga gerbang berlubang di tengah memakai SVG fill-rule evenodd bertumpuk di atas lanskap inti. Saat scroll 0-100% secara linear, besarkan gerbang depan dari skala 1 ke 4.2 sambil memudarkannya di 0-48%, gerbang tengah dari 0.8 ke 3.6 dan pudar di 24-78%, lalu gerbang dalam dari 0.6 ke 2.8 dan pudar di 48-96%. Besarkan ruang inti dari 0.84 ke 1.04 dan munculkan judul akhir mulai 55%. Di HP kurangi skala maksimum 25%. Matikan gerak pada prefers-reduced-motion dan tampilkan ruang inti secara langsung bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="inti">
        <div class="cahaya-inti"></div>
        <div class="teks-inti">
          <span class="label">RUANG TERBUKA</span>
          <h2>Cakrawala Baru</h2>
          <p>Setiap ambang yang dilewati membuka sudut pandang yang lebih jernih.</p>
        </div>
      </div>
      <svg class="gerbang g3" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill-rule="evenodd" d="M0 0 H1000 V700 H0 Z M340 520 V290 A160 160 0 0 1 660 290 V520 Z" fill="#4f4840"/>
      </svg>
      <svg class="gerbang g2" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill-rule="evenodd" d="M0 0 H1000 V700 H0 Z M300 560 V280 A200 200 0 0 1 700 280 V560 Z" fill="#8f8272"/>
      </svg>
      <svg class="gerbang g1" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill-rule="evenodd" d="M0 0 H1000 V700 H0 Z M260 600 V270 A240 240 0 0 1 740 270 V600 Z" fill="#d8cfc1"/>
      </svg>
      <div class="teks-awal">
        <span>GULIR UNTUK MASUK</span>
        <h1>Tembus Tiga Gerbang</h1>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #1a2d47;
  color: #f8f5ef;
}
.jejak {
  height: 320cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  place-items: center;
}
.inti {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #162b46 0%, #2d557d 52%, #e09c6d 100%);
}
.cahaya-inti {
  position: absolute;
  width: 56cqmin;
  height: 56cqmin;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 240, 209, 0.45) 0%, rgba(255, 240, 209, 0) 70%);
}
.teks-inti {
  position: relative;
  text-align: center;
  width: 78cqw;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.7cqmin, 13px);
  letter-spacing: 0.22em;
  color: #ffe3ba;
  margin-bottom: 1.5cqh;
}
.teks-inti h2 {
  font-size: clamp(26px, 7cqmin, 60px);
  line-height: 1.05;
  text-shadow: 0 0.8cqh 2.5cqh rgba(14, 24, 38, 0.5);
}
.teks-inti p {
  margin: 2cqh auto 0;
  max-width: 52cqw;
  font-size: clamp(12px, 2.2cqmin, 16px);
  line-height: 1.5;
  color: #f4efe8;
}
.gerbang {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0;
}
.g3 { z-index: 2; }
.g2 { z-index: 3; }
.g1 { z-index: 4; }
.teks-awal {
  position: absolute;
  top: 7cqh;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  text-align: center;
  width: 82cqw;
  color: #211c17;
  opacity: 0;
}
.teks-awal span {
  display: block;
  font-size: clamp(10px, 1.6cqmin, 12px);
  letter-spacing: 0.2em;
  margin-bottom: 0.8cqh;
}
.teks-awal h1 {
  font-size: clamp(20px, 4.4cqmin, 36px);
  font-weight: 700;
}
@supports (animation-timeline: scroll()) {
  .inti {
    animation: zoom-inti 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .teks-inti {
    animation: tampil-inti 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .g1 {
    animation: tembus-1 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .g2 {
    animation: tembus-2 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .g3 {
    animation: tembus-3 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .teks-awal {
    animation: hilang-awal 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes zoom-inti {
  from { transform: scale(0.84); }
  to { transform: scale(1.04); }
}
@keyframes tampil-inti {
  0%, 52% { opacity: 0; transform: scale(0.88); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes tembus-1 {
  0% { opacity: 1; transform: scale(1); }
  44% { opacity: 0; transform: scale(4); }
  100% { opacity: 0; transform: scale(4.2); }
}
@keyframes tembus-2 {
  0% { opacity: 1; transform: scale(0.88); }
  25% { opacity: 1; transform: scale(1.15); }
  74% { opacity: 0; transform: scale(3.6); }
  100% { opacity: 0; transform: scale(3.8); }
}
@keyframes tembus-3 {
  0% { opacity: 1; transform: scale(0.76); }
  50% { opacity: 1; transform: scale(1.12); }
  95% { opacity: 0; transform: scale(2.8); }
  100% { opacity: 0; transform: scale(3); }
}
@keyframes hilang-awal {
  0% { opacity: 1; transform: translate(-50%, 0); }
  24% { opacity: 0; transform: translate(-50%, -4cqh); }
  100% { opacity: 0; transform: translate(-50%, -5cqh); }
}
@media (prefers-reduced-motion: reduce) {
  .inti, .teks-inti, .gerbang, .teks-awal {
    animation: none;
  }
  .gerbang, .teks-awal {
    opacity: 0;
  }
}`
  },
  {
    nama: "Parallax Horizontal Berlapis",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk galeri karya, lini masa proyek, atau katalog koleksi yang ingin mengalir menyamping saat pengguna menggulir ke bawah.",
    butuh: [
      "4-6 kartu visual dengan rasio seragam agar ritme horizontal terasa konsisten",
      "Jalur latar belakang tipis dan jalur label depan untuk membedakan kecepatan",
      "Perhitungan jarak geser horizontal sesuai jumlah kartu agar ujung panggung tidak kosong",
      "Fallback grid statis atau gulir horizontal biasa bila animation-timeline tidak didukung"
    ],
    prompt: "Buat galeri parallax horizontal tiga kecepatan yang digerakkan guliran vertikal dalam trek setinggi 300% dan panggung sticky 100%. Susun tiga jalur sejajar: jalur belakang berisi tipografi koordinat tipis yang bergeser 0% ke -18%, jalur tengah berisi 4 kartu arsitektur yang bergeser dari 4% ke -52%, dan jalur depan berisi pita penanda bab yang bergeser paling cepat dari 10% ke -72%. Jalankan dengan animation-timeline: scroll(nearest) dan easing linear. Di layar HP ubah menjadi gulir horizontal sentuh atau kurangi lebar kartu agar tetap terbaca. Nonaktifkan animasi pada prefers-reduced-motion dan tampilkan kartu awal dengan rapi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="kepala">
        <span class="label">ARSIP KOLEKSI 2026</span>
        <h1>Ruang Dalam Gerak Menyamping</h1>
      </div>
      <div class="jalur jauh" aria-hidden="true">
        <span>01 NORDIK</span>
        <span>02 TERRACOTTA</span>
        <span>03 BETON</span>
        <span>04 KAYU JATI</span>
      </div>
      <div class="jalur tengah">
        <article class="kartu k1">
          <div class="visual v1"></div>
          <div class="isi"><span>01</span><h2>Atrium Utara</h2></div>
        </article>
        <article class="kartu k2">
          <div class="visual v2"></div>
          <div class="isi"><span>02</span><h2>Galeri Bata</h2></div>
        </article>
        <article class="kartu k3">
          <div class="visual v3"></div>
          <div class="isi"><span>03</span><h2>Rumah Teduh</h2></div>
        </article>
        <article class="kartu k4">
          <div class="visual v4"></div>
          <div class="isi"><span>04</span><h2>Teras Selatan</h2></div>
        </article>
      </div>
      <div class="jalur dekat">
        <span class="lencana">Cahaya Alami</span>
        <span class="lencana">Material Lokal</span>
        <span class="lencana">Proporsi Tenang</span>
        <span class="lencana">Sirkulasi Silang</span>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #f4f1ea;
  color: #1c1b18;
}
.jejak {
  height: 300cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 5cqh 0 6cqh;
}
.kepala {
  padding: 0 6cqw;
  position: relative;
  z-index: 3;
}
.label {
  display: block;
  font-size: clamp(10px, 1.6cqmin, 12px);
  letter-spacing: 0.2em;
  color: #675d51;
  margin-bottom: 1cqh;
}
.kepala h1 {
  font-size: clamp(20px, 4.4cqmin, 36px);
  letter-spacing: -0.02em;
}
.jalur {
  display: flex;
  align-items: center;
  width: max-content;
}
.jauh {
  position: absolute;
  top: 32cqh;
  left: 4cqw;
  gap: 10cqw;
  z-index: 1;
  font-size: clamp(38px, 12cqw, 110px);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: rgba(28, 27, 24, 0.08);
  pointer-events: none;
}
.tengah {
  position: relative;
  z-index: 2;
  gap: 4cqw;
  padding-left: 6cqw;
}
.kartu {
  width: clamp(170px, 36cqw, 340px);
  background: #ffffff;
  border-radius: 2.2cqmin;
  overflow: hidden;
  border: 0.25cqmin solid rgba(28, 27, 24, 0.1);
  box-shadow: 0 1.8cqh 3.5cqh rgba(28, 27, 24, 0.08);
}
.visual {
  height: 34cqh;
}
.v1 {
  background: linear-gradient(135deg, #2e473b 0%, #6f8f7b 62%, #d9e4d7 100%);
}
.v2 {
  background: linear-gradient(135deg, #8c3f28 0%, #cb6f4b 60%, #f1ccb6 100%);
}
.v3 {
  background: linear-gradient(135deg, #243b53 0%, #527394 58%, #cbd8e6 100%);
}
.v4 {
  background: linear-gradient(135deg, #5e4b35 0%, #a5845d 58%, #e8dcc8 100%);
}
.isi {
  padding: 2.2cqmin 2.6cqmin;
  display: flex;
  align-items: baseline;
  gap: 1.8cqw;
}
.isi span {
  font-size: clamp(11px, 1.8cqmin, 13px);
  font-weight: 700;
  color: #8c3f28;
}
.isi h2 {
  font-size: clamp(14px, 2.6cqmin, 20px);
}
.dekat {
  position: relative;
  z-index: 3;
  gap: 5cqw;
  padding-left: 8cqw;
}
.lencana {
  padding: 1.2cqmin 2.6cqmin;
  border-radius: 99px;
  background: #1c1b18;
  color: #f4f1ea;
  font-size: clamp(11px, 1.8cqmin, 13px);
  letter-spacing: 0.06em;
  white-space: nowrap;
}
@supports (animation-timeline: scroll()) {
  .jauh {
    animation: lari-jauh 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .tengah {
    animation: lari-tengah 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .dekat {
    animation: lari-dekat 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes lari-jauh {
  from { transform: translateX(0); }
  to { transform: translateX(-20cqw); }
}
@keyframes lari-tengah {
  from { transform: translateX(0); }
  to { transform: translateX(-56cqw); }
}
@keyframes lari-dekat {
  from { transform: translateX(6cqw); }
  to { transform: translateX(-76cqw); }
}
@media (prefers-reduced-motion: reduce) {
  .jauh, .tengah, .dekat {
    animation: none;
  }
}`
  },
  {
    nama: "Kedalaman Perspektif 3D",
    kategori: "Parallax",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Dipakai untuk halaman pameran teknologi atau cerita visual berlapis yang ingin memanfaatkan perspektif 3D murni dari CSS.",
    butuh: [
      "Elemen dekoratif ringan (cincin, panel optik, atau ikon vektor) yang ditempatkan di bidang Z berbeda",
      "Skala kompensasi sesuai rumus 1 + (-translateZ / perspective) agar ukuran visual tetap proporsional",
      "Wadah gulir tunggal tanpa overflow hidden di antara wadah perspektif dan anak 3D",
      "Posisi elemen depan di pinggir layar supaya tidak menghalangi teks utama"
    ],
    prompt: "Buat parallax kedalaman 3D murni menggunakan CSS perspective pada wadah gulir dan translateZ pada lapisan anak tanpa JavaScript. Atur perspective 100cqmin pada wadah scroll dan transform-style preserve-3d pada ruang konten setinggi 250%. Letakkan tiga kartu cerita pada bidang Z 0, elemen cincin optik jauh di translateZ(-45cqmin) scale(1.45), panel kaca tengah di translateZ(-20cqmin) scale(1.2), dan keping aksen depan di tepi kiri-kanan pada translateZ(18cqmin) scale(0.82). Saat digulir, kecepatan tiap bidang otomatis berbeda mengikuti hukum perspektif. Di HP kecilkan nilai translateZ menjadi setengahnya agar tidak meluap. Matikan transform 3D bila prefers-reduced-motion aktif.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="benda jauh j1" aria-hidden="true"></div>
    <div class="benda jauh j2" aria-hidden="true"></div>
    <div class="benda sedang s1" aria-hidden="true"></div>
    <div class="benda sedang s2" aria-hidden="true"></div>
    <div class="benda dekat d1" aria-hidden="true"></div>
    <div class="benda dekat d2" aria-hidden="true"></div>
    <section class="bab">
      <span class="label">BIDANG Z = 0</span>
      <h1>Optika Tiga Dimensi</h1>
      <p>Gulir untuk melihat cincin jauh melambat dan keping dekat melintas lebih cepat berkat perspective dan translateZ murni.</p>
    </section>
    <section class="bab kartu">
      <span class="label">LAPISAN BELAKANG</span>
      <h2>Jarak Fokus Dalam</h2>
      <p>Elemen yang didorong mundur pada sumbu Z tampak bergerak tenang seperti latar panggung.</p>
    </section>
    <section class="bab kartu">
      <span class="label">LAPISAN DEPAN</span>
      <h2>Paralaks Alami Browser</h2>
      <p>Keping di sisi depan melesat lebih cepat melintasi bidang pandang tanpa satu baris skrip pun.</p>
    </section>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  perspective: 100cqmin;
  perspective-origin: 50% 50%;
  font-family: system-ui, sans-serif;
  background: linear-gradient(180deg, #edf2f8 0%, #dfe8f3 52%, #e9eef6 100%);
  color: #142033;
}
.ruang {
  position: relative;
  min-height: 245cqh;
  transform-style: preserve-3d;
  padding: 14cqh 8cqw 18cqh;
  display: flex;
  flex-direction: column;
  gap: 24cqh;
}
.benda {
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.jauh {
  border: 0.4cqmin solid rgba(37, 99, 235, 0.22);
  background: radial-gradient(circle, rgba(147, 197, 253, 0.28), rgba(147, 197, 253, 0) 70%);
}
.j1 {
  width: 58cqmin;
  height: 58cqmin;
  top: 12cqh;
  right: 4cqw;
  transform: translateZ(-45cqmin) scale(1.45);
}
.j2 {
  width: 64cqmin;
  height: 64cqmin;
  top: 118cqh;
  left: -4cqw;
  transform: translateZ(-45cqmin) scale(1.45);
}
.sedang {
  border-radius: 3cqmin;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.16), rgba(20, 32, 51, 0.06));
  border: 0.3cqmin solid rgba(37, 99, 235, 0.24);
}
.s1 {
  width: 26cqmin;
  height: 26cqmin;
  top: 66cqh;
  left: 6cqw;
  transform: translateZ(-22cqmin) scale(1.22) rotate(14deg);
}
.s2 {
  width: 28cqmin;
  height: 28cqmin;
  top: 158cqh;
  right: 8cqw;
  transform: translateZ(-22cqmin) scale(1.22) rotate(-12deg);
}
.dekat {
  border-radius: 2.2cqmin;
  background: linear-gradient(135deg, #2563eb, #1e3a8a);
  box-shadow: 0 2cqh 4cqh rgba(30, 58, 138, 0.28);
}
.d1 {
  width: 11cqmin;
  height: 11cqmin;
  top: 52cqh;
  right: 6cqw;
  transform: translateZ(16cqmin) scale(0.84) rotate(22deg);
}
.d2 {
  width: 13cqmin;
  height: 13cqmin;
  top: 134cqh;
  left: 5cqw;
  transform: translateZ(16cqmin) scale(0.84) rotate(-18deg);
}
.bab {
  position: relative;
  transform: translateZ(0);
  max-width: 64cqw;
}
.kartu {
  padding: 4cqmin 4.5cqmin;
  border-radius: 2.6cqmin;
  background: rgba(255, 255, 255, 0.88);
  border: 0.25cqmin solid rgba(20, 32, 51, 0.1);
  box-shadow: 0 2cqh 4.5cqh rgba(20, 32, 51, 0.08);
}
.kartu:nth-of-type(2) {
  align-self: flex-end;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.6cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #1d4ed8;
  margin-bottom: 1.4cqh;
}
.bab h1 {
  font-size: clamp(26px, 6.4cqmin, 54px);
  line-height: 1.06;
  letter-spacing: -0.025em;
}
.bab h2 {
  font-size: clamp(20px, 4.4cqmin, 34px);
  line-height: 1.15;
}
.bab p {
  margin-top: 1.8cqh;
  font-size: clamp(12px, 2.2cqmin, 16px);
  line-height: 1.55;
  color: #32435c;
}
@media (prefers-reduced-motion: reduce) {
  .layar {
    perspective: none;
    overflow-x: hidden;
  }
  .benda {
    transform: none;
  }
}`
  },
  {
    nama: "Grid Tiga Kolom Beda Laju",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk galeri portofolio, etalase mode, atau showcase visual yang ingin menampilkan banyak karya secara dinamis.",
    butuh: [
      "9-12 foto terkurasi dengan rasio bervariasi (potret dan persegi) agar komposisi terasa editorial",
      "Ukuran gambar terkompresi WebP sekitar 800-1000px per kolom supaya guliran tetap 60fps",
      "Kolom tengah yang bergerak berlawanan arah dengan jumlah kartu cukup agar tidak muncul ruang kosong",
      "Fallback grid tiga kolom statis rapi bila animation-timeline tidak didukung"
    ],
    prompt: "Buat galeri grid tiga kolom dengan kecepatan dan arah gerak berbeda saat halaman digulir. Bungkus dalam trek 280% dan panggung sticky 100% dengan overflow clip serta header tipis di atas. Isi setiap kolom dengan 4 kartu visual berjarak konsisten. Menggunakan animation-timeline: scroll(nearest) dan easing linear, gerakkan kolom kiri naik dari 2% ke -42%, kolom tengah turun berlawanan arah dari -42% ke 2%, dan kolom kanan naik lebih cepat dari 8% ke -56%. Di HP ciutkan menjadi 2 kolom dengan jarak gerak setengahnya. Matikan animasi pada prefers-reduced-motion dan tampilkan grid statis penuh saat animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="kepala">
        <span>KURASI STUDIO</span>
        <h1>Tiga Ritme Visual</h1>
      </div>
      <div class="grid">
        <div class="kol k1">
          <figure class="karya a1"><figcaption>Lembah Oker</figcaption></figure>
          <figure class="karya a2"><figcaption>Langit Utara</figcaption></figure>
          <figure class="karya a3"><figcaption>Hutan Lumut</figcaption></figure>
          <figure class="karya a4"><figcaption>Senja Koral</figcaption></figure>
        </div>
        <div class="kol k2">
          <figure class="karya b1"><figcaption>Batu Pualam</figcaption></figure>
          <figure class="karya b2"><figcaption>Laut Dalam</figcaption></figure>
          <figure class="karya b3"><figcaption>Pasir Emas</figcaption></figure>
          <figure class="karya b4"><figcaption>Kabut Pagi</figcaption></figure>
        </div>
        <div class="kol k3">
          <figure class="karya c1"><figcaption>Teras Beton</figcaption></figure>
          <figure class="karya c2"><figcaption>Cahaya Jingga</figcaption></figure>
          <figure class="karya c3"><figcaption>Danau Tenang</figcaption></figure>
          <figure class="karya c4"><figcaption>Dinding Kapur</figcaption></figure>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #141210;
  color: #f5f0e8;
}
.jejak {
  height: 280cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
}
.kepala {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  padding: 3.5cqh 5cqw 5cqh;
  background: linear-gradient(180deg, rgba(20, 18, 16, 0.94) 0%, rgba(20, 18, 16, 0.65) 65%, rgba(20, 18, 16, 0) 100%);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.kepala span {
  font-size: clamp(10px, 1.6cqmin, 12px);
  letter-spacing: 0.2em;
  color: #d7b28a;
}
.kepala h1 {
  font-size: clamp(16px, 3.4cqmin, 28px);
  font-weight: 700;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.6cqw;
  padding: 13cqh 4cqw 0;
  height: 100%;
}
.kol {
  display: flex;
  flex-direction: column;
  gap: 2.8cqh;
}
.karya {
  position: relative;
  height: 35cqh;
  border-radius: 2cqmin;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 2cqmin;
  border: 0.2cqmin solid rgba(255, 255, 255, 0.12);
}
.karya figcaption {
  font-size: clamp(11px, 1.8cqmin, 14px);
  font-weight: 600;
  padding: 0.7cqmin 1.5cqmin;
  border-radius: 99px;
  background: rgba(16, 14, 12, 0.78);
  color: #f7f3ec;
}
.a1 { background: linear-gradient(155deg, #c98a4b, #6f3f1e); }
.a2 { background: linear-gradient(155deg, #3b6998, #192d46); }
.a3 { background: linear-gradient(155deg, #426b54, #1b3025); }
.a4 { background: linear-gradient(155deg, #d16d5a, #6d2c26); }
.b1 { background: linear-gradient(155deg, #9a8f82, #463f37); }
.b2 { background: linear-gradient(155deg, #274c6b, #102133); }
.b3 { background: linear-gradient(155deg, #d7b377, #7a5c2e); }
.b4 { background: linear-gradient(155deg, #748cab, #2d3e54); }
.c1 { background: linear-gradient(155deg, #7b7772, #32302d); }
.c2 { background: linear-gradient(155deg, #cf7a49, #69341a); }
.c3 { background: linear-gradient(155deg, #3c7a7c, #173638); }
.c4 { background: linear-gradient(155deg, #b8ab99, #5a5044); }
@supports (animation-timeline: scroll()) {
  .k1 {
    animation: naik-sedang 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .k2 {
    animation: turun-tengah 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .k3 {
    animation: naik-cepat 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes naik-sedang {
  from { transform: translateY(0); }
  to { transform: translateY(-48cqh); }
}
@keyframes turun-tengah {
  from { transform: translateY(-54cqh); }
  to { transform: translateY(0); }
}
@keyframes naik-cepat {
  from { transform: translateY(4cqh); }
  to { transform: translateY(-64cqh); }
}
@media (prefers-reduced-motion: reduce) {
  .kol {
    animation: none;
  }
}`
  },
  {
    nama: "Langit Berbintang Tiga Lapis",
    kategori: "Parallax",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai untuk halaman sains, teknologi ruang angkasa, atau tema malam yang menginginkan suasana luas tanpa aset berat.",
    butuh: [
      "3 lapisan bintang berulang dengan ukuran dan kecerahan berbeda (SVG atau radial-gradient)",
      "Nebula gradien halus beropasitas rendah agar langit tidak datar",
      "Dua pesan singkat yang bergantian tampil tanpa saling bertumpuk",
      "Dukungan scroll-driven animations dengan fallback langit berbintang statis"
    ],
    prompt: "Buat panggung langit malam dengan tiga lapisan bintang berbeda kedalaman yang bergerak saat pengguna menggulir halaman. Gunakan trek 300% dan panggung sticky 100% berlatar biru malam pekat dengan nebula lembut. Buat lapisan bintang jauh berukuran kecil dan redup yang bergerak naik 10%, lapisan bintang tengah bergerak naik 28%, dan lapisan bintang dekat yang terang bergerak naik 54% memakai animation-timeline: scroll(nearest) dan easing linear. Transisikan judul pembuka agar memudar di 0-45% lalu munculkan judul penutup di 55-100% sementara siluet kubah observatorium naik di bagian bawah. Di HP kurangi kepadatan bintang dan jarak geser 35%. Matikan gerak pada prefers-reduced-motion dan tampilkan judul pertama bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="nebula"></div>
      <div class="bintang jauh"></div>
      <div class="bintang tengah"></div>
      <div class="bintang dekat"></div>
      <svg class="kubah" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 260 L0 190 Q240 135 510 175 L540 175 A70 70 0 0 1 680 175 L710 175 Q950 130 1200 185 L1200 260 Z" fill="#070c18"/>
      </svg>
      <div class="bab bab1">
        <span class="label">OBSERVATORIUM SELATAN</span>
        <h1>Peta Langit Malam</h1>
        <p>Gulir untuk mengamati tiga lapisan bintang bergeser sesuai jaraknya dari bumi.</p>
      </div>
      <div class="bab bab2">
        <span class="label">KEDALAMAN CAHAYA</span>
        <h2>Jauh Diam, Dekat Melesat</h2>
      </div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #050914;
  color: #f2f6ff;
}
.jejak {
  height: 300cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  background: linear-gradient(180deg, #040711 0%, #0b1630 58%, #15294c 100%);
}
.nebula {
  position: absolute;
  inset: -10cqmin;
  background:
    radial-gradient(circle at 26% 32%, rgba(74, 134, 212, 0.22), transparent 46%),
    radial-gradient(circle at 76% 60%, rgba(124, 96, 190, 0.18), transparent 44%);
}
.bintang {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 170cqh;
  pointer-events: none;
}
.jauh {
  background-image:
    radial-gradient(0.35cqmin 0.35cqmin at 12% 18%, #cfdcf5, transparent),
    radial-gradient(0.3cqmin 0.3cqmin at 34% 42%, #b9cceb, transparent),
    radial-gradient(0.35cqmin 0.35cqmin at 58% 16%, #dce6fa, transparent),
    radial-gradient(0.3cqmin 0.3cqmin at 78% 36%, #b5c7e8, transparent),
    radial-gradient(0.35cqmin 0.35cqmin at 91% 22%, #d5e2fa, transparent),
    radial-gradient(0.3cqmin 0.3cqmin at 24% 72%, #c2d4f0, transparent),
    radial-gradient(0.35cqmin 0.35cqmin at 66% 84%, #d3e0f7, transparent);
  background-size: 42cqmin 42cqmin;
  opacity: 0.65;
}
.tengah {
  background-image:
    radial-gradient(0.55cqmin 0.55cqmin at 18% 28%, #ffffff, transparent),
    radial-gradient(0.5cqmin 0.5cqmin at 48% 64%, #ffe5b8, transparent),
    radial-gradient(0.55cqmin 0.55cqmin at 74% 24%, #bfe0ff, transparent),
    radial-gradient(0.5cqmin 0.5cqmin at 86% 78%, #ffffff, transparent),
    radial-gradient(0.5cqmin 0.5cqmin at 30% 88%, #cfe5ff, transparent);
  background-size: 56cqmin 56cqmin;
  opacity: 0.85;
}
.dekat {
  background-image:
    radial-gradient(0.9cqmin 0.9cqmin at 22% 20%, #ffffff, rgba(255, 255, 255, 0)),
    radial-gradient(0.85cqmin 0.85cqmin at 64% 46%, #ffe3ad, rgba(255, 227, 173, 0)),
    radial-gradient(0.95cqmin 0.95cqmin at 82% 68%, #c7e6ff, rgba(199, 230, 255, 0)),
    radial-gradient(0.85cqmin 0.85cqmin at 38% 82%, #ffffff, rgba(255, 255, 255, 0));
  background-size: 74cqmin 74cqmin;
}
.kubah {
  position: absolute;
  left: 0;
  bottom: -6cqh;
  width: 100%;
  height: 30cqh;
  z-index: 2;
}
.bab {
  position: absolute;
  left: 50%;
  top: 42cqh;
  width: 82cqw;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 3;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.7cqmin, 13px);
  letter-spacing: 0.22em;
  color: #a8caf5;
  margin-bottom: 1.5cqh;
}
.bab h1,
.bab h2 {
  font-size: clamp(24px, 6.8cqmin, 58px);
  line-height: 1.08;
  letter-spacing: -0.02em;
}
.bab p {
  margin: 2cqh auto 0;
  max-width: 54cqw;
  font-size: clamp(12px, 2.2cqmin, 16px);
  line-height: 1.55;
  color: #d6e3f7;
}
.bab2 {
  opacity: 0;
}
@supports (animation-timeline: scroll()) {
  .jauh {
    animation: geser-jauh 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .tengah {
    animation: geser-tengah 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .dekat {
    animation: geser-dekat 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .kubah {
    animation: naik-kubah 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .bab1 {
    animation: tutup-bab1 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .bab2 {
    animation: buka-bab2 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes geser-jauh {
  from { transform: translateY(0); }
  to { transform: translateY(-10cqh); }
}
@keyframes geser-tengah {
  from { transform: translateY(0); }
  to { transform: translateY(-28cqh); }
}
@keyframes geser-dekat {
  from { transform: translateY(0); }
  to { transform: translateY(-54cqh); }
}
@keyframes naik-kubah {
  from { transform: translateY(10cqh); }
  to { transform: translateY(-2cqh); }
}
@keyframes tutup-bab1 {
  0% { opacity: 1; transform: translate(-50%, -50%); }
  45% { opacity: 0; transform: translate(-50%, -62%); }
  100% { opacity: 0; transform: translate(-50%, -66%); }
}
@keyframes buka-bab2 {
  0%, 54% { opacity: 0; transform: translate(-50%, -38%); }
  100% { opacity: 1; transform: translate(-50%, -50%); }
}
@media (prefers-reduced-motion: reduce) {
  .bintang, .kubah, .bab1, .bab2 {
    animation: none;
  }
}`
  },
  {
    nama: "Awan Membuka Ke Judul",
    kategori: "Parallax",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk pembuka halaman maskapai, destinasi pegunungan, atau layanan cloud yang ingin menyingkap pesan utama secara lembut.",
    butuh: [
      "4 gumpalan awan berlatar transparan (WebP atau SVG berlapis) dengan perbedaan kecerahan depan-belakang",
      "Langit biru berkontras cukup agar judul putih tetap terbaca jelas saat awan tersibak",
      "Judul utama 2-4 kata di tengah panggung dan petunjuk gulir singkat di awal",
      "Fallback posisi awan tersibak sebagian agar judul tetap terlihat bila animation-timeline tidak didukung"
    ],
    prompt: "Buat pembuka halaman di mana empat lapisan awan menyibak ke kiri dan kanan saat digulir untuk memperlihatkan judul di tengah langit. Gunakan trek 280% dan panggung sticky 100% dengan overflow clip. Tempatkan judul di tengah pada z-index 1, dua awan belakang di z-index 2, dan dua awan depan di z-index 3. Dengan animation-timeline: scroll(nearest) dan easing linear pada rentang 0-100%, geser awan depan dari posisi menutup ke -62% dan 62% sambil membesar ke 1.22, awan belakang ke -36% dan 36%, sementara judul membesar halus dari 0.86 ke 1 dan naik opasitas dari 0.25 ke 1. Di HP perkecil skala awan 20%. Matikan animasi pada prefers-reduced-motion dan posisikan awan terbuka di tepi bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="jejak">
    <div class="panggung">
      <div class="sinar"></div>
      <div class="judul">
        <span class="label">PENERBANGAN PERDANA</span>
        <h1>Di Atas Awan</h1>
        <p>Langit terbuka perlahan memperlihatkan rute baru menuju cakrawala timur.</p>
      </div>
      <svg class="awan belakang kiri-b" viewBox="0 0 600 360" aria-hidden="true">
        <path d="M-40 320 Q40 160 190 170 Q250 70 390 105 Q510 115 545 235 Q580 310 470 340 L-40 340 Z" fill="#cde0f2"/>
      </svg>
      <svg class="awan belakang kanan-b" viewBox="0 0 600 360" aria-hidden="true">
        <path d="M640 320 Q560 155 410 175 Q340 65 205 110 Q95 130 65 240 Q40 315 150 340 L640 340 Z" fill="#cde0f2"/>
      </svg>
      <svg class="awan depan kiri-d" viewBox="0 0 620 420" aria-hidden="true">
        <path d="M-60 400 Q20 170 210 185 Q290 65 445 125 Q575 155 595 295 Q610 385 490 410 L-60 410 Z" fill="#ffffff"/>
      </svg>
      <svg class="awan depan kanan-d" viewBox="0 0 620 420" aria-hidden="true">
        <path d="M680 400 Q595 165 405 185 Q325 60 175 120 Q45 160 30 300 Q20 390 140 410 L680 410 Z" fill="#ffffff"/>
      </svg>
      <div class="petunjuk">Gulir untuk menyibak awan</div>
    </div>
  </div>
</div>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  background: #1b4965;
  color: #ffffff;
}
.jejak {
  height: 280cqh;
  position: relative;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #163d59 0%, #2b678f 54%, #6ea8cf 100%);
}
.sinar {
  position: absolute;
  width: 70cqmin;
  height: 70cqmin;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 248, 224, 0.32) 0%, rgba(255, 248, 224, 0) 70%);
}
.judul {
  position: relative;
  z-index: 1;
  text-align: center;
  width: 78cqw;
}
.label {
  display: inline-block;
  font-size: clamp(10px, 1.7cqmin, 13px);
  letter-spacing: 0.22em;
  color: #dceeff;
  margin-bottom: 1.4cqh;
}
.judul h1 {
  font-size: clamp(28px, 7.6cqmin, 66px);
  line-height: 1.05;
  letter-spacing: -0.025em;
  text-shadow: 0 0.8cqh 2.8cqh rgba(14, 38, 58, 0.45);
}
.judul p {
  margin: 2cqh auto 0;
  max-width: 52cqw;
  font-size: clamp(12px, 2.2cqmin, 16px);
  line-height: 1.5;
  color: #eef6fc;
}
.awan {
  position: absolute;
  width: 76cqw;
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 2cqh 3cqh rgba(16, 45, 70, 0.22));
}
.belakang {
  z-index: 2;
  top: 12cqh;
  opacity: 0.85;
}
.depan {
  z-index: 3;
  bottom: -6cqh;
}
.kiri-b {
  left: -10cqw;
  transform: translateX(-34cqw);
}
.kanan-b {
  right: -10cqw;
  transform: translateX(34cqw);
}
.kiri-d {
  left: -8cqw;
  transform: translateX(-46cqw);
}
.kanan-d {
  right: -8cqw;
  transform: translateX(46cqw);
}
.petunjuk {
  position: absolute;
  bottom: 5cqh;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  padding: 1.2cqmin 2.6cqmin;
  border-radius: 99px;
  background: rgba(16, 43, 66, 0.86);
  color: #f3f9ff;
  font-size: clamp(11px, 1.8cqmin, 13px);
  letter-spacing: 0.08em;
  opacity: 0;
}
@supports (animation-timeline: scroll()) {
  .judul {
    animation: buka-judul 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .kiri-b {
    animation: sibak-kiri-b 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .kanan-b {
    animation: sibak-kanan-b 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .kiri-d {
    animation: sibak-kiri-d 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .kanan-d {
    animation: sibak-kanan-d 1s linear both;
    animation-timeline: scroll(nearest);
  }
  .petunjuk {
    animation: hilang-petunjuk 1s linear both;
    animation-timeline: scroll(nearest);
  }
}
@keyframes buka-judul {
  from { opacity: 0.2; transform: scale(0.86); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes sibak-kiri-b {
  from { transform: translateX(6cqw) scale(1.06); }
  to { transform: translateX(-38cqw) scale(1); }
}
@keyframes sibak-kanan-b {
  from { transform: translateX(-6cqw) scale(1.06); }
  to { transform: translateX(38cqw) scale(1); }
}
@keyframes sibak-kiri-d {
  from { transform: translateX(12cqw) scale(1.12); opacity: 1; }
  to { transform: translateX(-64cqw) scale(1.24); opacity: 0.55; }
}
@keyframes sibak-kanan-d {
  from { transform: translateX(-12cqw) scale(1.12); opacity: 1; }
  to { transform: translateX(64cqw) scale(1.24); opacity: 0.55; }
}
@keyframes hilang-petunjuk {
  0% { opacity: 1; transform: translate(-50%, 0); }
  30% { opacity: 0; transform: translate(-50%, 3cqh); }
  100% { opacity: 0; transform: translate(-50%, 3cqh); }
}
@media (prefers-reduced-motion: reduce) {
  .judul, .awan, .petunjuk {
    animation: none;
  }
}`
  }
);
