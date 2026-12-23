KOMPONEN.push(
  {
    nama: "Kartu harga",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada halaman langganan atau layanan untuk membandingkan paket dan periode bayar secara ringkas.",
    butuh: [
      "Daftar 2-3 paket dengan maksimal 5 fitur singkat per kartu agar tinggi kartu seimbang",
      "Selisih harga bulanan dan tahunan yang sudah dihitung dari backend atau tabel harga",
      "Salinan tombol aksi maksimal 3 kata agar tidak terpotong di layar sempit",
      "Dukungan CSS modern untuk input radio dan selector saudara tanpa perlu pustaka luar"
    ],
    prompt: "Buat komponen kartu harga dua paket dengan pengalih periode bulanan dan tahunan menggunakan radio input murni tanpa pustaka luar. Struktur terdiri dari tajuk, sakelar periode, dan kisi kartu responsif yang menumpuk vertikal di layar ponsel di bawah 560px. Saat periode diganti, angka harga bergeser naik 8px dan memudar masuk selama 260ms dengan easing cubic-bezier(0.22, 1, 0.36, 1); saat kartu disorot, kartu terangkat translateY(-4px) selama 220ms. Tidak memakai gambar luar, cukup aksen garis dan lencana CSS. Hormati prefers-reduced-motion dengan mematikan transisi gerak, dan sediakan tampilan statis yang terbaca penuh jika animation-timeline tidak didukung browser.",
    html: `<div class="layar">
  <div class="wadah">
    <input class="sakelar-input" type="radio" name="periode-harga" id="p-bulan" checked>
    <input class="sakelar-input" type="radio" name="periode-harga" id="p-tahun">
    <header class="kepala">
      <h2 class="judul">Pilih paket kerja</h2>
      <div class="sakelar" role="radiogroup" aria-label="Periode tagihan">
        <span class="geser" aria-hidden="true"></span>
        <label class="opsi" for="p-bulan">Bulanan</label>
        <label class="opsi" for="p-tahun">Tahunan -20%</label>
      </div>
    </header>
    <div class="kisi">
      <article class="kartu">
        <div class="atas">
          <span class="label-paket">Mandiri</span>
          <p class="ringkas">Untuk pekerja lepas dan proyek tunggal.</p>
        </div>
        <div class="harga-blok">
          <p class="harga bulanan">Rp149rb<span>/bulan</span></p>
          <p class="harga tahunan">Rp119rb<span>/bulan</span></p>
        </div>
        <ul class="daftar">
          <li>5 ruang proyek aktif</li>
          <li>Ekspor laporan PDF dan CSV</li>
          <li>Cadangan otomatis harian</li>
        </ul>
        <button class="tombol" type="button">Mulai Mandiri</button>
      </article>
      <article class="kartu unggulan">
        <div class="atas">
          <div class="baris-lencana">
            <span class="label-paket">Studio</span>
            <span class="lencana">Paling dipilih</span>
          </div>
          <p class="ringkas">Untuk tim kecil dengan alur ulasan cepat.</p>
        </div>
        <div class="harga-blok">
          <p class="harga bulanan">Rp349rb<span>/bulan</span></p>
          <p class="harga tahunan">Rp279rb<span>/bulan</span></p>
        </div>
        <ul class="daftar">
          <li>Ruang proyek tanpa batas</li>
          <li>Hak akses peran hingga 12 anggota</li>
          <li>Dukungan prioritas hari kerja</li>
        </ul>
        <button class="tombol utama" type="button">Pilih Studio</button>
      </article>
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
  background: linear-gradient(160deg, #f8f6f1 0%, #efeae0 100%);
  color: #171614;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 86cqw, 780px);
  margin: 0 auto;
  display: grid;
  gap: clamp(14px, 3cqmin, 24px);
}
.sakelar-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: clamp(10px, 2.5cqmin, 18px);
}
.judul {
  font-size: clamp(20px, 4.2cqmin, 32px);
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.sakelar {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #e2dcd0;
  padding: clamp(4px, 0.7cqmin, 6px);
  border-radius: 999px;
  min-width: clamp(220px, 34cqw, 280px);
}
.geser {
  position: absolute;
  inset: clamp(4px, 0.7cqmin, 6px);
  width: calc(50% - clamp(4px, 0.7cqmin, 6px));
  background: #171614;
  border-radius: 999px;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
#p-tahun:checked ~ .kepala .geser {
  transform: translateX(100%);
}
.opsi {
  position: relative;
  z-index: 1;
  min-height: clamp(40px, 6cqh, 44px);
  display: grid;
  place-items: center;
  font-size: clamp(12px, 1.9cqmin, 14px);
  font-weight: 600;
  cursor: pointer;
  color: #2c2925;
  padding: 0 clamp(10px, 2cqw, 16px);
  border-radius: 999px;
  transition: color 220ms ease;
}
#p-bulan:checked ~ .kepala label[for="p-bulan"],
#p-tahun:checked ~ .kepala label[for="p-tahun"] {
  color: #f8f6f1;
}
#p-bulan:focus-visible ~ .kepala label[for="p-bulan"],
#p-tahun:focus-visible ~ .kepala label[for="p-tahun"] {
  outline: 2px solid #14532d;
  outline-offset: 2px;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, clamp(230px, 36cqw, 320px)), 1fr));
  gap: clamp(12px, 2.5cqmin, 22px);
}
.kartu {
  background: #ffffff;
  border: 1px solid #ddd6c8;
  border-radius: clamp(14px, 2.4cqmin, 20px);
  padding: clamp(16px, 3.2cqmin, 28px);
  display: grid;
  gap: clamp(12px, 2.2cqmin, 18px);
  align-content: space-between;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease;
}
.kartu:hover,
.kartu:focus-within {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(23, 22, 20, 0.08);
}
.unggulan {
  background: #14281d;
  color: #f4f7f5;
  border-color: #1e3b2b;
}
.baris-lencana {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.label-paket {
  font-size: clamp(16px, 2.6cqmin, 20px);
  font-weight: 700;
}
.lencana {
  font-size: clamp(11px, 1.6cqmin, 12px);
  font-weight: 700;
  background: #d9f99d;
  color: #14281d;
  padding: clamp(4px, 0.7cqmin, 6px) clamp(8px, 1.4cqmin, 12px);
  border-radius: 999px;
}
.ringkas {
  margin-top: clamp(4px, 0.8cqmin, 6px);
  font-size: clamp(13px, 1.9cqmin, 15px);
  color: #4f4b44;
  line-height: 1.45;
}
.unggulan .ringkas {
  color: #cbe0d4;
}
.harga-blok {
  position: relative;
  min-height: clamp(38px, 6cqmin, 50px);
}
.harga {
  font-size: clamp(26px, 4.8cqmin, 38px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  transition: opacity 260ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.harga span {
  font-size: clamp(13px, 1.8cqmin, 15px);
  font-weight: 500;
  opacity: 0.75;
  margin-left: 4px;
}
.harga.tahunan {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}
#p-tahun:checked ~ .kisi .harga.bulanan {
  opacity: 0;
  transform: translateY(-8px);
  pointer-events: none;
}
#p-tahun:checked ~ .kisi .harga.tahunan {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.daftar {
  list-style: none;
  display: grid;
  gap: clamp(8px, 1.4cqmin, 10px);
  font-size: clamp(13px, 1.9cqmin, 15px);
  line-height: 1.4;
}
.daftar li {
  padding-left: clamp(14px, 2cqmin, 18px);
  position: relative;
}
.daftar li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.52em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #14532d;
}
.unggulan .daftar li::before {
  background: #bef264;
}
.tombol {
  min-height: clamp(42px, 6.5cqh, 48px);
  border-radius: clamp(10px, 1.8cqmin, 12px);
  border: 1px solid #171614;
  background: transparent;
  color: #171614;
  font: inherit;
  font-size: clamp(13px, 2cqmin, 15px);
  font-weight: 700;
  cursor: pointer;
  transition: transform 180ms ease, background-color 180ms ease, color 180ms ease;
}
.tombol:hover {
  background: #171614;
  color: #f8f6f1;
}
.tombol:active {
  transform: scale(0.98);
}
.tombol.utama {
  background: #d9f99d;
  border-color: #d9f99d;
  color: #14281d;
}
.tombol.utama:hover {
  background: #ecfccb;
  color: #14281d;
}
.tombol:focus-visible {
  outline: 3px solid #b45309;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .geser,
  .opsi,
  .kartu,
  .harga,
  .tombol {
    transition: none;
  }
}`
  },
  {
    nama: "Kartu profil",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai pada direktori tim, halaman penulis, atau jejaring komunitas untuk menampilkan ringkasan identitas dan aksi cepat.",
    butuh: [
      "Foto potret rasio 1:1 ukuran minimal 240x240px format WebP dengan wajah di tengah",
      "Nama lengkap, peran singkat maksimal 4 kata, dan bio 1-2 kalimat",
      "Status interaksi ikuti yang terhubung ke endpoint penyimpanan pengguna",
      "Daftar 3-4 label keahlian atau angka kontribusi terbaru"
    ],
    prompt: "Buat kartu profil ringkas dengan sampul geometris, avatar SVG 1:1, tombol ikuti dua keadaan berbasis checkbox, dan tab ringkasan serta karya berbasis radio input. Tata letak menggunakan satu kolom terpusat yang nyaman dibaca dari layar 340px hingga desktop. Saat tab diganti, panel isi masuk dengan translateY(8px) ke 0 dan opacity selama 240ms easing cubic-bezier(0.22, 1, 0.36, 1); tombol ikuti memantul scale(0.96) saat ditekan selama 160ms. Tanpa gambar luar, gunakan SVG inline untuk potret ilustrasi. Sediakan fokus keyboard jelas, hormati prefers-reduced-motion, serta jaga isi tetap terbaca tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <article class="kartu">
    <div class="sampul" aria-hidden="true"></div>
    <div class="badan">
      <div class="atas">
        <div class="avatar" aria-hidden="true">
          <svg viewBox="0 0 80 80" width="100%" height="100%">
            <rect width="80" height="80" rx="40" fill="#dbeafe"/>
            <circle cx="40" cy="31" r="14" fill="#1e3a8a"/>
            <path d="M16 70c4-15 14-22 24-22s20 7 24 22" fill="#1d4ed8"/>
          </svg>
        </div>
        <div class="aksi">
          <input class="cek" type="checkbox" id="ikuti-profil">
          <label class="tombol-ikuti" for="ikuti-profil">
            <span class="teks-awal">Ikuti</span>
            <span class="teks-aktif">Mengikuti</span>
          </label>
        </div>
      </div>
      <div class="identitas">
        <h2 class="nama">Nadia Pramesti</h2>
        <p class="peran">Desainer Sistem Antarmuka · Bandung</p>
      </div>
      <input class="tab-input" type="radio" name="tab-profil" id="t-ringkas" checked>
      <input class="tab-input" type="radio" name="tab-profil" id="t-karya">
      <div class="tab-baris" role="tablist" aria-label="Detail profil">
        <label class="tab" for="t-ringkas" role="tab">Ringkasan</label>
        <label class="tab" for="t-karya" role="tab">Karya pilihan</label>
      </div>
      <div class="panel-wadah">
        <section class="panel p-ringkas">
          <p class="bio">Merancang komponen antarmuka yang ringan, dapat diakses dengan keyboard, dan tahan di berbagai ukuran layar.</p>
          <div class="angka-baris">
            <div class="metrik"><strong>42</strong><span>Proyek</span></div>
            <div class="metrik"><strong>1,8rb</strong><span>Pengikut</span></div>
            <div class="metrik"><strong>7 th</strong><span>Pengalaman</span></div>
          </div>
        </section>
        <section class="panel p-karya">
          <ul class="daftar-karya">
            <li><span>Panduan Tipografi Web</span><strong>2026</strong></li>
            <li><span>Kit Komponen Arsip</span><strong>2025</strong></li>
            <li><span>Audit Kontras Warna</span><strong>2025</strong></li>
          </ul>
        </section>
      </div>
    </div>
  </article>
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
  background: linear-gradient(145deg, #eef2f7 0%, #dfe7f2 100%);
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  place-items: center;
}
.kartu {
  width: 100%;
  max-width: clamp(300px, 76cqw, 440px);
  background: #ffffff;
  border-radius: clamp(16px, 3cqmin, 24px);
  border: 1px solid #d5dfec;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
}
.sampul {
  height: clamp(68px, 16cqh, 112px);
  background:
    radial-gradient(circle at 82% 24%, rgba(96, 165, 250, 0.45), transparent 46%),
    linear-gradient(125deg, #0f172a 0%, #1e3a8a 60%, #1d4ed8 100%);
}
.badan {
  padding: 0 clamp(16px, 3.8cqmin, 26px) clamp(18px, 3.8cqmin, 26px);
  display: grid;
  gap: clamp(12px, 2.4cqmin, 16px);
}
.atas {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: calc(clamp(32px, 7cqmin, 44px) * -1);
  gap: 12px;
}
.avatar {
  width: clamp(64px, 14cqmin, 84px);
  height: clamp(64px, 14cqmin, 84px);
  border-radius: 50%;
  border: 4px solid #ffffff;
  background: #dbeafe;
  overflow: hidden;
  flex-shrink: 0;
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kartu:hover .avatar {
  transform: scale(1.04);
}
.cek,
.tab-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.tombol-ikuti {
  min-height: clamp(40px, 6cqh, 44px);
  min-width: clamp(104px, 22cqw, 124px);
  padding: 0 clamp(14px, 2.5cqmin, 18px);
  border-radius: 999px;
  background: #1d4ed8;
  color: #ffffff;
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 700;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease, background-color 200ms ease, color 200ms ease;
}
.tombol-ikuti:active {
  transform: scale(0.96);
}
.teks-aktif {
  display: none;
}
.cek:checked + .tombol-ikuti {
  background: #e2e8f0;
  color: #0f172a;
}
.cek:checked + .tombol-ikuti .teks-awal {
  display: none;
}
.cek:checked + .tombol-ikuti .teks-aktif {
  display: inline;
}
.cek:focus-visible + .tombol-ikuti {
  outline: 3px solid #0f172a;
  outline-offset: 2px;
}
.nama {
  font-size: clamp(19px, 3.6cqmin, 24px);
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.peran {
  margin-top: 4px;
  font-size: clamp(12px, 1.9cqmin, 14px);
  color: #475569;
}
.tab-baris {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid #e2e8f0;
  gap: 6px;
}
.tab {
  min-height: clamp(40px, 6cqh, 44px);
  display: grid;
  place-items: center;
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: color 200ms ease, border-color 200ms ease;
}
#t-ringkas:checked ~ .tab-baris label[for="t-ringkas"],
#t-karya:checked ~ .tab-baris label[for="t-karya"] {
  color: #1d4ed8;
  border-bottom-color: #1d4ed8;
}
#t-ringkas:focus-visible ~ .tab-baris label[for="t-ringkas"],
#t-karya:focus-visible ~ .tab-baris label[for="t-karya"] {
  outline: 2px solid #1d4ed8;
  outline-offset: -2px;
}
.panel {
  display: none;
  animation: masuk-panel 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
#t-ringkas:checked ~ .panel-wadah .p-ringkas,
#t-karya:checked ~ .panel-wadah .p-karya {
  display: grid;
  gap: clamp(12px, 2.2cqmin, 16px);
}
@keyframes masuk-panel {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.bio {
  font-size: clamp(13px, 1.9cqmin, 15px);
  line-height: 1.5;
  color: #334155;
}
.angka-baris {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(8px, 1.6cqmin, 12px);
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: clamp(10px, 1.8cqmin, 14px);
  padding: clamp(10px, 2cqmin, 14px);
}
.metrik {
  display: grid;
  gap: 2px;
  text-align: center;
}
.metrik strong {
  font-size: clamp(16px, 2.8cqmin, 20px);
  color: #0f172a;
}
.metrik span {
  font-size: clamp(11px, 1.6cqmin, 12px);
  color: #475569;
}
.daftar-karya {
  list-style: none;
  display: grid;
  gap: clamp(8px, 1.6cqmin, 10px);
}
.daftar-karya li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(10px, 1.8cqmin, 12px);
  border-radius: clamp(8px, 1.5cqmin, 12px);
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  font-size: clamp(13px, 1.9cqmin, 14px);
}
.daftar-karya strong {
  color: #1d4ed8;
  font-size: clamp(12px, 1.7cqmin, 13px);
}
@media (prefers-reduced-motion: reduce) {
  .avatar,
  .tombol-ikuti,
  .tab {
    transition: none;
  }
  .panel {
    animation: none;
  }
}`
  },
  {
    nama: "Tabel urut kolom",
    kategori: "Data",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada dasbor laporan atau katalog inventaris agar pengguna bisa mengurutkan baris berdasarkan teks maupun angka.",
    butuh: [
      "Data tabular terstruktur dengan tipe kolom jelas (teks, angka, atau tanggal)",
      "Nilai mentah pada atribut data-nilai untuk kolom angka atau mata uang yang diformat",
      "Pengumuman status aria-live agar pembaca layar mengetahui arah urutan terbaru",
      "Pembungkus gulir horizontal untuk menjaga keterbacaan kolom pada layar di bawah 480px"
    ],
    prompt: "Buat tabel data yang dapat diurutkan per kolom menggunakan tombol di setiap header th dengan atribut aria-sort dan wilayah status aria-live. Struktur terdiri dari judul, ringkasan urutan, pembungkus gulir horizontal untuk layar ponsel, dan tabel 4 kolom teks serta angka. Saat header diklik, ikon panah berputar 180deg selama 200ms dengan easing cubic-bezier(0.22, 1, 0.36, 1) dan baris yang baru diurutkan masuk dengan translateY(6px) ke 0 selama 220ms. Tidak memakai gambar luar. Hormati prefers-reduced-motion dengan mematikan animasi baris dan putaran panah, serta pastikan tabel tetap penuh dan terbaca tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <header class="kepala">
      <div>
        <h2 class="judul">Ringkasan produk kuartal</h2>
        <p class="status" aria-live="polite">Urutan awal ditampilkan.</p>
      </div>
    </header>
    <div class="bingkai">
      <table class="tabel">
        <thead>
          <tr>
            <th scope="col" aria-sort="none"><button class="urut" type="button" data-kolom="0" data-tipe="teks">Produk<span class="panah" aria-hidden="true"></span></button></th>
            <th scope="col" aria-sort="none"><button class="urut" type="button" data-kolom="1" data-tipe="teks">Kategori<span class="panah" aria-hidden="true"></span></button></th>
            <th scope="col" aria-sort="none"><button class="urut kanan" type="button" data-kolom="2" data-tipe="angka">Terjual<span class="panah" aria-hidden="true"></span></button></th>
            <th scope="col" aria-sort="none"><button class="urut kanan" type="button" data-kolom="3" data-tipe="angka">Pendapatan<span class="panah" aria-hidden="true"></span></button></th>
          </tr>
        </thead>
        <tbody>
          <tr><td data-nilai="Lampu Meja Jati">Lampu Meja Jati</td><td data-nilai="Pencahayaan">Pencahayaan</td><td class="kanan" data-nilai="184">184</td><td class="kanan" data-nilai="73600000">Rp73,6 jt</td></tr>
          <tr><td data-nilai="Cangkir Tanah Liat">Cangkir Tanah Liat</td><td data-nilai="Keramik">Keramik</td><td class="kanan" data-nilai="412">412</td><td class="kanan" data-nilai="39100000">Rp39,1 jt</td></tr>
          <tr><td data-nilai="Rak Dinding Rotan">Rak Dinding Rotan</td><td data-nilai="Penyimpanan">Penyimpanan</td><td class="kanan" data-nilai="96">96</td><td class="kanan" data-nilai="52800000">Rp52,8 jt</td></tr>
          <tr><td data-nilai="Taplak Tenun Kasar">Taplak Tenun Kasar</td><td data-nilai="Tekstil">Tekstil</td><td class="kanan" data-nilai="265">265</td><td class="kanan" data-nilai="46300000">Rp46,3 jt</td></tr>
          <tr><td data-nilai="Vas Batu Kali">Vas Batu Kali</td><td data-nilai="Keramik">Keramik</td><td class="kanan" data-nilai="138">138</td><td class="kanan" data-nilai="61400000">Rp61,4 jt</td></tr>
        </tbody>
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
  background: #f1f0ec;
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 90cqw, 860px);
  margin: 0 auto;
  display: grid;
  gap: clamp(10px, 2.2cqmin, 16px);
}
.judul {
  font-size: clamp(19px, 3.8cqmin, 28px);
  letter-spacing: -0.02em;
}
.status {
  margin-top: 4px;
  font-size: clamp(12px, 1.8cqmin, 14px);
  color: #52525b;
}
.bingkai {
  background: #ffffff;
  border: 1px solid #d6d3cb;
  border-radius: clamp(12px, 2.2cqmin, 18px);
  overflow-x: auto;
  box-shadow: 0 12px 28px rgba(24, 24, 27, 0.05);
}
.tabel {
  width: 100%;
  min-width: 460px;
  border-collapse: collapse;
  font-size: clamp(13px, 1.9cqmin, 15px);
}
thead th {
  background: #faf9f6;
  border-bottom: 1px solid #d6d3cb;
  padding: 0;
  text-align: left;
}
.urut {
  width: 100%;
  min-height: clamp(42px, 6.5cqh, 48px);
  padding: 0 clamp(12px, 2.2cqmin, 18px);
  border: 0;
  background: transparent;
  color: #27272a;
  font: inherit;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease;
}
.urut.kanan {
  justify-content: flex-end;
}
.urut:hover {
  background: #f1efe9;
  color: #9a3412;
}
.urut:focus-visible {
  outline: 2px solid #9a3412;
  outline-offset: -2px;
}
.panah {
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 6px solid currentColor;
  opacity: 0.3;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
th[aria-sort="ascending"] .urut,
th[aria-sort="descending"] .urut {
  color: #9a3412;
}
th[aria-sort="ascending"] .panah {
  opacity: 1;
  transform: rotate(0deg);
}
th[aria-sort="descending"] .panah {
  opacity: 1;
  transform: rotate(180deg);
}
tbody td {
  padding: clamp(11px, 2cqmin, 15px) clamp(12px, 2.2cqmin, 18px);
  border-bottom: 1px solid #ece9e2;
  color: #27272a;
  font-variant-numeric: tabular-nums;
}
tbody tr:last-child td {
  border-bottom: 0;
}
tbody tr:hover td {
  background: #faf8f4;
}
td.kanan {
  text-align: right;
  font-weight: 600;
}
tbody tr.segar {
  animation: baris-masuk 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes baris-masuk {
  from {
    opacity: 0.4;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .urut,
  .panah {
    transition: none;
  }
  tbody tr.segar {
    animation: none;
  }
}`,
    js: `const tabel = akar.querySelector('.tabel');
const tubuh = tabel.querySelector('tbody');
const tombolList = akar.querySelectorAll('.urut');
const status = akar.querySelector('.status');
tombolList.forEach((tombol) => {
  tombol.addEventListener('click', () => {
    const th = tombol.closest('th');
    const indeks = Number(tombol.dataset.kolom);
    const tipe = tombol.dataset.tipe;
    const sekarang = th.getAttribute('aria-sort');
    const arah = sekarang === 'ascending' ? 'descending' : 'ascending';
    tombolList.forEach((b) => b.closest('th').setAttribute('aria-sort', 'none'));
    th.setAttribute('aria-sort', arah);
    const baris = Array.from(tubuh.querySelectorAll('tr'));
    baris.sort((a, b) => {
      const va = a.children[indeks].dataset.nilai;
      const vb = b.children[indeks].dataset.nilai;
      const selisih = tipe === 'angka' ? Number(va) - Number(vb) : va.localeCompare(vb, 'id');
      return arah === 'ascending' ? selisih : -selisih;
    });
    baris.forEach((tr) => {
      tr.classList.remove('segar');
      tubuh.appendChild(tr);
      void tr.offsetWidth;
      tr.classList.add('segar');
    });
    status.textContent = 'Diurutkan menurut ' + tombol.textContent.trim() + (arah === 'ascending' ? ' (naik).' : ' (turun).');
  });
});`
  },
  {
    nama: "Skeleton daftar",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai saat daftar data sedang diambil dari server agar tata letak tidak meloncat dan pengguna melihat progres halus.",
    butuh: [
      "Jumlah baris skeleton 3-5 item yang menyerupai proporsi tinggi item asli",
      "Atribut aria-busy pada wadah daftar saat memuat dan penghapusan setelah data siap",
      "Batas waktu cadangan untuk menampilkan pesan galat bila permintaan terlalu lama",
      "Tanpa aset gambar luar, cukup blok warna netral dan gradien kilau CSS"
    ],
    prompt: "Buat komponen skeleton daftar 3 baris dengan kilau halus berulang serta sakelar pratinjau untuk melihat transisi ke daftar asli. Struktur terdiri dari tajuk, tombol sakelar checkbox, daftar skeleton dengan avatar bulat dan dua garis teks, serta daftar asli dengan proporsi serupa agar tidak memicu pergeseran tata letak. Kilau menggunakan pseudo-element yang bergeser translateX(-100%) ke translateX(100%) selama 1500ms linear berulang; saat data tampil, item masuk dengan translateY(8px) ke 0 selama 260ms. Di layar ponsel tetap satu kolom penuh. Matikan animasi kilau pada prefers-reduced-motion dan jaga keadaan awal tetap terlihat tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <input class="cek" type="checkbox" id="muat-selesai">
    <header class="kepala">
      <h2 class="judul">Antrean artikel</h2>
      <label class="sakelar" for="muat-selesai">
        <span class="label-muat">Tampilkan hasil</span>
        <span class="label-ulang">Lihat skeleton</span>
      </label>
    </header>
    <div class="daftar-skeleton" aria-busy="true" aria-label="Memuat daftar artikel">
      <div class="item-sk">
        <div class="bulat kilau"></div>
        <div class="garis-blok">
          <div class="garis panjang kilau"></div>
          <div class="garis pendek kilau"></div>
        </div>
        <div class="pil kilau"></div>
      </div>
      <div class="item-sk">
        <div class="bulat kilau"></div>
        <div class="garis-blok">
          <div class="garis sedang kilau"></div>
          <div class="garis pendek kilau"></div>
        </div>
        <div class="pil kilau"></div>
      </div>
      <div class="item-sk">
        <div class="bulat kilau"></div>
        <div class="garis-blok">
          <div class="garis panjang kilau"></div>
          <div class="garis sedang kilau"></div>
        </div>
        <div class="pil kilau"></div>
      </div>
    </div>
    <ul class="daftar-asli">
      <li class="item-asli">
        <span class="inisial">AR</span>
        <div class="teks">
          <strong>Panduan arsip foto keluarga</strong>
          <span>Diperbarui 4 menit lalu · Ardi</span>
        </div>
        <span class="tag">Siap</span>
      </li>
      <li class="item-asli">
        <span class="inisial">SW</span>
        <div class="teks">
          <strong>Catatan rilis sistem tipografi</strong>
          <span>Diperbarui 19 menit lalu · Sinta</span>
        </div>
        <span class="tag">Ulas</span>
      </li>
      <li class="item-asli">
        <span class="inisial">DK</span>
        <div class="teks">
          <strong>Ringkasan uji kecepatan halaman</strong>
          <span>Diperbarui 1 jam lalu · Dimas</span>
        </div>
        <span class="tag">Siap</span>
      </li>
    </ul>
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
  background: #f3f6f4;
  color: #11241c;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 84cqw, 620px);
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #d7e2dc;
  border-radius: clamp(14px, 2.6cqmin, 20px);
  padding: clamp(16px, 3.4cqmin, 28px);
  display: grid;
  gap: clamp(14px, 2.6cqmin, 20px);
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.judul {
  font-size: clamp(18px, 3.6cqmin, 24px);
  letter-spacing: -0.02em;
}
.sakelar {
  min-height: clamp(40px, 6cqh, 44px);
  padding: 0 clamp(12px, 2.2cqmin, 16px);
  border-radius: 999px;
  background: #11241c;
  color: #f3f6f4;
  font-size: clamp(12px, 1.8cqmin, 14px);
  font-weight: 600;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease, background-color 180ms ease;
}
.sakelar:hover {
  background: #1f3d30;
}
.sakelar:active {
  transform: scale(0.97);
}
.cek:focus-visible ~ .kepala .sakelar {
  outline: 3px solid #047857;
  outline-offset: 2px;
}
.label-ulang {
  display: none;
}
.cek:checked ~ .kepala .label-muat {
  display: none;
}
.cek:checked ~ .kepala .label-ulang {
  display: inline;
}
.daftar-skeleton,
.daftar-asli {
  display: grid;
  gap: clamp(10px, 2cqmin, 14px);
  list-style: none;
}
.daftar-asli {
  display: none;
}
.cek:checked ~ .daftar-skeleton {
  display: none;
}
.cek:checked ~ .daftar-asli {
  display: grid;
}
.item-sk,
.item-asli {
  display: grid;
  grid-template-columns: clamp(40px, 7cqmin, 46px) 1fr auto;
  align-items: center;
  gap: clamp(10px, 2cqmin, 16px);
  padding: clamp(10px, 2cqmin, 14px);
  border-radius: clamp(10px, 1.8cqmin, 14px);
  border: 1px solid #e4ece7;
  background: #fafcfb;
}
.bulat {
  width: clamp(40px, 7cqmin, 46px);
  height: clamp(40px, 7cqmin, 46px);
  border-radius: 50%;
}
.garis-blok {
  display: grid;
  gap: 8px;
}
.garis {
  height: clamp(11px, 1.8cqmin, 14px);
  border-radius: 6px;
}
.garis.panjang {
  width: 78%;
}
.garis.sedang {
  width: 58%;
}
.garis.pendek {
  width: 42%;
  height: clamp(9px, 1.5cqmin, 11px);
}
.pil {
  width: clamp(48px, 9cqw, 64px);
  height: clamp(24px, 3.8cqmin, 28px);
  border-radius: 999px;
}
.kilau {
  position: relative;
  overflow: hidden;
  background: #dce5e0;
}
.kilau::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.72) 50%, transparent 100%);
  transform: translateX(-100%);
  animation: sapu 1500ms linear infinite;
}
@keyframes sapu {
  to {
    transform: translateX(100%);
  }
}
.item-asli {
  animation: muncul 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes muncul {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.inisial {
  width: clamp(40px, 7cqmin, 46px);
  height: clamp(40px, 7cqmin, 46px);
  border-radius: 50%;
  background: #d1fae5;
  color: #065f46;
  font-weight: 700;
  font-size: clamp(13px, 2cqmin, 15px);
  display: grid;
  place-items: center;
}
.teks {
  display: grid;
  gap: 3px;
  min-width: 0;
}
.teks strong {
  font-size: clamp(13px, 2cqmin, 15px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.teks span {
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #455c51;
}
.tag {
  padding: 5px 10px;
  border-radius: 999px;
  background: #e6f4ee;
  color: #065f46;
  font-size: clamp(11px, 1.6cqmin, 12px);
  font-weight: 700;
}
@media (prefers-reduced-motion: reduce) {
  .kilau::after,
  .item-asli {
    animation: none;
  }
  .sakelar {
    transition: none;
  }
}`
  },
  {
    nama: "Badge status",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk menandai kondisi layanan, pesanan, atau proses sinkronisasi dengan warna semantik dan teks yang jelas.",
    butuh: [
      "Pemetaan status terbatas 3-5 keadaan dengan label teks wajib, bukan warna saja",
      "Kontras teks dan latar minimal 4.5:1 pada tiap variasi warna status",
      "Indikator denyut hanya untuk status yang sedang berjalan agar perhatian tidak terpecah"
    ],
    prompt: "Buat kumpulan badge status layanan di atas panel gelap dengan penyaring radio untuk status semua, aktif, tunda, dan galat. Struktur terdiri dari bilah filter yang bisa diakses keyboard dan daftar layanan dengan badge teks plus titik indikator. Titik pada status aktif memancarkan cincin denyut scale(1) ke scale(2.2) dan opacity 0.7 ke 0 selama 1800ms ease-out berulang; saat filter dipilih, baris yang cocok masuk dengan translateY(6px) selama 200ms. Di layar ponsel tombol filter membungkus rapi minimal tinggi 40px. Matikan denyut pada prefers-reduced-motion dan tampilkan seluruh daftar statis jika animation-timeline tidak didukung.",
    html: `<div class="layar">
  <section class="panel">
    <input class="filter-in" type="radio" name="st-layanan" id="f-semua" checked>
    <input class="filter-in" type="radio" name="st-layanan" id="f-aktif">
    <input class="filter-in" type="radio" name="st-layanan" id="f-tunda">
    <input class="filter-in" type="radio" name="st-layanan" id="f-galat">
    <header class="kepala">
      <h2 class="judul">Kondisi layanan</h2>
      <div class="filter" role="radiogroup" aria-label="Saring status">
        <label class="pil-filter" for="f-semua">Semua</label>
        <label class="pil-filter" for="f-aktif">Aktif</label>
        <label class="pil-filter" for="f-tunda">Tunda</label>
        <label class="pil-filter" for="f-galat">Galat</label>
      </div>
    </header>
    <ul class="daftar">
      <li class="baris b-aktif">
        <div>
          <strong>Gerbang API Utama</strong>
          <span>Latensi rata-rata 42 ms</span>
        </div>
        <span class="badge aktif"><span class="titik" aria-hidden="true"></span>Aktif</span>
      </li>
      <li class="baris b-tunda">
        <div>
          <strong>Antrean Pengiriman Surel</strong>
          <span>Menunggu jadwal ulang 2 menit</span>
        </div>
        <span class="badge tunda"><span class="titik" aria-hidden="true"></span>Tunda</span>
      </li>
      <li class="baris b-galat">
        <div>
          <strong>Penghubung Pembayaran</strong>
          <span>Batas waktu terlampaui di node B</span>
        </div>
        <span class="badge galat"><span class="titik" aria-hidden="true"></span>Galat</span>
      </li>
      <li class="baris b-aktif">
        <div>
          <strong>Cadangan Basis Data</strong>
          <span>Sinkronisasi penuh selesai</span>
        </div>
        <span class="badge aktif"><span class="titik" aria-hidden="true"></span>Aktif</span>
      </li>
    </ul>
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
  background: #0d1217;
  color: #f1f5f9;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.panel {
  width: 100%;
  max-width: clamp(300px, 84cqw, 640px);
  margin: 0 auto;
  background: #151d24;
  border: 1px solid #263340;
  border-radius: clamp(14px, 2.6cqmin, 20px);
  padding: clamp(16px, 3.4cqmin, 28px);
  display: grid;
  gap: clamp(14px, 2.6cqmin, 20px);
}
.filter-in {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kepala {
  display: grid;
  gap: clamp(10px, 2cqmin, 14px);
}
.judul {
  font-size: clamp(19px, 3.8cqmin, 26px);
  letter-spacing: -0.02em;
}
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pil-filter {
  min-height: clamp(40px, 6cqh, 42px);
  padding: 0 clamp(12px, 2.2cqmin, 16px);
  border-radius: 999px;
  border: 1px solid #2c3b4a;
  background: #1b252e;
  color: #cbd5e1;
  font-size: clamp(12px, 1.8cqmin, 14px);
  font-weight: 600;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}
#f-semua:checked ~ .kepala label[for="f-semua"],
#f-aktif:checked ~ .kepala label[for="f-aktif"],
#f-tunda:checked ~ .kepala label[for="f-tunda"],
#f-galat:checked ~ .kepala label[for="f-galat"] {
  background: #f1f5f9;
  color: #0d1217;
  border-color: #f1f5f9;
}
#f-semua:focus-visible ~ .kepala label[for="f-semua"],
#f-aktif:focus-visible ~ .kepala label[for="f-aktif"],
#f-tunda:focus-visible ~ .kepala label[for="f-tunda"],
#f-galat:focus-visible ~ .kepala label[for="f-galat"] {
  outline: 3px solid #38bdf8;
  outline-offset: 2px;
}
.daftar {
  list-style: none;
  display: grid;
  gap: clamp(8px, 1.8cqmin, 12px);
}
.baris {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: clamp(12px, 2.2cqmin, 16px);
  border-radius: clamp(10px, 1.8cqmin, 14px);
  background: #1b242d;
  border: 1px solid #273442;
  animation: tampil 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.baris strong {
  display: block;
  font-size: clamp(14px, 2cqmin, 15px);
  color: #f8fafc;
}
.baris span {
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #9fb0c2;
}
#f-aktif:checked ~ .daftar .baris:not(.b-aktif),
#f-tunda:checked ~ .daftar .baris:not(.b-tunda),
#f-galat:checked ~ .daftar .baris:not(.b-galat) {
  display: none;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: clamp(12px, 1.7cqmin, 13px);
  font-weight: 700;
}
.badge.aktif {
  background: rgba(16, 185, 129, 0.16);
  color: #6ee7b7;
  border: 1px solid rgba(110, 231, 183, 0.35);
}
.badge.tunda {
  background: rgba(245, 158, 11, 0.16);
  color: #fcd34d;
  border: 1px solid rgba(252, 211, 77, 0.35);
}
.badge.galat {
  background: rgba(244, 63, 94, 0.18);
  color: #fda4af;
  border: 1px solid rgba(253, 164, 175, 0.38);
}
.titik {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
.badge.aktif .titik::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: currentColor;
  animation: denyut 1800ms ease-out infinite;
}
@keyframes denyut {
  from {
    transform: scale(1);
    opacity: 0.7;
  }
  to {
    transform: scale(2.2);
    opacity: 0;
  }
}
@keyframes tampil {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .badge.aktif .titik::after,
  .baris {
    animation: none;
  }
  .pil-filter {
    transition: none;
  }
}`
  },
  {
    nama: "Avatar bertumpuk",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai untuk menampilkan kolaborator proyek atau peserta rapat secara ringkas beserta detail anggota saat dipilih.",
    butuh: [
      "Foto avatar rasio 1:1 ukuran 96x96px WebP atau inisial cadangan bila gambar gagal muat",
      "Batas maksimal 4-5 avatar tampil sebelum diringkas menjadi penghitung +N",
      "Teks nama dan peran untuk tiap anggota agar tetap ramah keyboard dan pembaca layar"
    ],
    prompt: "Buat komponen avatar bertumpuk yang interaktif menggunakan radio input untuk memilih anggota dan elemen details untuk membuka daftar sisa anggota. Struktur terdiri dari kartu tim, deret 4 avatar saling menumpuk dengan pinggiran tebal, tombol +3, dan kotak info anggota terpilih. Saat disorot atau dipilih, avatar melebar dengan translateY(-4px) scale(1.08) selama 220ms easing cubic-bezier(0.22, 1, 0.36, 1) dan kartu info muncul dengan translateY(6px). Semua target sentuh minimal 44px agar nyaman di ponsel. Gunakan ilustrasi inisial SVG/CSS tanpa gambar luar, matikan transisi pada prefers-reduced-motion, dan pastikan daftar tetap terbaca tanpa animation-timeline.",
    html: `<div class="layar">
  <section class="kartu">
    <input class="pilihan" type="radio" name="anggota" id="a1" checked>
    <input class="pilihan" type="radio" name="anggota" id="a2">
    <input class="pilihan" type="radio" name="anggota" id="a3">
    <input class="pilihan" type="radio" name="anggota" id="a4">
    <div class="kepala">
      <span class="sub">Ruang Desain</span>
      <h2 class="judul">7 kontributor aktif</h2>
    </div>
    <div class="baris-avatar" role="radiogroup" aria-label="Pilih anggota tim">
      <label class="av av-1" for="a1" title="Raka Pratama">RP</label>
      <label class="av av-2" for="a2" title="Dewi Lestari">DL</label>
      <label class="av av-3" for="a3" title="Bagas Wibowo">BW</label>
      <label class="av av-4" for="a4" title="Tania Putri">TP</label>
      <span class="sisa" aria-hidden="true">+3</span>
    </div>
    <div class="info-wadah">
      <div class="info i1"><strong>Raka Pratama</strong><span>Peneliti Produk · Aktif baru saja</span></div>
      <div class="info i2"><strong>Dewi Lestari</strong><span>Desainer Visual · Mengulas tata letak</span></div>
      <div class="info i3"><strong>Bagas Wibowo</strong><span>Pengembang Antarmuka · Menulis CSS</span></div>
      <div class="info i4"><strong>Tania Putri</strong><span>Penulis Konten · Menyunting salinan</span></div>
    </div>
    <details class="lainnya">
      <summary class="ringkas-lain">Lihat 3 anggota lainnya</summary>
      <ul class="daftar-lain">
        <li><strong>Fajar Hidayat</strong><span>Arsitek Sistem</span></li>
        <li><strong>Larasati</strong><span>Penguji Aksesibilitas</span></li>
        <li><strong>Ilham Nugroho</strong><span>Manajer Rilis</span></li>
      </ul>
    </details>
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
  background: linear-gradient(150deg, #fbf7f2 0%, #f1e6d8 100%);
  color: #231914;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  place-items: center;
}
.kartu {
  width: 100%;
  max-width: clamp(300px, 80cqw, 480px);
  background: #ffffff;
  border: 1px solid #e4d5c3;
  border-radius: clamp(16px, 3cqmin, 22px);
  padding: clamp(18px, 3.8cqmin, 28px);
  display: grid;
  gap: clamp(14px, 2.8cqmin, 20px);
  box-shadow: 0 16px 34px rgba(35, 25, 20, 0.08);
}
.pilihan {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.sub {
  font-size: clamp(11px, 1.7cqmin, 13px);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9a3412;
}
.judul {
  margin-top: 4px;
  font-size: clamp(20px, 3.8cqmin, 26px);
  letter-spacing: -0.02em;
}
.baris-avatar {
  display: flex;
  align-items: center;
  padding: 6px 0;
}
.av,
.sisa {
  width: clamp(44px, 9cqmin, 54px);
  height: clamp(44px, 9cqmin, 54px);
  border-radius: 50%;
  border: 3px solid #ffffff;
  display: grid;
  place-items: center;
  font-size: clamp(13px, 2cqmin, 15px);
  font-weight: 800;
  color: #ffffff;
  cursor: pointer;
  position: relative;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
}
.av + .av,
.sisa {
  margin-left: clamp(-12px, -2cqmin, -8px);
}
.av-1 {
  background: #b45309;
}
.av-2 {
  background: #15803d;
}
.av-3 {
  background: #1d4ed8;
}
.av-4 {
  background: #7e22ce;
}
.sisa {
  background: #ede5da;
  color: #231914;
  cursor: default;
}
.av:hover {
  transform: translateY(-4px) scale(1.08);
  z-index: 3;
}
#a1:checked ~ .baris-avatar label[for="a1"],
#a2:checked ~ .baris-avatar label[for="a2"],
#a3:checked ~ .baris-avatar label[for="a3"],
#a4:checked ~ .baris-avatar label[for="a4"] {
  transform: translateY(-5px) scale(1.1);
  z-index: 4;
  box-shadow: 0 8px 18px rgba(35, 25, 20, 0.22);
}
#a1:focus-visible ~ .baris-avatar label[for="a1"],
#a2:focus-visible ~ .baris-avatar label[for="a2"],
#a3:focus-visible ~ .baris-avatar label[for="a3"],
#a4:focus-visible ~ .baris-avatar label[for="a4"] {
  outline: 3px solid #231914;
  outline-offset: 2px;
}
.info {
  display: none;
  padding: clamp(12px, 2.2cqmin, 16px);
  border-radius: clamp(10px, 1.8cqmin, 14px);
  background: #faf5ef;
  border: 1px solid #e8d9c8;
  animation: naik 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.info strong {
  display: block;
  font-size: clamp(14px, 2.2cqmin, 16px);
}
.info span {
  display: block;
  margin-top: 2px;
  font-size: clamp(12px, 1.8cqmin, 14px);
  color: #5c493e;
}
#a1:checked ~ .info-wadah .i1,
#a2:checked ~ .info-wadah .i2,
#a3:checked ~ .info-wadah .i3,
#a4:checked ~ .info-wadah .i4 {
  display: block;
}
.lainnya {
  border-top: 1px solid #ece2d6;
  padding-top: clamp(10px, 2cqmin, 14px);
}
.ringkas-lain {
  min-height: clamp(40px, 6cqh, 44px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: clamp(13px, 1.9cqmin, 14px);
  font-weight: 700;
  color: #9a3412;
  cursor: pointer;
  list-style: none;
}
.ringkas-lain::-webkit-details-marker {
  display: none;
}
.ringkas-lain:focus-visible {
  outline: 2px solid #9a3412;
  outline-offset: 2px;
  border-radius: 8px;
}
.daftar-lain {
  list-style: none;
  margin-top: 8px;
  display: grid;
  gap: 8px;
  animation: naik 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.daftar-lain li {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(12px, 1.8cqmin, 14px);
  padding: 8px 10px;
  border-radius: 8px;
  background: #faf5ef;
}
.daftar-lain span {
  color: #5c493e;
}
@keyframes naik {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .av {
    transition: none;
  }
  .info,
  .daftar-lain {
    animation: none;
  }
}`
  },
  {
    nama: "Linimasa aktivitas",
    kategori: "Data",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai untuk menampilkan riwayat perubahan, pelacakan pengiriman, atau log aktivitas secara berurutan dari terbaru.",
    butuh: [
      "Urutan kejadian dengan stempel waktu relatif atau absolut yang konsisten",
      "Judul kejadian singkat 1 baris dan catatan rinci opsional untuk detail yang dibuka",
      "Maksimal 5-8 kejadian per halaman dengan tombol muat berikutnya bila log panjang"
    ],
    prompt: "Buat komponen linimasa aktivitas vertikal dengan garis penghubung, titik penanda kejadian, dan rincian yang dapat dibuka memakai elemen native details dan summary. Struktur terdiri dari tajuk dan daftar 3 kejadian terbaru yang muat rapi di layar ponsel maupun desktop. Titik kejadian paling baru memancarkan denyut lembut scale(1) ke scale(2) selama 2000ms ease-out berulang; saat summary dibuka, catatan masuk dengan translateY(6px) selama 220ms easing cubic-bezier(0.22, 1, 0.36, 1) dan ikon tanda plus berputar 45deg. Tanpa gambar luar. Hormati prefers-reduced-motion dan jaga seluruh kejadian tetap terbaca tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <header class="kepala">
      <h2 class="judul">Linimasa rilis</h2>
      <span class="versi">Versi 2.4</span>
    </header>
    <ol class="garis-waktu">
      <li class="kejadian baru">
        <span class="simpul" aria-hidden="true"></span>
        <details class="kartu" open>
          <summary class="ringkas">
            <div>
              <strong>Penerapan ke server produksi</strong>
              <time>Hari ini, 14:20</time>
            </div>
            <span class="ikon" aria-hidden="true">+</span>
          </summary>
          <p class="isi">Seluruh layanan aktif tanpa jeda. Pemeriksaan kesehatan otomatis selesai dalam 18 detik.</p>
        </details>
      </li>
      <li class="kejadian">
        <span class="simpul" aria-hidden="true"></span>
        <details class="kartu">
          <summary class="ringkas">
            <div>
              <strong>Pengujian kontras dan papan ketik</strong>
              <time>Hari ini, 11:05</time>
            </div>
            <span class="ikon" aria-hidden="true">+</span>
          </summary>
          <p class="isi">12 komponen utama lulus pemeriksaan fokus terlihat dan rasio kontras minimal 4.5:1.</p>
        </details>
      </li>
      <li class="kejadian">
        <span class="simpul" aria-hidden="true"></span>
        <details class="kartu">
          <summary class="ringkas">
            <div>
              <strong>Penggabungan cabang gaya baru</strong>
              <time>Kemarin, 17:40</time>
            </div>
            <span class="ikon" aria-hidden="true">+</span>
          </summary>
          <p class="isi">Pembaruan skala tipografi dan pengurangan ukuran berkas gaya sebesar 24 persen.</p>
        </details>
      </li>
    </ol>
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
  background: #f6f4ef;
  color: #1c1917;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 84cqw, 620px);
  margin: 0 auto;
  display: grid;
  gap: clamp(14px, 2.8cqmin, 22px);
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.judul {
  font-size: clamp(20px, 4cqmin, 28px);
  letter-spacing: -0.02em;
}
.versi {
  padding: 6px 12px;
  border-radius: 999px;
  background: #e7e2d8;
  color: #292524;
  font-size: clamp(12px, 1.7cqmin, 13px);
  font-weight: 700;
}
.garis-waktu {
  list-style: none;
  display: grid;
  gap: clamp(12px, 2.4cqmin, 16px);
  position: relative;
  padding-left: clamp(24px, 4.5cqmin, 32px);
}
.garis-waktu::before {
  content: "";
  position: absolute;
  left: clamp(7px, 1.3cqmin, 10px);
  top: 14px;
  bottom: 14px;
  width: 2px;
  background: #d6cfc2;
}
.kejadian {
  position: relative;
}
.simpul {
  position: absolute;
  left: calc(clamp(24px, 4.5cqmin, 32px) * -1 + clamp(2px, 0.5cqmin, 4px));
  top: 16px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #a8a29e;
  border: 2px solid #f6f4ef;
}
.kejadian.baru .simpul {
  background: #15803d;
}
.kejadian.baru .simpul::after {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  background: #15803d;
  animation: pendar 2000ms ease-out infinite;
}
.kartu {
  background: #ffffff;
  border: 1px solid #dfd8cb;
  border-radius: clamp(12px, 2.2cqmin, 16px);
  padding: clamp(10px, 2cqmin, 14px) clamp(14px, 2.6cqmin, 18px);
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.kartu:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(28, 25, 23, 0.06);
}
.ringkas {
  min-height: clamp(40px, 6cqh, 44px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  cursor: pointer;
  list-style: none;
}
.ringkas::-webkit-details-marker {
  display: none;
}
.ringkas:focus-visible {
  outline: 2px solid #15803d;
  outline-offset: 2px;
  border-radius: 8px;
}
.ringkas strong {
  display: block;
  font-size: clamp(14px, 2.1cqmin, 16px);
  color: #1c1917;
}
.ringkas time {
  display: block;
  margin-top: 2px;
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #57534e;
}
.ikon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #f5f2eb;
  color: #44403c;
  display: grid;
  place-items: center;
  font-size: 18px;
  font-weight: 600;
  flex-shrink: 0;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kartu[open] .ikon {
  transform: rotate(45deg);
}
.isi {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #eee9df;
  font-size: clamp(13px, 1.9cqmin, 14px);
  line-height: 1.5;
  color: #44403c;
  animation: buka 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes pendar {
  from {
    transform: scale(1);
    opacity: 0.65;
  }
  to {
    transform: scale(2.1);
    opacity: 0;
  }
}
@keyframes buka {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .kejadian.baru .simpul::after,
  .isi {
    animation: none;
  }
  .kartu,
  .ikon {
    transition: none;
  }
}`
  },
  {
    nama: "Kartu statistik",
    kategori: "Data",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai di bagian atas dasbor untuk merangkum angka utama, persentase perubahan, dan tren mini antar rentang waktu.",
    butuh: [
      "Nilai agregat terbaru beserta persentase pembanding periode sebelumnya",
      "Deret 6-8 titik tren ringkas yang dinormalisasi ke skala 0-1 untuk grafik mini",
      "Pemakaian font-variant-numeric tabular-nums agar angka tetap sejajar saat berganti rentang"
    ],
    prompt: "Buat kartu statistik KPI berlatar gelap dengan pemilih rentang 7 hari dan 30 hari memakai radio input, angka utama besar, lencana perubahan, serta grafik batang mini berbasis CSS. Struktur responsif menggunakan kisi otomatis yang menumpuk di layar ponsel. Saat rentang diganti, angka utama masuk dengan translateY(8px) selama 260ms easing cubic-bezier(0.22, 1, 0.36, 1) dan batang grafik menyesuaikan tinggi dengan transform scaleY dari bawah selama 320ms. Tanpa pustaka grafik atau aset luar. Hormati prefers-reduced-motion dengan mematikan transisi scaleY dan gerak angka, serta jaga metrik tetap terbaca tanpa animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <input class="rentang-in" type="radio" name="rentang-kpi" id="r-7" checked>
    <input class="rentang-in" type="radio" name="rentang-kpi" id="r-30">
    <header class="kepala">
      <h2 class="judul">Ringkasan kinerja</h2>
      <div class="pilih" role="radiogroup" aria-label="Rentang waktu">
        <label class="tab" for="r-7">7 Hari</label>
        <label class="tab" for="r-30">30 Hari</label>
      </div>
    </header>
    <div class="kisi">
      <article class="kartu">
        <div class="atas">
          <span class="label">Pengunjung unik</span>
          <span class="delta naik r7">+14,2%</span>
          <span class="delta naik r30">+28,6%</span>
        </div>
        <p class="angka r7">12.480</p>
        <p class="angka r30">48.920</p>
        <div class="grafik g1" aria-hidden="true">
          <span style="--v7:0.45;--v30:0.62"></span>
          <span style="--v7:0.62;--v30:0.54"></span>
          <span style="--v7:0.52;--v30:0.74"></span>
          <span style="--v7:0.78;--v30:0.68"></span>
          <span style="--v7:0.71;--v30:0.86"></span>
          <span style="--v7:0.94;--v30:0.98"></span>
        </div>
      </article>
      <article class="kartu">
        <div class="atas">
          <span class="label">Konversi selesai</span>
          <span class="delta naik r7">+3,4%</span>
          <span class="delta turun r30">-1,1%</span>
        </div>
        <p class="angka r7">4,82%</p>
        <p class="angka r30">4,35%</p>
        <div class="grafik g2" aria-hidden="true">
          <span style="--v7:0.55;--v30:0.82"></span>
          <span style="--v7:0.64;--v30:0.76"></span>
          <span style="--v7:0.58;--v30:0.70"></span>
          <span style="--v7:0.72;--v30:0.64"></span>
          <span style="--v7:0.84;--v30:0.58"></span>
          <span style="--v7:0.90;--v30:0.61"></span>
        </div>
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
  background: #0b191e;
  color: #f0f7f7;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 86cqw, 760px);
  margin: 0 auto;
  display: grid;
  gap: clamp(14px, 2.8cqmin, 22px);
}
.rentang-in {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kepala {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.judul {
  font-size: clamp(20px, 4cqmin, 28px);
  letter-spacing: -0.02em;
}
.pilih {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #12262e;
  border: 1px solid #22404c;
  border-radius: 999px;
  padding: 4px;
  gap: 4px;
}
.tab {
  min-height: clamp(40px, 6cqh, 42px);
  padding: 0 clamp(12px, 2.4cqmin, 18px);
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: clamp(12px, 1.8cqmin, 14px);
  font-weight: 700;
  color: #9ec0c7;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
}
#r-7:checked ~ .kepala label[for="r-7"],
#r-30:checked ~ .kepala label[for="r-30"] {
  background: #2dd4bf;
  color: #082026;
}
#r-7:focus-visible ~ .kepala label[for="r-7"],
#r-30:focus-visible ~ .kepala label[for="r-30"] {
  outline: 3px solid #f0f7f7;
  outline-offset: 2px;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, clamp(220px, 36cqw, 300px)), 1fr));
  gap: clamp(12px, 2.5cqmin, 20px);
}
.kartu {
  background: #12262e;
  border: 1px solid #213e4a;
  border-radius: clamp(14px, 2.6cqmin, 20px);
  padding: clamp(16px, 3.2cqmin, 26px);
  display: grid;
  gap: clamp(12px, 2.2cqmin, 16px);
}
.atas {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.label {
  font-size: clamp(13px, 1.9cqmin, 15px);
  color: #a9c7cd;
  font-weight: 600;
}
.delta {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: clamp(12px, 1.7cqmin, 13px);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.delta.naik {
  background: rgba(45, 212, 191, 0.16);
  color: #5eead4;
}
.delta.turun {
  background: rgba(251, 113, 133, 0.18);
  color: #fda4af;
}
.angka {
  font-size: clamp(28px, 5.4cqmin, 42px);
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  line-height: 1.05;
  animation: angka-naik 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.r30 {
  display: none;
}
#r-30:checked ~ .kisi .r7 {
  display: none;
}
#r-30:checked ~ .kisi .r30 {
  display: inline-block;
}
#r-30:checked ~ .kisi .angka.r30 {
  display: block;
}
.grafik {
  height: clamp(54px, 12cqh, 78px);
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: clamp(6px, 1.2cqmin, 10px);
  align-items: end;
}
.grafik span {
  height: 100%;
  border-radius: 6px 6px 2px 2px;
  background: linear-gradient(180deg, #2dd4bf 0%, #0f766e 100%);
  transform-origin: bottom;
  transform: scaleY(var(--v7));
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.grafik.g2 span {
  background: linear-gradient(180deg, #38bdf8 0%, #0369a1 100%);
}
#r-30:checked ~ .kisi .grafik span {
  transform: scaleY(var(--v30));
}
@keyframes angka-naik {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tab,
  .grafik span {
    transition: none;
  }
  .angka {
    animation: none;
  }
}`
  },
  {
    nama: "Keadaan kosong",
    kategori: "Data",
    tingkat: "Mudah",
    gulung: false,
    catatan: "Dipakai saat daftar, folder, atau hasil pencarian belum memiliki isi agar pengguna tahu langkah pertama yang harus diambil.",
    butuh: [
      "Ilustrasi SVG inline ringan di bawah 8KB yang selaras dengan palet aplikasi",
      "Judul 1 kalimat singkat dan keterangan maksimal 2 baris yang menjelaskan sebab kosong",
      "Satu tombol aksi utama yang jelas untuk langsung membuat atau memuat data pertama"
    ],
    prompt: "Buat komponen keadaan kosong dengan ilustrasi folder berlapis SVG inline, pesan panduan ringkas, dan tombol aksi untuk memuat contoh isi berbasis checkbox. Struktur terpusat dengan ruang lega yang otomatis menyesuaikan lebar dari 340px ke desktop. Ilustrasi dokumen mengambang halus translateY(0) ke translateY(-6px) selama 3200ms ease-in-out bolak-balik; saat tombol muat contoh ditekan, daftar contoh masuk dengan translateY(8px) selama 260ms easing cubic-bezier(0.22, 1, 0.36, 1). Tanpa gambar luar. Matikan animasi mengambang pada prefers-reduced-motion dan pastikan pesan serta tombol tetap terlihat tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <input class="cek" type="checkbox" id="isi-contoh">
    <div class="kosong">
      <div class="ilustrasi" aria-hidden="true">
        <svg viewBox="0 0 140 110" width="100%" height="100%">
          <rect x="18" y="34" width="104" height="62" rx="14" fill="#dbeafe"/>
          <path d="M18 40a12 12 0 0 1 12-12h28l10 10h42a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12H30a12 12 0 0 1-12-12V40z" fill="#bfdbfe"/>
          <g class="kertas">
            <rect x="42" y="16" width="56" height="64" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
            <rect x="52" y="30" width="36" height="6" rx="3" fill="#1e40af"/>
            <rect x="52" y="42" width="26" height="5" rx="2.5" fill="#93c5fd"/>
            <rect x="52" y="53" width="32" height="5" rx="2.5" fill="#cbd5e1"/>
          </g>
          <path d="M18 54h104v30a12 12 0 0 1-12 12H30a12 12 0 0 1-12-12V54z" fill="#1e40af"/>
        </svg>
      </div>
      <h2 class="judul">Belum ada catatan tersimpan</h2>
      <p class="keterangan">Buat catatan pertama atau muat contoh dokumen agar ruang kerja siap dipakai.</p>
      <div class="aksi">
        <label class="tombol utama" for="isi-contoh">Muat contoh catatan</label>
      </div>
    </div>
    <div class="terisi">
      <header class="kepala-isi">
        <h2 class="judul-kecil">Catatan contoh</h2>
        <label class="tombol sekunder" for="isi-contoh">Kosongkan lagi</label>
      </header>
      <ul class="daftar">
        <li><strong>Ringkasan rapat pekan ini</strong><span>Baru dibuat</span></li>
        <li><strong>Daftar periksa rilis desain</strong><span>Baru dibuat</span></li>
      </ul>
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
  background: #f2f5f9;
  color: #111827;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  place-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 80cqw, 500px);
  background: #ffffff;
  border: 1px dashed #b9c8dc;
  border-radius: clamp(16px, 3cqmin, 22px);
  padding: clamp(20px, 4.5cqmin, 36px);
}
.cek {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kosong {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: clamp(10px, 2.2cqmin, 16px);
}
.ilustrasi {
  width: clamp(104px, 24cqmin, 140px);
  height: clamp(82px, 19cqmin, 110px);
}
.kertas {
  animation: apung 3200ms ease-in-out infinite alternate;
}
@keyframes apung {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-6px);
  }
}
.judul {
  font-size: clamp(19px, 3.6cqmin, 24px);
  letter-spacing: -0.02em;
}
.keterangan {
  font-size: clamp(13px, 1.9cqmin, 15px);
  line-height: 1.5;
  color: #4b5563;
  max-width: 34ch;
}
.tombol {
  min-height: clamp(42px, 6.5cqh, 46px);
  padding: 0 clamp(16px, 3cqmin, 22px);
  border-radius: clamp(10px, 1.8cqmin, 12px);
  font-size: clamp(13px, 1.9cqmin, 15px);
  font-weight: 700;
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease, background-color 180ms ease;
}
.tombol:active {
  transform: scale(0.97);
}
.tombol.utama {
  background: #1e40af;
  color: #ffffff;
}
.tombol.utama:hover {
  background: #1d4ed8;
}
.tombol.sekunder {
  background: #eef2f7;
  color: #1e3a8a;
}
.tombol.sekunder:hover {
  background: #dbeafe;
}
.cek:focus-visible ~ .kosong .tombol,
.cek:focus-visible ~ .terisi .tombol {
  outline: 3px solid #d97706;
  outline-offset: 2px;
}
.terisi {
  display: none;
  gap: clamp(12px, 2.4cqmin, 16px);
  animation: masuk 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.cek:checked ~ .kosong {
  display: none;
}
.cek:checked ~ .terisi {
  display: grid;
}
.kepala-isi {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.judul-kecil {
  font-size: clamp(17px, 3cqmin, 20px);
}
.daftar {
  list-style: none;
  display: grid;
  gap: 10px;
}
.daftar li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: clamp(12px, 2.2cqmin, 15px);
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #dbe4f0;
  font-size: clamp(13px, 1.9cqmin, 14px);
}
.daftar span {
  font-size: clamp(11px, 1.6cqmin, 12px);
  color: #1e40af;
  font-weight: 700;
}
@keyframes masuk {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .kertas,
  .terisi {
    animation: none;
  }
  .tombol {
    transition: none;
  }
}`
  },
  {
    nama: "Progress bertahap",
    kategori: "Data",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada alur pendaftaran, pembayaran, atau pengunggahan multi-langkah agar pengguna tahu posisi dan sisa tahap.",
    butuh: [
      "Pembagian 3-5 tahap dengan label 1 kata yang jelas agar muat di layar sempit",
      "Validasi tiap tahap sebelum mengaktifkan perpindahan ke langkah berikutnya di produksi",
      "Tombol Kembali dan Lanjut minimal tinggi 40px yang dapat dioperasikan dengan keyboard"
    ],
    prompt: "Buat komponen progress bertahap 4 langkah menggunakan radio input dan label navigasi kembali serta lanjut tanpa JavaScript. Struktur mencakup rel kemajuan dengan batang isi yang diskalakan lewat transform scaleX(0) hingga scaleX(1) selama 320ms easing cubic-bezier(0.22, 1, 0.36, 1), 4 lingkaran langkah, dan panel isi per tahap. Saat langkah berpindah, panel baru masuk dengan translateY(8px) selama 240ms. Di layar ponsel label tetap ringkas dan tombol navigasi memenuhi target sentuh minimal 42px. Tanpa gambar luar. Hormati prefers-reduced-motion dan jaga status langkah terbaca tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="kartu">
    <input class="tahap-in" type="radio" name="langkah" id="l1" checked>
    <input class="tahap-in" type="radio" name="langkah" id="l2">
    <input class="tahap-in" type="radio" name="langkah" id="l3">
    <input class="tahap-in" type="radio" name="langkah" id="l4">
    <header class="jalur" role="radiogroup" aria-label="Tahap pendaftaran">
      <div class="rel" aria-hidden="true"><span class="isi-rel"></span></div>
      <label class="titik t1" for="l1"><span>1</span><em>Data</em></label>
      <label class="titik t2" for="l2"><span>2</span><em>Verifikasi</em></label>
      <label class="titik t3" for="l3"><span>3</span><em>Paket</em></label>
      <label class="titik t4" for="l4"><span>4</span><em>Selesai</em></label>
    </header>
    <div class="panel-wadah">
      <div class="panel p1">
        <h2 class="judul">1. Lengkapi data dasar</h2>
        <p class="teks">Masukkan nama ruang kerja dan alamat surel utama untuk menerima laporan berkala.</p>
        <div class="nav">
          <span class="info-langkah">Tahap 1 dari 4</span>
          <label class="tombol utama" for="l2">Lanjut</label>
        </div>
      </div>
      <div class="panel p2">
        <h2 class="judul">2. Verifikasi alamat surel</h2>
        <p class="teks">Konfirmasi kode enam angka yang dikirim ke kotak masuk agar akun langsung aktif.</p>
        <div class="nav">
          <label class="tombol" for="l1">Kembali</label>
          <label class="tombol utama" for="l3">Lanjut</label>
        </div>
      </div>
      <div class="panel p3">
        <h2 class="judul">3. Pilih kapasitas tim</h2>
        <p class="teks">Tentukan jumlah kursi awal yang dibutuhkan; perubahan kapasitas dapat dilakukan kapan saja.</p>
        <div class="nav">
          <label class="tombol" for="l2">Kembali</label>
          <label class="tombol utama" for="l4">Selesaikan</label>
        </div>
      </div>
      <div class="panel p4">
        <h2 class="judul">4. Ruang kerja siap dipakai</h2>
        <p class="teks">Semua pengaturan awal telah tersimpan. Anda dapat mulai mengundang anggota tim sekarang.</p>
        <div class="nav">
          <label class="tombol" for="l3">Kembali</label>
          <label class="tombol utama" for="l1">Ulangi alur</label>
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
  background: #f5f5f2;
  color: #18181b;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  place-items: center;
}
.kartu {
  width: 100%;
  max-width: clamp(300px, 84cqw, 620px);
  background: #ffffff;
  border: 1px solid #e2e0d8;
  border-radius: clamp(16px, 3cqmin, 22px);
  padding: clamp(18px, 3.8cqmin, 30px);
  display: grid;
  gap: clamp(18px, 3.6cqmin, 28px);
}
.tahap-in {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.jalur {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
}
.rel {
  position: absolute;
  left: 12.5%;
  right: 12.5%;
  top: 20px;
  height: 4px;
  background: #e7e5e4;
  border-radius: 999px;
  overflow: hidden;
}
.isi-rel {
  display: block;
  width: 100%;
  height: 100%;
  background: #047857;
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
#l2:checked ~ .jalur .isi-rel {
  transform: scaleX(0.333);
}
#l3:checked ~ .jalur .isi-rel {
  transform: scaleX(0.666);
}
#l4:checked ~ .jalur .isi-rel {
  transform: scaleX(1);
}
.titik {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 6px;
  cursor: pointer;
}
.titik span {
  width: clamp(40px, 6.5cqmin, 44px);
  height: clamp(40px, 6.5cqmin, 44px);
  border-radius: 50%;
  background: #f5f5f4;
  border: 2px solid #d6d3d1;
  color: #57534e;
  font-weight: 700;
  font-size: clamp(13px, 1.9cqmin, 15px);
  display: grid;
  place-items: center;
  transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease, transform 220ms ease;
}
.titik em {
  font-style: normal;
  font-size: clamp(11px, 1.7cqmin, 13px);
  font-weight: 600;
  color: #57534e;
}
#l1:checked ~ .jalur .t1 span,
#l2:checked ~ .jalur .t1 span,
#l2:checked ~ .jalur .t2 span,
#l3:checked ~ .jalur .t1 span,
#l3:checked ~ .jalur .t2 span,
#l3:checked ~ .jalur .t3 span,
#l4:checked ~ .jalur .titik span {
  background: #047857;
  border-color: #047857;
  color: #ffffff;
}
#l1:checked ~ .jalur .t1 span,
#l2:checked ~ .jalur .t2 span,
#l3:checked ~ .jalur .t3 span,
#l4:checked ~ .jalur .t4 span {
  transform: scale(1.08);
  box-shadow: 0 0 0 4px rgba(4, 120, 87, 0.18);
}
#l1:checked ~ .jalur .t1 em,
#l2:checked ~ .jalur .t2 em,
#l3:checked ~ .jalur .t3 em,
#l4:checked ~ .jalur .t4 em {
  color: #047857;
}
#l1:focus-visible ~ .jalur .t1 span,
#l2:focus-visible ~ .jalur .t2 span,
#l3:focus-visible ~ .jalur .t3 span,
#l4:focus-visible ~ .jalur .t4 span {
  outline: 3px solid #18181b;
  outline-offset: 2px;
}
.panel {
  display: none;
  gap: clamp(12px, 2.4cqmin, 16px);
  padding-top: clamp(12px, 2.2cqmin, 16px);
  border-top: 1px solid #eceae4;
  animation: geser-masuk 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
#l1:checked ~ .panel-wadah .p1,
#l2:checked ~ .panel-wadah .p2,
#l3:checked ~ .panel-wadah .p3,
#l4:checked ~ .panel-wadah .p4 {
  display: grid;
}
.judul {
  font-size: clamp(18px, 3.4cqmin, 22px);
  letter-spacing: -0.02em;
}
.teks {
  font-size: clamp(13px, 1.9cqmin, 15px);
  line-height: 1.55;
  color: #44403c;
}
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 4px;
}
.info-langkah {
  font-size: clamp(12px, 1.8cqmin, 14px);
  color: #57534e;
  font-weight: 600;
}
.tombol {
  min-height: clamp(42px, 6.5cqh, 46px);
  padding: 0 clamp(16px, 3cqmin, 22px);
  border-radius: 10px;
  border: 1px solid #d6d3d1;
  background: #fafaf9;
  color: #18181b;
  font-size: clamp(13px, 1.9cqmin, 15px);
  font-weight: 700;
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease, background-color 180ms ease;
}
.tombol:hover {
  background: #e7e5e4;
}
.tombol:active {
  transform: scale(0.97);
}
.tombol.utama {
  background: #047857;
  border-color: #047857;
  color: #ffffff;
}
.tombol.utama:hover {
  background: #065f46;
}
@keyframes geser-masuk {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .isi-rel,
  .titik span,
  .tombol {
    transition: none;
  }
  .panel {
    animation: none;
  }
}`
  },
  {
    nama: "Papan kanban",
    kategori: "Data",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Dipakai pada aplikasi manajemen tugas atau alur produksi agar item bisa dipindahkan antar tahap lewat seret maupun tombol.",
    butuh: [
      "Kolom status berurutan (3-5 kolom) beserta penghitung jumlah kartu per kolom",
      "Dukungan Pointer Events dengan setPointerCapture dan touch-action none pada area seret",
      "Tombol pindah kiri dan kanan pada tiap kartu sebagai alternatif penuh untuk keyboard dan sentuh",
      "Wilayah aria-live polite untuk mengumumkan perpindahan kartu ke pembaca layar"
    ],
    prompt: "Buat papan kanban 3 kolom (Antre, Proses, Selesai) yang mendukung seret menggunakan Pointer Events dengan setPointerCapture serta tombol pindah kiri dan kanan di setiap kartu. Saat diseret, kartu mengikuti pointer memakai transform translate dan scale(1.03) sementara kolom tujuan disorot; tombol Escape membatalkan seret. Perpindahan kartu memicu animasi masuk translateY(6px) selama 200ms easing cubic-bezier(0.22, 1, 0.36, 1) dan memperbarui jumlah kartu serta pengumuman aria-live. Di layar ponsel papan menggulir horizontal dengan tombol sentuh minimal 40px. Hormati prefers-reduced-motion dan pastikan papan tetap berfungsi tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="wadah">
    <header class="kepala">
      <h2 class="judul">Alur tugas pekan ini</h2>
      <p class="status" aria-live="polite">Seret kartu atau pakai tombol panah untuk memindah kolom.</p>
    </header>
    <div class="papan">
      <div class="kolom" data-kolom="0">
        <div class="kepala-kolom"><h3>Antre</h3><span class="jumlah">2</span></div>
        <div class="isi-kolom">
          <article class="kartu" data-id="k1">
            <span class="label t-desain">Desain</span>
            <h4>Rapikan ikon navigasi</h4>
            <div class="kontrol">
              <button class="pindah kiri" type="button" aria-label="Pindah ke kolom kiri">&#8592;</button>
              <button class="pindah kanan" type="button" aria-label="Pindah ke kolom kanan">&#8594;</button>
            </div>
          </article>
          <article class="kartu" data-id="k2">
            <span class="label t-salinan">Salinan</span>
            <h4>Tulis panduan onboarding</h4>
            <div class="kontrol">
              <button class="pindah kiri" type="button" aria-label="Pindah ke kolom kiri">&#8592;</button>
              <button class="pindah kanan" type="button" aria-label="Pindah ke kolom kanan">&#8594;</button>
            </div>
          </article>
        </div>
      </div>
      <div class="kolom" data-kolom="1">
        <div class="kepala-kolom"><h3>Proses</h3><span class="jumlah">1</span></div>
        <div class="isi-kolom">
          <article class="kartu" data-id="k3">
            <span class="label t-kode">Kode</span>
            <h4>Uji urutan tabel angka</h4>
            <div class="kontrol">
              <button class="pindah kiri" type="button" aria-label="Pindah ke kolom kiri">&#8592;</button>
              <button class="pindah kanan" type="button" aria-label="Pindah ke kolom kanan">&#8594;</button>
            </div>
          </article>
        </div>
      </div>
      <div class="kolom" data-kolom="2">
        <div class="kepala-kolom"><h3>Selesai</h3><span class="jumlah">1</span></div>
        <div class="isi-kolom">
          <article class="kartu" data-id="k4">
            <span class="label t-kode">Kode</span>
            <h4>Audit kontras kartu harga</h4>
            <div class="kontrol">
              <button class="pindah kiri" type="button" aria-label="Pindah ke kolom kiri">&#8592;</button>
              <button class="pindah kanan" type="button" aria-label="Pindah ke kolom kanan">&#8594;</button>
            </div>
          </article>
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
  background: #eef1f5;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(12px, 3.5cqmin, 28px);
  display: grid;
  align-items: center;
}
.wadah {
  width: 100%;
  max-width: clamp(300px, 94cqw, 960px);
  margin: 0 auto;
  display: grid;
  gap: clamp(10px, 2.2cqmin, 16px);
}
.judul {
  font-size: clamp(19px, 3.8cqmin, 26px);
  letter-spacing: -0.02em;
}
.status {
  margin-top: 4px;
  font-size: clamp(12px, 1.8cqmin, 14px);
  color: #475569;
}
.papan {
  display: grid;
  grid-template-columns: repeat(3, minmax(clamp(210px, 27cqw, 280px), 1fr));
  gap: clamp(10px, 2cqmin, 16px);
  overflow-x: auto;
  padding-bottom: 6px;
}
.kolom {
  background: #e2e8f0;
  border: 2px solid transparent;
  border-radius: clamp(12px, 2.2cqmin, 16px);
  padding: clamp(10px, 2cqmin, 14px);
  display: grid;
  align-content: start;
  gap: clamp(10px, 1.8cqmin, 12px);
  min-height: clamp(200px, 44cqh, 300px);
  transition: border-color 180ms ease, background-color 180ms ease;
}
.kolom[data-target="true"] {
  border-color: #3730a3;
  background: #dbe4f3;
}
.kepala-kolom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 4px;
}
.kepala-kolom h3 {
  font-size: clamp(14px, 2cqmin, 16px);
  color: #1e293b;
}
.jumlah {
  min-width: 26px;
  height: 26px;
  padding: 0 8px;
  border-radius: 999px;
  background: #ffffff;
  color: #1e293b;
  font-size: 12px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.isi-kolom {
  display: grid;
  gap: clamp(8px, 1.6cqmin, 10px);
}
.kartu {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: clamp(10px, 1.8cqmin, 12px);
  padding: clamp(10px, 2cqmin, 14px);
  display: grid;
  gap: 8px;
  cursor: grab;
  touch-action: none;
  user-select: none;
  position: relative;
  z-index: 1;
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.05);
}
.kartu.seret {
  cursor: grabbing;
  z-index: 20;
  box-shadow: 0 18px 34px rgba(15, 23, 42, 0.2);
}
.kartu.masuk {
  animation: kartu-masuk 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.label {
  justify-self: start;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
}
.t-desain {
  background: #e0e7ff;
  color: #3730a3;
}
.t-salinan {
  background: #fef3c7;
  color: #92400e;
}
.t-kode {
  background: #ccfbf1;
  color: #115e59;
}
.kartu h4 {
  font-size: clamp(13px, 1.9cqmin, 15px);
  line-height: 1.35;
  color: #0f172a;
}
.kontrol {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.pindah {
  min-width: clamp(40px, 6cqmin, 42px);
  min-height: clamp(40px, 6cqh, 42px);
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #0f172a;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 160ms ease, transform 140ms ease;
}
.pindah:hover:not(:disabled) {
  background: #3730a3;
  border-color: #3730a3;
  color: #ffffff;
}
.pindah:active:not(:disabled) {
  transform: scale(0.94);
}
.pindah:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.pindah:focus-visible {
  outline: 3px solid #3730a3;
  outline-offset: 2px;
}
@keyframes kartu-masuk {
  from {
    opacity: 0.5;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .kolom,
  .pindah {
    transition: none;
  }
  .kartu.masuk {
    animation: none;
  }
}`,
    js: `const kolomList = Array.from(akar.querySelectorAll('.kolom'));
const status = akar.querySelector('.status');
let aktif = null;

function perbarui() {
  kolomList.forEach((kolom, idx) => {
    const kartuList = kolom.querySelectorAll('.kartu');
    kolom.querySelector('.jumlah').textContent = String(kartuList.length);
    kartuList.forEach((k) => {
      k.querySelector('.kiri').disabled = idx === 0;
      k.querySelector('.kanan').disabled = idx === kolomList.length - 1;
    });
  });
}

function pindahkan(kartu, targetIdx) {
  const tujuan = kolomList[targetIdx];
  if (!tujuan) return;
  kartu.classList.remove('masuk');
  tujuan.querySelector('.isi-kolom').appendChild(kartu);
  void kartu.offsetWidth;
  kartu.classList.add('masuk');
  perbarui();
  status.textContent = kartu.querySelector('h4').textContent + ' dipindah ke ' + tujuan.querySelector('h3').textContent + '.';
}

function bersihkanSeret() {
  if (!aktif) return;
  aktif.kartu.classList.remove('seret');
  aktif.kartu.style.transform = '';
  kolomList.forEach((k) => k.removeAttribute('data-target'));
  aktif = null;
}

akar.querySelectorAll('.kartu').forEach((kartu) => {
  kartu.querySelector('.kiri').addEventListener('click', () => {
    const idx = Number(kartu.closest('.kolom').dataset.kolom);
    pindahkan(kartu, idx - 1);
  });
  kartu.querySelector('.kanan').addEventListener('click', () => {
    const idx = Number(kartu.closest('.kolom').dataset.kolom);
    pindahkan(kartu, idx + 1);
  });
  kartu.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    kartu.setPointerCapture(e.pointerId);
    aktif = { kartu, id: e.pointerId, x0: e.clientX, y0: e.clientY };
    kartu.classList.add('seret');
  });
  kartu.addEventListener('pointermove', (e) => {
    if (!aktif || aktif.id !== e.pointerId) return;
    const dx = e.clientX - aktif.x0;
    const dy = e.clientY - aktif.y0;
    kartu.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(1.03)';
    kolomList.forEach((k) => {
      const r = k.getBoundingClientRect();
      const kena = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      k.setAttribute('data-target', kena ? 'true' : 'false');
    });
  });
  kartu.addEventListener('pointerup', (e) => {
    if (!aktif || aktif.id !== e.pointerId) return;
    const target = kolomList.find((k) => k.getAttribute('data-target') === 'true');
    const kartuPilih = aktif.kartu;
    bersihkanSeret();
    if (target) pindahkan(kartuPilih, Number(target.dataset.kolom));
  });
  kartu.addEventListener('pointercancel', bersihkanSeret);
});

akar.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') bersihkanSeret();
});

perbarui();`
  },
  {
    nama: "Tree view folder",
    kategori: "Data",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Dipakai pada penjelajah berkas, dokumentasi berjenjang, atau arsip kategori agar pengguna bisa menelusuri struktur bersarang.",
    butuh: [
      "Struktur pohon berjenjang maksimal 3-4 tingkat agar indentasi tetap terbaca di layar sempit",
      "Pemakaian elemen native details dan summary untuk buka-tutup folder yang ramah keyboard",
      "Ikon pembeda folder dan berkas berbasis SVG inline ringan tanpa font ikon luar"
    ],
    prompt: "Buat komponen tree view folder gelap menggunakan elemen native details dan summary untuk folder bersarang serta radio input untuk memilih berkas dengan panel info ringkas di bawah. Struktur terdiri dari dua folder utama, sub-folder, dan 4 berkas yang semuanya memiliki target sentuh minimal 40px di ponsel. Saat folder dibuka, ikon panah berputar 90deg selama 200ms easing cubic-bezier(0.22, 1, 0.36, 1) dan daftar anak masuk dengan translateY(4px) selama 200ms. Gunakan ikon SVG inline tanpa aset luar. Hormati prefers-reduced-motion dan jaga seluruh struktur tetap bisa dibuka tanpa dukungan animation-timeline.",
    html: `<div class="layar">
  <section class="panel">
    <input class="berkas-in" type="radio" name="berkas-pohon" id="b-index" checked>
    <input class="berkas-in" type="radio" name="berkas-pohon" id="b-gaya">
    <input class="berkas-in" type="radio" name="berkas-pohon" id="b-kartu">
    <input class="berkas-in" type="radio" name="berkas-pohon" id="b-catatan">
    <header class="kepala">
      <h2 class="judul">Struktur arsip</h2>
      <span class="hitung">4 berkas</span>
    </header>
    <div class="pohon" role="tree" aria-label="Struktur folder proyek">
      <details class="folder" open role="treeitem">
        <summary class="baris-folder">
          <span class="panah" aria-hidden="true"></span>
          <svg class="ikon-f" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5z" fill="#f59e0b"/></svg>
          <span>sumber</span>
        </summary>
        <div class="anak" role="group">
          <label class="berkas" for="b-index" role="treeitem">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 2h8l4 4v12H4V2z" fill="#38bdf8"/></svg>
            <span>beranda.html</span>
          </label>
          <label class="berkas" for="b-gaya" role="treeitem">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 2h8l4 4v12H4V2z" fill="#a78bfa"/></svg>
            <span>utama.css</span>
          </label>
          <details class="folder" open role="treeitem">
            <summary class="baris-folder">
              <span class="panah" aria-hidden="true"></span>
              <svg class="ikon-f" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5z" fill="#f59e0b"/></svg>
              <span>komponen</span>
            </summary>
            <div class="anak" role="group">
              <label class="berkas" for="b-kartu" role="treeitem">
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 2h8l4 4v12H4V2z" fill="#34d399"/></svg>
                <span>kartu-data.js</span>
              </label>
            </div>
          </details>
        </div>
      </details>
      <details class="folder" role="treeitem">
        <summary class="baris-folder">
          <span class="panah" aria-hidden="true"></span>
          <svg class="ikon-f" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5z" fill="#f59e0b"/></svg>
          <span>dokumen</span>
        </summary>
        <div class="anak" role="group">
          <label class="berkas" for="b-catatan" role="treeitem">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 2h8l4 4v12H4V2z" fill="#fbbf24"/></svg>
            <span>catatan-rilis.md</span>
          </label>
        </div>
      </details>
    </div>
    <footer class="pratinjau">
      <div class="detail d-index"><strong>sumber/beranda.html</strong><span>4,2 KB · Diubah 10 menit lalu</span></div>
      <div class="detail d-gaya"><strong>sumber/utama.css</strong><span>7,8 KB · Diubah 32 menit lalu</span></div>
      <div class="detail d-kartu"><strong>sumber/komponen/kartu-data.js</strong><span>3,1 KB · Diubah kemarin</span></div>
      <div class="detail d-catatan"><strong>dokumen/catatan-rilis.md</strong><span>1,9 KB · Diubah 2 hari lalu</span></div>
    </footer>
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
  background: #111317;
  color: #eef2f6;
  font-family: system-ui, -apple-system, sans-serif;
  padding: clamp(14px, 4cqmin, 32px);
  display: grid;
  place-items: center;
}
.panel {
  width: 100%;
  max-width: clamp(300px, 80cqw, 500px);
  background: #1a1e24;
  border: 1px solid #2b323d;
  border-radius: clamp(14px, 2.6cqmin, 20px);
  padding: clamp(16px, 3.2cqmin, 24px);
  display: grid;
  gap: clamp(12px, 2.2cqmin, 16px);
}
.berkas-in {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}
.kepala {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.judul {
  font-size: clamp(18px, 3.4cqmin, 22px);
  letter-spacing: -0.02em;
}
.hitung {
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #9aa5b4;
}
.pohon {
  display: grid;
  gap: 4px;
}
.baris-folder,
.berkas {
  min-height: clamp(40px, 6cqh, 42px);
  padding: 0 10px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: clamp(13px, 1.9cqmin, 15px);
  cursor: pointer;
  list-style: none;
  transition: background-color 160ms ease, color 160ms ease;
}
.baris-folder::-webkit-details-marker {
  display: none;
}
.baris-folder:hover,
.berkas:hover {
  background: #252b34;
}
.baris-folder:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: -2px;
}
.panah {
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 6px solid #9aa5b4;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.folder[open] > .baris-folder .panah {
  transform: rotate(90deg);
}
.anak {
  margin-left: clamp(14px, 3cqmin, 20px);
  padding-left: clamp(8px, 1.8cqmin, 12px);
  border-left: 1px solid #2d3541;
  display: grid;
  gap: 2px;
  animation: buka-anak 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
#b-index:checked ~ .pohon label[for="b-index"],
#b-gaya:checked ~ .pohon label[for="b-gaya"],
#b-kartu:checked ~ .pohon label[for="b-kartu"],
#b-catatan:checked ~ .pohon label[for="b-catatan"] {
  background: #22354a;
  color: #e0f2fe;
  font-weight: 600;
}
#b-index:focus-visible ~ .pohon label[for="b-index"],
#b-gaya:focus-visible ~ .pohon label[for="b-gaya"],
#b-kartu:focus-visible ~ .pohon label[for="b-kartu"],
#b-catatan:focus-visible ~ .pohon label[for="b-catatan"] {
  outline: 2px solid #38bdf8;
  outline-offset: -2px;
}
.pratinjau {
  border-top: 1px solid #2b323d;
  padding-top: clamp(10px, 2cqmin, 14px);
}
.detail {
  display: none;
  gap: 3px;
}
.detail strong {
  font-size: clamp(13px, 1.9cqmin, 14px);
  color: #f8fafc;
}
.detail span {
  font-size: clamp(12px, 1.7cqmin, 13px);
  color: #9aa5b4;
}
#b-index:checked ~ .pratinjau .d-index,
#b-gaya:checked ~ .pratinjau .d-gaya,
#b-kartu:checked ~ .pratinjau .d-kartu,
#b-catatan:checked ~ .pratinjau .d-catatan {
  display: grid;
}
@keyframes buka-anak {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .baris-folder,
  .berkas,
  .panah {
    transition: none;
  }
  .anak {
    animation: none;
  }
}`
  }
);
