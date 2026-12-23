KOMPONEN.push(
  {
    nama: "Hero dua kolom",
    kategori: "Blok halaman",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di bagian paling atas halaman utama untuk memperkenalkan produk dan visual utamanya secara seimbang.",
    butuh: [
      "Visual utama 1200x960px format WebP atau ilustrasi vektor SVG yang bersih di latar terang",
      "Judul utama 5-8 kata, deskripsi 18-28 kata, dan maksimal 2 tombol aksi",
      "Komposisi 2-3 angka ringkas sebagai bukti singkat di kartu visual",
      "Tanpa library tambahan; mendukung semua browser modern dengan CSS Grid dan Container Queries"
    ],
    prompt: "Buat blok hero dua kolom bergaya editorial di latar krem hangat dengan teks gelap kontras tinggi. Struktur terdiri dari kolom kiri berisi lencana singkat, judul besar, paragraf ringkas, dan dua tombol aksi minimal 44px, serta kolom kanan berisi tumpukan kartu visual berlapis. Tambahkan animasi apung halus pada kartu visual sejauh 6px dengan durasi 4.8 detik ease-in-out berulang, serta angkat tombol 2px selama 220ms cubic-bezier(0.22, 1, 0.36, 1) saat hover atau fokus. Siapkan gambar produk WebP 1200px atau SVG berlapis. Di layar HP, susun vertikal menjadi satu kolom dengan jarak lega. Matikan animasi apung pada prefers-reduced-motion dan tampilkan posisi diam yang rapi sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="hero" aria-labelledby="j-hero">
    <div class="teks">
      <span class="lencana">Edisi Arsip 2.4</span>
      <h1 id="j-hero" class="judul">Rancang arsip digital yang tetap terbaca puluhan tahun</h1>
      <p class="sub">Tata dokumen, riset, dan koleksi visual tim dalam satu ruang terstruktur dengan pencarian instan tanpa ketergantungan format tertutup.</p>
      <div class="aksi">
        <button type="button" class="tmbl utama">Mulai ruang kerja</button>
        <button type="button" class="tmbl garis">Lihat contoh arsip</button>
      </div>
    </div>
    <div class="visual" aria-hidden="true">
      <div class="kartu latar">
        <div class="baris-mini"><span></span><span></span></div>
        <div class="blok-mini"></div>
      </div>
      <div class="kartu depan">
        <div class="kepala-k">
          <span class="titik"></span>
          <span class="label-k">Indeks Koleksi</span>
          <span class="status-k">Sinkron</span>
        </div>
        <svg class="grafik" viewBox="0 0 280 120" fill="none">
          <defs>
            <linearGradient id="gHero" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c2410c" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#c2410c" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M10 96 C55 88, 72 48, 120 56 C168 64, 196 22, 270 18 L270 112 L10 112 Z" fill="url(#gHero)"/>
          <path d="M10 96 C55 88, 72 48, 120 56 C168 64, 196 22, 270 18" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>
          <circle cx="120" cy="56" r="5" fill="#fff" stroke="#c2410c" stroke-width="3"/>
          <circle cx="270" cy="18" r="5" fill="#c2410c"/>
        </svg>
        <div class="metrik">
          <div>
            <strong>14.820</strong>
            <span>Dokumen terindeks</span>
          </div>
          <div>
            <strong>99,98%</strong>
            <span>Integritas berkas</span>
          </div>
        </div>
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
  background: radial-gradient(circle at 85% 15%, #efe6d8 0%, #f7f5f0 55%, #f3efe7 100%);
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 4cqw, 48px);
}

.hero {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
  gap: clamp(20px, 4.5cqw, 52px);
  align-items: center;
}

.teks {
  display: grid;
  gap: clamp(12px, 2.2cqh, 20px);
  justify-items: start;
}

.lencana {
  font-size: clamp(11px, 1.3cqw, 13px);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9a3412;
  background: #ffedd5;
  border: 1px solid #fed7aa;
  padding: 6px 12px;
  border-radius: 999px;
}

.judul {
  font-size: clamp(24px, 4.2cqw, 48px);
  line-height: 1.08;
  letter-spacing: -0.03em;
  font-weight: 750;
  color: #18181b;
}

.sub {
  font-size: clamp(14px, 1.7cqw, 17px);
  line-height: 1.55;
  color: #44403c;
  max-width: 46ch;
}

.aksi {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}

.tmbl {
  min-height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  font: 600 clamp(13px, 1.5cqw, 15px)/1 system-ui, sans-serif;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease, box-shadow 220ms ease;
}

.tmbl.utama {
  background: #18181b;
  color: #fafaf9;
}

.tmbl.utama:hover {
  background: #c2410c;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(194, 65, 12, 0.24);
}

.tmbl.garis {
  background: transparent;
  color: #18181b;
  border-color: #a8a29e;
}

.tmbl.garis:hover {
  border-color: #18181b;
  background: rgba(24, 24, 27, 0.05);
  transform: translateY(-2px);
}

.tmbl:focus-visible {
  outline: 3px solid #c2410c;
  outline-offset: 2px;
}

.visual {
  position: relative;
  padding: clamp(14px, 3cqw, 28px) 0 clamp(8px, 2cqw, 18px) clamp(10px, 2cqw, 20px);
}

.kartu {
  border-radius: 18px;
  border: 1px solid rgba(24, 24, 27, 0.1);
}

.kartu.latar {
  position: absolute;
  inset: 0 clamp(16px, 3cqw, 28px) clamp(20px, 4cqh, 36px) 0;
  background: linear-gradient(145deg, #e7ded0, #dcd0be);
  padding: 16px;
  display: grid;
  align-content: space-between;
  transform: rotate(-2.5deg);
}

.baris-mini {
  display: flex;
  gap: 8px;
}

.baris-mini span {
  height: 8px;
  width: 36px;
  border-radius: 99px;
  background: rgba(24, 24, 27, 0.14);
}

.blok-mini {
  height: 44px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.45);
}

.kartu.depan {
  position: relative;
  background: #ffffff;
  padding: clamp(16px, 2.5cqw, 24px);
  box-shadow: 0 20px 44px rgba(24, 24, 27, 0.1);
  display: grid;
  gap: 14px;
  animation: apung 4.8s ease-in-out infinite;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.visual:hover .kartu.depan {
  animation-play-state: paused;
  transform: translateY(-4px) scale(1.01);
}

.kepala-k {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

.titik {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #c2410c;
}

.status-k {
  margin-left: auto;
  font-size: 12px;
  color: #166534;
  background: #dcfce7;
  padding: 3px 10px;
  border-radius: 999px;
}

.grafik {
  width: 100%;
  height: auto;
  display: block;
}

.metrik {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0ece4;
}

.metrik strong {
  display: block;
  font-size: clamp(18px, 2.4cqw, 24px);
  letter-spacing: -0.02em;
  color: #18181b;
}

.metrik span {
  font-size: 12px;
  color: #57534e;
}

@keyframes apung {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kartu.depan {
    animation: none;
  }
  .tmbl,
  .kartu.depan {
    transition: none;
  }
}`
  },
  {
    nama: "Deretan logo mitra",
    kategori: "Blok halaman",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di bawah hero untuk menampilkan daftar klien atau lembaga mitra dengan gerak pita yang tenang.",
    butuh: [
      "6-10 logo mitra format SVG monokrom dengan rasio lebar seragam sekitar 3:1",
      "Satu baris judul pengantar 5-8 kata yang menjelaskan konteks kemitraan",
      "Tombol jeda gerak yang dapat diakses keyboard untuk kepatuhan aksesibilitas",
      "Tanpa library JS; memakai CSS keyframes dan mask-image yang didukung luas"
    ],
    prompt: "Buat blok deretan logo mitra di atas latar putih bersih dengan pudar lembut di tepi kiri dan kanan. Susun tajuk ringkas, tombol jeda gerak berbasis checkbox minimal 40px, dan dua salinan jalur berisi 6 logo vektor monokrom dalam kartu tipis agar putaran pita mulus tanpa putus. Jalankan gerak mendatar sejauh -50% selama 22 detik linear berulang, dan jeda otomatis saat pointer melayang, kartu difokuskan, atau tombol jeda aktif. Saat kartu difokuskan, perbesar skala 1.04 selama 200ms ease-out. Gunakan aset SVG monokrom seragam. Di HP, perkecil ukuran kartu agar tetap terbaca. Pada prefers-reduced-motion, hentikan pita berjalan dan susun logo sebagai kisi statis, sekaligus menjadi cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="bagian" aria-labelledby="j-mitra">
    <div class="atas">
      <div class="tajuk">
        <p class="kecil">Kemitraan Riset</p>
        <h2 id="j-mitra" class="judul">Dipercaya studio independen dan lembaga arsip</h2>
      </div>
      <input type="checkbox" id="jeda-logo" class="cek-jeda">
      <label for="jeda-logo" class="tmbl-jeda">
        <span class="t-jeda">Jeda gerak</span>
        <span class="t-putar">Putar gerak</span>
      </label>
    </div>
    <div class="pita" role="region" aria-label="Daftar logo mitra">
      <div class="jalur">
        <div class="grup">
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="3" width="10" height="22" rx="2" fill="currentColor"/><rect x="15" y="10" width="10" height="15" rx="2" fill="currentColor" opacity="0.45"/></svg>
            <span>Nusa Studio</span>
          </div>
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="currentColor"/></svg>
            <span>Kala Lab</span>
          </div>
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 22 L14 5 L24 22 Z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/></svg>
            <span>Loka Data</span>
          </div>
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 7 H23 M5 14 H17 M5 21 H23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
            <span>Teras Karya</span>
          </div>
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><polygon points="14,3 25,14 14,25 3,14" fill="none" stroke="currentColor" stroke-width="2.8"/></svg>
            <span>Pijar Media</span>
          </div>
          <div class="logo" tabindex="0">
            <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="10" cy="14" r="7" fill="currentColor" opacity="0.35"/><circle cx="18" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>
            <span>Gema Arsip</span>
          </div>
        </div>
        <div class="grup" aria-hidden="true">
          <div class="logo">
            <svg viewBox="0 0 28 28"><rect x="3" y="3" width="10" height="22" rx="2" fill="currentColor"/><rect x="15" y="10" width="10" height="15" rx="2" fill="currentColor" opacity="0.45"/></svg>
            <span>Nusa Studio</span>
          </div>
          <div class="logo">
            <svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="currentColor"/></svg>
            <span>Kala Lab</span>
          </div>
          <div class="logo">
            <svg viewBox="0 0 28 28"><path d="M4 22 L14 5 L24 22 Z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/></svg>
            <span>Loka Data</span>
          </div>
          <div class="logo">
            <svg viewBox="0 0 28 28"><path d="M5 7 H23 M5 14 H17 M5 21 H23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
            <span>Teras Karya</span>
          </div>
          <div class="logo">
            <svg viewBox="0 0 28 28"><polygon points="14,3 25,14 14,25 3,14" fill="none" stroke="currentColor" stroke-width="2.8"/></svg>
            <span>Pijar Media</span>
          </div>
          <div class="logo">
            <svg viewBox="0 0 28 28"><circle cx="10" cy="14" r="7" fill="currentColor" opacity="0.35"/><circle cx="18" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>
            <span>Gema Arsip</span>
          </div>
        </div>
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
  background: #ffffff;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 4cqw, 44px);
}

.bagian {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  gap: clamp(18px, 3.5cqh, 32px);
}

.atas {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.kecil {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1d4ed8;
  margin-bottom: 6px;
}

.judul {
  font-size: clamp(20px, 3cqw, 30px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.cek-jeda {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.tmbl-jeda {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #1e293b;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  transition: background-color 200ms ease, border-color 200ms ease;
}

.tmbl-jeda:hover {
  background: #eff6ff;
  border-color: #1d4ed8;
  color: #1d4ed8;
}

.cek-jeda:focus-visible + .tmbl-jeda {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}

.t-putar {
  display: none;
}

.cek-jeda:checked + .tmbl-jeda .t-jeda {
  display: none;
}

.cek-jeda:checked + .tmbl-jeda .t-putar {
  display: inline;
}

.pita {
  overflow: hidden;
  padding: 8px 0;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}

.jalur {
  display: flex;
  width: max-content;
  gap: clamp(12px, 2cqw, 20px);
  animation: geser 22s linear infinite;
}

.pita:hover .jalur,
.pita:focus-within .jalur {
  animation-play-state: paused;
}

.atas:has(.cek-jeda:checked) ~ .pita .jalur {
  animation-play-state: paused;
}

.grup {
  display: flex;
  gap: clamp(12px, 2cqw, 20px);
}

.logo {
  min-height: 56px;
  padding: 12px clamp(16px, 2.4cqw, 26px);
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #334155;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: clamp(14px, 1.5cqw, 16px);
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: transform 200ms ease-out, border-color 200ms ease, color 200ms ease, background-color 200ms ease;
}

.logo svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.logo:hover,
.logo:focus-visible {
  color: #0f172a;
  background: #ffffff;
  border-color: #1d4ed8;
  transform: scale(1.04);
  outline: none;
}

@keyframes geser {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pita {
    mask-image: none;
    -webkit-mask-image: none;
  }
  .jalur {
    animation: none;
    width: 100%;
    flex-wrap: wrap;
  }
  .grup[aria-hidden="true"] {
    display: none;
  }
  .grup {
    flex-wrap: wrap;
    width: 100%;
  }
  .tmbl-jeda {
    display: none;
  }
}`
  },
  {
    nama: "Bento fitur",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk memamerkan 4-5 keunggulan utama produk dalam kisi asimetris dengan hierarki visual jelas.",
    butuh: [
      "1 fitur unggulan utama dan 3 fitur pendukung dengan judul 2-4 kata serta deskripsi singkat",
      "Diagram mikro SVG atau tangkapan layar UI beresolusi tinggi dengan latar serasi",
      "Angka metrik nyata untuk kartu sorotan agar tidak sekadar dekorasi",
      "CSS Grid dan Container Queries untuk susunan asimetris di layar lebar"
    ],
    prompt: "Buat blok bento fitur bertema hijau hutan gelap dengan aksen mint yang berkontras tinggi. Susun 4 kartu dalam CSS Grid asimetris: pada kontainer minimal 680px gunakan 3 kolom dengan kartu pertama melebar 2 kolom, kartu kedua memanjang 2 baris, dan dua kartu ringkas di bawahnya. Setiap kartu dapat difokuskan dengan keyboard dan memiliki diagram vektor mikro inline. Saat hover atau fokus, angkat kartu 4px selama 260ms cubic-bezier(0.22, 1, 0.36, 1), perjelas garis tepi, dan gerakkan elemen diagram mikro dengan scale atau translate. Di layar HP, susun semua kartu dalam satu kolom penuh tanpa terpotong. Hentikan transisi gerak pada prefers-reduced-motion dan jaga seluruh kartu tampil lengkap sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="wadah" aria-labelledby="j-bento">
    <header class="kepala">
      <p class="label">Arsitektur Sistem</p>
      <h2 id="j-bento" class="judul">Empat pilar kerja dalam satu kisi</h2>
    </header>
    <div class="kisi">
      <article class="kartu lebar" tabindex="0">
        <div class="isi">
          <span class="tag">Pencarian Semantik</span>
          <h3>Temukan kutipan dari ribuan halaman dalam hitungan milidetik</h3>
          <p>Indeks lokal menyaring metadata, catatan kaki, dan lampiran tanpa perlu membuka berkas satu per satu.</p>
        </div>
        <svg class="ilustrasi" viewBox="0 0 220 90" aria-hidden="true">
          <rect x="6" y="14" width="208" height="22" rx="11" fill="#0c1915" stroke="#34d399" stroke-width="1.5"/>
          <circle cx="22" cy="25" r="5" fill="#6ee7b7"/>
          <rect x="34" y="22" width="88" height="6" rx="3" fill="#a7f3d0" opacity="0.7"/>
          <rect class="batang b1" x="12" y="52" width="58" height="26" rx="8" fill="#1b352d"/>
          <rect class="batang b2" x="80" y="48" width="64" height="30" rx="8" fill="#23473c"/>
          <rect class="batang b3" x="154" y="56" width="54" height="22" rx="8" fill="#1b352d"/>
        </svg>
      </article>
      <article class="kartu tinggi" tabindex="0">
        <span class="tag">Riwayat Versi</span>
        <h3>Bandingkan tiap revisi naskah secara berdampingan</h3>
        <p>Setiap suntingan tersimpan sebagai titik pulih ringan yang bisa dikembalikan kapan saja.</p>
        <div class="linimasa" aria-hidden="true">
          <div class="titik-v aktif"><span>v2.4</span><small>Hari ini</small></div>
          <div class="titik-v"><span>v2.3</span><small>Kemarin</small></div>
          <div class="titik-v"><span>v2.2</span><small>12 Nov</small></div>
        </div>
      </article>
      <article class="kartu" tabindex="0">
        <span class="tag">Kecepatan</span>
        <p class="angka">18 ms</p>
        <p>Rata-rata waktu muat dokumen panjang di jaringan seluler.</p>
      </article>
      <article class="kartu" tabindex="0">
        <span class="tag">Enkripsi Lokal</span>
        <h3>Kunci tetap di perangkat Anda</h3>
        <p>Salinan cadangan terenkripsi ujung ke ujung sebelum menyentuh peladen.</p>
      </article>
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
  background: #0c1915;
  color: #ecfdf5;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(16px, 3.8cqw, 40px);
}

.wadah {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  display: grid;
  gap: clamp(16px, 3cqh, 28px);
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6ee7b7;
  margin-bottom: 6px;
}

.judul {
  font-size: clamp(22px, 3.4cqw, 34px);
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.kisi {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(12px, 2cqw, 18px);
}

@container (min-width: 680px) {
  .kisi {
    grid-template-columns: repeat(3, 1fr);
  }
  .kartu.lebar {
    grid-column: span 2;
    grid-template-columns: 1.15fr 0.85fr;
    align-items: center;
  }
  .kartu.tinggi {
    grid-row: span 2;
  }
}

.kartu {
  background: linear-gradient(160deg, #152b24 0%, #10211c 100%);
  border: 1px solid rgba(110, 231, 183, 0.16);
  border-radius: 18px;
  padding: clamp(16px, 2.5cqw, 24px);
  display: grid;
  gap: 10px;
  align-content: start;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, box-shadow 260ms ease;
}

.kartu:hover,
.kartu:focus-visible {
  transform: translateY(-4px);
  border-color: rgba(110, 231, 183, 0.55);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.32);
  outline: none;
}

.kartu:focus-visible {
  outline: 2px solid #6ee7b7;
  outline-offset: 2px;
}

.tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #6ee7b7;
}

.kartu h3 {
  font-size: clamp(17px, 2cqw, 21px);
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: #f0fdf4;
}

.kartu p {
  font-size: clamp(13px, 1.45cqw, 15px);
  line-height: 1.5;
  color: #b7dfd0;
}

.angka {
  font-size: clamp(32px, 4.5cqw, 46px) !important;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #6ee7b7 !important;
  line-height: 1.05 !important;
}

.ilustrasi {
  width: 100%;
  height: auto;
  display: block;
}

.batang {
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), fill 300ms ease;
  transform-box: fill-box;
  transform-origin: bottom;
}

.kartu:hover .b1,
.kartu:focus-visible .b1 {
  transform: scaleY(1.12);
}

.kartu:hover .b2,
.kartu:focus-visible .b2 {
  transform: scaleY(1.2);
  fill: #34d399;
}

.kartu:hover .b3,
.kartu:focus-visible .b3 {
  transform: scaleY(1.15);
}

.linimasa {
  margin-top: 8px;
  display: grid;
  gap: 10px;
}

.titik-v {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(12, 25, 21, 0.7);
  border: 1px solid rgba(110, 231, 183, 0.14);
  font-size: 13px;
  transition: transform 240ms ease;
}

.titik-v.aktif {
  border-color: #34d399;
  color: #6ee7b7;
  font-weight: 700;
}

.kartu:hover .titik-v.aktif,
.kartu:focus-visible .titik-v.aktif {
  transform: translateX(4px);
}

@media (prefers-reduced-motion: reduce) {
  .kartu,
  .batang,
  .titik-v {
    transition: none;
  }
}`
  },
  {
    nama: "Tanya jawab",
    kategori: "Blok halaman",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di halaman produk atau harga untuk menjawab pertanyaan berulang secara ringkas tanpa memenuhi layar.",
    butuh: [
      "4-7 pasang pertanyaan (maksimal 12 kata) dan jawaban (2-3 kalimat padat)",
      "Gunakan elemen HTML asli details dan summary agar langsung bisa dioperasikan keyboard",
      "Atribut name yang sama pada details bila ingin hanya satu jawaban terbuka sekaligus",
      "Tanpa JavaScript; kompatibel dengan seluruh browser modern"
    ],
    prompt: "Buat blok tanya jawab bergaya editorial hangat dengan latar gading dan kartu putih berbingkai halus. Di kontainer minimal 720px, bagi menjadi dua kolom: tajuk pengantar di kiri dan 4 elemen details-summary dengan atribut name seragam di kanan. Pastikan tinggi sentuh tiap summary minimal 48px dengan ikon tambah dari CSS yang berputar 45 derajat selama 240ms cubic-bezier(0.22, 1, 0.36, 1) saat terbuka, serta isi jawaban muncul dengan opacity dan translateY dari -6px ke 0 selama 240ms. Tidak membutuhkan aset gambar eksternal. Di layar HP, susun menjadi satu kolom penuh. Pada prefers-reduced-motion, hilangkan animasi rotasi dan geser, serta biarkan details terbuka seketika sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="wadah" aria-labelledby="j-faq">
    <div class="pengantar">
      <p class="label">Pertanyaan Umum</p>
      <h2 id="j-faq" class="judul">Hal yang sering ditanyakan sebelum mulai</h2>
      <p class="ket">Semua paket sudah termasuk ekspor data penuh dalam format terbuka tanpa biaya tersembunyi.</p>
    </div>
    <div class="daftar">
      <details class="item" name="faq" open>
        <summary class="tanya">
          <span>Apakah data tetap menjadi milik tim kami sepenuhnya?</span>
          <span class="ikon" aria-hidden="true"></span>
        </summary>
        <div class="jawab">
          <p>Ya. Anda dapat mengekspor seluruh berkas, riwayat versi, dan metadata ke format JSON atau Markdown kapan saja dengan satu klik.</p>
        </div>
      </details>
      <details class="item" name="faq">
        <summary class="tanya">
          <span>Berapa lama proses migrasi dari ruang kerja lama?</span>
          <span class="ikon" aria-hidden="true"></span>
        </summary>
        <div class="jawab">
          <p>Untuk koleksi di bawah 5.000 dokumen, alat impor otomatis biasanya selesai dalam 10 hingga 15 menit sambil menjaga struktur folder.</p>
        </div>
      </details>
      <details class="item" name="faq">
        <summary class="tanya">
          <span>Bisakah beberapa anggota menyunting dokumen yang sama?</span>
          <span class="ikon" aria-hidden="true"></span>
        </summary>
        <div class="jawab">
          <p>Bisa. Perubahan disinkronkan secara langsung dengan penanda kursor dan riwayat revisi terpisah untuk setiap kontributor.</p>
        </div>
      </details>
      <details class="item" name="faq">
        <summary class="tanya">
          <span>Apakah tersedia akses baca luring saat tanpa internet?</span>
          <span class="ikon" aria-hidden="true"></span>
        </summary>
        <div class="jawab">
          <p>Koleksi yang ditandai favorit otomatis tersimpan di penyimpanan lokal perangkat dan akan tersinkron kembali begitu koneksi pulih.</p>
        </div>
      </details>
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
  background: #faf8f5;
  color: #1c1917;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(16px, 4cqw, 44px);
}

.wadah {
  width: 100%;
  max-width: 1020px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(20px, 4cqw, 48px);
  align-items: start;
}

@container (min-width: 720px) {
  .wadah {
    grid-template-columns: 0.85fr 1.15fr;
  }
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b45309;
  margin-bottom: 8px;
}

.judul {
  font-size: clamp(22px, 3.4cqw, 36px);
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin-bottom: 12px;
}

.ket {
  font-size: clamp(14px, 1.5cqw, 16px);
  line-height: 1.55;
  color: #57534e;
  max-width: 38ch;
}

.daftar {
  display: grid;
  gap: 10px;
}

.item {
  background: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 14px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}

.item[open] {
  border-color: #d6c5b3;
  box-shadow: 0 10px 26px rgba(28, 25, 23, 0.06);
}

.tanya {
  list-style: none;
  min-height: 52px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  cursor: pointer;
  font-size: clamp(14px, 1.6cqw, 16px);
  font-weight: 650;
  line-height: 1.35;
  color: #1c1917;
  border-radius: 14px;
}

.tanya::-webkit-details-marker {
  display: none;
}

.tanya:focus-visible {
  outline: 3px solid #b45309;
  outline-offset: 2px;
}

.ikon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  position: relative;
}

.ikon::before,
.ikon::after {
  content: "";
  position: absolute;
  inset: 50% auto auto 50%;
  width: 14px;
  height: 2px;
  border-radius: 2px;
  background: #b45309;
  transform: translate(-50%, -50%);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ikon::after {
  transform: translate(-50%, -50%) rotate(90deg);
}

.item[open] .ikon::before {
  transform: translate(-50%, -50%) rotate(45deg);
}

.item[open] .ikon::after {
  transform: translate(-50%, -50%) rotate(135deg);
}

.jawab {
  padding: 0 18px 18px;
  color: #44403c;
  font-size: clamp(13px, 1.45cqw, 15px);
  line-height: 1.6;
  animation: buka 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes buka {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ikon::before,
  .ikon::after,
  .item {
    transition: none;
  }
  .jawab {
    animation: none;
  }
}`
  },
  {
    nama: "Carousel testimoni",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk menampilkan beberapa ulasan pengguna secara bergantian tanpa memanjangkan halaman.",
    butuh: [
      "3-5 kutipan pengguna asli sepanjang 20-35 kata agar tinggi kartu tetap seimbang",
      "Foto potret 120x120px format WebP atau avatar monogram SVG untuk tiap narasumber",
      "Nama lengkap, jabatan, dan nama organisasi yang jelas",
      "Kontrol radio atau tombol panah yang mendukung navigasi keyboard penuh"
    ],
    prompt: "Buat carousel testimoni editorial di atas latar pasir hangat dengan kartu krem bersih dan aksen hijau sage. Gunakan tiga input radio asli tersembunyi secara visual yang menggerakkan rel 300% lebar menggunakan transform translateX sebesar 0%, -33.333%, dan -66.666% selama 480ms cubic-bezier(0.22, 1, 0.36, 1). Sediakan label indikator bernomor dan label panah sebelumnya-berikutnya berukuran minimal 40px agar nyaman disentuh serta bisa dinavigasi dengan tombol panah keyboard. Siapkan avatar 120px atau SVG monogram. Di layar HP, sesuaikan ukuran kutipan dan rapatkan padding agar muat tanpa terpotong. Pada prefers-reduced-motion, hilangkan transisi geser agar perpindahan langsung terjadi, sekaligus menjadi cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="wadah" aria-labelledby="j-uji">
    <input type="radio" name="uji" id="u1" class="rad" checked>
    <input type="radio" name="uji" id="u2" class="rad">
    <input type="radio" name="uji" id="u3" class="rad">
    <div class="atas">
      <div>
        <p class="label">Cerita Pengguna</p>
        <h2 id="j-uji" class="judul">Dipakai tim riset dan editorial setiap hari</h2>
      </div>
      <div class="panah" aria-label="Navigasi testimoni">
        <label for="u3" class="tmbl-p p-prev s1" aria-label="Testimoni sebelumnya">&#8592;</label>
        <label for="u2" class="tmbl-p p-next s1" aria-label="Testimoni berikutnya">&#8594;</label>
        <label for="u1" class="tmbl-p p-prev s2" aria-label="Testimoni sebelumnya">&#8592;</label>
        <label for="u3" class="tmbl-p p-next s2" aria-label="Testimoni berikutnya">&#8594;</label>
        <label for="u2" class="tmbl-p p-prev s3" aria-label="Testimoni sebelumnya">&#8592;</label>
        <label for="u1" class="tmbl-p p-next s3" aria-label="Testimoni berikutnya">&#8594;</label>
      </div>
    </div>
    <div class="jendela">
      <div class="rel">
        <article class="kartu">
          <p class="kutip">"Waktu pencarian arsip proyek kami turun dari belasan menit menjadi beberapa detik. Tim baru pun langsung paham alur penamaannya."</p>
          <div class="penulis">
            <svg class="avatar" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#2f5d50"/><text x="22" y="27" text-anchor="middle" fill="#fffdf9" font-size="15" font-weight="700" font-family="system-ui">NR</text></svg>
            <div>
              <strong>Nadia Rahmawati</strong>
              <span>Kepala Riset, Nusa Studio</span>
            </div>
          </div>
        </article>
        <article class="kartu">
          <p class="kutip">"Kami memindahkan enam tahun dokumentasi desain tanpa satu pun tautan rusak. Fitur perbandingan revisinya sangat membantu rapat tinjauan."</p>
          <div class="penulis">
            <svg class="avatar" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#8c4a27"/><text x="22" y="27" text-anchor="middle" fill="#fffdf9" font-size="15" font-weight="700" font-family="system-ui">BP</text></svg>
            <div>
              <strong>Bagas Pratama</strong>
              <span>Direktur Produk, Kala Lab</span>
            </div>
          </div>
        </article>
        <article class="kartu">
          <p class="kutip">"Akses luring membuat kurator lapangan tetap bisa mencatat koleksi dari daerah minim sinyal, lalu semuanya tersinkron rapi di kantor."</p>
          <div class="penulis">
            <svg class="avatar" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#334155"/><text x="22" y="27" text-anchor="middle" fill="#fffdf9" font-size="15" font-weight="700" font-family="system-ui">SL</text></svg>
            <div>
              <strong>Sinta Lestari</strong>
              <span>Kurator Arsip, Gema Arsip</span>
            </div>
          </div>
        </article>
      </div>
    </div>
    <div class="indikator" role="tablist" aria-label="Pilih testimoni">
      <label for="u1" class="titik t1">01</label>
      <label for="u2" class="titik t2">02</label>
      <label for="u3" class="titik t3">03</label>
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
  background: #f4efe6;
  color: #1e1b18;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 4cqw, 44px);
}

.wadah {
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  display: grid;
  gap: clamp(14px, 3cqh, 24px);
  position: relative;
}

.rad {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.atas {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2f5d50;
  margin-bottom: 6px;
}

.judul {
  font-size: clamp(20px, 3.2cqw, 32px);
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.panah {
  display: flex;
  gap: 8px;
}

.tmbl-p {
  display: none;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid #cfc6b8;
  background: #fffdf9;
  color: #1e1b18;
  font-size: 18px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease;
}

.tmbl-p:hover {
  background: #2f5d50;
  border-color: #2f5d50;
  color: #fffdf9;
  transform: scale(1.05);
}

#u1:checked ~ .atas .s1,
#u2:checked ~ .atas .s2,
#u3:checked ~ .atas .s3 {
  display: inline-flex;
}

.jendela {
  overflow: hidden;
  border-radius: 20px;
  background: #fffdf9;
  border: 1px solid #e5dccf;
  box-shadow: 0 16px 36px rgba(30, 27, 24, 0.07);
}

.rel {
  display: flex;
  width: 300%;
  transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
}

#u1:checked ~ .jendela .rel {
  transform: translateX(0%);
}

#u2:checked ~ .jendela .rel {
  transform: translateX(-33.3333%);
}

#u3:checked ~ .jendela .rel {
  transform: translateX(-66.6666%);
}

.kartu {
  width: 33.3333%;
  padding: clamp(20px, 4cqw, 40px);
  display: grid;
  gap: clamp(16px, 3cqh, 24px);
  align-content: space-between;
}

.kutip {
  font-size: clamp(16px, 2.5cqw, 24px);
  line-height: 1.42;
  letter-spacing: -0.015em;
  color: #1e1b18;
  font-weight: 500;
}

.penulis {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}

.penulis strong {
  display: block;
  font-size: 15px;
  color: #1e1b18;
}

.penulis span {
  font-size: 13px;
  color: #5c554c;
}

.indikator {
  display: flex;
  gap: 8px;
}

.titik {
  min-width: 44px;
  min-height: 40px;
  border-radius: 999px;
  border: 1px solid #d5ccbe;
  background: #fffdf9;
  color: #5c554c;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
}

#u1:checked ~ .indikator .t1,
#u2:checked ~ .indikator .t2,
#u3:checked ~ .indikator .t3 {
  background: #2f5d50;
  border-color: #2f5d50;
  color: #fffdf9;
}

#u1:focus-visible ~ .indikator .t1,
#u2:focus-visible ~ .indikator .t2,
#u3:focus-visible ~ .indikator .t3 {
  outline: 3px solid #2f5d50;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .rel,
  .tmbl-p,
  .titik {
    transition: none;
  }
}`
  },
  {
    nama: "Ajakan bertindak",
    kategori: "Blok halaman",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di bagian akhir halaman utama untuk mendorong pengunjung mendaftar atau menjadwalkan demo.",
    butuh: [
      "Satu pesan utama 5-9 kata dengan nilai tawaran yang konkret",
      "1 tombol aksi utama berkontras tinggi dan 1 tombol sekunder opsional",
      "Catatan jaminan singkat di bawah tombol (misal uji coba tanpa kartu kredit)",
      "Latar gradien berlapis CSS; tanpa aset foto berat agar muat instan"
    ],
    prompt: "Buat blok ajakan bertindak berbentuk kartu gelap biru malam di atas kanvas abu lembut, dengan cahaya gradien radial halus yang melayang pelan. Susun label kecil, judul display besar, satu kalimat penjelas, tombol utama kuning amber berkontras tinggi dengan ikon panah yang bergeser 4px selama 220ms cubic-bezier(0.22, 1, 0.36, 1) saat hover atau fokus, tombol sekunder bergaris, serta catatan jaminan di bawahnya. Gerakkan pendar latar sejauh 18px dan skala 1.08 selama 9 detik ease-in-out berulang. Tidak butuh foto luar. Di HP, tumpuk tombol penuh selebar kartu dengan tinggi minimal 44px. Matikan animasi pendar pada prefers-reduced-motion dan tampilkan cahaya diam sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="panel" aria-labelledby="j-cta">
    <div class="pendar p1" aria-hidden="true"></div>
    <div class="pendar p2" aria-hidden="true"></div>
    <div class="isi">
      <span class="label">Uji Coba 14 Hari</span>
      <h2 id="j-cta" class="judul">Siap merapikan arsip pengetahuan tim Anda?</h2>
      <p class="sub">Mulai ruang kerja pertama dalam dua menit. Impor dokumen lama tanpa memutus tautan yang sudah dibagikan.</p>
      <div class="aksi">
        <button type="button" class="tmbl utama">
          <span>Buat ruang gratis</span>
          <span class="panah" aria-hidden="true">&#8594;</span>
        </button>
        <button type="button" class="tmbl garis">Jadwalkan demo 15 menit</button>
      </div>
      <p class="catatan">Tanpa kartu kredit. Bisa dibatalkan atau diekspor kapan saja.</p>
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
  background: #e2e8f0;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(14px, 3.8cqw, 40px);
}

.panel {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  border-radius: clamp(18px, 3cqw, 28px);
  background: #0f172a;
  color: #f8fafc;
  padding: clamp(24px, 5.5cqw, 64px) clamp(20px, 5cqw, 56px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.24);
}

.pendar {
  position: absolute;
  border-radius: 50%;
  filter: blur(42px);
  pointer-events: none;
  opacity: 0.48;
  animation: hanyut 9s ease-in-out infinite;
}

.p1 {
  width: 46cqw;
  height: 46cqw;
  max-width: 340px;
  max-height: 340px;
  background: radial-gradient(circle, #0284c7, transparent 70%);
  top: -22%;
  right: -8%;
}

.p2 {
  width: 40cqw;
  height: 40cqw;
  max-width: 280px;
  max-height: 280px;
  background: radial-gradient(circle, #d97706, transparent 70%);
  bottom: -26%;
  left: -8%;
  animation-delay: -4.5s;
}

.isi {
  position: relative;
  z-index: 1;
  max-width: 640px;
  margin: 0 auto;
  text-align: center;
  display: grid;
  gap: clamp(12px, 2.4cqh, 18px);
  justify-items: center;
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fcd34d;
  background: rgba(252, 211, 77, 0.12);
  border: 1px solid rgba(252, 211, 77, 0.32);
  padding: 6px 14px;
  border-radius: 999px;
}

.judul {
  font-size: clamp(24px, 4.2cqw, 44px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.sub {
  font-size: clamp(14px, 1.7cqw, 17px);
  line-height: 1.55;
  color: #cbd5e1;
  max-width: 48ch;
}

.aksi {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 6px;
  width: 100%;
}

.tmbl {
  min-height: 46px;
  padding: 0 22px;
  border-radius: 12px;
  font: 700 clamp(14px, 1.5cqw, 15px)/1 system-ui, sans-serif;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease, border-color 220ms ease;
}

.tmbl.utama {
  background: #f59e0b;
  color: #0f172a;
}

.tmbl.utama:hover {
  background: #fbbf24;
  transform: translateY(-2px);
}

.panah {
  display: inline-block;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.tmbl.utama:hover .panah,
.tmbl.utama:focus-visible .panah {
  transform: translateX(4px);
}

.tmbl.garis {
  background: rgba(255, 255, 255, 0.06);
  color: #f8fafc;
  border-color: rgba(248, 250, 252, 0.28);
}

.tmbl.garis:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: #f8fafc;
  transform: translateY(-2px);
}

.tmbl:focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 2px;
}

.catatan {
  font-size: 13px;
  color: #94a3b8;
}

@keyframes hanyut {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(18px, -12px) scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pendar {
    animation: none;
  }
  .tmbl,
  .panah {
    transition: none;
  }
}`
  },
  {
    nama: "Footer besar",
    kategori: "Blok halaman",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai di penutup situs dengan banyak halaman untuk mengelompokkan navigasi, status layanan, dan informasi legal.",
    butuh: [
      "Logo merek SVG monokrom terang serta deskripsi singkat 1-2 kalimat",
      "3-4 kelompok tautan masing-masing berisi 4-5 halaman utama",
      "Tautan kebijakan privasi, ketentuan layanan, dan status sistem",
      "Struktur semantik footer dan nav agar mudah dipindai pembaca layar"
    ],
    prompt: "Buat footer besar berlatar arang gelap dengan kontras teks terang dan aksen hijau zamrud. Susun dua bagian utama: kolom identitas berisi logo SVG, deskripsi ringkas, serta lencana status sistem dengan titik berdenyut halus (skala 1 ke 1.45 selama 2.2 detik ease-out berulang), berdampingan dengan tiga kolom navigasi terstruktur. Setiap tautan memiliki tinggi sentuh minimal 40px dan garis bawah yang melebar lewat transform scaleX(0) ke scaleX(1) selama 220ms ease-out saat hover atau fokus. Di bagian bawah tampilkan hak cipta dan tautan kembali ke atas. Di layar HP, susun kolom navigasi berjajar adaptif tanpa memotong teks. Matikan denyut dan transisi pada prefers-reduced-motion, sekaligus menjadi cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar" id="atas">
  <footer class="kaki">
    <div class="utama">
      <div class="merek">
        <div class="logo-m">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <rect x="2" y="2" width="24" height="24" rx="7" fill="#34d399"/>
            <path d="M9 14 H19 M14 9 V19" stroke="#111315" stroke-width="2.8" stroke-linecap="round"/>
          </svg>
          <span>Wira Arsip</span>
        </div>
        <p class="desk">Pustaka dokumen dan catatan riset yang dirancang agar tetap rapi saat tim bertumbuh.</p>
        <div class="status">
          <span class="denyut" aria-hidden="true"></span>
          <span>Semua layanan beroperasi normal</span>
        </div>
      </div>
      <div class="kolom-nav">
        <nav aria-label="Produk">
          <h3>Produk</h3>
          <ul>
            <li><a href="#atas">Ruang Arsip</a></li>
            <li><a href="#atas">Riwayat Revisi</a></li>
            <li><a href="#atas">Pencarian Cepat</a></li>
            <li><a href="#atas">Catatan Rilis</a></li>
          </ul>
        </nav>
        <nav aria-label="Sumber daya">
          <h3>Sumber Daya</h3>
          <ul>
            <li><a href="#atas">Panduan Migrasi</a></li>
            <li><a href="#atas">Dokumentasi API</a></li>
            <li><a href="#atas">Format Terbuka</a></li>
            <li><a href="#atas">Keamanan Data</a></li>
          </ul>
        </nav>
        <nav aria-label="Perusahaan">
          <h3>Perusahaan</h3>
          <ul>
            <li><a href="#atas">Tentang Kami</a></li>
            <li><a href="#atas">Jurnal Teknis</a></li>
            <li><a href="#atas">Karier</a></li>
            <li><a href="#atas">Kontak</a></li>
          </ul>
        </nav>
      </div>
    </div>
    <div class="bawah">
      <p>2026 Wira Arsip. Seluruh hak cipta dilindungi.</p>
      <div class="legal">
        <a href="#atas">Privasi</a>
        <a href="#atas">Ketentuan</a>
        <a href="#atas" class="ke-atas">Ke atas &#8593;</a>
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
  background: #111315;
  color: #f4f4f5;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: end;
  padding: clamp(16px, 4cqw, 44px);
}

.kaki {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  gap: clamp(24px, 4cqh, 40px);
}

.utama {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(24px, 4.5cqw, 56px);
}

@container (min-width: 740px) {
  .utama {
    grid-template-columns: 0.9fr 1.6fr;
  }
}

.merek {
  display: grid;
  gap: 14px;
  align-content: start;
}

.logo-m {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.logo-m svg {
  width: 28px;
  height: 28px;
}

.desk {
  font-size: 14px;
  line-height: 1.55;
  color: #a1a1aa;
  max-width: 34ch;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  padding: 8px 12px;
  border-radius: 999px;
  background: #181b1f;
  border: 1px solid #272b30;
  font-size: 12px;
  color: #d4d4d8;
}

.denyut {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  position: relative;
}

.denyut::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid #34d399;
  animation: pulsa 2.2s ease-out infinite;
}

.kolom-nav {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 135px), 1fr));
  gap: clamp(18px, 3cqw, 28px);
}

.kolom-nav h3 {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #e4e4e7;
  margin-bottom: 10px;
}

.kolom-nav ul {
  list-style: none;
  display: grid;
  gap: 2px;
}

.kolom-nav a {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  color: #a1a1aa;
  text-decoration: none;
  font-size: 14px;
  position: relative;
  transition: color 200ms ease;
}

.kolom-nav a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  height: 1.5px;
  background: #34d399;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 220ms ease-out;
}

.kolom-nav a:hover,
.kolom-nav a:focus-visible {
  color: #ffffff;
  outline: none;
}

.kolom-nav a:hover::after,
.kolom-nav a:focus-visible::after {
  transform: scaleX(1);
}

.bawah {
  padding-top: 20px;
  border-top: 1px solid #272b30;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #a1a1aa;
}

.legal {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

.legal a {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  color: #a1a1aa;
  text-decoration: none;
  transition: color 200ms ease;
}

.legal a:hover,
.legal a:focus-visible {
  color: #34d399;
  outline: none;
}

.ke-atas {
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #272b30;
  background: #181b1f;
  color: #f4f4f5 !important;
}

@keyframes pulsa {
  0% {
    transform: scale(0.8);
    opacity: 0.9;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .denyut::after {
    animation: none;
    opacity: 0;
  }
  .kolom-nav a,
  .kolom-nav a::after,
  .legal a {
    transition: none;
  }
}`
  },
  {
    nama: "Tabel perbandingan paket",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di halaman harga agar pengunjung mudah membandingkan fitur tiap tingkat paket dan periode tagihan.",
    butuh: [
      "3-4 tingkat paket dengan 1 paket unggulan yang ditandai jelas",
      "Daftar 5-8 fitur pembanding bernilai pasti (angka, ya, atau tidak)",
      "Harga bulanan dan tahunan beserta persentase hematnya",
      "Pembungkus gulir mendatar dan kolom pertama menempel agar tetap terbaca di HP"
    ],
    prompt: "Buat tabel perbandingan tiga paket (Dasar, Studio unggulan, Lembaga) di atas latar putih studio dengan aksen biru kobalt. Tambahkan sakelar bulanan dan tahunan berbasis checkbox asli minimal 40px yang menggeser kenop sejauh 22px selama 220ms cubic-bezier(0.22, 1, 0.36, 1) dan menukar tampilan harga secara instan. Bungkus tabel semantik dalam kontainer gulir mendatar dengan kolom pertama menempel di kiri agar nama fitur tidak hilang saat digeser di layar HP 340px. Sorot kolom paket Studio dengan latar biru tipis dan tombol utama 44px. Tidak butuh gambar luar. Hentikan transisi sakelar pada prefers-reduced-motion dan tampilkan tabel penuh yang terbaca sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="wadah" aria-labelledby="j-paket">
    <input type="checkbox" id="thn" class="cek-thn">
    <div class="kepala">
      <div>
        <p class="label">Harga Transparan</p>
        <h2 id="j-paket" class="judul">Pilih paket sesuai skala tim</h2>
      </div>
      <label for="thn" class="sakelar">
        <span class="t-bln">Bulanan</span>
        <span class="rel-s" aria-hidden="true"><span class="kenop"></span></span>
        <span class="t-thn">Tahunan <em class="hemat">-20%</em></span>
      </label>
    </div>
    <div class="bungkus" tabindex="0" aria-label="Tabel perbandingan paket">
      <table class="tabel">
        <thead>
          <tr>
            <th scope="col" class="kol-fitur">Fitur utama</th>
            <th scope="col">
              <span class="nama-p">Dasar</span>
              <strong class="harga h-bln">Rp95rb<small>/bln</small></strong>
              <strong class="harga h-thn">Rp76rb<small>/bln</small></strong>
            </th>
            <th scope="col" class="unggulan">
              <span class="badge">Populer</span>
              <span class="nama-p">Studio</span>
              <strong class="harga h-bln">Rp240rb<small>/bln</small></strong>
              <strong class="harga h-thn">Rp192rb<small>/bln</small></strong>
            </th>
            <th scope="col">
              <span class="nama-p">Lembaga</span>
              <strong class="harga h-bln">Rp590rb<small>/bln</small></strong>
              <strong class="harga h-thn">Rp472rb<small>/bln</small></strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" class="kol-fitur">Anggota tim</th>
            <td>Hingga 5</td>
            <td class="unggulan">Hingga 25</td>
            <td>Tak terbatas</td>
          </tr>
          <tr>
            <th scope="row" class="kol-fitur">Penyimpanan arsip</th>
            <td>50 GB</td>
            <td class="unggulan">500 GB</td>
            <td>5 TB</td>
          </tr>
          <tr>
            <th scope="row" class="kol-fitur">Riwayat versi</th>
            <td>30 hari</td>
            <td class="unggulan">1 tahun</td>
            <td>Selamanya</td>
          </tr>
          <tr>
            <th scope="row" class="kol-fitur">Akses baca luring</th>
            <td>Ya</td>
            <td class="unggulan">Ya</td>
            <td>Ya</td>
          </tr>
          <tr>
            <th scope="row" class="kol-fitur">Enkripsi kunci lokal</th>
            <td class="kosong">Tidak</td>
            <td class="unggulan">Ya</td>
            <td>Ya</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" class="kol-fitur">Aksi</th>
            <td><button type="button" class="tmbl">Pilih Dasar</button></td>
            <td class="unggulan"><button type="button" class="tmbl utama">Pilih Studio</button></td>
            <td><button type="button" class="tmbl">Hubungi Kami</button></td>
          </tr>
        </tfoot>
      </table>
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
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(16px, 3.8cqw, 40px);
}

.wadah {
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  display: grid;
  gap: clamp(16px, 3cqh, 24px);
  position: relative;
}

.cek-thn {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.kepala {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1d4ed8;
  margin-bottom: 6px;
}

.judul {
  font-size: clamp(20px, 3.2cqw, 32px);
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.sakelar {
  min-height: 42px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  user-select: none;
}

.cek-thn:focus-visible + .kepala .sakelar {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}

.rel-s {
  width: 44px;
  height: 24px;
  border-radius: 999px;
  background: #cbd5e1;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  transition: background-color 220ms ease;
}

.kenop {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 4px rgba(15, 23, 42, 0.2);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cek-thn:checked + .kepala .rel-s {
  background: #1d4ed8;
}

.cek-thn:checked + .kepala .kenop {
  transform: translateX(20px);
}

.hemat {
  font-style: normal;
  font-size: 11px;
  color: #166534;
  background: #dcfce7;
  padding: 2px 6px;
  border-radius: 999px;
}

.bungkus {
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
}

.bungkus:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}

.tabel {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  text-align: left;
  font-size: 14px;
}

.tabel th,
.tabel td {
  padding: 14px 16px;
  border-bottom: 1px solid #e2e8f0;
  vertical-align: middle;
}

.kol-fitur {
  position: sticky;
  left: 0;
  background: #ffffff;
  font-weight: 600;
  color: #1e293b;
  z-index: 1;
  box-shadow: 1px 0 0 #e2e8f0;
}

.tabel thead th {
  vertical-align: bottom;
  padding-top: 18px;
}

.nama-p {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 4px;
}

.harga {
  display: block;
  font-size: clamp(18px, 2.2cqw, 24px);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.harga small {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
}

.h-thn {
  display: none;
}

.cek-thn:checked ~ .bungkus .h-bln {
  display: none;
}

.cek-thn:checked ~ .bungkus .h-thn {
  display: block;
}

.unggulan {
  background: #eff6ff;
}

.badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #1d4ed8;
  background: #dbeafe;
  padding: 2px 8px;
  border-radius: 999px;
  margin-bottom: 6px;
}

.kosong {
  color: #64748b;
}

.tabel tbody tr:hover td:not(.unggulan) {
  background: #f8fafc;
}

.tabel tfoot th,
.tabel tfoot td {
  border-bottom: none;
  padding-top: 16px;
  padding-bottom: 18px;
}

.tmbl {
  min-height: 42px;
  width: 100%;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font: 600 13px/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 180ms ease, background-color 180ms ease, border-color 180ms ease;
}

.tmbl:hover {
  border-color: #1d4ed8;
  color: #1d4ed8;
  transform: translateY(-1px);
}

.tmbl.utama {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #ffffff;
}

.tmbl.utama:hover {
  background: #1e40af;
  color: #ffffff;
}

.tmbl:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .rel-s,
  .kenop,
  .tmbl {
    transition: none;
  }
}`
  },
  {
    nama: "Langganan newsletter sukses",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk menghimpun pelanggan buletin dengan validasi alamat email dan konfirmasi sukses yang jelas.",
    butuh: [
      "Endpoint API atau layanan buletin untuk menerima alamat email beserta penanganan galat",
      "Teks janji frekuensi pengiriman agar pengunjung percaya (misal 1 kali sebulan)",
      "Pesan status sukses dan galat dengan atribut aria-live untuk pembaca layar",
      "JavaScript ringan untuk validasi, jeda kirim, dan peralihan tampilan sukses"
    ],
    prompt: "Buat blok langganan newsletter bertema mawar krem hangat dengan kartu putih bersih dan aksen merah marun. Susun ilustrasi amplop SVG, judul, penjelasan singkat, formulir berlabel jelas dengan input email dan tombol kirim minimal 44px. Saat formulir dikirim via JavaScript, validasi format email; jika salah tampilkan pesan galat dan getaran horizontal 5px selama 280ms. Jika valid, tampilkan status mengirim 400ms lalu tukar ke panel sukses dengan aria-live polite, ikon centang SVG yang tergambar selama 360ms ease-out, alamat email terdaftar, dan tombol ganti alamat. Di HP, tumpuk input dan tombol vertikal penuh. Matikan getaran dan animasi garis pada prefers-reduced-motion serta pastikan status terbaca tanpa animation-timeline.",
    html: `<div class="layar">
  <section class="kartu" aria-labelledby="j-news">
    <div class="ikon-atas" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="4" y="10" width="40" height="28" rx="6" fill="#fff1f2" stroke="#9f1239" stroke-width="2.2"/>
        <path d="M6 14 L24 27 L42 14" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <h2 id="j-news" class="judul">Catatan desain dan arsip, sebulan sekali</h2>
    <p class="sub">Ringkasan studi kasus, pola antarmuka, dan pembaruan produk langsung ke kotak masuk Anda tanpa spam.</p>
    <form class="formulir" novalidate>
      <label for="email-news" class="label-in">Alamat email kerja</label>
      <div class="baris">
        <input id="email-news" class="masukan" type="email" name="email" placeholder="nama@studio.id" autocomplete="email" required>
        <button type="submit" class="tmbl">Langganan</button>
      </div>
      <p class="galat" role="alert" aria-live="assertive"></p>
    </form>
    <div class="sukses" role="status" aria-live="polite" hidden>
      <svg class="centang" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="#dcfce7"/>
        <path class="garis-c" d="M13 22.5 L19.5 29 L31 16" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="teks-s">
        <strong>Berhasil terdaftar</strong>
        <p>Tautan konfirmasi telah dikirim ke <span class="alamat"></span>.</p>
      </div>
      <button type="button" class="ulang">Ganti alamat</button>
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
  background: #fdf8f6;
  color: #2a1215;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 4cqw, 44px);
}

.kartu {
  width: 100%;
  max-width: 580px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #f2dce0;
  border-radius: 22px;
  padding: clamp(20px, 4.5cqw, 40px);
  box-shadow: 0 18px 40px rgba(42, 18, 21, 0.07);
  display: grid;
  gap: 14px;
}

.ikon-atas svg {
  width: 44px;
  height: 44px;
  display: block;
}

.judul {
  font-size: clamp(20px, 3.2cqw, 30px);
  line-height: 1.18;
  letter-spacing: -0.025em;
}

.sub {
  font-size: clamp(14px, 1.6cqw, 15px);
  line-height: 1.55;
  color: #6b4c50;
}

.formulir {
  display: grid;
  gap: 8px;
  margin-top: 4px;
}

.label-in {
  font-size: 13px;
  font-weight: 600;
  color: #4c2227;
}

.baris {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.masukan {
  flex: 1 1 210px;
  min-height: 46px;
  padding: 0 14px;
  border-radius: 11px;
  border: 1.5px solid #e2cdd1;
  background: #fffdfd;
  color: #2a1215;
  font: 500 15px/1 system-ui, sans-serif;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

.masukan:focus-visible {
  outline: none;
  border-color: #9f1239;
  box-shadow: 0 0 0 3px rgba(159, 18, 57, 0.16);
}

.masukan[aria-invalid="true"] {
  border-color: #b91c1c;
}

.tmbl {
  min-height: 46px;
  padding: 0 22px;
  border-radius: 11px;
  border: none;
  background: #9f1239;
  color: #ffffff;
  font: 700 14px/1 system-ui, sans-serif;
  cursor: pointer;
  transition: transform 180ms ease, background-color 180ms ease, opacity 180ms ease;
}

.tmbl:hover:not(:disabled) {
  background: #881337;
  transform: translateY(-1px);
}

.tmbl:disabled {
  opacity: 0.7;
  cursor: wait;
}

.tmbl:focus-visible,
.ulang:focus-visible {
  outline: 3px solid #9f1239;
  outline-offset: 2px;
}

.galat {
  min-height: 18px;
  font-size: 13px;
  color: #b91c1c;
  font-weight: 500;
}

.formulir.goyang .baris {
  animation: goyang 280ms ease;
}

.sukses {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: 14px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  animation: muncul 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.sukses[hidden],
.formulir[hidden] {
  display: none;
}

.centang {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
}

.garis-c {
  stroke-dasharray: 34;
  stroke-dashoffset: 34;
  animation: lukis 360ms ease-out 80ms forwards;
}

.teks-s {
  flex: 1 1 180px;
  display: grid;
  gap: 3px;
}

.teks-s strong {
  color: #14532d;
  font-size: 15px;
}

.teks-s p {
  color: #166534;
  font-size: 13px;
  line-height: 1.45;
}

.alamat {
  font-weight: 700;
  word-break: break-all;
}

.ulang {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 9px;
  border: 1px solid #86efac;
  background: #ffffff;
  color: #14532d;
  font: 600 13px/1 system-ui, sans-serif;
  cursor: pointer;
}

.ulang:hover {
  background: #dcfce7;
}

@keyframes goyang {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

@keyframes muncul {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes lukis {
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .formulir.goyang .baris,
  .sukses,
  .garis-c {
    animation: none;
    stroke-dashoffset: 0;
  }
  .tmbl,
  .masukan {
    transition: none;
  }
}`,
    js: `const form = akar.querySelector('.formulir');
const input = akar.querySelector('.masukan');
const tombol = akar.querySelector('.tmbl');
const galat = akar.querySelector('.galat');
const sukses = akar.querySelector('.sukses');
const alamat = akar.querySelector('.alamat');
const ulang = akar.querySelector('.ulang');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nilai = input.value.trim();
  const valid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(nilai);
  if (!valid) {
    galat.textContent = 'Masukkan alamat email yang valid, misalnya nama@studio.id.';
    input.setAttribute('aria-invalid', 'true');
    form.classList.remove('goyang');
    void form.offsetWidth;
    form.classList.add('goyang');
    input.focus();
    return;
  }
  galat.textContent = '';
  input.removeAttribute('aria-invalid');
  tombol.disabled = true;
  tombol.textContent = 'Mendaftar...';
  setTimeout(() => {
    alamat.textContent = nilai;
    form.hidden = true;
    sukses.hidden = false;
    tombol.disabled = false;
    tombol.textContent = 'Langganan';
    ulang.focus();
  }, 400);
});

ulang.addEventListener('click', () => {
  sukses.hidden = true;
  form.hidden = false;
  input.value = '';
  input.focus();
});`
  },
  {
    nama: "Hitung mundur peluncuran",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di halaman prapeluncuran atau acara untuk menampilkan sisa waktu menuju tanggal rilis secara akurat saat dimuat.",
    butuh: [
      "Tanggal dan zona waktu peluncuran dalam format ISO 8601 yang jelas",
      "Empat satuan waktu (hari, jam, menit, detik) dengan font tabular-nums agar angka stabil",
      "Pesan pengganti saat sisa waktu mencapai nol",
      "JavaScript untuk menghitung selisih waktu saat dirender dan saat pengguna menyegarkan"
    ],
    prompt: "Buat blok hitung mundur peluncuran bertema hitam obsidian dengan aksen emas sampanye. Susun tajuk peluncuran, empat kotak satuan waktu (Hari, Jam, Menit, Detik) memakai font-variant-numeric tabular-nums, keterangan tanggal target, tombol pilihan rentang uji (+14, +45, +90 hari), serta tombol hitung ulang minimal 40px. Hitung selisih waktu langsung saat komponen dirender tanpa setInterval; setiap tombol pilihan atau hitung ulang memperbarui angka dengan animasi naik 4px dan opacity selama 240ms cubic-bezier(0.22, 1, 0.36, 1). Tanpa aset gambar luar. Di HP, tampilkan kotak waktu dalam kisi 2x2 agar angka tetap besar. Nonaktifkan animasi transisi angka pada prefers-reduced-motion dan tampilkan sisa waktu statis sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="kartu" aria-labelledby="j-mundur">
    <p class="label">Rilis Terbuka</p>
    <h2 id="j-mundur" class="judul">Peluncuran Arsip Edisi 3.0</h2>
    <p class="tanggal" aria-live="polite">Target rilis: <span class="tgl-teks"></span></p>
    <div class="kisi" role="group" aria-label="Sisa waktu peluncuran">
      <div class="kotak">
        <strong class="angka" data-unit="hari">00</strong>
        <span>Hari</span>
      </div>
      <div class="kotak">
        <strong class="angka" data-unit="jam">00</strong>
        <span>Jam</span>
      </div>
      <div class="kotak">
        <strong class="angka" data-unit="menit">00</strong>
        <span>Menit</span>
      </div>
      <div class="kotak">
        <strong class="angka" data-unit="detik">00</strong>
        <span>Detik</span>
      </div>
    </div>
    <div class="kontrol">
      <div class="pilihan" role="group" aria-label="Pilih skenario jadwal">
        <button type="button" class="chip" data-hari="14" aria-pressed="false">14 hari lagi</button>
        <button type="button" class="chip" data-hari="45" aria-pressed="true">45 hari lagi</button>
        <button type="button" class="chip" data-hari="90" aria-pressed="false">90 hari lagi</button>
      </div>
      <button type="button" class="segar">Hitung ulang</button>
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
  background: radial-gradient(circle at 50% 0%, #23201b 0%, #121214 65%);
  color: #fafaf9;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(16px, 4cqw, 44px);
}

.kartu {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  background: #1a1a1f;
  border: 1px solid rgba(229, 185, 108, 0.24);
  border-radius: 22px;
  padding: clamp(20px, 4.5cqw, 40px);
  display: grid;
  gap: clamp(14px, 2.8cqh, 22px);
  text-align: center;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #e5b96c;
}

.judul {
  font-size: clamp(22px, 3.8cqw, 36px);
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.tanggal {
  font-size: 14px;
  color: #b5b0a8;
}

.kisi {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(10px, 2cqw, 16px);
}

@container (min-width: 520px) {
  .kisi {
    grid-template-columns: repeat(4, 1fr);
  }
}

.kotak {
  background: #121216;
  border: 1px solid #2b2b33;
  border-radius: 14px;
  padding: clamp(14px, 2.6cqh, 22px) 10px;
  display: grid;
  gap: 6px;
}

.angka {
  font-size: clamp(28px, 4.6cqw, 44px);
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: #f3d59b;
}

.angka.ubah {
  animation: naik 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.kotak span {
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #a8a29e;
}

.kontrol {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding-top: 6px;
}

.pilihan {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.chip,
.segar {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  font: 600 13px/1 system-ui, sans-serif;
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
}

.chip {
  background: #23232a;
  color: #d6d3d1;
  border: 1px solid #34343e;
}

.chip[aria-pressed="true"] {
  background: rgba(229, 185, 108, 0.16);
  border-color: #e5b96c;
  color: #f3d59b;
}

.segar {
  background: #e5b96c;
  color: #121214;
  border: 1px solid #e5b96c;
}

.segar:hover {
  background: #f3d59b;
  transform: translateY(-1px);
}

.chip:focus-visible,
.segar:focus-visible {
  outline: 3px solid #e5b96c;
  outline-offset: 2px;
}

@keyframes naik {
  from {
    opacity: 0.35;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .angka.ubah {
    animation: none;
  }
  .chip,
  .segar {
    transition: none;
  }
}`,
    js: `const unitEl = {
  hari: akar.querySelector('[data-unit="hari"]'),
  jam: akar.querySelector('[data-unit="jam"]'),
  menit: akar.querySelector('[data-unit="menit"]'),
  detik: akar.querySelector('[data-unit="detik"]')
};
const tglTeks = akar.querySelector('.tgl-teks');
const chips = Array.from(akar.querySelectorAll('.chip'));
const segar = akar.querySelector('.segar');
const awal = Date.now();
let offsetHari = 45;
let targetMs = awal + offsetHari * 86400000 + 19425000;

const pad = (n) => String(n).padStart(2, '0');

function render(animasi) {
  const sisa = Math.max(0, targetMs - Date.now());
  const detikTotal = Math.floor(sisa / 1000);
  const nilai = {
    hari: Math.floor(detikTotal / 86400),
    jam: Math.floor((detikTotal % 86400) / 3600),
    menit: Math.floor((detikTotal % 3600) / 60),
    detik: detikTotal % 60
  };
  const d = new Date(targetMs);
  tglTeks.textContent = d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  Object.keys(unitEl).forEach((k) => {
    const el = unitEl[k];
    el.textContent = pad(nilai[k]);
    if (animasi) {
      el.classList.remove('ubah');
      void el.offsetWidth;
      el.classList.add('ubah');
    }
  });
}

chips.forEach((btn) => {
  btn.addEventListener('click', () => {
    offsetHari = Number(btn.dataset.hari);
    targetMs = Date.now() + offsetHari * 86400000 + 19425000;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));
    render(true);
  });
});

segar.addEventListener('click', () => render(true));
render(false);`
  },
  {
    nama: "Galeri produk thumbnail",
    kategori: "Blok halaman",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di halaman detail produk agar pembeli dapat meninjau berbagai sudut barang lewat thumbnail, panah, atau geser sentuh.",
    butuh: [
      "4-6 foto produk resolusi 1200x900px format WebP dengan pencahayaan seragam",
      "Versi thumbnail 240x180px agar perpindahan sudut tetap cepat dan ringan",
      "Teks alternatif deskriptif untuk setiap sudut foto demi aksesibilitas",
      "JavaScript untuk sinkronisasi thumbnail, tombol panah, keyboard, dan gestur geser pointer"
    ],
    prompt: "Buat galeri produk dengan panggung foto utama dan deretan 4 thumbnail di latar batu hangat dengan aksen perunggu. Di kontainer minimal 640px, susun panggung utama di kiri dan rincian produk beserta kisi thumbnail di kanan; di HP susun vertikal. Gunakan JavaScript untuk berpindah antar 4 tampilan produk lewat klik thumbnail beratribut aria-selected, tombol sebelumnya-berikutnya minimal 40px, tombol panah keyboard, dan gestur geser pointer dengan setPointerCapture serta touch-action pan-y. Transisikan tampilan utama dengan opacity dan scale 0.97 ke 1 selama 280ms cubic-bezier(0.22, 1, 0.36, 1). Siapkan 4 foto produk WebP 1200px dan thumbnail 240px. Matikan transisi pada prefers-reduced-motion dan tampilkan gambar aktif langsung sebagai cadangan bila animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="galeri" aria-labelledby="j-produk">
    <div class="panggung-bungkus">
      <div class="panggung" tabindex="0" aria-label="Area foto produk, geser kiri atau kanan untuk ganti sudut">
        <figure class="bingkai aktif" data-idx="0">
          <svg viewBox="0 0 360 270" aria-label="Lampu Meja Sinar tampak depan">
            <rect width="360" height="270" fill="#ede9e0"/>
            <ellipse cx="180" cy="236" rx="92" ry="12" fill="#d6cfc2"/>
            <rect x="132" y="218" width="96" height="16" rx="8" fill="#27272a"/>
            <path d="M180 218 V126 C180 94 210 86 218 86" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
            <path d="M138 118 C138 78 222 78 222 118 Z" fill="#b45309"/>
            <ellipse cx="180" cy="118" rx="42" ry="8" fill="#fef3c7"/>
          </svg>
        </figure>
        <figure class="bingkai" data-idx="1">
          <svg viewBox="0 0 360 270" aria-label="Detail kap kuningan lampu">
            <rect width="360" height="270" fill="#e7e1d6"/>
            <circle cx="180" cy="135" r="96" fill="#d97706" opacity="0.16"/>
            <path d="M72 184 C84 74 276 74 288 184 Z" fill="#b45309"/>
            <ellipse cx="180" cy="184" rx="108" ry="18" fill="#fde68a"/>
            <circle cx="180" cy="182" r="24" fill="#fffbeb"/>
          </svg>
        </figure>
        <figure class="bingkai" data-idx="2">
          <svg viewBox="0 0 360 270" aria-label="Sudut samping rangka lampu">
            <rect width="360" height="270" fill="#e9e6df"/>
            <ellipse cx="176" cy="236" rx="76" ry="10" fill="#d6d0c4"/>
            <rect x="122" y="220" width="84" height="14" rx="7" fill="#18181b"/>
            <path d="M150 220 C142 150 154 90 214 78" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
            <path d="M188 94 L252 126 L204 142 Z" fill="#b45309"/>
          </svg>
        </figure>
        <figure class="bingkai" data-idx="3">
          <svg viewBox="0 0 360 270" aria-label="Cahaya hangat lampu di ruang malam">
            <rect width="360" height="270" fill="#1c1917"/>
            <polygon points="142,118 218,118 276,246 84,246" fill="#f59e0b" opacity="0.22"/>
            <rect x="136" y="224" width="88" height="14" rx="7" fill="#3f3f46"/>
            <path d="M180 224 V120" stroke="#b45309" stroke-width="7"/>
            <path d="M138 118 C138 80 222 80 222 118 Z" fill="#d97706"/>
            <ellipse cx="180" cy="118" rx="42" ry="8" fill="#fef3c7"/>
          </svg>
        </figure>
      </div>
      <div class="nav-p">
        <button type="button" class="panah prev" aria-label="Foto sebelumnya">&#8592;</button>
        <span class="hitung" aria-live="polite">1 / 4</span>
        <button type="button" class="panah next" aria-label="Foto berikutnya">&#8594;</button>
      </div>
    </div>
    <div class="info">
      <p class="label">Koleksi Ruang Kerja</p>
      <h2 id="j-produk" class="judul">Lampu Meja Sinar Kuningan</h2>
      <p class="keterangan">Tampak depan dengan kap aluminium berlapis kuningan hangat.</p>
      <div class="daftar-thumb" role="tablist" aria-label="Pilih sudut foto produk">
        <button type="button" class="thumb" role="tab" aria-selected="true" data-idx="0" data-ket="Tampak depan dengan kap aluminium berlapis kuningan hangat.">
          <svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" fill="#ede9e0"/><rect x="28" y="48" width="24" height="5" rx="2" fill="#27272a"/><path d="M40 48 V26" stroke="#92400e" stroke-width="3"/><path d="M28 26 C28 16 52 16 52 26 Z" fill="#b45309"/></svg>
          <span>Depan</span>
        </button>
        <button type="button" class="thumb" role="tab" aria-selected="false" data-idx="1" data-ket="Detail lengkungan kap dan penyebar cahaya antiburau.">
          <svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" fill="#e7e1d6"/><path d="M16 42 C20 16 60 16 64 42 Z" fill="#b45309"/><ellipse cx="40" cy="42" rx="24" ry="4" fill="#fde68a"/></svg>
          <span>Kap</span>
        </button>
        <button type="button" class="thumb" role="tab" aria-selected="false" data-idx="2" data-ket="Profil samping dengan tiang melengkung yang hemat ruang meja.">
          <svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" fill="#e9e6df"/><rect x="24" y="48" width="22" height="4" rx="2" fill="#18181b"/><path d="M32 48 C30 32 34 20 48 18" fill="none" stroke="#92400e" stroke-width="3"/></svg>
          <span>Samping</span>
        </button>
        <button type="button" class="thumb" role="tab" aria-selected="false" data-idx="3" data-ket="Pencahayaan 2700K yang nyaman untuk membaca di malam hari.">
          <svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" fill="#1c1917"/><polygon points="30,26 50,26 62,54 18,54" fill="#f59e0b" opacity="0.28"/><path d="M28 26 C28 16 52 16 52 26 Z" fill="#d97706"/></svg>
          <span>Malam</span>
        </button>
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
  background: #f5f4f0;
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
  display: grid;
  align-items: center;
  padding: clamp(14px, 3.8cqw, 40px);
}

.galeri {
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e4e2dc;
  border-radius: 20px;
  padding: clamp(14px, 3cqw, 28px);
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(16px, 3.5cqw, 32px);
  align-items: center;
  box-shadow: 0 14px 34px rgba(24, 24, 27, 0.06);
}

@container (min-width: 640px) {
  .galeri {
    grid-template-columns: 1.2fr 0.9fr;
  }
}

.panggung-bungkus {
  display: grid;
  gap: 10px;
}

.panggung {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  overflow: hidden;
  background: #ede9e0;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
}

.panggung:active {
  cursor: grabbing;
}

.panggung:focus-visible {
  outline: 3px solid #92400e;
  outline-offset: 2px;
}

.bingkai {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  transition: opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.bingkai.aktif {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}

.bingkai svg {
  width: 100%;
  height: 100%;
  display: block;
}

.nav-p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.panah {
  min-width: 42px;
  min-height: 40px;
  border-radius: 10px;
  border: 1px solid #d6d3cb;
  background: #faf9f6;
  color: #18181b;
  font-size: 17px;
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.panah:hover {
  background: #18181b;
  border-color: #18181b;
  color: #ffffff;
}

.panah:focus-visible,
.thumb:focus-visible {
  outline: 3px solid #92400e;
  outline-offset: 2px;
}

.hitung {
  font-size: 13px;
  font-weight: 700;
  color: #52525b;
  font-variant-numeric: tabular-nums;
}

.info {
  display: grid;
  gap: 12px;
  align-content: start;
}

.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #92400e;
}

.judul {
  font-size: clamp(20px, 2.8cqw, 28px);
  line-height: 1.18;
  letter-spacing: -0.02em;
}

.keterangan {
  font-size: 14px;
  line-height: 1.5;
  color: #52525b;
  min-height: 42px;
}

.daftar-thumb {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

@container (min-width: 640px) {
  .daftar-thumb {
    grid-template-columns: repeat(2, 1fr);
  }
}

.thumb {
  min-height: 44px;
  padding: 5px;
  border-radius: 10px;
  border: 2px solid #e4e2dc;
  background: #faf9f6;
  color: #3f3f46;
  display: grid;
  gap: 4px;
  cursor: pointer;
  font: 600 11px/1 system-ui, sans-serif;
  transition: border-color 180ms ease, transform 180ms ease;
}

.thumb svg {
  width: 100%;
  height: auto;
  border-radius: 6px;
  display: block;
}

.thumb:hover {
  border-color: #b45309;
  transform: translateY(-1px);
}

.thumb[aria-selected="true"] {
  border-color: #92400e;
  background: #fef3c7;
  color: #78350f;
}

@media (prefers-reduced-motion: reduce) {
  .bingkai,
  .panah,
  .thumb {
    transition: none;
  }
}`,
    js: `const bingkai = Array.from(akar.querySelectorAll('.bingkai'));
const thumbs = Array.from(akar.querySelectorAll('.thumb'));
const ket = akar.querySelector('.keterangan');
const hitung = akar.querySelector('.hitung');
const prev = akar.querySelector('.prev');
const next = akar.querySelector('.next');
const panggung = akar.querySelector('.panggung');
let aktif = 0;
let mulaiX = null;

function pilih(idx) {
  aktif = (idx + bingkai.length) % bingkai.length;
  bingkai.forEach((b, i) => b.classList.toggle('aktif', i === aktif));
  thumbs.forEach((t, i) => t.setAttribute('aria-selected', String(i === aktif)));
  ket.textContent = thumbs[aktif].dataset.ket;
  hitung.textContent = (aktif + 1) + ' / ' + bingkai.length;
}

thumbs.forEach((t) => {
  t.addEventListener('click', () => pilih(Number(t.dataset.idx)));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      pilih(aktif + 1);
      thumbs[aktif].focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      pilih(aktif - 1);
      thumbs[aktif].focus();
    }
  });
});

prev.addEventListener('click', () => pilih(aktif - 1));
next.addEventListener('click', () => pilih(aktif + 1));

panggung.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') pilih(aktif + 1);
  if (e.key === 'ArrowLeft') pilih(aktif - 1);
});

panggung.addEventListener('pointerdown', (e) => {
  mulaiX = e.clientX;
  panggung.setPointerCapture(e.pointerId);
});

panggung.addEventListener('pointerup', (e) => {
  if (mulaiX === null) return;
  const selisih = e.clientX - mulaiX;
  mulaiX = null;
  if (Math.abs(selisih) > 36) {
    pilih(selisih < 0 ? aktif + 1 : aktif - 1);
  }
});`
  }
);
