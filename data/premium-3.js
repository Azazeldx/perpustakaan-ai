PREMIUM.push(
  {
    nama: "Gambar Membesar Penuh",
    kategori: "Scroll reveal",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai di awal halaman produk untuk membuka foto utama dari bingkai editorial menjadi tampilan penuh.",
    butuh: [
      "Foto lanskap resolusi tinggi 2400x1350px format WebP atau AVIF dengan titik fokus di tengah",
      "Judul pembuka maksimal 4 kata dan keterangan singkat 1 baris di sudut bawah foto",
      "Lapisan gelap gradien di dasar foto agar teks keterangan tetap kontras minimal 4.5:1",
      "Dukungan CSS Scroll-Driven Animations di Chrome 115+, Edge 115+, atau cadangan IntersectionObserver"
    ],
    prompt: "Buat bagian pembuka scroll reveal dengan gambar kecil yang membesar selebar layar. Gunakan wadah setinggi 280vh dengan panggung sticky 100vh di dalamnya. Letakkan judul besar di atas dan bingkai foto di bawah yang awalnya terpotong clip-path inset 28% atas, 24% samping, 12% bawah dengan sudut 24px dan skala 0.92. Saat scroll 0% hingga 85%, animasikan clip-path menuju inset 0% sudut 0px dan skala 1 dengan timing linear, sementara judul memudar dan naik 10vh pada rentang 0% hingga 40%, lalu keterangan foto muncul di 65% hingga 100%. Siapkan foto WebP 2400px. Di layar HP kurangi potongan samping menjadi 10%. Hormati prefers-reduced-motion dengan menampilkan foto penuh langsung, dan sediakan cadangan statis bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <header class="tajuk">
        <span class="label">EDISI ARSITEKTUR 04</span>
        <h2 class="judul">Ruang Cahaya Nusantara</h2>
      </header>
      <figure class="bingkai">
        <svg class="ilustrasi" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="langit1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#d97b59"/>
              <stop offset="52%" stop-color="#f2b880"/>
              <stop offset="100%" stop-color="#f6dfc4"/>
            </linearGradient>
            <linearGradient id="gunung1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2c4a43"/>
              <stop offset="100%" stop-color="#172825"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#langit1)"/>
          <circle cx="540" cy="175" r="58" fill="#fff4df" opacity="0.92"/>
          <path d="M0 320 Q160 220 330 290 T670 250 T800 285 L800 500 L0 500 Z" fill="#5b7c70" opacity="0.72"/>
          <path d="M0 370 Q210 275 430 345 T800 315 L800 500 L0 500 Z" fill="url(#gunung1)"/>
          <rect x="275" y="292" width="250" height="96" rx="4" fill="#1e2423"/>
          <rect x="295" y="312" width="120" height="52" fill="#f7c98e" opacity="0.9"/>
          <rect x="430" y="312" width="74" height="52" fill="#e69f66" opacity="0.78"/>
          <rect x="260" y="284" width="280" height="12" rx="2" fill="#0f1414"/>
        </svg>
        <figcaption class="ket">
          <span class="sub">PAVILIUN KAYU DAN KACA</span>
          <p class="teks">Menangkap cahaya senja secara penuh tanpa sekat visual.</p>
        </figcaption>
      </figure>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f6f3ee;
  color: #1a1917;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-penuh;
  scroll-timeline-axis: y;
}
.ruang {
  height: 280cqh;
  position: relative;
}
.tempel {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  place-items: center;
}
.tajuk {
  position: absolute;
  top: 6cqh;
  left: 6cqw;
  right: 6cqw;
  text-align: center;
  z-index: 2;
}
.label {
  display: inline-block;
  font-size: clamp(1.8cqmin, 2.2cqmin, 3cqmin);
  letter-spacing: 0.16em;
  color: #6b4e3d;
  font-weight: 600;
  margin-bottom: 1.5cqh;
}
.judul {
  margin: 0;
  font-size: clamp(5cqmin, 7.2cqmin, 9.5cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 700;
}
.bingkai {
  position: absolute;
  inset: 0;
  margin: 0;
  clip-path: inset(28% 18% 10% 18% round 3cqmin);
  overflow: clip;
}
.ilustrasi {
  width: 100%;
  height: 100%;
  display: block;
}
.ket {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 6cqh 6cqw 5cqh;
  background: linear-gradient(to top, rgba(15, 20, 20, 0.86), rgba(15, 20, 20, 0));
  color: #f9f6f0;
}
.sub {
  display: block;
  font-size: clamp(1.7cqmin, 2cqmin, 2.6cqmin);
  letter-spacing: 0.14em;
  color: #f2c58d;
  font-weight: 600;
  margin-bottom: 1cqh;
}
.teks {
  margin: 0;
  font-size: clamp(2.6cqmin, 3.4cqmin, 4.4cqmin);
  max-width: 48cqw;
  line-height: 1.35;
}
@supports (animation-timeline: scroll()) {
  .tajuk {
    animation: naik-tajuk linear both;
    animation-timeline: --gulir-penuh;
    animation-range: 0% 42%;
  }
  .bingkai {
    animation: mekar-bingkai linear both;
    animation-timeline: --gulir-penuh;
    animation-range: 0% 85%;
  }
  .ket {
    animation: muncul-ket linear both;
    animation-timeline: --gulir-penuh;
    animation-range: 62% 96%;
  }
}
@keyframes naik-tajuk {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-10cqh);
  }
}
@keyframes mekar-bingkai {
  from {
    clip-path: inset(30% 24% 12% 24% round 3.2cqmin);
    transform: scale(0.92);
  }
  to {
    clip-path: inset(0% 0% 0% 0% round 0cqmin);
    transform: scale(1);
  }
}
@keyframes muncul-ket {
  from {
    opacity: 0;
    transform: translateY(5cqh);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}`
  },
  {
    nama: "Bukaan Lingkaran Antar Bagian",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk perpindahan tema kontras gelap ke terang saat memperkenalkan fitur atau bab produk baru.",
    butuh: [
      "Dua bagian dengan kontras palet kuat (misalnya gelap ke terang) agar tepi lingkaran terlihat tajam",
      "Ilustrasi produk atau foto bersih berlatar seragam 1800x1200px untuk bagian yang tersingkap",
      "Judul tiap bab maksimal 5 kata supaya pusat lingkaran tidak sesak di layar kecil",
      "Cadangan susunan vertikal standar bagi peramban yang belum mendukung animation-timeline"
    ],
    prompt: "Buat transisi scroll antar dua bagian di mana bagian kedua terbuka dari lingkaran di tengah layar. Bungkus keduanya dalam wadah 280vh dengan panggung sticky 100vh. Bagian pertama berlatar biru malam dengan judul kontras tinggi; bagian kedua berlatar krem botani menumpuk di atasnya dengan clip-path circle(0% at 50% 50%). Saat scroll 8% hingga 92%, animasikan clip-path menjadi circle(85% at 50% 50%) dengan kurva linear, sementara isi bagian kedua naik perlahan dari skala 0.94 ke 1. Gunakan gambar produk 1800px atau SVG tajam. Di HP pastikan ukuran judul menyesuaikan dengan clamp agar tidak terpotong. Untuk prefers-reduced-motion dan peramban tanpa animation-timeline, tampilkan kedua bagian bersusun vertikal biasa.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <section class="bab bab-awal">
        <span class="kecil">BAB 01 / MODE SENYAP</span>
        <h2 class="besar">Ketenangan Sebelum Fajar</h2>
        <p class="ringkas">Gulir ke bawah untuk membuka ruang bunyi alami yang jernih.</p>
      </section>
      <section class="bab bab-baru">
        <div class="isi-baru">
          <svg class="ikon" viewBox="0 0 220 140" aria-hidden="true">
            <rect x="30" y="20" width="160" height="100" rx="50" fill="#18392e"/>
            <circle cx="84" cy="70" r="28" fill="#dce7df"/>
            <circle cx="84" cy="70" r="10" fill="#18392e"/>
            <circle cx="144" cy="70" r="18" fill="#c9a56b"/>
          </svg>
          <span class="kecil-hijau">BAB 02 / AKUSTIK TERBUKA</span>
          <h2 class="besar-hijau">Suara Ruang Tropis</h2>
          <p class="ringkas-hijau">Driver ganda dengan resonansi alami untuk kejernihan vokal.</p>
        </div>
      </section>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #0e1726;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-lingkar;
  scroll-timeline-axis: y;
}
.bab {
  min-height: 100cqh;
  display: grid;
  place-content: center;
  text-align: center;
  padding: 6cqmin;
  box-sizing: border-box;
}
.bab-awal {
  background: radial-gradient(circle at 50% 50%, #1a2a44 0%, #0e1726 70%);
  color: #f4f7fb;
}
.bab-baru {
  background: #f2f5f0;
  color: #112a22;
}
.isi-baru {
  display: grid;
  place-items: center;
  gap: 1.8cqh;
}
.ikon {
  width: clamp(24cqmin, 32cqmin, 42cqmin);
  height: auto;
}
.kecil {
  font-size: clamp(1.8cqmin, 2.2cqmin, 2.8cqmin);
  letter-spacing: 0.18em;
  color: #e2b96f;
  font-weight: 600;
  margin-bottom: 2cqh;
}
.kecil-hijau {
  font-size: clamp(1.8cqmin, 2.2cqmin, 2.8cqmin);
  letter-spacing: 0.18em;
  color: #2f6b55;
  font-weight: 600;
}
.besar,
.besar-hijau {
  margin: 0;
  font-size: clamp(5.2cqmin, 7.8cqmin, 10cqmin);
  line-height: 1.06;
  letter-spacing: -0.03em;
  max-width: 78cqw;
}
.ringkas {
  margin: 2.5cqh auto 0;
  font-size: clamp(2.4cqmin, 3.1cqmin, 3.8cqmin);
  color: #cbd5e4;
  max-width: 58cqw;
  line-height: 1.45;
}
.ringkas-hijau {
  margin: 0 auto;
  font-size: clamp(2.4cqmin, 3.1cqmin, 3.8cqmin);
  color: #2b473e;
  max-width: 58cqw;
  line-height: 1.45;
}
@supports (animation-timeline: scroll()) {
  .ruang {
    height: 280cqh;
    position: relative;
  }
  .tempel {
    position: sticky;
    top: 0;
    height: 100cqh;
    overflow: clip;
  }
  .bab {
    position: absolute;
    inset: 0;
    min-height: 0;
  }
  .bab-baru {
    animation: buka-lingkar linear both;
    animation-timeline: --gulir-lingkar;
    animation-range: 6% 92%;
  }
  .isi-baru {
    animation: dekat-isi linear both;
    animation-timeline: --gulir-lingkar;
    animation-range: 18% 92%;
  }
}
@keyframes buka-lingkar {
  from {
    clip-path: circle(0% at 50% 50%);
  }
  to {
    clip-path: circle(85% at 50% 50%);
  }
}
@keyframes dekat-isi {
  from {
    transform: scale(0.9);
    opacity: 0.3;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}`
  },
  {
    nama: "Tirai Belah Dua",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Ideal untuk menyingkap produk unggulan secara dramatis seperti membuka pintu panggung.",
    butuh: [
      "Render produk atau foto utama berpusat di tengah dengan rasio 16:9 minimal 2000px",
      "Dua kata judul pendek yang terbelah rapi di panel kiri dan panel kanan",
      "Palet kontras antara tirai luar gelap dan panggung produk terang di baliknya",
      "Fallback menyembunyikan tirai penutup bila CSS scroll-driven animation tidak didukung"
    ],
    prompt: "Buat efek scroll layar terbelah dua ke kiri dan kanan untuk menyingkap panggung produk. Gunakan lintasan 280vh dengan wadah sticky 100vh. Lapisan dasar berisi tampilan produk dengan skala awal 0.88 dan opasitas 0.45 yang tumbuh ke skala 1 dan opasitas 1 sepanjang scroll 15% hingga 90%. Di atasnya pasang dua panel pintu masing-masing selebar 50% berlatar arang gelap dengan tipografi besar terbagi kiri dan kanan di garis tengah. Saat scroll 0% hingga 88%, geser panel kiri translateX(-100%) dan panel kanan translateX(100%) secara linear. Gunakan aset produk 2000px berpusat tengah. Di HP perkecil huruf pintu agar pas. Untuk prefers-reduced-motion atau tanpa dukungan animation-timeline, langsung tampilkan panggung produk tanpa pintu.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <div class="inti">
        <span class="tanda">SERI MONOLIT 01</span>
        <svg class="produk" viewBox="0 0 360 210" aria-hidden="true">
          <rect x="28" y="28" width="304" height="154" rx="18" fill="#231f1b"/>
          <circle cx="136" cy="105" r="58" fill="#d7cbb9"/>
          <circle cx="136" cy="105" r="46" fill="#2d2823"/>
          <circle cx="136" cy="105" r="14" fill="#c98b55"/>
          <rect x="234" y="56" width="64" height="10" rx="5" fill="#d7cbb9"/>
          <circle cx="282" cy="144" r="16" fill="#c98b55"/>
          <path d="M282 144 L214 78" stroke="#efe8dc" stroke-width="5" stroke-linecap="round"/>
        </svg>
        <h2 class="judul-inti">Presisi Analog Modern</h2>
        <p class="uraian">Rangka aluminium padat dengan peredam getaran mikro.</p>
      </div>
      <div class="pintu pintu-kiri" aria-hidden="true">
        <span class="kata">BUKA</span>
      </div>
      <div class="pintu pintu-kanan" aria-hidden="true">
        <span class="kata">SUARA</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #efe8dc;
  color: #1f1a16;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-belah;
  scroll-timeline-axis: y;
}
.tempel {
  min-height: 100cqh;
  position: relative;
  display: grid;
  place-items: center;
  overflow: clip;
}
.inti {
  display: grid;
  place-items: center;
  text-align: center;
  gap: 1.8cqh;
  padding: 5cqmin;
}
.tanda {
  font-size: clamp(1.8cqmin, 2.2cqmin, 2.8cqmin);
  letter-spacing: 0.18em;
  color: #7c4d28;
  font-weight: 700;
}
.produk {
  width: clamp(36cqmin, 52cqmin, 66cqmin);
  height: auto;
}
.judul-inti {
  margin: 0;
  font-size: clamp(4.8cqmin, 7cqmin, 9cqmin);
  letter-spacing: -0.03em;
  line-height: 1.05;
}
.uraian {
  margin: 0;
  font-size: clamp(2.4cqmin, 3cqmin, 3.8cqmin);
  color: #463c34;
  max-width: 56cqw;
}
.pintu {
  display: none;
}
@supports (animation-timeline: scroll()) {
  .ruang {
    height: 280cqh;
    position: relative;
  }
  .tempel {
    position: sticky;
    top: 0;
    height: 100cqh;
    min-height: 0;
  }
  .inti {
    animation: tampil-inti linear both;
    animation-timeline: --gulir-belah;
    animation-range: 15% 90%;
  }
  .pintu {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    background: #141416;
    color: #f5f5f7;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    padding: 0 3.2cqw;
    z-index: 3;
  }
  .pintu-kiri {
    left: 0;
    justify-content: flex-end;
    border-right: 0.25cqmin solid #2f2f36;
    animation: geser-kiri linear both;
    animation-timeline: --gulir-belah;
    animation-range: 0% 88%;
  }
  .pintu-kanan {
    right: 0;
    justify-content: flex-start;
    border-left: 0.25cqmin solid #2f2f36;
    animation: geser-kanan linear both;
    animation-timeline: --gulir-belah;
    animation-range: 0% 88%;
  }
  .kata {
    font-size: clamp(5.5cqmin, 9cqmin, 12cqmin);
    font-weight: 800;
    letter-spacing: 0.08em;
  }
}
@keyframes geser-kiri {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100%);
  }
}
@keyframes geser-kanan {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
}
@keyframes tampil-inti {
  from {
    transform: scale(0.88);
    opacity: 0.35;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}`
  },
  {
    nama: "Fokus Tajam Saat Naik",
    kategori: "Scroll reveal",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Bagus untuk galeri editorial atau fitur kamera agar setiap visual terasa masuk fokus seperti lensa.",
    butuh: [
      "Seri foto tajam 1600x1000px format WebP dengan detail tekstur yang jelas saat fokus",
      "Jarak antar kartu cukup lega agar setiap gambar sempat menyelesaikan transisi blur",
      "Batasi radius blur maksimal 12px sampai 16px agar tetap ringan di GPU ponsel",
      "Cadangan tampilan tajam tanpa blur bagi peramban tanpa animation-timeline: view()"
    ],
    prompt: "Buat galeri scroll reveal dengan kartu gambar yang menjadi tajam dari kondisi blur sambil naik masuk ke layar. Susun tajuk pembuka di atas diikuti dua hingga tiga kartu visual berukuran lebar penuh dengan ruang bernapas lega. Pasang animation-timeline: view() dengan animation-range entry 5% cover 48% pada tiap kartu, menganimasikan filter dari blur(14px) ke blur(0px), transform dari translateY(10vh) scale(0.95) ke translateY(0) scale(1), dan opacity 0.35 ke 1 dengan timing linear. Siapkan foto WebP 1600px. Di perangkat seluler kurangi radius blur menjadi 8px agar halus. Bila prefers-reduced-motion aktif atau view() tidak didukung, tampilkan seluruh gambar tajam pada posisi akhir.",
    html: `<div class="layar">
  <header class="pembuka">
    <span class="label">SISTEM OPTIK L-2</span>
    <h2 class="judul">Detail Muncul Dalam Fokus</h2>
    <p class="pengantar">Gulir perlahan untuk melihat setiap bingkai mengunci ketajaman.</p>
  </header>
  <div class="daftar">
    <article class="kartu">
      <svg class="visual" viewBox="0 0 640 340" aria-hidden="true">
        <defs>
          <linearGradient id="optik1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f2942"/>
            <stop offset="55%" stop-color="#1d5b8c"/>
            <stop offset="100%" stop-color="#69b7d6"/>
          </linearGradient>
        </defs>
        <rect width="640" height="340" fill="url(#optik1)"/>
        <circle cx="320" cy="170" r="108" fill="none" stroke="#d9f2ff" stroke-width="2" opacity="0.45"/>
        <circle cx="320" cy="170" r="76" fill="#0d2238" stroke="#9adcf5" stroke-width="6"/>
        <circle cx="320" cy="170" r="42" fill="#2172a8"/>
        <circle cx="304" cy="154" r="13" fill="#eaf8ff" opacity="0.85"/>
      </svg>
      <div class="info">
        <h3 class="nama-kartu">Lensa Kaca Asferis</h3>
        <p class="ket-kartu">Tujuh elemen berlapis anti-pantul menjaga tepi gambar tetap jernih.</p>
      </div>
    </article>
    <article class="kartu">
      <svg class="visual" viewBox="0 0 640 340" aria-hidden="true">
        <defs>
          <linearGradient id="optik2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="#1c2733"/>
            <stop offset="55%" stop-color="#35556e"/>
            <stop offset="100%" stop-color="#c9a87c"/>
          </linearGradient>
        </defs>
        <rect width="640" height="340" fill="url(#optik2)"/>
        <path d="M0 245 Q170 155 340 210 T640 165 L640 340 L0 340 Z" fill="#131c24"/>
        <circle cx="468" cy="108" r="38" fill="#f7dec0"/>
        <rect x="96" y="190" width="142" height="90" rx="6" fill="#263746"/>
        <rect x="118" y="210" width="98" height="44" fill="#f0c893"/>
      </svg>
      <div class="info">
        <h3 class="nama-kartu">Rentang Dinamis Senja</h3>
        <p class="ket-kartu">Menyeimbangkan sorotan langit hangat dan bayangan arsitektur.</p>
      </div>
    </article>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f8f9fb;
  color: #131720;
  font-family: system-ui, sans-serif;
  padding: 0 7cqw 14cqh;
  box-sizing: border-box;
}
.pembuka {
  min-height: 52cqh;
  display: grid;
  align-content: center;
  gap: 1.6cqh;
  padding: 6cqh 0 4cqh;
}
.label {
  font-size: clamp(1.7cqmin, 2.1cqmin, 2.7cqmin);
  letter-spacing: 0.16em;
  color: #1d5b8c;
  font-weight: 700;
}
.judul {
  margin: 0;
  font-size: clamp(5cqmin, 7.2cqmin, 9.2cqmin);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.pengantar {
  margin: 0;
  font-size: clamp(2.4cqmin, 3cqmin, 3.8cqmin);
  color: #465063;
  max-width: 60cqw;
}
.daftar {
  display: grid;
  gap: 8cqh;
}
.kartu {
  background: #ffffff;
  border-radius: 3.2cqmin;
  overflow: clip;
  border: 0.25cqmin solid #e3e8f0;
  box-shadow: 0 2cqh 5cqmin rgba(19, 23, 32, 0.08);
}
.visual {
  width: 100%;
  height: auto;
  display: block;
}
.info {
  padding: 3.6cqmin 4.4cqmin;
}
.nama-kartu {
  margin: 0 0 1cqh;
  font-size: clamp(3.2cqmin, 4.2cqmin, 5.2cqmin);
  letter-spacing: -0.02em;
}
.ket-kartu {
  margin: 0;
  font-size: clamp(2.2cqmin, 2.8cqmin, 3.5cqmin);
  color: #4a5568;
  line-height: 1.45;
}
@supports (animation-timeline: view()) {
  .kartu {
    animation: fokus-naik linear both;
    animation-timeline: view();
    animation-range: entry 4% cover 46%;
  }
}
@keyframes fokus-naik {
  from {
    opacity: 0.3;
    filter: blur(2.2cqmin);
    transform: translateY(10cqh) scale(0.94);
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: translateY(0) scale(1);
  }
}`
  },
  {
    nama: "Kisi Bento Berurutan",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Efektif untuk merangkum 4 sampai 6 spesifikasi utama produk dalam satu tata letak asimetris.",
    butuh: [
      "4 hingga 6 metrik atau keunggulan ringkas dengan angka utama yang kuat",
      "Ikon vektor ringan atau grafik mini SVG berlatar transparan untuk tiap ubin",
      "Susunan CSS Grid 3 kolom di desktop yang berubah menjadi 1 atau 2 kolom di ponsel",
      "Dukungan scroll-timeline-name atau cadangan IntersectionObserver untuk jeda berurutan"
    ],
    prompt: "Buat bagian bento grid berisi lima kartu asimetris yang masuk berurutan saat digulir. Gunakan wadah gulir dengan scroll-timeline-name dan tajuk pembuka setinggi 40vh di atas grid 3 kolom. Tiap ubin memiliki rentang animation-range bertingkat: ubin 1 pada 2% hingga 30%, ubin 2 pada 14% hingga 42%, ubin 3 pada 26% hingga 56%, ubin 4 pada 38% hingga 68%, dan ubin 5 pada 50% hingga 82%. Animasikan opacity 0 ke 1 serta transform translateY(9vh) scale(0.93) ke posisi akhir secara linear. Isi tiap kartu dengan angka spesifikasi dan grafik SVG ringan. Di HP ubah grid menjadi 1 kolom dengan jarak lebih rapat. Nonaktifkan gerak bila prefers-reduced-motion aktif dan tampilkan seluruh kartu utuh jika animation-timeline tidak didukung.",
    html: `<div class="layar">
  <header class="pembuka">
    <span class="label">RINGKASAN PERFORMA</span>
    <h2 class="judul">Daya Dalam Setiap Lapisan</h2>
  </header>
  <div class="kisi">
    <article class="ubin u1 gelap">
      <span class="tag-terang">DAYA TAHAN</span>
      <strong class="angka">28 Jam</strong>
      <p class="isi-terang">Pemakaian aktif seharian dengan pengisian cepat magnetik.</p>
    </article>
    <article class="ubin u2 biru">
      <span class="tag">AKUSTIK</span>
      <svg class="gelombang" viewBox="0 0 180 48" aria-hidden="true">
        <rect x="8" y="18" width="10" height="12" rx="5" fill="#1d4ed8"/>
        <rect x="28" y="10" width="10" height="28" rx="5" fill="#1d4ed8"/>
        <rect x="48" y="4" width="10" height="40" rx="5" fill="#1d4ed8"/>
        <rect x="68" y="14" width="10" height="20" rx="5" fill="#1d4ed8"/>
        <rect x="88" y="6" width="10" height="36" rx="5" fill="#1d4ed8"/>
        <rect x="108" y="12" width="10" height="24" rx="5" fill="#1d4ed8"/>
        <rect x="128" y="16" width="10" height="16" rx="5" fill="#1d4ed8"/>
        <rect x="148" y="9" width="10" height="30" rx="5" fill="#1d4ed8"/>
      </svg>
      <strong class="subjudul">Peredam Adaptif</strong>
    </article>
    <article class="ubin u3 krem">
      <span class="tag">BOBOT RINGAN</span>
      <strong class="angka-kecil">184 g</strong>
      <p class="isi">Rangka magnesium tempa yang seimbang di genggaman.</p>
    </article>
    <article class="ubin u4 putih">
      <span class="tag">PROSESOR INTI</span>
      <strong class="subjudul">Arsitektur 3nm</strong>
      <p class="isi">Efisiensi daya tinggi tanpa panas berlebih saat beban penuh.</p>
    </article>
    <article class="ubin u5 putih-lebar">
      <div class="baris">
        <div>
          <span class="tag">KETAHANAN CUACA</span>
          <strong class="subjudul">Segel Presisi IP68</strong>
          <p class="isi">Terlindungi dari debu halus dan hujan tropis setiap hari.</p>
        </div>
        <svg class="cincin" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="30" fill="none" stroke="#d8e0ec" stroke-width="8"/>
          <circle cx="40" cy="40" r="30" fill="none" stroke="#121826" stroke-width="8" stroke-dasharray="152 188" stroke-linecap="round"/>
        </svg>
      </div>
    </article>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f3f5f8;
  color: #121826;
  font-family: system-ui, sans-serif;
  padding: 0 5cqw 16cqh;
  box-sizing: border-box;
  scroll-timeline-name: --gulir-bento;
  scroll-timeline-axis: y;
}
.pembuka {
  min-height: 44cqh;
  display: grid;
  align-content: center;
  gap: 1.4cqh;
}
.label {
  font-size: clamp(1.7cqmin, 2.1cqmin, 2.6cqmin);
  letter-spacing: 0.16em;
  color: #1d4ed8;
  font-weight: 700;
}
.judul {
  margin: 0;
  font-size: clamp(5cqmin, 7.2cqmin, 9cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.6cqmin;
  min-height: 145cqh;
  align-content: start;
}
.ubin {
  border-radius: 3cqmin;
  padding: 3.6cqmin;
  display: grid;
  align-content: space-between;
  gap: 1.6cqh;
  box-sizing: border-box;
}
.gelap {
  background: #121826;
  color: #f4f7fb;
  grid-column: span 2;
}
.biru {
  background: #e3edfb;
  color: #10254a;
}
.krem {
  background: #f4eadc;
  color: #2c2015;
}
.putih {
  background: #ffffff;
  color: #121826;
  border: 0.2cqmin solid #dde3ec;
}
.putih-lebar {
  background: #ffffff;
  color: #121826;
  border: 0.2cqmin solid #dde3ec;
  grid-column: span 3;
}
.baris {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4cqw;
}
.tag,
.tag-terang {
  font-size: clamp(1.6cqmin, 1.9cqmin, 2.4cqmin);
  letter-spacing: 0.14em;
  font-weight: 700;
}
.tag {
  color: #4b5870;
}
.tag-terang {
  color: #93b4f5;
}
.angka {
  font-size: clamp(6cqmin, 9cqmin, 12cqmin);
  line-height: 1;
  letter-spacing: -0.04em;
}
.angka-kecil {
  font-size: clamp(5cqmin, 7cqmin, 9cqmin);
  line-height: 1;
  letter-spacing: -0.03em;
}
.subjudul {
  display: block;
  font-size: clamp(3cqmin, 4.2cqmin, 5.2cqmin);
  line-height: 1.15;
  margin-top: 0.8cqh;
}
.isi,
.isi-terang {
  margin: 0.8cqh 0 0;
  font-size: clamp(2.1cqmin, 2.6cqmin, 3.2cqmin);
  line-height: 1.4;
}
.isi {
  color: #465063;
}
.isi-terang {
  color: #cbd6e8;
}
.gelombang {
  width: 100%;
  height: auto;
}
.cincin {
  width: clamp(12cqmin, 16cqmin, 20cqmin);
  height: auto;
  flex-shrink: 0;
}
@supports (animation-timeline: scroll()) {
  .u1 {
    animation: naik-ubin linear both;
    animation-timeline: --gulir-bento;
    animation-range: 2% 28%;
  }
  .u2 {
    animation: naik-ubin linear both;
    animation-timeline: --gulir-bento;
    animation-range: 14% 40%;
  }
  .u3 {
    animation: naik-ubin linear both;
    animation-timeline: --gulir-bento;
    animation-range: 28% 56%;
  }
  .u4 {
    animation: naik-ubin linear both;
    animation-timeline: --gulir-bento;
    animation-range: 40% 68%;
  }
  .u5 {
    animation: naik-ubin linear both;
    animation-timeline: --gulir-bento;
    animation-range: 54% 86%;
  }
}
@keyframes naik-ubin {
  from {
    opacity: 0;
    transform: translateY(9cqh) scale(0.93);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}`
  },
  {
    nama: "Transisi Latar Antar Bab",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai pada halaman cerita merek atau lini warna produk agar suasana berubah halus antar bab.",
    butuh: [
      "Tiga palet warna terkurasi lengkap dengan pasangan warna teks berasio kontras minimal 4.5:1",
      "Ikon atau ilustrasi vektor yang memakai currentColor agar ikut menyesuaikan warna tinta",
      "Tinggi tiap bab seragam sekitar 100vh supaya pergantian warna selaras dengan posisi baca",
      "Cadangan warna latar statis per bab bila animation-timeline tidak didukung peramban"
    ],
    prompt: "Buat halaman tiga bab setinggi masing-masing 100vh dengan warna latar dan warna teks yang bertransisi halus mengikuti scroll. Pasang scroll-timeline-name pada wadah gulir dan animasikan background-color serta color pada kontainer utama: 0% hingga 22% krem hangat #f5efe6 bertinta #1d1a16, 42% hingga 60% hijau hutan #1c352d bertinta #edf4ef, lalu 80% hingga 100% biru malam #121629 bertinta #eef1fa dengan timing linear. Gunakan ilustrasi SVG berdasar currentColor pada tiap bab agar selalu terbaca. Di HP pertahankan padding lega dan tipografi clamp. Untuk prefers-reduced-motion dan peramban tanpa animation-timeline, beri tiap bab warna latar dan warna teks masing-masing secara statis.",
    html: `<div class="layar">
  <div class="isi">
    <section class="bab bab1">
      <svg class="lambang" viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="34" fill="none" stroke="currentColor" stroke-width="3"/>
        <circle cx="48" cy="48" r="14" fill="currentColor"/>
      </svg>
      <span class="nomor">01 / PAGI DI STUDIO</span>
      <h2 class="judul">Cahaya Hangat Awal Hari</h2>
      <p class="teks">Permukaan pasir alami memberi nuansa tenang saat ide pertama mulai dirangkai.</p>
    </section>
    <section class="bab bab2">
      <svg class="lambang" viewBox="0 0 96 96" aria-hidden="true">
        <rect x="18" y="18" width="60" height="60" rx="16" fill="none" stroke="currentColor" stroke-width="3"/>
        <path d="M30 58 Q48 26 66 58 Z" fill="currentColor"/>
      </svg>
      <span class="nomor">02 / SERAT ALAMI</span>
      <h2 class="judul">Material Berkelanjutan</h2>
      <p class="teks">Hijau hutan menandai bahan daur ulang yang kuat sekaligus ramah di sentuhan.</p>
    </section>
    <section class="bab bab3">
      <svg class="lambang" viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="34" fill="none" stroke="currentColor" stroke-width="3"/>
        <path d="M54 24 A24 24 0 1 0 72 60 A18 18 0 1 1 54 24 Z" fill="currentColor"/>
      </svg>
      <span class="nomor">03 / SENYAP MALAM</span>
      <h2 class="judul">Fokus Tanpa Gangguan</h2>
      <p class="teks">Palet biru malam menjaga kenyamanan mata saat bekerja hingga larut.</p>
    </section>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-warna;
  scroll-timeline-axis: y;
}
.bab {
  min-height: 100cqh;
  display: grid;
  place-content: center;
  justify-items: center;
  text-align: center;
  padding: 6cqmin;
  gap: 2cqh;
  box-sizing: border-box;
}
.bab1 {
  background: #f5efe6;
  color: #1d1a16;
}
.bab2 {
  background: #1c352d;
  color: #edf4ef;
}
.bab3 {
  background: #121629;
  color: #eef1fa;
}
.lambang {
  width: clamp(12cqmin, 16cqmin, 20cqmin);
  height: auto;
}
.nomor {
  font-size: clamp(1.8cqmin, 2.2cqmin, 2.8cqmin);
  letter-spacing: 0.18em;
  font-weight: 700;
  opacity: 0.8;
}
.judul {
  margin: 0;
  font-size: clamp(5cqmin, 7.6cqmin, 9.8cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
  max-width: 78cqw;
}
.teks {
  margin: 0;
  font-size: clamp(2.4cqmin, 3.1cqmin, 3.9cqmin);
  max-width: 58cqw;
  line-height: 1.5;
  opacity: 0.88;
}
@supports (animation-timeline: scroll()) {
  .isi {
    animation: ubah-tema linear both;
    animation-timeline: --gulir-warna;
  }
  .bab1,
  .bab2,
  .bab3 {
    background: transparent;
    color: inherit;
  }
}
@keyframes ubah-tema {
  0%,
  22% {
    background-color: #f5efe6;
    color: #1d1a16;
  }
  42%,
  60% {
    background-color: #1c352d;
    color: #edf4ef;
  }
  80%,
  100% {
    background-color: #121629;
    color: #eef1fa;
  }
}`
  },
  {
    nama: "Jejak Garis SVG Gulir",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Tepat untuk alur proses, lini masa proyek, atau jalur manufaktur yang mengikuti bacaan pengguna.",
    butuh: [
      "Kurva SVG bersih dengan atribut pathLength='100' agar panjang goresan mudah dihitung",
      "Jalur panduan samar di bawah garis utama supaya komposisi tetap terbaca di awal",
      "3 sampai 4 titik tahapan singkat beserta judul maksimal 3 kata per tahap",
      "Cadangan menampilkan garis penuh dan semua tahapan aktif bila scroll-timeline tidak didukung"
    ],
    prompt: "Buat visualisasi alur kerja dengan garis SVG yang tergambar mengikuti scroll di dalam panggung sticky 100vh berlintasan 300vh. Siapkan satu jalur panduan samar dan satu jalur aktif beratribut pathLength 100 dengan stroke-dasharray 100. Animasikan stroke-dashoffset dari 100 ke 0 sepanjang scroll 0% hingga 94% secara linear. Sediakan tiga kartu tahapan di samping kurva yang menyala bergantian (opacity 0.35 ke 1 dan skala 0.95 ke 1) pada rentang 5%-32%, 36%-64%, dan 68%-94%. Gunakan vektor SVG bersih tanpa gambar luar. Di HP susun garis tipis di samping kiri kartu secara vertikal. Bila prefers-reduced-motion aktif atau animation-timeline tidak didukung, tampilkan garis tergambar penuh dan ketiga tahapan langsung terbaca.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <header class="atas">
        <span class="label">ALUR KALIBRASI</span>
        <h2 class="judul">Dari Sketsa Ke Presisi</h2>
      </header>
      <div class="peta">
        <svg class="jalur" viewBox="0 0 260 320" aria-hidden="true">
          <path class="rel" d="M40 24 C190 24, 190 120, 120 160 C48 200, 52 290, 215 296" pathLength="100"/>
          <path class="gores" d="M40 24 C190 24, 190 120, 120 160 C48 200, 52 290, 215 296" pathLength="100"/>
          <circle cx="40" cy="24" r="9" fill="#d97706"/>
          <circle cx="120" cy="160" r="9" fill="#d97706"/>
          <circle cx="215" cy="296" r="9" fill="#d97706"/>
        </svg>
        <ol class="tahap">
          <li class="langkah l1">
            <span class="no">01</span>
            <div>
              <strong class="nama">Riset Bahan</strong>
              <p class="ket">Uji kepadatan dan pantulan cahaya alami.</p>
            </div>
          </li>
          <li class="langkah l2">
            <span class="no">02</span>
            <div>
              <strong class="nama">Prototipe Mikro</strong>
              <p class="ket">Pemotongan presisi toleransi sepersepuluh milimeter.</p>
            </div>
          </li>
          <li class="langkah l3">
            <span class="no">03</span>
            <div>
              <strong class="nama">Uji Akhir</strong>
              <p class="ket">Kalibrasi warna dan ketahanan sebelum rilis.</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #faf8f4;
  color: #171a21;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-garis;
  scroll-timeline-axis: y;
}
.ruang {
  height: 300cqh;
  position: relative;
}
.tempel {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 5cqh 6cqw;
  gap: 3cqh;
  box-sizing: border-box;
}
.label {
  display: block;
  font-size: clamp(1.7cqmin, 2cqmin, 2.6cqmin);
  letter-spacing: 0.16em;
  color: #1d4ed8;
  font-weight: 700;
  margin-bottom: 1cqh;
}
.judul {
  margin: 0;
  font-size: clamp(4.6cqmin, 6.6cqmin, 8.6cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.peta {
  display: grid;
  grid-template-columns: 38% 1fr;
  align-items: center;
  gap: 4cqw;
  min-height: 0;
}
.jalur {
  width: 100%;
  max-height: 68cqh;
  overflow: visible;
}
.rel {
  fill: none;
  stroke: #d7dce6;
  stroke-width: 7;
  stroke-linecap: round;
}
.gores {
  fill: none;
  stroke: #1d4ed8;
  stroke-width: 7;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 0;
}
.tahap {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2.6cqh;
}
.langkah {
  display: flex;
  align-items: flex-start;
  gap: 2.4cqw;
  background: #ffffff;
  border: 0.25cqmin solid #e3e6ee;
  border-radius: 2.4cqmin;
  padding: 2.6cqmin 3cqmin;
}
.no {
  font-size: clamp(2.2cqmin, 2.8cqmin, 3.4cqmin);
  font-weight: 800;
  color: #b45309;
  line-height: 1.2;
}
.nama {
  display: block;
  font-size: clamp(2.8cqmin, 3.6cqmin, 4.4cqmin);
  margin-bottom: 0.6cqh;
}
.ket {
  margin: 0;
  font-size: clamp(2cqmin, 2.5cqmin, 3.1cqmin);
  color: #465063;
  line-height: 1.4;
}
@supports (animation-timeline: scroll()) {
  .gores {
    animation: gambar-garis linear both;
    animation-timeline: --gulir-garis;
    animation-range: 0% 94%;
  }
  .l1 {
    animation: nyala-langkah linear both;
    animation-timeline: --gulir-garis;
    animation-range: 0% 30%;
  }
  .l2 {
    animation: nyala-langkah linear both;
    animation-timeline: --gulir-garis;
    animation-range: 32% 62%;
  }
  .l3 {
    animation: nyala-langkah linear both;
    animation-timeline: --gulir-garis;
    animation-range: 64% 94%;
  }
}
@keyframes gambar-garis {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes nyala-langkah {
  from {
    opacity: 0.35;
    transform: translateX(3cqw) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}`
  },
  {
    nama: "Mozaik Menyatu Jadi Utuh",
    kategori: "Scroll reveal",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Menarik untuk kampanye kolaborasi, ekosistem produk, atau karya seni yang tersusun dari banyak bagian.",
    butuh: [
      "Satu foto persegi 1600x1600px dengan komposisi geometris kuat agar kepingan mudah dikenali",
      "9 lapisan kepingan ber-clip-path 3x3 yang memakai sumber gambar sama tanpa pemotongan manual",
      "Ruang kosong di sekitar kanvas agar kepingan yang menyebar tidak terpotong tepi layar",
      "Cadangan menampilkan gambar utuh langsung jika CSS scroll-driven animation belum didukung"
    ],
    prompt: "Buat animasi scroll kepingan mozaik 3x3 yang menyatu menjadi satu gambar utuh. Gunakan lintasan 290vh dengan panggung sticky 100vh berlatar gelap. Letakkan kanvas persegi di tengah berisi 9 kepingan identik yang masing-masing dipotong clip-path inset menjadi petak 3x3. Pada progres scroll 0%, sebar tiap kepingan keluar dengan arah translate berbeda antara 14% hingga 26%, rotasi -14deg sampai 14deg, skala 0.82, dan opacity 0.65. Animasikan seluruh kepingan menuju translate 0, rotasi 0deg, skala 1, dan opacity 1 secara linear pada rentang 4% hingga 88%. Gunakan satu gambar WebP 1600x1600px. Di HP kecilkan jangkauan sebaran menjadi setengahnya. Hormati prefers-reduced-motion dan tampilkan gambar menyatu utuh bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <header class="atas">
        <span class="label">EKOSISTEM TERPADU</span>
        <h2 class="judul">Sembilan Bagian, Satu Karya</h2>
      </header>
      <div class="kanvas" role="img" aria-label="Komposisi matahari terbenam di atas pegunungan geometris">
        <div class="keping k1"></div>
        <div class="keping k2"></div>
        <div class="keping k3"></div>
        <div class="keping k4"></div>
        <div class="keping k5"></div>
        <div class="keping k6"></div>
        <div class="keping k7"></div>
        <div class="keping k8"></div>
        <div class="keping k9"></div>
      </div>
      <p class="bawah">Setiap modul dirancang presisi untuk menyatu tanpa celah.</p>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #121316;
  color: #f3f1ec;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-mozaik;
  scroll-timeline-axis: y;
}
.ruang {
  height: 290cqh;
  position: relative;
}
.tempel {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  grid-template-rows: auto 1fr auto;
  place-items: center;
  padding: 5cqh 6cqw;
  gap: 2.5cqh;
  box-sizing: border-box;
  text-align: center;
}
.label {
  display: block;
  font-size: clamp(1.7cqmin, 2cqmin, 2.5cqmin);
  letter-spacing: 0.18em;
  color: #e8a567;
  font-weight: 700;
  margin-bottom: 1cqh;
}
.judul {
  margin: 0;
  font-size: clamp(4.4cqmin, 6.4cqmin, 8.2cqmin);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.kanvas {
  position: relative;
  width: clamp(36cqmin, 52cqmin, 58cqmin);
  height: clamp(36cqmin, 52cqmin, 58cqmin);
}
.keping {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 66% 32%, #fff1cc 0 13%, #f09d58 13.5% 24%, transparent 24.5%),
    linear-gradient(155deg, transparent 54%, #1d3a3a 54.4% 100%),
    linear-gradient(205deg, transparent 56%, #2f5c57 56.4% 100%),
    linear-gradient(180deg, #273752 0%, #99554d 54%, #e5a36a 72%, #182b2e 72.4%);
  border-radius: 2.4cqmin;
}
.k1 { clip-path: inset(0% 66.6% 66.6% 0%); }
.k2 { clip-path: inset(0% 33.3% 66.6% 33.3%); }
.k3 { clip-path: inset(0% 0% 66.6% 66.6%); }
.k4 { clip-path: inset(33.3% 66.6% 33.3% 0%); }
.k5 { clip-path: inset(33.3% 33.3% 33.3% 33.3%); }
.k6 { clip-path: inset(33.3% 0% 33.3% 66.6%); }
.k7 { clip-path: inset(66.6% 66.6% 0% 0%); }
.k8 { clip-path: inset(66.6% 33.3% 0% 33.3%); }
.k9 { clip-path: inset(66.6% 0% 0% 66.6%); }
.bawah {
  margin: 0;
  font-size: clamp(2.2cqmin, 2.8cqmin, 3.4cqmin);
  color: #c8c4bc;
  max-width: 58cqw;
}
@supports (animation-timeline: scroll()) {
  .keping {
    animation: rakit linear both;
    animation-timeline: --gulir-mozaik;
    animation-range: 4% 88%;
  }
  .k1 { --tx: -20%; --ty: -20%; --rot: -12deg; }
  .k2 { --tx: 0%; --ty: -24%; --rot: 7deg; }
  .k3 { --tx: 20%; --ty: -20%; --rot: 13deg; }
  .k4 { --tx: -24%; --ty: 0%; --rot: -8deg; }
  .k5 { --tx: 0%; --ty: 0%; --rot: 10deg; }
  .k6 { --tx: 24%; --ty: 0%; --rot: 9deg; }
  .k7 { --tx: -20%; --ty: 20%; --rot: 11deg; }
  .k8 { --tx: 0%; --ty: 24%; --rot: -7deg; }
  .k9 { --tx: 20%; --ty: 20%; --rot: -12deg; }
}
@keyframes rakit {
  from {
    transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.82);
    opacity: 0.62;
  }
  to {
    transform: translate(0, 0) rotate(0deg) scale(1);
    opacity: 1;
  }
}`
  },
  {
    nama: "Tirai Garis Menyingkap Foto",
    kategori: "Scroll reveal",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk pameran foto arsitektur, mode, atau interior dengan ritme bukaan yang elegan.",
    butuh: [
      "Foto editorial berorientasi lanskap 2200x1400px dengan komposisi kuat di seluruh bidang",
      "6 sampai 10 bilah tirai vertikal berwarna senada tema halaman sebagai penutup awal",
      "Judul pembuka di atas tirai yang memudar sebelum keterangan foto di bawah muncul",
      "Cadangan menyembunyikan bilah tirai bila animation-timeline tidak didukung"
    ],
    prompt: "Buat efek scroll tirai vertikal bergaris yang menyingkap foto secara bertahap. Gunakan lintasan 280vh dengan panggung sticky 100vh. Di lapisan bawah tempatkan foto lanskap yang menyusut lembut dari skala 1.08 ke 1 sepanjang scroll 0% hingga 90%, dengan keterangan foto muncul pada 65% hingga 96%. Di atasnya susun 8 bilah vertikal selebar sama menggunakan CSS Grid; animasikan scaleX(1) ke scaleX(0) dengan transform-origin kiri secara linear memakai rentang scroll bertingkat dari 0%-58% pada bilah pertama hingga 32%-90% pada bilah terakhir. Pudarkan judul pembuka di 0%-35%. Siapkan foto WebP 2200px. Di HP kurangi menjadi 6 bilah agar tidak terlalu tipis. Untuk prefers-reduced-motion atau tanpa animation-timeline, sembunyikan tirai dan tampilkan foto penuh.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <div class="foto">
        <svg class="pemandangan" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="senja9" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#19243b"/>
              <stop offset="55%" stop-color="#3c4c70"/>
              <stop offset="100%" stop-color="#9e7463"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#senja9)"/>
          <circle cx="600" cy="128" r="36" fill="#f7ead2"/>
          <path d="M0 320 Q180 250 380 305 T800 275 L800 500 L0 500 Z" fill="#212d42"/>
          <path d="M0 385 Q240 335 480 375 T800 355 L800 500 L0 500 Z" fill="#131b29"/>
          <rect x="210" y="295" width="180" height="108" fill="#18202c"/>
          <rect x="234" y="320" width="52" height="56" fill="#f4c587"/>
          <rect x="302" y="320" width="64" height="56" fill="#e6a765"/>
        </svg>
        <div class="ket-foto">
          <span class="sub-foto">KOLEKSI PESISIR</span>
          <h2 class="judul-foto">Paviliun Cahaya Senja</h2>
        </div>
      </div>
      <div class="tirai" aria-hidden="true">
        <span class="bilah b1"></span>
        <span class="bilah b2"></span>
        <span class="bilah b3"></span>
        <span class="bilah b4"></span>
        <span class="bilah b5"></span>
        <span class="bilah b6"></span>
        <span class="bilah b7"></span>
        <span class="bilah b8"></span>
      </div>
      <div class="sampul">
        <span class="label">GALERI VISUAL</span>
        <h2 class="judul-awal">Singkap Cahaya Di Balik Tirai</h2>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #ebe6dd;
  color: #191919;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-tirai;
  scroll-timeline-axis: y;
}
.tempel {
  min-height: 100cqh;
  position: relative;
  overflow: clip;
}
.foto {
  position: absolute;
  inset: 0;
}
.pemandangan {
  width: 100%;
  height: 100%;
  display: block;
}
.ket-foto {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 7cqh 6cqw 5cqh;
  background: linear-gradient(to top, rgba(16, 22, 34, 0.88), rgba(16, 22, 34, 0));
  color: #f6f4ef;
}
.sub-foto {
  display: block;
  font-size: clamp(1.7cqmin, 2cqmin, 2.6cqmin);
  letter-spacing: 0.16em;
  color: #f2c58d;
  font-weight: 700;
  margin-bottom: 1cqh;
}
.judul-foto {
  margin: 0;
  font-size: clamp(4.6cqmin, 6.8cqmin, 8.8cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.tirai,
.sampul {
  display: none;
}
@supports (animation-timeline: scroll()) {
  .ruang {
    height: 280cqh;
    position: relative;
  }
  .tempel {
    position: sticky;
    top: 0;
    height: 100cqh;
    min-height: 0;
  }
  .pemandangan {
    animation: tenang-foto linear both;
    animation-timeline: --gulir-tirai;
    animation-range: 0% 90%;
  }
  .ket-foto {
    animation: muncul-ket linear both;
    animation-timeline: --gulir-tirai;
    animation-range: 64% 96%;
  }
  .tirai {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    z-index: 2;
  }
  .bilah {
    background: linear-gradient(90deg, #ede8df 0%, #ded7ca 100%);
    transform-origin: left center;
    animation: lipat-bilah linear both;
    animation-timeline: --gulir-tirai;
  }
  .b1 { animation-range: 0% 54%; }
  .b2 { animation-range: 5% 60%; }
  .b3 { animation-range: 10% 65%; }
  .b4 { animation-range: 15% 70%; }
  .b5 { animation-range: 20% 75%; }
  .b6 { animation-range: 25% 80%; }
  .b7 { animation-range: 30% 85%; }
  .b8 { animation-range: 35% 92%; }
  .sampul {
    position: absolute;
    inset: 0;
    z-index: 3;
    display: grid;
    place-content: center;
    text-align: center;
    padding: 6cqmin;
    pointer-events: none;
    animation: pudar-sampul linear both;
    animation-timeline: --gulir-tirai;
    animation-range: 0% 34%;
  }
  .label {
    font-size: clamp(1.8cqmin, 2.2cqmin, 2.8cqmin);
    letter-spacing: 0.18em;
    color: #5c4b3b;
    font-weight: 700;
    margin-bottom: 1.6cqh;
  }
  .judul-awal {
    margin: 0;
    font-size: clamp(5cqmin, 7.6cqmin, 9.6cqmin);
    line-height: 1.06;
    letter-spacing: -0.03em;
    color: #191919;
    max-width: 72cqw;
  }
}
@keyframes lipat-bilah {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}
@keyframes tenang-foto {
  from {
    transform: scale(1.08);
  }
  to {
    transform: scale(1);
  }
}
@keyframes pudar-sampul {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-6cqh);
  }
}
@keyframes muncul-ket {
  from {
    opacity: 0;
    transform: translateY(4cqh);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}`
  },
  {
    nama: "Kartu Putar 3D Berurutan",
    kategori: "Scroll reveal",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Pas untuk menampilkan tiga paket, pilar layanan, atau varian produk dengan kedalaman perspektif.",
    butuh: [
      "Tiga kartu dengan panjang teks seimbang (judul 2-3 kata dan deskripsi 1 kalimat)",
      "Ikon vektor sederhana per kartu agar tetap tajam saat diputar dalam ruang 3D",
      "Nilai perspective sekitar 1000px hingga 1400px supaya distorsi 3D terasa realistis",
      "Cadangan deretan kartu datar biasa bila animation-timeline tidak didukung"
    ],
    prompt: "Buat bagian scroll reveal berisi tiga kartu yang berputar 3D masuk menghadap pengguna satu per satu. Gunakan lintasan 300vh dengan panggung sticky 100vh dan perspective 1200px pada deretan kartu 3 kolom. Tiap kartu mulai dari transform rotateY(-56deg) rotateX(12deg) translateY(12vh) scale(0.86) dan opacity 0.15 menuju posisi datar rotateY(0deg) rotateX(0deg) translateY(0) scale(1) dan opacity 1 secara linear. Beri rentang scroll bertingkat: kartu pertama 0%-36%, kedua 26%-66%, dan ketiga 54%-94%. Isi tiap kartu dengan ikon SVG dan teks singkat berkontras tinggi. Di HP ubah menjadi susunan vertikal dengan sudut putar lebih halus rotateX(24deg). Matikan putaran pada prefers-reduced-motion dan tampilkan kartu datar bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <div class="ruang">
    <div class="tempel">
      <header class="atas">
        <span class="label">TIGA PILAR DESAIN</span>
        <h2 class="judul">Presisi Dari Setiap Sudut</h2>
      </header>
      <div class="deret">
        <article class="kartu k1 terang">
          <svg class="ikon" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="10" y="10" width="44" height="44" rx="12" fill="#e6edf7"/>
            <circle cx="32" cy="32" r="12" fill="#1d4ed8"/>
          </svg>
          <span class="no">01</span>
          <h3 class="nama">Rangka Padat</h3>
          <p class="ket">Aluminium daur ulang dengan potongan tepi presisi.</p>
        </article>
        <article class="kartu k2 gelap">
          <svg class="ikon" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="10" y="10" width="44" height="44" rx="12" fill="#232d42"/>
            <path d="M20 38 L32 20 L44 38 Z" fill="#f0c37e"/>
          </svg>
          <span class="no-gelap">02</span>
          <h3 class="nama">Layar Jernih</h3>
          <p class="ket-gelap">Kecerahan adaptif yang nyaman di bawah matahari.</p>
        </article>
        <article class="kartu k3 pasir">
          <svg class="ikon" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="10" y="10" width="44" height="44" rx="12" fill="#e5d5bf"/>
            <rect x="22" y="22" width="20" height="20" rx="5" fill="#7c4a21"/>
          </svg>
          <span class="no">03</span>
          <h3 class="nama">Daya Efisien</h3>
          <p class="ket">Pengelolaan energi cerdas untuk aktivitas penuh.</p>
        </article>
      </div>
    </div>
  </div>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #eceff4;
  color: #141821;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-kartu3d;
  scroll-timeline-axis: y;
}
.ruang {
  height: 300cqh;
  position: relative;
}
.tempel {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: grid;
  grid-template-rows: auto 1fr;
  align-items: center;
  padding: 5cqh 5cqw;
  gap: 3cqh;
  box-sizing: border-box;
}
.atas {
  text-align: center;
}
.label {
  display: block;
  font-size: clamp(1.7cqmin, 2cqmin, 2.6cqmin);
  letter-spacing: 0.16em;
  color: #1d4ed8;
  font-weight: 700;
  margin-bottom: 1cqh;
}
.judul {
  margin: 0;
  font-size: clamp(4.6cqmin, 6.8cqmin, 8.6cqmin);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.deret {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3cqw;
  perspective: 140cqmin;
  align-items: stretch;
}
.kartu {
  border-radius: 3cqmin;
  padding: 3.8cqmin 3.2cqmin;
  display: grid;
  align-content: start;
  gap: 1.5cqh;
  box-shadow: 0 2.5cqh 5cqmin rgba(18, 24, 38, 0.12);
  backface-visibility: hidden;
}
.terang {
  background: #ffffff;
  color: #141821;
}
.gelap {
  background: #141c2c;
  color: #f4f7fb;
}
.pasir {
  background: #f5ecdf;
  color: #241910;
}
.ikon {
  width: clamp(9cqmin, 12cqmin, 15cqmin);
  height: auto;
}
.no,
.no-gelap {
  font-size: clamp(1.8cqmin, 2.2cqmin, 2.6cqmin);
  font-weight: 700;
  letter-spacing: 0.1em;
}
.no {
  color: #4f5d75;
}
.no-gelap {
  color: #9cb3d9;
}
.nama {
  margin: 0;
  font-size: clamp(3cqmin, 4cqmin, 5cqmin);
  line-height: 1.15;
}
.ket,
.ket-gelap {
  margin: 0;
  font-size: clamp(2cqmin, 2.5cqmin, 3.1cqmin);
  line-height: 1.45;
}
.ket {
  color: #424d61;
}
.ket-gelap {
  color: #cbd5e4;
}
@supports (animation-timeline: scroll()) {
  .k1 {
    animation: putar-masuk linear both;
    animation-timeline: --gulir-kartu3d;
    animation-range: 0% 36%;
  }
  .k2 {
    animation: putar-masuk linear both;
    animation-timeline: --gulir-kartu3d;
    animation-range: 26% 66%;
  }
  .k3 {
    animation: putar-masuk linear both;
    animation-timeline: --gulir-kartu3d;
    animation-range: 54% 94%;
  }
}
@keyframes putar-masuk {
  from {
    opacity: 0.15;
    transform: rotateY(-56deg) rotateX(12deg) translateY(12cqh) scale(0.86);
  }
  to {
    opacity: 1;
    transform: rotateY(0deg) rotateX(0deg) translateY(0) scale(1);
  }
}`
  },
  {
    nama: "Sudut Membulat Mengecil",
    kategori: "Scroll reveal",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai saat transisi keluar dari hero utama menuju bagian berikutnya agar terasa seperti kartu berlapis.",
    butuh: [
      "Latar dasar gelap di balik halaman agar tepi melengkung bagian yang mengecil terlihat jelas",
      "Bagian hero penuh 100vh dengan komposisi terpusat dan bagian berikutnya berlatar kontras",
      "Overflow clip pada bagian sticky agar isi tidak keluar saat border-radius membesar",
      "Cadangan scroll vertikal standar bila CSS scroll-driven animation tidak didukung"
    ],
    prompt: "Buat transisi keluar hero di mana bagian atas mengecil dan sudutnya membulat saat bagian berikutnya naik menutupi. Beri latar dasar gelap #0d0f12 pada wadah gulir dengan scroll-timeline-name. Buat bagian pertama setinggi 100vh dengan position sticky top 0 dan overflow clip; saat scroll 0% hingga 68%, animasikan transform dari scale(1) ke scale(0.88) translateY(-3vh), border-radius dari 0px ke 36px, dan opacity dari 1 ke 0.55 secara linear. Tempatkan bagian kedua di bawahnya dengan z-index lebih tinggi dan sudut atas melengkung 36px agar meluncur naik mulus. Di HP kurangi radius lengkung menjadi 24px. Hormati prefers-reduced-motion dan biarkan kedua bagian bergulir normal jika animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="bab-satu">
    <span class="label">SERI HORIZON</span>
    <h2 class="judul-satu">Bentuk Tanpa Batas</h2>
    <svg class="jam" viewBox="0 0 240 120" aria-hidden="true">
      <rect x="20" y="14" width="200" height="92" rx="46" fill="#181b20"/>
      <rect x="30" y="24" width="180" height="72" rx="36" fill="#2c3340"/>
      <circle cx="88" cy="60" r="22" fill="#f0c482"/>
      <rect x="126" y="48" width="58" height="8" rx="4" fill="#eef1f6"/>
      <rect x="126" y="64" width="38" height="8" rx="4" fill="#9aa7bd"/>
    </svg>
    <p class="ket-satu">Gulir ke bawah untuk melihat bagian ini menyusut menjadi kartu.</p>
  </section>
  <section class="bab-dua">
    <span class="label-dua">BAGIAN BERIKUTNYA</span>
    <h2 class="judul-dua">Detail Material Pilihan</h2>
    <div class="kolom">
      <div class="kotak">
        <strong class="angka">6.2 mm</strong>
        <p class="ket-dua">Profil tipis dengan kaca safir melengkung.</p>
      </div>
      <div class="kotak">
        <strong class="angka">120 Hz</strong>
        <p class="ket-dua">Gerak layar halus dengan konsumsi daya rendah.</p>
      </div>
    </div>
  </section>
</div>`,
    css: `.layar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #0d0f12;
  font-family: system-ui, sans-serif;
  scroll-timeline-name: --gulir-susut;
  scroll-timeline-axis: y;
}
.bab-satu {
  min-height: 100cqh;
  background: #f7f5f0;
  color: #161618;
  display: grid;
  place-content: center;
  justify-items: center;
  text-align: center;
  gap: 2.2cqh;
  padding: 6cqmin;
  box-sizing: border-box;
  overflow: clip;
}
.label {
  font-size: clamp(1.7cqmin, 2.1cqmin, 2.7cqmin);
  letter-spacing: 0.18em;
  color: #8a5a2b;
  font-weight: 700;
}
.judul-satu {
  margin: 0;
  font-size: clamp(5.2cqmin, 7.8cqmin, 10cqmin);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
.jam {
  width: clamp(32cqmin, 44cqmin, 54cqmin);
  height: auto;
}
.ket-satu {
  margin: 0;
  font-size: clamp(2.3cqmin, 3cqmin, 3.7cqmin);
  color: #4a4a50;
  max-width: 56cqw;
}
.bab-dua {
  position: relative;
  z-index: 2;
  min-height: 112cqh;
  background: #1b2029;
  color: #f4f6fa;
  border-radius: 5cqmin 5cqmin 0 0;
  display: grid;
  place-content: center;
  justify-items: center;
  text-align: center;
  gap: 3cqh;
  padding: 7cqmin;
  box-sizing: border-box;
}
.label-dua {
  font-size: clamp(1.7cqmin, 2.1cqmin, 2.7cqmin);
  letter-spacing: 0.18em;
  color: #f0c482;
  font-weight: 700;
}
.judul-dua {
  margin: 0;
  font-size: clamp(4.8cqmin, 7cqmin, 9cqmin);
  line-height: 1.06;
  letter-spacing: -0.03em;
}
.kolom {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3cqw;
  width: min(76cqw, 100%);
}
.kotak {
  background: #252c38;
  border-radius: 2.8cqmin;
  padding: 3.6cqmin;
  text-align: left;
}
.angka {
  display: block;
  font-size: clamp(4.2cqmin, 6cqmin, 7.4cqmin);
  margin-bottom: 1cqh;
  color: #ffffff;
}
.ket-dua {
  margin: 0;
  font-size: clamp(2.1cqmin, 2.6cqmin, 3.2cqmin);
  color: #c8d1e0;
  line-height: 1.45;
}
@supports (animation-timeline: scroll()) {
  .bab-satu {
    position: sticky;
    top: 0;
    height: 100cqh;
    min-height: 0;
    animation: susut-bulat linear both;
    animation-timeline: --gulir-susut;
    animation-range: 0% 68%;
  }
}
@keyframes susut-bulat {
  from {
    transform: scale(1) translateY(0);
    border-radius: 0cqmin;
    opacity: 1;
  }
  to {
    transform: scale(0.88) translateY(-3cqh);
    border-radius: 5.2cqmin;
    opacity: 0.55;
  }
}`
  }
);
