PREMIUM.push(
  {
    nama: "Produk Menempel Tiga Fitur",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai pada halaman unggulan produk fisik untuk menjelaskan tiga keunggulan inti tanpa melepas fokus dari bentuk produk.",
    butuh: [
      "Render produk resolusi 1600px latar transparan format WebP atau model 3D .glb ringan di bawah 2 MB",
      "Tiga blok teks fitur masing-masing maksimal 1 judul pendek dan 20 kata deskripsi agar tidak sesak",
      "Dukungan CSS animation-timeline di Chrome dan Edge terbaru, dengan susunan bertumpuk sebagai cadangan Safari dan Firefox"
    ],
    prompt: "Buat seksi sorotan produk menempel dengan tiga fitur bergantian saat halaman digulir. Gunakan wadah lintasan setinggi 340% tinggi layar dan panggung sticky setinggi satu layar penuh berisi dua kolom: visual produk di kiri dan tiga blok teks fitur di kanan. Saat gulir bergerak dari 0% ke 100% dengan timing linear dan fill-mode both, putar produk dari -4deg ke 4deg sambil menukar visibilitas fitur di rentang 0%-34%, 30%-70%, dan 66%-100% dengan pergeseran 6% tinggi layar. Siapkan gambar produk WebP transparan 1600px. Di layar HP susun satu kolom dengan produk di atas. Jika prefers-reduced-motion aktif atau animation-timeline tidak didukung, tampilkan produk diam dan ketiga fitur berurutan vertikal.",
    html: `<div class="layar">
  <div class="lintasan">
    <div class="panggung">
      <div class="produk-wadah">
        <div class="cahaya"></div>
        <div class="produk">
          <div class="tutup-atas">
            <span class="cincin"></span>
          </div>
          <svg class="kisi" viewBox="0 0 120 150" aria-hidden="true">
            <defs>
              <pattern id="lubang" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="6" cy="6" r="2.1" fill="#2a2723" opacity="0.72"/>
              </pattern>
            </defs>
            <rect x="6" y="6" width="108" height="138" rx="14" fill="url(#lubang)"/>
          </svg>
          <div class="alas"></div>
        </div>
        <div class="bayangan"></div>
      </div>
      <div class="kolom-teks">
        <div class="lencana">SERI AKUSTIK SORA</div>
        <div class="daftar-fitur">
          <article class="fitur f1">
            <span class="nomor">01 / 03</span>
            <h2>Akustik Ruang 360</h2>
            <p>Enam penggerak suara terarah menyebarkan detail vokal merata ke seluruh sudut ruangan.</p>
          </article>
          <article class="fitur f2">
            <span class="nomor">02 / 03</span>
            <h2>Daya Tahan 24 Jam</h2>
            <p>Baterai sel ganda mengisi penuh dalam 50 menit untuk menemani kerja dan santai seharian.</p>
          </article>
          <article class="fitur f3">
            <span class="nomor">03 / 03</span>
            <h2>Rangka Aluminium Utuh</h2>
            <p>Dipahat dari satu balok logam berlapis anodisasi hangat yang meredam getaran berlebih.</p>
          </article>
        </div>
        <div class="rel-progres"><span class="isi-progres"></span></div>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: linear-gradient(145deg, #f6f4ef 0%, #eae5dc 100%);
  color: #191715;
  font-family: system-ui, -apple-system, sans-serif;
}

.lintasan {
  height: 340cqh;
  position: relative;
}

.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  align-items: center;
  gap: 5cqw;
  padding: 5cqh 6cqw;
  overflow: clip;
}

.produk-wadah {
  position: relative;
  display: grid;
  place-items: center;
  height: 76cqh;
}

.cahaya {
  position: absolute;
  width: 44cqmin;
  height: 44cqmin;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184, 93, 43, 0.28) 0%, rgba(184, 93, 43, 0) 70%);
}

.produk {
  position: relative;
  width: 28cqmin;
  height: 44cqmin;
  border-radius: 6cqmin;
  background: linear-gradient(110deg, #dcd7ce 0%, #f5f2ec 35%, #b9b2a7 100%);
  box-shadow: inset 0 0.6cqmin 1.2cqmin rgba(255, 255, 255, 0.8), 0 3cqmin 6cqmin rgba(25, 23, 21, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 3cqmin 2.4cqmin;
}

.tutup-atas {
  width: 100%;
  height: 5cqmin;
  border-radius: 3cqmin;
  background: linear-gradient(180deg, #2b2824 0%, #433e38 100%);
  display: grid;
  place-items: center;
}

.cincin {
  width: 9cqmin;
  height: 1.1cqmin;
  border-radius: 99cqmin;
  background: #d97742;
  box-shadow: 0 0 2cqmin rgba(217, 119, 66, 0.75);
}

.kisi {
  width: 88%;
  height: 66%;
}

.alas {
  width: 78%;
  height: 2.2cqmin;
  border-radius: 99cqmin;
  background: #2b2824;
}

.bayangan {
  position: absolute;
  bottom: 8cqh;
  width: 28cqmin;
  height: 4cqmin;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(25, 23, 21, 0.26) 0%, rgba(25, 23, 21, 0) 72%);
}

.kolom-teks {
  display: flex;
  flex-direction: column;
  gap: 3cqh;
}

.lencana {
  font-size: clamp(9px, 2.2cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #9a471b;
}

.daftar-fitur {
  display: flex;
  flex-direction: column;
  gap: 2.5cqh;
}

.fitur {
  display: flex;
  flex-direction: column;
  gap: 1.4cqh;
}

.nomor {
  font-size: clamp(10px, 2.3cqmin, 13px);
  font-weight: 700;
  color: #5c564e;
  font-variant-numeric: tabular-nums;
}

.fitur h2 {
  font-size: clamp(16px, 5.4cqmin, 36px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #191715;
}

.fitur p {
  font-size: clamp(11px, 2.9cqmin, 17px);
  line-height: 1.5;
  color: #46413b;
  max-width: 36ch;
}

.rel-progres {
  width: 24cqw;
  height: 0.7cqmin;
  border-radius: 99cqmin;
  background: rgba(25, 23, 21, 0.14);
  overflow: clip;
}

.isi-progres {
  display: block;
  width: 100%;
  height: 100%;
  background: #9a471b;
  transform-origin: left center;
}

@supports (animation-timeline: scroll()) {
  .daftar-fitur {
    position: relative;
    height: 36cqh;
  }

  .fitur {
    position: absolute;
    inset: 0;
    justify-content: center;
  }

  .f1 {
    animation: fiturSatu 1s linear both;
    animation-timeline: --gulir;
  }

  .f2 {
    animation: fiturDua 1s linear both;
    animation-timeline: --gulir;
  }

  .f3 {
    animation: fiturTiga 1s linear both;
    animation-timeline: --gulir;
  }

  .produk {
    animation: putarProduk 1s linear both;
    animation-timeline: --gulir;
  }

  .cahaya {
    animation: gerakCahaya 1s linear both;
    animation-timeline: --gulir;
  }

  .isi-progres {
    animation: isiGaris 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes fiturSatu {
  0%, 24% { opacity: 1; transform: translateY(0); }
  34%, 100% { opacity: 0; transform: translateY(-6cqh); }
}

@keyframes fiturDua {
  0%, 30% { opacity: 0; transform: translateY(6cqh); }
  40%, 62% { opacity: 1; transform: translateY(0); }
  72%, 100% { opacity: 0; transform: translateY(-6cqh); }
}

@keyframes fiturTiga {
  0%, 66% { opacity: 0; transform: translateY(6cqh); }
  76%, 100% { opacity: 1; transform: translateY(0); }
}

@keyframes putarProduk {
  0% { transform: rotate(-5deg) scale(0.96); }
  50% { transform: rotate(0deg) scale(1.03); }
  100% { transform: rotate(5deg) scale(0.98); }
}

@keyframes gerakCahaya {
  0% { transform: translate(-4cqw, 3cqh) scale(0.9); opacity: 0.7; }
  50% { transform: translate(0, 0) scale(1.15); opacity: 1; }
  100% { transform: translate(4cqw, -3cqh) scale(0.95); opacity: 0.8; }
}

@keyframes isiGaris {
  0% { transform: scaleX(0.33); }
  50% { transform: scaleX(0.66); }
  100% { transform: scaleX(1); }
}`
  },
  {
    nama: "Galeri Horizontal Gulir",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk memamerkan portofolio, katalog ruang, atau cerita visual berurutan tanpa memaksa pengguna menggeser ke samping.",
    butuh: [
      "4 sampai 6 foto berasio seragam 4:3 atau 16:10 berukuran 1400px format WebP dengan nada warna selaras",
      "Judul singkat 2-4 kata dan keterangan 1 baris per kartu agar terbaca sekilas saat bergerak",
      "Tinggi lintasan gulir disesuaikan jumlah kartu sekitar 75% tinggi layar per kartu",
      "Cadangan overflow-x auto untuk browser tanpa dukungan animation-timeline"
    ],
    prompt: "Buat galeri horizontal yang digerakkan oleh gulir vertikal. Siapkan pembungkus setinggi 320% tinggi layar dan panggung sticky setinggi 100% layar berisi tajuk di atas dan rel kartu horizontal selebar max-content di bawah. Isi rel dengan 4 kartu lebar 58% layar dan jarak 3.5%. Dengan CSS animation-timeline linear dan fill-mode both dari 0% ke 100% gulir, geser rel menggunakan transform translateX dari 0 ke calc(-100% + 100%) lebar wadah agar kartu terakhir pas di tepi kanan. Gunakan 4 foto WebP 1400px. Di HP kecilkan kartu menjadi 78% lebar layar atau aktifkan scroll-snap horizontal. Pada prefers-reduced-motion atau tanpa animation-timeline, biarkan rel bisa digeser horizontal secara alami.",
    html: `<div class="layar">
  <div class="lintasan">
    <div class="panggung">
      <header class="kepala">
        <div>
          <span class="label">PAMERAN RUANG 2026</span>
          <h1>Empat Karya Pilihan</h1>
        </div>
        <span class="petunjuk">Gulir ke bawah</span>
      </header>
      <div class="bingkai">
        <div class="rel">
          <article class="kartu">
            <div class="visual v1">
              <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="320" height="200" fill="#d9c6b0"/>
                <circle cx="248" cy="54" r="32" fill="#e67e51"/>
                <path d="M0 150 Q85 95 160 138 T320 120 L320 200 L0 200 Z" fill="#9c5a3c"/>
                <path d="M62 200 L62 96 A44 44 0 0 1 150 96 L150 200 Z" fill="#2c2420"/>
              </svg>
            </div>
            <div class="ket">
              <span>01</span>
              <div>
                <h2>Paviliun Batu</h2>
                <p>Lengkung terakota menghadap lembah selatan.</p>
              </div>
            </div>
          </article>
          <article class="kartu">
            <div class="visual v2">
              <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="320" height="200" fill="#cdd9ce"/>
                <path d="M0 112 Q95 72 190 110 T320 96 L320 200 L0 200 Z" fill="#7c9a82"/>
                <path d="M0 144 Q115 110 215 148 T320 132 L320 200 L0 200 Z" fill="#3b5944"/>
                <rect x="190" y="64" width="64" height="82" rx="4" fill="#f3f5f1"/>
              </svg>
            </div>
            <div class="ket">
              <span>02</span>
              <div>
                <h2>Taman Kabut</h2>
                <p>Rumah kaca rendah di tengah perbukitan pinus.</p>
              </div>
            </div>
          </article>
          <article class="kartu">
            <div class="visual v3">
              <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="320" height="200" fill="#1e3148"/>
                <rect x="44" y="34" width="72" height="166" fill="#3a5d82"/>
                <rect x="132" y="62" width="84" height="138" fill="#5e87b0"/>
                <rect x="230" y="92" width="54" height="108" fill="#9bc0e0"/>
                <line x1="0" y1="168" x2="320" y2="168" stroke="#dbeafe" stroke-width="2" opacity="0.5"/>
              </svg>
            </div>
            <div class="ket">
              <span>03</span>
              <div>
                <h2>Menara Kaca</h2>
                <p>Fasad berlapis pemantul cahaya pagi pesisir.</p>
              </div>
            </div>
          </article>
          <article class="kartu">
            <div class="visual v4">
              <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="320" height="200" fill="#2b211c"/>
                <circle cx="160" cy="112" r="56" fill="#d99a4e"/>
                <rect x="0" y="138" width="320" height="62" fill="#17120f"/>
                <rect x="116" y="76" width="88" height="62" fill="none" stroke="#f6efe6" stroke-width="3"/>
              </svg>
            </div>
            <div class="ket">
              <span>04</span>
              <div>
                <h2>Ruang Senja</h2>
                <p>Galeri kayu gelap dengan bukaan cahaya alami.</p>
              </div>
            </div>
          </article>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #faf9f6;
  color: #141519;
  font-family: system-ui, -apple-system, sans-serif;
}

.lintasan {
  height: 320cqh;
}

.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4cqh;
  padding: 5cqh 0;
  overflow: clip;
}

.kepala {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 6cqw;
  gap: 3cqw;
}

.label {
  display: block;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #5b5f69;
  margin-bottom: 0.8cqh;
}

.kepala h1 {
  font-size: clamp(18px, 5.2cqmin, 34px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.petunjuk {
  font-size: clamp(10px, 2.2cqmin, 13px);
  font-weight: 600;
  color: #4b4f58;
  border: 1px solid rgba(20, 21, 25, 0.18);
  padding: 1cqh 2.2cqw;
  border-radius: 99cqmin;
  white-space: nowrap;
}

.bingkai {
  overflow-x: auto;
}

.rel {
  display: flex;
  gap: 3.5cqw;
  padding: 0 6cqw;
  width: max-content;
}

.kartu {
  width: 58cqw;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.2cqh;
}

.visual {
  width: 100%;
  height: 48cqh;
  border-radius: 2.6cqmin;
  overflow: hidden;
  box-shadow: 0 2cqh 4cqh rgba(20, 21, 25, 0.1);
}

.visual svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ket {
  display: flex;
  align-items: baseline;
  gap: 2.2cqw;
}

.ket span {
  font-size: clamp(11px, 2.4cqmin, 14px);
  font-weight: 700;
  color: #6b707c;
  font-variant-numeric: tabular-nums;
}

.ket h2 {
  font-size: clamp(14px, 3.6cqmin, 22px);
  line-height: 1.15;
  margin-bottom: 0.5cqh;
}

.ket p {
  font-size: clamp(11px, 2.5cqmin, 15px);
  color: #4b4f58;
  line-height: 1.4;
}

@supports (animation-timeline: scroll()) {
  .bingkai {
    overflow: clip;
  }

  .rel {
    animation: geserGaleri 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes geserGaleri {
  0% { transform: translateX(0); }
  100% { transform: translateX(calc(-100% + 100cqw)); }
}`
  },
  {
    nama: "Tumpukan Kartu Menempel",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk menyajikan rangkaian keunggulan sistem, paket layanan, atau studi kasus agar fokus selalu berada di kartu terdepan.",
    butuh: [
      "3 sampai 5 kartu dengan tinggi seragam sekitar 70-75% tinggi layar dan palet warna yang berbeda tipis agar lapisan terlihat",
      "Judul utama 2-4 kata serta satu visual atau metrik besar per kartu",
      "Dukungan CSS animation-timeline untuk efek mengecil dan meredup; tanpa itu kartu tetap menumpuk rapi lewat position sticky"
    ],
    prompt: "Buat tumpukan 4 kartu menempel secara vertikal di latar gelap. Setiap kartu memiliki position sticky dengan offset top bertingkat 6%, 9%, 12%, dan 15% tinggi layar serta tinggi 74% layar, diberi jarak antar wadah 14% tinggi layar sehingga total gulir sekitar 370% tinggi layar. Gunakan CSS animation-timeline linear dengan fill-mode both dan transform-origin top center agar kartu pertama mengecil ke scale 0.84 dengan filter brightness 0.45 saat kartu baru naik, kartu kedua ke 0.89 dan brightness 0.55, serta kartu ketiga ke 0.95 dan brightness 0.75. Sertakan ikon vektor atau ilustrasi ringan per kartu. Di HP pertahankan satu kolom penuh. Pada prefers-reduced-motion atau tanpa animation-timeline, nonaktifkan animasi skala dan biarkan kartu menumpuk diam.",
    html: `<div class="layar">
  <div class="tumpuk">
    <section class="bungkus b1">
      <article class="kartu k1">
        <div class="atas">
          <span class="tag">01 — ARSITEKTUR</span>
          <span class="titik"></span>
        </div>
        <div class="tengah">
          <h2>Struktur Modular Cepat</h2>
          <p>Setiap komponen dibangun terpisah sehingga pembaruan halaman berjalan tanpa mengganggu alur utama.</p>
        </div>
        <div class="bawah">
          <div class="metrik"><strong>14 ms</strong><span>Waktu muat rata-rata</span></div>
          <svg class="ikon" viewBox="0 0 120 72" aria-hidden="true">
            <rect x="8" y="10" width="44" height="52" rx="8" fill="#34d399" opacity="0.24" stroke="#34d399" stroke-width="2"/>
            <rect x="64" y="10" width="48" height="22" rx="6" fill="#34d399" opacity="0.45"/>
            <rect x="64" y="40" width="48" height="22" rx="6" fill="#34d399" opacity="0.2" stroke="#34d399" stroke-width="2"/>
          </svg>
        </div>
      </article>
    </section>
    <section class="bungkus b2">
      <article class="kartu k2">
        <div class="atas">
          <span class="tag">02 — SINKRONISASI</span>
          <span class="titik"></span>
        </div>
        <div class="tengah">
          <h2>Pembaruan Seketika</h2>
          <p>Perubahan data tersimpan otomatis di seluruh perangkat tim tanpa tombol simpan manual atau konflik berkas.</p>
        </div>
        <div class="bawah">
          <div class="metrik"><strong>99.98%</strong><span>Ketersediaan jaringan</span></div>
          <svg class="ikon" viewBox="0 0 120 72" aria-hidden="true">
            <circle cx="34" cy="36" r="18" fill="none" stroke="#60a5fa" stroke-width="2.5"/>
            <circle cx="86" cy="36" r="18" fill="#60a5fa" opacity="0.32" stroke="#60a5fa" stroke-width="2.5"/>
            <line x1="52" y1="36" x2="68" y2="36" stroke="#93c5fd" stroke-width="2.5"/>
          </svg>
        </div>
      </article>
    </section>
    <section class="bungkus b3">
      <article class="kartu k3">
        <div class="atas">
          <span class="tag">03 — KEAMANAN</span>
          <span class="titik"></span>
        </div>
        <div class="tengah">
          <h2>Enkripsi Menyeluruh</h2>
          <p>Kunci akses hanya tersimpan di perangkat pemilik, menjaga catatan internal dan arsip penting tetap pribadi.</p>
        </div>
        <div class="bawah">
          <div class="metrik"><strong>256-bit</strong><span>Standar pengamanan lokal</span></div>
          <svg class="ikon" viewBox="0 0 120 72" aria-hidden="true">
            <path d="M60 10 L96 22 V40 C96 54 78 63 60 68 C42 63 24 54 24 40 V22 Z" fill="#fbbf24" opacity="0.22" stroke="#fbbf24" stroke-width="2.5"/>
            <circle cx="60" cy="38" r="7" fill="#fbbf24"/>
          </svg>
        </div>
      </article>
    </section>
    <section class="bungkus b4">
      <article class="kartu k4">
        <div class="atas">
          <span class="tag">04 — KINERJA</span>
          <span class="titik"></span>
        </div>
        <div class="tengah">
          <h2>Ringan di Semua Layar</h2>
          <p>Tetap halus di ponsel kelas menengah maupun layar kerja lebar tanpa animasi berat yang menguras baterai.</p>
        </div>
        <div class="bawah">
          <div class="metrik"><strong>60 fps</strong><span>Laju bingkai konsisten</span></div>
          <svg class="ikon" viewBox="0 0 120 72" aria-hidden="true">
            <polyline points="12,56 38,42 64,46 106,16" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
            <circle cx="106" cy="16" r="5" fill="#fb7185"/>
          </svg>
        </div>
      </article>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #0e1015;
  color: #f4f6fa;
  font-family: system-ui, -apple-system, sans-serif;
}

.tumpuk {
  padding: 6cqh 6cqw 14cqh;
  display: flex;
  flex-direction: column;
  gap: 14cqh;
}

.bungkus {
  position: sticky;
  height: 76cqh;
}

.b1 { top: 5cqh; z-index: 1; }
.b2 { top: 8cqh; z-index: 2; }
.b3 { top: 11cqh; z-index: 3; }
.b4 { top: 14cqh; z-index: 4; }

.kartu {
  height: 100%;
  border-radius: 3.2cqmin;
  padding: 5cqh 5cqw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 2.5cqh 5cqh rgba(0, 0, 0, 0.42);
  transform-origin: top center;
}

.k1 { background: linear-gradient(155deg, #1a2220 0%, #14181d 100%); }
.k2 { background: linear-gradient(155deg, #1a2434 0%, #141925 100%); }
.k3 { background: linear-gradient(155deg, #271f2e 0%, #191522 100%); }
.k4 { background: linear-gradient(155deg, #2c1e22 0%, #1a1518 100%); }

.atas {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tag {
  font-size: clamp(9px, 2.2cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #d1d6e0;
}

.titik {
  width: 2.2cqmin;
  height: 2.2cqmin;
  border-radius: 50%;
}

.k1 .titik { background: #34d399; }
.k2 .titik { background: #60a5fa; }
.k3 .titik { background: #fbbf24; }
.k4 .titik { background: #fb7185; }

.tengah h2 {
  font-size: clamp(18px, 5.8cqmin, 38px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  margin-bottom: 1.8cqh;
}

.tengah p {
  font-size: clamp(11px, 2.8cqmin, 17px);
  line-height: 1.5;
  color: #cbd2df;
  max-width: 44ch;
}

.bawah {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 3cqw;
  padding-top: 2.5cqh;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.metrik {
  display: flex;
  flex-direction: column;
  gap: 0.4cqh;
}

.metrik strong {
  font-size: clamp(18px, 5.2cqmin, 34px);
  font-variant-numeric: tabular-nums;
}

.metrik span {
  font-size: clamp(10px, 2.3cqmin, 13px);
  color: #b7c0d0;
}

.ikon {
  width: 24cqmin;
  height: 14cqmin;
  flex: 0 0 auto;
}

@supports (animation-timeline: scroll()) {
  .k1 {
    animation: susutSatu 1s linear both;
    animation-timeline: --gulir;
  }

  .k2 {
    animation: susutDua 1s linear both;
    animation-timeline: --gulir;
  }

  .k3 {
    animation: susutTiga 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes susutSatu {
  0%, 16% { transform: scale(1); filter: brightness(1); }
  58% { transform: scale(0.89); filter: brightness(0.6); }
  100% { transform: scale(0.84); filter: brightness(0.45); }
}

@keyframes susutDua {
  0%, 42% { transform: scale(1); filter: brightness(1); }
  82% { transform: scale(0.92); filter: brightness(0.68); }
  100% { transform: scale(0.89); filter: brightness(0.55); }
}

@keyframes susutTiga {
  0%, 70% { transform: scale(1); filter: brightness(1); }
  100% { transform: scale(0.95); filter: brightness(0.75); }
}`
  },
  {
    nama: "Judul Raksasa Jadi Navbar",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai di halaman pembuka studio desain, majalah digital, atau merek editorial untuk memberi kesan pembuka yang megah lalu berubah menjadi bilah navigasi rapi.",
    butuh: [
      "Nama merek atau judul pendek maksimal 14 karakter agar tidak terpotong saat membesar 2.4 kali",
      "3 sampai 4 tautan navigasi ringkas di sisi kanan bilah atas",
      "Foto hero beresolusi 1600px dengan ruang kosong di atas agar judul terbaca jelas",
      "Dukungan CSS animation-timeline; tanpa dukungan judul langsung tampil dalam ukuran navbar yang siap pakai"
    ],
    prompt: "Buat header editorial di mana judul raksasa mengecil dan naik menjadi logo navbar saat halaman digulir. Letakkan bilah sticky setinggi 12% layar di paling atas berisi judul merek di kiri dengan transform-origin left center dan tiga tautan navigasi di kanan. Dengan animation-timeline linear dan fill-mode both pada rentang gulir 0% sampai 28%, ubah judul dari translateY 26% layar dan scale 2.3 menuju translateY 0 dan scale 1, sambil memunculkan latar bilah dan tautan dari opacity 0 ke 1. Siapkan foto arsitektur WebP 1600px di bawah ruang pembuka. Di HP kurangi skala awal menjadi 1.6 agar tetap muat. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan judul langsung pada posisi navbar dengan bilah penuh.",
    html: `<div class="layar">
  <header class="bilah">
    <div class="latar-bilah"></div>
    <span class="judul-utama">NUSA ARSITEK</span>
    <nav class="tautan" aria-label="Navigasi utama">
      <span>Karya</span>
      <span>Studio</span>
      <span>Kontak</span>
    </nav>
  </header>
  <section class="pembuka">
    <p class="sub">Biro arsitektur dan tata ruang tropis yang merancang hunian hemat energi serta bangunan publik abadi.</p>
    <div class="bingkai-hero">
      <svg viewBox="0 0 640 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="280" fill="#dfe4e1"/>
        <rect x="44" y="66" width="210" height="214" fill="#1f4e5f"/>
        <rect x="270" y="34" width="326" height="246" fill="#c7b8a3"/>
        <rect x="308" y="74" width="96" height="148" fill="#1b1c1a"/>
        <rect x="424" y="74" width="132" height="84" fill="#f7f6f2"/>
        <circle cx="150" cy="144" r="44" fill="#e6d9c5"/>
      </svg>
    </div>
  </section>
  <section class="isi">
    <article class="karya">
      <span class="tahun">2025 — BANDUNG</span>
      <h2>Rumah Teduh Ciumbuleuit</h2>
      <p>Permainan kisi batu bata dan kolam pantul menurunkan suhu ruang hingga empat derajat tanpa pendingin buatan.</p>
    </article>
    <article class="karya">
      <span class="tahun">2026 — YOGYAKARTA</span>
      <h2>Perpustakaan Terbuka Kaliurang</h2>
      <p>Atap kayu bentang lebar menaungi ruang baca publik yang terhubung langsung dengan kebun bambu di belakangnya.</p>
    </article>
  </section>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #f7f6f2;
  color: #161614;
  font-family: system-ui, -apple-system, sans-serif;
}

.bilah {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 12cqh;
  padding: 0 5cqw;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.latar-bilah {
  position: absolute;
  inset: 0;
  background: rgba(247, 246, 242, 0.94);
  border-bottom: 1px solid rgba(22, 22, 20, 0.12);
  z-index: -1;
}

.judul-utama {
  font-size: clamp(11px, 3cqw, 18px);
  font-weight: 800;
  letter-spacing: -0.02em;
  transform-origin: left center;
  white-space: nowrap;
}

.tautan {
  display: flex;
  gap: 3cqw;
  font-size: clamp(10px, 2.2cqmin, 13px);
  font-weight: 600;
  color: #3f3d38;
}

.pembuka {
  padding: 36cqh 5cqw 6cqh;
  display: flex;
  flex-direction: column;
  gap: 4cqh;
}

.sub {
  font-size: clamp(12px, 3cqmin, 18px);
  line-height: 1.5;
  color: #46443e;
  max-width: 46ch;
}

.bingkai-hero {
  width: 100%;
  height: 52cqh;
  border-radius: 2.6cqmin;
  overflow: hidden;
}

.bingkai-hero svg {
  width: 100%;
  height: 100%;
  display: block;
}

.isi {
  padding: 2cqh 5cqw 14cqh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5cqw;
}

.karya {
  background: #eeece5;
  padding: 4.5cqh 4cqw;
  border-radius: 2.4cqmin;
  display: flex;
  flex-direction: column;
  gap: 1.6cqh;
}

.tahun {
  font-size: clamp(9px, 2cqmin, 11px);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #1f4e5f;
}

.karya h2 {
  font-size: clamp(14px, 3.6cqmin, 22px);
  line-height: 1.2;
}

.karya p {
  font-size: clamp(11px, 2.5cqmin, 15px);
  line-height: 1.5;
  color: #46443e;
}

@supports (animation-timeline: scroll()) {
  .judul-utama {
    animation: kecilkanJudul 1s linear both;
    animation-timeline: --gulir;
  }

  .latar-bilah {
    animation: munculBilah 1s linear both;
    animation-timeline: --gulir;
  }

  .tautan {
    animation: munculTautan 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes kecilkanJudul {
  0% { transform: translateY(22cqh) scale(2.2); }
  28%, 100% { transform: translateY(0) scale(1); }
}

@keyframes munculBilah {
  0%, 16% { opacity: 0; }
  30%, 100% { opacity: 1; }
}

@keyframes munculTautan {
  0%, 18% { opacity: 0; transform: translateY(-1.5cqh); }
  32%, 100% { opacity: 1; transform: translateY(0); }
}`
  },
  {
    nama: "Dua Kolom Berlawanan Arah",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk galeri lookbook, katalog bahan, atau halaman merek gaya hidup agar ritme visual terasa dinamis dan seimbang.",
    butuh: [
      "6 sampai 8 foto vertikal berasio 3:4 ukuran 1000px format WebP dengan komposisi warna saling melengkapi",
      "Satu blok teks pengantar singkat di sisi kiri agar komposisi punya jangkar bacaan",
      "Dukungan CSS animation-timeline; tanpa dukungan kedua kolom tampil diam rapi tanpa terpotong"
    ],
    prompt: "Buat seksi galeri dua kolom gambar yang bergerak berlawanan arah saat digulir. Gunakan lintasan setinggi 300% tinggi layar dan panggung sticky satu layar penuh dengan overflow clip berisi tiga kolom: teks pengantar di kiri dan dua kolom galeri masing-masing berisi 3 kartu setinggi 52% layar. Dengan CSS animation-timeline linear dan fill-mode both dari 0% ke 100% gulir, gerakkan kolom kiri dari translateY 28% ke -28% tinggi layar dan kolom kanan dari -28% ke 28% tinggi layar sehingga selalu penuh tanpa celah kosong. Siapkan 6 foto vertikal WebP 1000px. Di HP ubah menjadi galeri dua kolom statis tanpa sticky. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan kedua kolom sejajar diam.",
    html: `<div class="layar">
  <div class="lintasan">
    <div class="panggung">
      <div class="info">
        <span class="label">KOLEKSI KERAMIK</span>
        <h1>Tanah, Api, dan Garis Halus</h1>
        <p>Enam karya tembikar buatan tangan dengan glasir abu kayu dan mineral pegunungan.</p>
      </div>
      <div class="kolom kiri">
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#d9dfd5"/>
            <ellipse cx="110" cy="186" rx="58" ry="20" fill="#2c3e32" opacity="0.22"/>
            <path d="M68 182 C58 134 74 88 88 74 H132 C146 88 162 134 152 182 Z" fill="#4f6d59"/>
            <rect x="86" y="62" width="48" height="14" rx="4" fill="#354f3d"/>
          </svg>
          <figcaption>Vas Embun</figcaption>
        </figure>
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#e6dcd0"/>
            <circle cx="110" cy="134" r="62" fill="#b46b47"/>
            <circle cx="110" cy="134" r="36" fill="#e6dcd0"/>
          </svg>
          <figcaption>Piring Tanah</figcaption>
        </figure>
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#cfd6da"/>
            <rect x="58" y="72" width="104" height="122" rx="18" fill="#394c57"/>
            <path d="M162 96 C190 96 190 156 162 156" fill="none" stroke="#394c57" stroke-width="14"/>
          </svg>
          <figcaption>Cangkir Kabut</figcaption>
        </figure>
      </div>
      <div class="kolom kanan">
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#dde0d2"/>
            <path d="M46 146 Q110 218 174 146 Z" fill="#7c8754"/>
            <ellipse cx="110" cy="146" rx="64" ry="16" fill="#a2ad76"/>
          </svg>
          <figcaption>Mangkuk Lumut</figcaption>
        </figure>
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#232c26"/>
            <path d="M74 190 L90 78 H130 L146 190 Z" fill="#e6e2d8"/>
            <line x1="82" y1="138" x2="138" y2="138" stroke="#9e6240" stroke-width="8"/>
          </svg>
          <figcaption>Kendi Kapur</figcaption>
        </figure>
        <figure class="bingkai">
          <svg viewBox="0 0 220 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="220" height="260" fill="#e5d7cc"/>
            <circle cx="110" cy="150" r="54" fill="#6b4e3d"/>
            <rect x="94" y="64" width="32" height="44" rx="6" fill="#4d3629"/>
          </svg>
          <figcaption>Guci Senja</figcaption>
        </figure>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #eef2ec;
  color: #16221a;
  font-family: system-ui, -apple-system, sans-serif;
}

.lintasan {
  height: 300cqh;
}

.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  grid-template-columns: 0.92fr 1fr 1fr;
  align-items: center;
  gap: 3cqw;
  padding: 0 4.5cqw;
  overflow: clip;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 2cqh;
}

.label {
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #3b5944;
}

.info h1 {
  font-size: clamp(16px, 5cqmin, 32px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.info p {
  font-size: clamp(11px, 2.6cqmin, 16px);
  line-height: 1.5;
  color: #3f5145;
}

.kolom {
  display: flex;
  flex-direction: column;
  gap: 3cqh;
}

.bingkai {
  position: relative;
  height: 52cqh;
  border-radius: 2.4cqmin;
  overflow: hidden;
  box-shadow: 0 1.8cqh 3.6cqh rgba(22, 34, 26, 0.12);
}

.bingkai svg {
  width: 100%;
  height: 100%;
  display: block;
}

.bingkai figcaption {
  position: absolute;
  left: 2cqw;
  bottom: 2cqh;
  padding: 0.8cqh 1.8cqw;
  border-radius: 99cqmin;
  background: rgba(250, 250, 247, 0.92);
  color: #16221a;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
}

@supports (animation-timeline: scroll()) {
  .kiri {
    animation: naikKiri 1s linear both;
    animation-timeline: --gulir;
  }

  .kanan {
    animation: turunKanan 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes naikKiri {
  0% { transform: translateY(28cqh); }
  100% { transform: translateY(-28cqh); }
}

@keyframes turunKanan {
  0% { transform: translateY(-28cqh); }
  100% { transform: translateY(28cqh); }
}`
  },
  {
    nama: "Footer Tersingkap Bawah",
    kategori: "Sticky",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai pada penutup halaman agensi, merek premium, atau portofolio untuk memberi momen akhir yang berkesan saat konten utama terangkat.",
    butuh: [
      "Tinggi footer konsisten antara 60-80% tinggi layar agar muat penuh tanpa terpotong di laptop maupun ponsel",
      "Kontras warna kuat antara latar konten utama yang terang dan footer gelap atau sebaliknya",
      "Tautan kontak dan ajakan aksi singkat di footer agar tetap mudah diklik"
    ],
    prompt: "Buat efek footer yang tersingkap dari balik konten utama saat pengguna menggulir sampai akhir halaman. Bungkus konten utama dalam wadah relative ber-z-index 2 dengan latar terang, sudut bawah membulat, dan bayangan halus setinggi minimal 175% tinggi layar. Letakkan footer di bawahnya dengan position sticky, bottom 0, z-index 1, dan tinggi 76% tinggi layar berlatar gelap. Tambahkan penyempurnaan dengan animation-timeline linear dan fill-mode both agar isi footer membesar halus dari scale 0.93 dan opacity 0.45 di 62% gulir menjadi scale 1 dan opacity 1 di 100% gulir. Di HP pastikan tinggi footer tidak melebihi 85% layar. Jika prefers-reduced-motion aktif atau animation-timeline tidak didukung, tampilkan isi footer tetap di skala penuh.",
    html: `<div class="layar">
  <main class="konten">
    <header class="atas">
      <span class="label">STUDIO KALIMA</span>
      <h1>Merancang Produk Digital yang Tenang dan Tahan Lama</h1>
      <p>Kami membantu tim teknologi menyederhanakan antarmuka kompleks menjadi pengalaman yang jernih.</p>
    </header>
    <div class="banner">
      <svg viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="600" height="220" fill="#e9e4da"/>
        <rect x="36" y="34" width="220" height="152" rx="14" fill="#1d1b19"/>
        <circle cx="146" cy="110" r="42" fill="#d97742"/>
        <rect x="284" y="46" width="276" height="32" rx="8" fill="#cfc8bc"/>
        <rect x="284" y="96" width="212" height="22" rx="6" fill="#d8d1c5"/>
        <rect x="284" y="136" width="144" height="38" rx="19" fill="#1d1b19"/>
      </svg>
    </div>
    <div class="ringkas">
      <div>
        <h2>Riset Terarah</h2>
        <p>Setiap keputusan tata letak berangkat dari uji pakai langsung bersama pelanggan nyata.</p>
      </div>
      <div>
        <h2>Sistem Rapi</h2>
        <p>Komponen terdokumentasi jelas sehingga tim pengembang bisa melaju cepat setelah serah terima.</p>
      </div>
    </div>
  </main>
  <footer class="kaki">
    <div class="isi-kaki">
      <div class="ajakan">
        <span class="label-kaki">MULAI PROYEK BARU</span>
        <h2>Mari Bangun Sesuatu yang Berarti Bersama.</h2>
      </div>
      <div class="kolom-kaki">
        <div>
          <strong>Jakarta</strong>
          <span>Kemang Selatan No. 18</span>
        </div>
        <div>
          <strong>Surel</strong>
          <span>halo@kalima.contoh</span>
        </div>
        <div>
          <strong>Arsip</strong>
          <span>Karya 2021 — 2026</span>
        </div>
      </div>
    </div>
  </footer>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #161514;
  color: #191817;
  font-family: system-ui, -apple-system, sans-serif;
}

.konten {
  position: relative;
  z-index: 2;
  min-height: 175cqh;
  background: #fbfaf7;
  padding: 7cqh 6cqw 10cqh;
  border-radius: 0 0 3.6cqmin 3.6cqmin;
  box-shadow: 0 2.4cqh 5cqh rgba(0, 0, 0, 0.42);
  display: flex;
  flex-direction: column;
  gap: 5cqh;
}

.label {
  display: block;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #a64d20;
  margin-bottom: 1.4cqh;
}

.atas h1 {
  font-size: clamp(18px, 5.4cqmin, 36px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  max-width: 24ch;
  margin-bottom: 1.8cqh;
}

.atas p {
  font-size: clamp(11px, 2.7cqmin, 16px);
  line-height: 1.5;
  color: #4b4742;
  max-width: 46ch;
}

.banner {
  width: 100%;
  height: 44cqh;
  border-radius: 2.6cqmin;
  overflow: hidden;
}

.banner svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ringkas {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4cqw;
  padding-top: 2cqh;
  border-top: 1px solid rgba(25, 24, 23, 0.12);
}

.ringkas h2 {
  font-size: clamp(14px, 3.4cqmin, 20px);
  margin-bottom: 1cqh;
}

.ringkas p {
  font-size: clamp(11px, 2.5cqmin, 15px);
  line-height: 1.5;
  color: #4b4742;
}

.kaki {
  position: sticky;
  bottom: 0;
  z-index: 1;
  height: 76cqh;
  background: #161514;
  color: #f5f2eb;
  padding: 7cqh 6cqw;
  display: flex;
}

.isi-kaki {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.label-kaki {
  display: block;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #ea8c55;
  margin-bottom: 1.8cqh;
}

.ajakan h2 {
  font-size: clamp(20px, 6.2cqmin, 42px);
  line-height: 1.06;
  letter-spacing: -0.025em;
  max-width: 18ch;
}

.kolom-kaki {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3cqw;
  padding-top: 3cqh;
  border-top: 1px solid rgba(245, 242, 235, 0.16);
}

.kolom-kaki strong {
  display: block;
  font-size: clamp(11px, 2.4cqmin, 14px);
  margin-bottom: 0.6cqh;
}

.kolom-kaki span {
  font-size: clamp(10px, 2.2cqmin, 13px);
  color: #c5beb4;
}

@supports (animation-timeline: scroll()) {
  .isi-kaki {
    animation: singkapKaki 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes singkapKaki {
  0%, 60% { opacity: 0.45; transform: scale(0.93); }
  100% { opacity: 1; transform: scale(1); }
}`
  },
  {
    nama: "Langkah Kerja Garis Progres",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk menjelaskan alur layanan, proses produksi, atau tahapan pendaftaran agar pembaca tahu posisi mereka di setiap langkah.",
    butuh: [
      "3 sampai 5 langkah singkat dengan judul 2-3 kata dan penjelasan 1 kalimat per langkah",
      "Satu diagram vektor atau foto pendukung di kolom samping",
      "Dukungan CSS animation-timeline; tanpa dukungan garis tampil penuh dan semua langkah tetap terbaca jelas"
    ],
    prompt: "Buat seksi tahapan kerja menempel dengan garis progres vertikal yang terisi mengikuti gulir. Siapkan lintasan setinggi 320% tinggi layar dan panggung sticky satu layar penuh berisi daftar 4 langkah di kiri dan kartu ilustrasi cetak biru di kanan. Di sisi kiri daftar, pasang rel garis vertikal dan lapisan isi garis dengan transform-origin top yang dianimasikan dengan animation-timeline linear dan fill-mode both dari scaleY 0.08 ke scaleY 1 sepanjang 0%-100% gulir. Nyalakan setiap langkah secara berurutan di rentang 0%, 28%, 56%, dan 84% menggunakan perubahan opacity dan scale titik. Siapkan ilustrasi SVG ringan. Di HP tumpuk daftar langkah di atas ilustrasi. Jika prefers-reduced-motion aktif atau animation-timeline tidak didukung, tampilkan garis penuh dan semua langkah pada opacity 1.",
    html: `<div class="layar">
  <div class="lintasan">
    <div class="panggung">
      <div class="kiri">
        <span class="label">ALUR PENGERJAAN</span>
        <h1>Empat Tahap Terukur</h1>
        <ol class="daftar">
          <span class="rel-garis" aria-hidden="true"><span class="isi-garis"></span></span>
          <li class="langkah l1">
            <span class="titik"></span>
            <div>
              <h2>Pemetaan Kebutuhan</h2>
              <p>Menyusun target pengguna, batasan teknis, dan metrik keberhasilan.</p>
            </div>
          </li>
          <li class="langkah l2">
            <span class="titik"></span>
            <div>
              <h2>Purwarupa Interaktif</h2>
              <p>Menguji alur layar nyata sebelum satu baris kode produksi ditulis.</p>
            </div>
          </li>
          <li class="langkah l3">
            <span class="titik"></span>
            <div>
              <h2>Pengembangan Modular</h2>
              <p>Membangun antarmuka cepat dengan uji otomatis di setiap komponen.</p>
            </div>
          </li>
          <li class="langkah l4">
            <span class="titik"></span>
            <div>
              <h2>Peluncuran Bertahap</h2>
              <p>Memantau performa langsung dan menyempurnakan detail pascarilis.</p>
            </div>
          </li>
        </ol>
      </div>
      <div class="kanan">
        <div class="kartu-visual">
          <svg viewBox="0 0 260 280" aria-hidden="true">
            <rect x="16" y="16" width="228" height="248" rx="18" fill="#10203a"/>
            <g stroke="#294673" stroke-width="1">
              <line x1="16" y1="78" x2="244" y2="78"/>
              <line x1="16" y1="140" x2="244" y2="140"/>
              <line x1="16" y1="202" x2="244" y2="202"/>
              <line x1="92" y1="16" x2="92" y2="264"/>
              <line x1="168" y1="16" x2="168" y2="264"/>
            </g>
            <circle class="lingkar-inti" cx="130" cy="140" r="54" fill="none" stroke="#60a5fa" stroke-width="3"/>
            <rect x="86" y="96" width="88" height="88" rx="14" fill="#1d4ed8" opacity="0.32" stroke="#93c5fd" stroke-width="2"/>
            <circle cx="130" cy="140" r="14" fill="#dbeafe"/>
          </svg>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #f3f6fb;
  color: #101b2d;
  font-family: system-ui, -apple-system, sans-serif;
}

.lintasan {
  height: 320cqh;
}

.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  padding: 5cqh 6cqw;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  align-items: center;
  gap: 5cqw;
  overflow: clip;
}

.label {
  display: block;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #1d4ed8;
  margin-bottom: 1cqh;
}

.kiri h1 {
  font-size: clamp(16px, 4.8cqmin, 32px);
  line-height: 1.1;
  letter-spacing: -0.025em;
  margin-bottom: 4cqh;
}

.daftar {
  list-style: none;
  position: relative;
  padding-left: 5cqw;
  display: flex;
  flex-direction: column;
  gap: 3cqh;
}

.rel-garis {
  position: absolute;
  left: 1.3cqw;
  top: 1.6cqh;
  bottom: 1.6cqh;
  width: 0.55cqmin;
  background: #cbd5e1;
  border-radius: 99cqmin;
  overflow: hidden;
}

.isi-garis {
  display: block;
  width: 100%;
  height: 100%;
  background: #1d4ed8;
  transform-origin: top center;
}

.langkah {
  position: relative;
  display: flex;
  align-items: flex-start;
}

.titik {
  position: absolute;
  left: -4.6cqw;
  top: 0.8cqh;
  width: 2.1cqmin;
  height: 2.1cqmin;
  border-radius: 50%;
  background: #1d4ed8;
  border: 0.45cqmin solid #f3f6fb;
}

.langkah h2 {
  font-size: clamp(12px, 3cqmin, 18px);
  line-height: 1.2;
  margin-bottom: 0.5cqh;
}

.langkah p {
  font-size: clamp(10px, 2.3cqmin, 14px);
  line-height: 1.45;
  color: #46556f;
  max-width: 40ch;
}

.kartu-visual {
  width: 100%;
  max-height: 76cqh;
}

.kartu-visual svg {
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(0 2cqh 4cqh rgba(16, 27, 45, 0.16));
}

.lingkar-inti {
  transform-origin: 130px 140px;
}

@supports (animation-timeline: scroll()) {
  .isi-garis {
    animation: isiVertikal 1s linear both;
    animation-timeline: --gulir;
  }

  .l2 {
    animation: nyalaDua 1s linear both;
    animation-timeline: --gulir;
  }

  .l3 {
    animation: nyalaTiga 1s linear both;
    animation-timeline: --gulir;
  }

  .l4 {
    animation: nyalaEmpat 1s linear both;
    animation-timeline: --gulir;
  }

  .lingkar-inti {
    animation: putarLingkar 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes isiVertikal {
  0% { transform: scaleY(0.08); }
  100% { transform: scaleY(1); }
}

@keyframes nyalaDua {
  0%, 20% { opacity: 0.42; }
  34%, 100% { opacity: 1; }
}

@keyframes nyalaTiga {
  0%, 48% { opacity: 0.42; }
  62%, 100% { opacity: 1; }
}

@keyframes nyalaEmpat {
  0%, 76% { opacity: 0.42; }
  90%, 100% { opacity: 1; }
}

@keyframes putarLingkar {
  0% { transform: scale(0.84) rotate(0deg); }
  100% { transform: scale(1.12) rotate(90deg); }
}`
  },
  {
    nama: "Angka Besar Berganti Bagian",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk laporan tahunan, daftar prinsip merek, atau sorotan angka pencapaian agar setiap bab terasa tegas dan editorial.",
    butuh: [
      "3 sampai 5 bagian dengan nomor urut dua digit dan judul pendek maksimal 4 kata",
      "Font dengan font-variant-numeric tabular-nums agar lebar angka stabil saat bergeser",
      "Dukungan CSS animation-timeline; tanpa dukungan daftar bagian tampil berurutan dan terbaca penuh"
    ],
    prompt: "Buat seksi editorial dengan angka raksasa menempel di sisi kiri yang bergulir seperti pita odometer saat bagian berganti. Siapkan lintasan setinggi 320% tinggi layar dan panggung sticky satu layar penuh berisi jendela klip setinggi 34% tinggi layar untuk tumpukan angka 01, 02, 03 serta kolom kanan untuk tiga uraian bab. Dengan CSS animation-timeline linear dan fill-mode both, tahan pita angka di 0 pada 0%-24%, geser ke -34% pada 36%-64%, dan ke -68% pada 76%-100%, sambil menukar teks bab secara selaras dengan opacity dan translateY 5% tinggi layar. Tidak butuh aset foto, cukup tipografi kuat. Di HP letakkan angka di atas teks. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan ketiga bab berurutan vertikal.",
    html: `<div class="layar">
  <div class="lintasan">
    <div class="panggung">
      <div class="kiri">
        <span class="label">PRINSIP PRODUKSI</span>
        <div class="jendela-angka">
          <div class="pita-angka">
            <span>01</span>
            <span>02</span>
            <span>03</span>
          </div>
        </div>
      </div>
      <div class="kanan">
        <article class="bab b1">
          <span class="tag">PRESISI MIKRON</span>
          <h2>Potongan Tanpa Celah</h2>
          <p>Setiap sambungan rangka diukur dengan toleransi ketat agar komponen terasa menyatu sejak hari pertama dipakai.</p>
        </article>
        <article class="bab b2">
          <span class="tag">UMUR PANJANG</span>
          <h2>Bahan Mudah Diperbaiki</h2>
          <p>Kami menghindari lem permanen dan memilih sekrup standar sehingga suku cadang bisa diganti dalam hitungan menit.</p>
        </article>
        <article class="bab b3">
          <span class="tag">JEJAK RENDAH</span>
          <h2>Daur Ulang Tertutup</h2>
          <p>Delapan puluh persen logam berasal dari peleburan ulang bersih dengan catatan asal bahan yang transparan.</p>
        </article>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #eceae4;
  color: #171614;
  font-family: system-ui, -apple-system, sans-serif;
}

.lintasan {
  height: 320cqh;
}

.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  padding: 6cqh 6cqw;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  align-items: center;
  gap: 5cqw;
  overflow: clip;
}

.kiri {
  display: flex;
  flex-direction: column;
  gap: 2cqh;
  border-right: 1px solid rgba(23, 22, 20, 0.14);
  padding-right: 4cqw;
}

.label {
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #55514b;
}

.jendela-angka {
  height: 34cqh;
  overflow: clip;
}

.pita-angka {
  display: flex;
  flex-direction: column;
}

.pita-angka span {
  height: 34cqh;
  display: flex;
  align-items: center;
  font-size: clamp(46px, 24cqmin, 148px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
  color: #b83322;
  font-variant-numeric: tabular-nums;
}

.kanan {
  display: flex;
  flex-direction: column;
  gap: 3cqh;
}

.bab {
  display: flex;
  flex-direction: column;
  gap: 1.5cqh;
}

.tag {
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #55514b;
}

.bab h2 {
  font-size: clamp(17px, 5.4cqmin, 36px);
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.bab p {
  font-size: clamp(11px, 2.8cqmin, 17px);
  line-height: 1.55;
  color: #423f3a;
  max-width: 38ch;
}

@supports (animation-timeline: scroll()) {
  .pita-angka {
    animation: geserAngka 1s linear both;
    animation-timeline: --gulir;
  }

  .kanan {
    position: relative;
    height: 40cqh;
  }

  .bab {
    position: absolute;
    inset: 0;
    justify-content: center;
  }

  .b1 {
    animation: babSatu 1s linear both;
    animation-timeline: --gulir;
  }

  .b2 {
    animation: babDua 1s linear both;
    animation-timeline: --gulir;
  }

  .b3 {
    animation: babTiga 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes geserAngka {
  0%, 24% { transform: translateY(0); }
  36%, 64% { transform: translateY(-34cqh); }
  76%, 100% { transform: translateY(-68cqh); }
}

@keyframes babSatu {
  0%, 24% { opacity: 1; transform: translateY(0); }
  34%, 100% { opacity: 0; transform: translateY(-5cqh); }
}

@keyframes babDua {
  0%, 35% { opacity: 0; transform: translateY(5cqh); }
  42%, 62% { opacity: 1; transform: translateY(0); }
  72%, 100% { opacity: 0; transform: translateY(-5cqh); }
}

@keyframes babTiga {
  0%, 73% { opacity: 0; transform: translateY(5cqh); }
  80%, 100% { opacity: 1; transform: translateY(0); }
}`
  },
  {
    nama: "Tabel Spesifikasi Menempel",
    kategori: "Sticky",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai pada halaman perbandingan paket, perangkat keras, atau spesifikasi teknis panjang agar nama kolom selalu terlihat.",
    butuh: [
      "Tabel dengan 2 sampai 4 kolom perbandingan dan minimal 10 baris spesifikasi",
      "Latar solid pada sel kepala tabel agar teks baris di bawahnya tidak tembus saat digulir",
      "Hindari overflow hidden pada wadah pembungkus tabel agar position sticky pada th tetap aktif"
    ],
    prompt: "Buat tabel perbandingan spesifikasi produk dengan kepala kolom menempel di puncak layar saat daftar digulir. Gunakan tabel semantik dengan border-collapse separate, 3 kolom (Spesifikasi, Seri Dasar, Seri Pro), dan 14 baris data teknis dengan font-variant-numeric tabular-nums. Beri setiap sel th position sticky, top 0, z-index 5, latar solid, dan garis bawah tegas. Tambahkan bayangan halus pada thead menggunakan filter drop-shadow yang muncul dari 0% ke 12% gulir lewat CSS animation-timeline linear dan fill-mode both. Tidak perlu gambar tambahan. Di HP batasi maksimal 2-3 kolom atau sediakan pemilih seri. Pada prefers-reduced-motion atau tanpa animation-timeline, kepala tabel tetap menempel dengan garis pemisah statis.",
    html: `<div class="layar">
  <header class="pembuka">
    <span class="label">PERBANDINGAN TEKNIS</span>
    <h1>Kamera Seri Lensa 2026</h1>
  </header>
  <div class="wadah-tabel">
    <table class="tabel">
      <thead>
        <tr>
          <th>Spesifikasi</th>
          <th>Seri Dasar</th>
          <th>Seri Pro</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Sensor Gambar</td><td>APS-C 26 MP</td><td>Full-Frame 45 MP</td></tr>
        <tr><td>Rentang Dinamis</td><td>13.5 stop</td><td>15.2 stop</td></tr>
        <tr><td>Rentang ISO</td><td>100 — 25.600</td><td>64 — 51.200</td></tr>
        <tr><td>Kecepatan Rana</td><td>1/4000 detik</td><td>1/16000 detik</td></tr>
        <tr><td>Pemotretan Beruntun</td><td>11 bingkai/detik</td><td>30 bingkai/detik</td></tr>
        <tr><td>Rekaman Video</td><td>4K 60p 10-bit</td><td>8K 30p RAW</td></tr>
        <tr><td>Stabilisasi Bodi</td><td>5 sumbu (5.5 stop)</td><td>5 sumbu (8.0 stop)</td></tr>
        <tr><td>Titik Fokus Otomatis</td><td>425 titik fase</td><td>1053 titik lintas</td></tr>
        <tr><td>Jendela Bidik</td><td>OLED 2.36 juta titik</td><td>OLED 5.76 juta titik</td></tr>
        <tr><td>Layar Belakang</td><td>3.0 inci lipat samping</td><td>3.2 inci empat arah</td></tr>
        <tr><td>Slot Kartu</td><td>1x SD UHS-II</td><td>2x CFexpress Tipe B</td></tr>
        <tr><td>Daya Tahan Baterai</td><td>520 jepretan</td><td>740 jepretan</td></tr>
        <tr><td>Ketahanan Cuaca</td><td>Tahan percikan</td><td>Segel debu dan hujan</td></tr>
        <tr><td>Bobot Bodi</td><td>485 gram</td><td>670 gram</td></tr>
      </tbody>
    </table>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #ffffff;
  color: #111318;
  font-family: system-ui, -apple-system, sans-serif;
}

.pembuka {
  padding: 5cqh 5cqw 3.5cqh;
}

.label {
  display: block;
  font-size: clamp(9px, 2.1cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #0f766e;
  margin-bottom: 0.8cqh;
}

.pembuka h1 {
  font-size: clamp(17px, 4.8cqmin, 30px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.wadah-tabel {
  padding: 0 5cqw 8cqh;
}

.tabel {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-variant-numeric: tabular-nums;
}

.tabel th {
  position: sticky;
  top: 0;
  z-index: 5;
  text-align: left;
  background: #f2f5f7;
  color: #111318;
  padding: 2.2cqh 2.4cqw;
  font-size: clamp(10px, 2.4cqmin, 14px);
  font-weight: 700;
  border-bottom: 2px solid #111318;
}

.tabel th:first-child {
  border-radius: 1.4cqmin 0 0 0;
}

.tabel th:last-child {
  border-radius: 0 1.4cqmin 0 0;
  color: #0f766e;
}

.tabel td {
  padding: 2.2cqh 2.4cqw;
  font-size: clamp(10px, 2.3cqmin, 14px);
  line-height: 1.35;
  color: #363c48;
  border-bottom: 1px solid #e4e8ee;
}

.tabel td:first-child {
  font-weight: 600;
  color: #111318;
}

.tabel tbody tr:nth-child(even) td {
  background: #fafbfc;
}

@supports (animation-timeline: scroll()) {
  .tabel thead {
    animation: bayangKepala 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes bayangKepala {
  0%, 4% { filter: drop-shadow(0 0 0 rgba(17, 19, 24, 0)); }
  14%, 100% { filter: drop-shadow(0 0.8cqh 1.4cqh rgba(17, 19, 24, 0.14)); }
}`
  },
  {
    nama: "Panel Penuh Seperti Tirai",
    kategori: "Sticky",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Dipakai untuk cerita visual layar penuh, peluncuran kampanye, atau halaman pembuka bertema bab agar transisi antar suasana terasa dramatis.",
    butuh: [
      "3 sampai 4 panel layar penuh dengan kontras palet jelas antara panel sebelum dan sesudahnya",
      "Ilustrasi atau foto latar beresolusi 1920px dengan area gelap atau lapisan gradien untuk keterbacaan teks",
      "Judul singkat 2-4 kata per panel agar langsung tertangkap saat tirai menutup"
    ],
    prompt: "Buat 3 panel layar penuh yang saling menimpa seperti tirai saat halaman digulir. Setiap panel menggunakan position sticky, top 0, tinggi 100% tinggi layar, overflow clip, dan z-index bertingkat 1, 2, 3 sehingga panel berikutnya naik menutup panel sebelumnya. Tambahkan kedalaman dengan CSS animation-timeline linear dan fill-mode both agar konten panel pertama menyusut ke scale 0.92 dan opacity 0.35 pada rentang gulir 0%-50%, serta panel kedua pada 50%-100%. Isi tiap panel dengan pemandangan berlapis SVG atau foto WebP 1920px serta teks kontras tinggi. Di HP pertahankan tinggi satu layar penuh dengan teks ringkas. Pada prefers-reduced-motion atau tanpa animation-timeline, biarkan panel tetap saling menimpa tanpa animasi menyusut.",
    html: `<div class="layar">
  <section class="panel p1">
    <svg class="latar" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="480" fill="#0f2922"/>
      <circle cx="640" cy="110" r="78" fill="#1e4d3f"/>
      <path d="M0 320 Q180 210 380 290 T800 240 L800 480 L0 480 Z" fill="#163a30"/>
      <path d="M0 380 Q240 300 480 370 T800 330 L800 480 L0 480 Z" fill="#0a1f19"/>
    </svg>
    <div class="isi-panel">
      <span class="bab">BAGIAN 01</span>
      <div>
        <h1>Hutan Tropis Basah</h1>
        <p>Kanopi rapat menyimpan embun pagi dan menjaga kesejukan sepanjang tahun.</p>
      </div>
    </div>
  </section>
  <section class="panel p2">
    <svg class="latar" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="480" fill="#a84426"/>
      <circle cx="580" cy="148" r="92" fill="#e89b4b"/>
      <path d="M0 310 Q220 240 440 320 T800 280 L800 480 L0 480 Z" fill="#823018"/>
      <path d="M0 390 Q280 330 560 400 T800 360 L800 480 L0 480 Z" fill="#571e0d"/>
    </svg>
    <div class="isi-panel">
      <span class="bab">BAGIAN 02</span>
      <div>
        <h1>Lembah Tanah Merah</h1>
        <p>Angin sore mengukir punggung bukit hangat di bawah cahaya matahari rendah.</p>
      </div>
    </div>
  </section>
  <section class="panel p3">
    <svg class="latar" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="480" fill="#151b33"/>
      <path d="M0 160 Q260 60 520 150 T800 90" fill="none" stroke="#60a5fa" stroke-width="26" opacity="0.24"/>
      <path d="M0 210 Q240 120 500 200 T800 140" fill="none" stroke="#93c5fd" stroke-width="14" opacity="0.28"/>
      <path d="M0 350 Q200 290 420 355 T800 310 L800 480 L0 480 Z" fill="#0d1224"/>
    </svg>
    <div class="isi-panel">
      <span class="bab">BAGIAN 03</span>
      <div>
        <h1>Langit Malam Utara</h1>
        <p>Hening malam membuka bentang cakrawala luas penuh garis cahaya lembut.</p>
      </div>
    </div>
  </section>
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
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
  background: #0f2922;
  font-family: system-ui, -apple-system, sans-serif;
}

.panel {
  position: sticky;
  top: 0;
  height: 100cqh;
  overflow: clip;
  display: flex;
  box-shadow: 0 -2cqh 4cqh rgba(0, 0, 0, 0.28);
}

.p1 { z-index: 1; color: #f0f9f5; }
.p2 { z-index: 2; color: #fff8f3; }
.p3 { z-index: 3; color: #f2f6ff; }

.latar {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.isi-panel {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 7cqh 6cqw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.bab {
  font-size: clamp(9px, 2.2cqmin, 12px);
  font-weight: 700;
  letter-spacing: 0.16em;
  opacity: 0.88;
}

.isi-panel h1 {
  font-size: clamp(22px, 7.2cqmin, 48px);
  line-height: 1.05;
  letter-spacing: -0.03em;
  max-width: 16ch;
  margin-bottom: 1.8cqh;
}

.isi-panel p {
  font-size: clamp(11px, 2.9cqmin, 18px);
  line-height: 1.5;
  max-width: 40ch;
  opacity: 0.92;
}

@supports (animation-timeline: scroll()) {
  .p1 .isi-panel {
    animation: mundurSatu 1s linear both;
    animation-timeline: --gulir;
  }

  .p2 .isi-panel {
    animation: mundurDua 1s linear both;
    animation-timeline: --gulir;
  }
}

@keyframes mundurSatu {
  0%, 10% { transform: scale(1); opacity: 1; }
  50%, 100% { transform: scale(0.92); opacity: 0.35; }
}

@keyframes mundurDua {
  0%, 55% { transform: scale(1); opacity: 1; }
  100% { transform: scale(0.92); opacity: 0.35; }
}`
  },
  {
    nama: "Label Bab Saling Mendorong",
    kategori: "Sticky",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Dipakai untuk artikel panjang, catatan rilis, atau panduan dokumentasi agar pembaca selalu melihat judul bab aktif yang otomatis tergeser bab berikutnya.",
    butuh: [
      "3 atau lebih bab dengan tinggi isi minimal 80% tinggi layar per bab agar efek dorongan terasa jelas",
      "Label bab dengan latar solid dan tinggi ringkas sekitar 10% layar supaya tidak menutup banyak bacaan",
      "Tidak butuh JavaScript; efek dorong bekerja murni dari position sticky di dalam masing-masing elemen section"
    ],
    prompt: "Buat halaman artikel berbab di mana setiap label bab menempel di puncak layar lalu terdorong ke atas saat bab berikutnya tiba. Bungkus tiap bab dalam elemen section terpisah setinggi minimal 92% tinggi layar dan letakkan header label bab di dalamnya dengan position sticky, top 0, z-index 4, latar solid, dan garis pemisah tipis. Beri aksen warna berbeda pada penanda tiap bab. Tambahkan animasi masuk halus pada blok isi bab menggunakan animation-timeline view() dengan animation-range entry 0% entry 35%, timing linear, dan fill-mode both dari opacity 0.55 dan translateY 3% layar ke posisi normal. Tanpa aset gambar luar, cukup blok diagram vektor ringan. Di HP perkecil padding vertikal. Pada prefers-reduced-motion atau tanpa animation-timeline, isi bab tampil penuh dan label tetap saling mendorong.",
    html: `<div class="layar">
  <section class="bab">
    <header class="label-bab">
      <div class="judul-bab"><span class="tanda t1"></span><strong>Bab 01 — Gagasan Awal</strong></div>
      <span class="waktu">2 menit baca</span>
    </header>
    <div class="isi-bab">
      <div class="grafik g1">
        <svg viewBox="0 0 420 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="120" fill="#efe3d2"/>
          <circle cx="84" cy="60" r="34" fill="#b45309"/>
          <rect x="148" y="34" width="120" height="52" rx="10" fill="#d97706" opacity="0.35"/>
          <rect x="288" y="34" width="94" height="52" rx="10" fill="#1c1917"/>
        </svg>
      </div>
      <h2>Menemukan Masalah yang Layak Dipecahkan</h2>
      <p>Banyak produk gagal bukan karena kurang fitur, melainkan karena menyelesaikan masalah yang jarang dirasakan pengguna dalam keseharian mereka.</p>
      <p>Pada tahap ini tim mengumpulkan catatan lapangan, mengelompokkan keluhan berulang, dan membuang asumsi yang tidak didukung bukti nyata.</p>
    </div>
  </section>
  <section class="bab">
    <header class="label-bab">
      <div class="judul-bab"><span class="tanda t2"></span><strong>Bab 02 — Bentuk dan Ruang</strong></div>
      <span class="waktu">3 menit baca</span>
    </header>
    <div class="isi-bab">
      <div class="grafik g2">
        <svg viewBox="0 0 420 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="120" fill="#dcebe8"/>
          <rect x="34" y="24" width="160" height="72" rx="12" fill="#0f766e"/>
          <circle cx="268" cy="60" r="34" fill="#14b8a6" opacity="0.45"/>
          <circle cx="348" cy="60" r="22" fill="#134e4a"/>
        </svg>
      </div>
      <h2>Menyusun Hierarki yang Mudah Dipindai</h2>
      <p>Ruang kosong bukan sisa layar, melainkan alat bantu mata untuk membedakan mana informasi inti dan mana detail pendukung.</p>
      <p>Dengan skala huruf yang konsisten dan kontras tajam, pembaca dapat menemukan jawaban dalam lima detik pertama membuka halaman.</p>
    </div>
  </section>
  <section class="bab">
    <header class="label-bab">
      <div class="judul-bab"><span class="tanda t3"></span><strong>Bab 03 — Uji dan Rilis</strong></div>
      <span class="waktu">2 menit baca</span>
    </header>
    <div class="isi-bab">
      <div class="grafik g3">
        <svg viewBox="0 0 420 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="420" height="120" fill="#e2e5f7"/>
          <polyline points="36,88 128,66 218,74 310,34 384,42" fill="none" stroke="#4338ca" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="310" cy="34" r="9" fill="#4338ca"/>
        </svg>
      </div>
      <h2>Mengukur Dampak Setelah Tayang</h2>
      <p>Peluncuran hanyalah awal pengamatan. Kecepatan muat, tingkat keterbacaan di ponsel, dan umpan balik langsung menjadi dasar perbaikan pekan berikutnya.</p>
      <p>Perubahan kecil yang konsisten menjaga produk tetap ringan dan relevan tanpa perlu perombakan besar setiap tahun.</p>
    </div>
  </section>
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
  background: #f8f5f0;
  color: #1c1917;
  font-family: system-ui, -apple-system, sans-serif;
}

.bab {
  min-height: 94cqh;
  position: relative;
}

.label-bab {
  position: sticky;
  top: 0;
  z-index: 4;
  padding: 2.6cqh 5cqw;
  background: #f8f5f0;
  border-top: 1px solid rgba(28, 25, 23, 0.1);
  border-bottom: 1px solid rgba(28, 25, 23, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2cqw;
}

.judul-bab {
  display: flex;
  align-items: center;
  gap: 2cqw;
  font-size: clamp(11px, 2.6cqmin, 15px);
}

.tanda {
  width: 2cqmin;
  height: 2cqmin;
  border-radius: 50%;
  flex: 0 0 auto;
}

.t1 { background: #b45309; }
.t2 { background: #0f766e; }
.t3 { background: #4338ca; }

.waktu {
  font-size: clamp(10px, 2.2cqmin, 13px);
  color: #57534e;
  white-space: nowrap;
}

.isi-bab {
  padding: 4.5cqh 5cqw 8cqh;
  display: flex;
  flex-direction: column;
  gap: 2.6cqh;
  max-width: 68ch;
}

.grafik {
  width: 100%;
  height: 28cqh;
  border-radius: 2.2cqmin;
  overflow: hidden;
}

.grafik svg {
  width: 100%;
  height: 100%;
  display: block;
}

.isi-bab h2 {
  font-size: clamp(16px, 4.6cqmin, 28px);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.isi-bab p {
  font-size: clamp(11px, 2.6cqmin, 16px);
  line-height: 1.6;
  color: #44403c;
}

@supports (animation-timeline: scroll()) {
  .isi-bab {
    animation: masukBab 1s linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 35%;
  }
}

@keyframes masukBab {
  0% { opacity: 0.55; transform: translateY(3cqh); }
  100% { opacity: 1; transform: translateY(0); }
}`
  }
);
