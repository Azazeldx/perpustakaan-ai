PREMIUM.push(
  {
    nama: "Angka statistik menghitung",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Cocok untuk bagian pembuktian metrik produk di halaman utama agar angka terasa hidup saat pengunjung menggulir.",
    butuh: [
      "3 sampai 4 metrik utama dengan label maksimal 4 kata agar tidak memotong baris di layar sempit",
      "Font dengan fitur tabular-nums supaya lebar tiap digit stabil saat berputar",
      "Dukungan CSS scroll-timeline (Chrome/Edge 115+, Safari 26+) dengan tampilan angka akhir statis sebagai cadangan"
    ],
    prompt: "Buat bagian statistik 3 kolom yang angkanya berputar vertikal seperti odometer saat halaman digulir. Gunakan wadah gulir tinggi 260% dengan panggung sticky 100% tinggi layar, tipografi besar tabular-nums, dan pita digit 0 sampai 9 di tiap angka. Animasikan translateY pita digit secara linear dalam rentang scroll 10% sampai 85% serta garis aksen scaleX dari 0 ke 1 dengan durasi selaras scroll. Tidak memakai gambar eksternal, cukup tata letak kartu bersih. Di HP, tumpuk kartu atau kecilkan padding secara proporsional. Pada prefers-reduced-motion atau browser tanpa animation-timeline, tampilkan langsung angka akhir dan garis penuh tanpa gerak.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">RINGKASAN PERFORMA</span>
        <h2 class="judul">Angka nyata dari pemakaian harian</h2>
      </div>
      <div class="kisi">
        <div class="kartu">
          <div class="nilai">
            <span class="roda"><span class="pita p9"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="roda"><span class="pita p8"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="satuan">%</span>
          </div>
          <div class="batang"><span class="isi b1"></span></div>
          <p class="ket">Keandalan sistem tanpa henti sepanjang tahun</p>
        </div>
        <div class="kartu">
          <div class="nilai">
            <span class="roda"><span class="pita p4"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="satuan">,</span><span class="roda"><span class="pita p8"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="satuan">x</span>
          </div>
          <div class="batang"><span class="isi b2"></span></div>
          <p class="ket">Percepatan proses olah data dibanding versi awal</p>
        </div>
        <div class="kartu">
          <div class="nilai">
            <span class="roda"><span class="pita p2"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="roda"><span class="pita p4"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span><span class="roda"><span class="pita p0"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span></span>
          </div>
          <div class="batang"><span class="isi b3"></span></div>
          <p class="ket">Tim produk aktif yang memakai alur kerja ini</p>
        </div>
      </div>
      <p class="petunjuk">Gulir ke bawah untuk melihat angka bergerak</p>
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
  background: #f7f6f2;
  color: #141716;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 260cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5cqh;
  padding: 6cqh 6cqw;
  overflow: clip;
}
.kepala {
  display: flex;
  flex-direction: column;
  gap: 1.5cqh;
}
.label {
  font-size: clamp(10px, 2.2cqmin, 13px);
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #16654e;
}
.judul {
  font-size: clamp(18px, 6cqmin, 42px);
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.025em;
  max-width: 24ch;
}
.kisi {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3cqw;
}
.kartu {
  background: #ffffff;
  border: clamp(1px, 0.2cqmin, 2px) solid #e4e1d8;
  border-radius: 3cqmin;
  padding: 4cqh 3.2cqw;
  display: flex;
  flex-direction: column;
  gap: 2.2cqh;
}
.nilai {
  display: inline-flex;
  align-items: baseline;
  font-size: clamp(22px, 9.5cqmin, 68px);
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  color: #102a22;
}
.roda {
  display: inline-block;
  height: 1em;
  overflow: clip;
}
.pita {
  display: flex;
  flex-direction: column;
  transform: translateY(var(--tujuan));
}
.pita span {
  height: 1em;
  line-height: 1;
}
.p0 { --tujuan: 0%; }
.p2 { --tujuan: -20%; }
.p4 { --tujuan: -40%; }
.p8 { --tujuan: -80%; }
.p9 { --tujuan: -90%; }
.satuan {
  color: #16654e;
}
.batang {
  height: clamp(3px, 0.8cqh, 6px);
  background: #eae7df;
  border-radius: 99cqmin;
  overflow: clip;
}
.isi {
  display: block;
  height: 100%;
  background: #16654e;
  transform-origin: left;
  transform: scaleX(1);
}
.ket {
  font-size: clamp(10px, 2.3cqmin, 15px);
  line-height: 1.4;
  color: #464c49;
}
.petunjuk {
  font-size: clamp(10px, 2cqmin, 13px);
  color: #5a615e;
}
@supports (animation-timeline: scroll()) {
  .pita {
    animation: putar 1s linear both;
    animation-timeline: --gulir;
    animation-range: 10% 85%;
  }
  .isi {
    animation: isiBatang 1s linear both;
    animation-timeline: --gulir;
  }
  .b1 { animation-range: 10% 70%; }
  .b2 { animation-range: 20% 80%; }
  .b3 { animation-range: 30% 90%; }
}
@keyframes putar {
  from { transform: translateY(0%); }
  to { transform: translateY(var(--tujuan)); }
}
@keyframes isiBatang {
  from { transform: scaleX(0.06); }
  to { transform: scaleX(1); }
}
@media (prefers-reduced-motion: reduce) {
  .pita {
    animation: none;
    transform: translateY(var(--tujuan));
  }
  .isi {
    animation: none;
    transform: scaleX(1);
  }
}`
  },
  {
    nama: "Grafik garis tergambar scroll",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Ideal untuk memamerkan tren pertumbuhan atau efisiensi produk secara bertahap seiring pembaca menggulir cerita.",
    butuh: [
      "Dataset 5 sampai 8 titik waktu yang sudah dinormalisasi ke koordinat viewBox SVG",
      "Path SVG tunggal dengan atribut pathLength=100 agar animasi stroke-dashoffset presisi",
      "Label sumbu singkat (tahun atau kuartal) supaya tidak bertumpukan di layar kecil"
    ],
    prompt: "Buat grafik garis SVG yang tergambar mulus mengikuti scroll di dalam panggung sticky 100% tinggi dengan lintasan gulir 260%. Gunakan latar gelap bernuansa biru malam, kisi horizontal tipis, path kurva ber-pathLength 100, serta area bawah kurva yang terbuka memakai clip-path inset dari kanan ke kiri secara linear pada rentang scroll 10% sampai 85%. Tambahkan 3 titik tonggak yang membesar dengan scale 0 ke 1 secara berurutan. Tidak memakai library eksternal, cukup SVG inline. Di layar HP, pastikan teks sumbu tetap terbaca minimal 11px. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan kurva dan seluruh titik langsung selesai.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="atas">
        <div>
          <span class="label">EFISIENSI ENERGI</span>
          <h2 class="judul">Lonjakan kinerja lima tahun terakhir</h2>
        </div>
        <div class="angka-utama">
          <strong>+142%</strong>
          <span>dibanding 2021</span>
        </div>
      </div>
      <div class="panel-grafik">
        <svg class="svg-grafik" viewBox="0 0 600 230" preserveAspectRatio="none" aria-hidden="true">
          <line class="kisi" x1="24" y1="40" x2="576" y2="40" />
          <line class="kisi" x1="24" y1="100" x2="576" y2="100" />
          <line class="kisi" x1="24" y1="160" x2="576" y2="160" />
          <line class="kisi" x1="24" y1="210" x2="576" y2="210" />
          <path class="luas" d="M 36 196 C 120 190, 160 155, 240 138 C 330 118, 390 88, 465 64 C 510 50, 540 38, 568 28 L 568 210 L 36 210 Z" />
          <path class="garis" pathLength="100" d="M 36 196 C 120 190, 160 155, 240 138 C 330 118, 390 88, 465 64 C 510 50, 540 38, 568 28" />
          <circle class="titik t1" cx="240" cy="138" r="6" />
          <circle class="titik t2" cx="465" cy="64" r="6" />
          <circle class="titik t3" cx="568" cy="28" r="7" />
        </svg>
        <div class="sumbu">
          <span>2021</span>
          <span>2022</span>
          <span>2023</span>
          <span>2024</span>
          <span>2025</span>
        </div>
      </div>
      <div class="tonggak">
        <div class="chip c1"><strong>2023</strong><span>Arsitektur inti baru</span></div>
        <div class="chip c2"><strong>2024</strong><span>Optimasi daya adaptif</span></div>
        <div class="chip c3"><strong>2025</strong><span>Puncak efisiensi 142%</span></div>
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
  background: #0b1120;
  color: #f1f5f9;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 260cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3.5cqh;
  padding: 5cqh 6cqw;
  overflow: clip;
}
.atas {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 4cqw;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  color: #38bdf8;
  font-weight: 700;
  margin-bottom: 1cqh;
}
.judul {
  font-size: clamp(16px, 5.2cqmin, 36px);
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.angka-utama {
  text-align: right;
  flex-shrink: 0;
}
.angka-utama strong {
  display: block;
  font-size: clamp(20px, 7cqmin, 48px);
  line-height: 1;
  color: #38bdf8;
  font-variant-numeric: tabular-nums;
}
.angka-utama span {
  font-size: clamp(10px, 2cqmin, 13px);
  color: #94a3b8;
}
.panel-grafik {
  background: #121c30;
  border: clamp(1px, 0.2cqmin, 2px) solid #1e2d4a;
  border-radius: 3cqmin;
  padding: 3.5cqh 3.5cqw 2.5cqh;
  display: flex;
  flex-direction: column;
  gap: 1.8cqh;
}
.svg-grafik {
  width: 100%;
  height: 36cqh;
  display: block;
  overflow: visible;
}
.kisi {
  stroke: #223252;
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
.luas {
  fill: #38bdf8;
  fill-opacity: 0.16;
  clip-path: inset(0 0% 0 0);
}
.garis {
  fill: none;
  stroke: #38bdf8;
  stroke-width: 4;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 0;
}
.titik {
  fill: #0b1120;
  stroke: #7dd3fc;
  stroke-width: 3;
  transform-box: fill-box;
  transform-origin: center;
}
.sumbu {
  display: flex;
  justify-content: space-between;
  font-size: clamp(10px, 2cqmin, 13px);
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
  padding: 0 2cqw;
}
.tonggak {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5cqw;
}
.chip {
  background: #121c30;
  border: clamp(1px, 0.2cqmin, 2px) solid #1e2d4a;
  border-radius: 2cqmin;
  padding: 2cqh 2.5cqw;
  display: flex;
  flex-direction: column;
  gap: 0.6cqh;
}
.chip strong {
  font-size: clamp(11px, 2.3cqmin, 15px);
  color: #7dd3fc;
}
.chip span {
  font-size: clamp(10px, 2cqmin, 13px);
  color: #cbd5e1;
}
@supports (animation-timeline: scroll()) {
  .garis {
    animation: gambarGaris 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 88%;
  }
  .luas {
    animation: bukaLuas 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 88%;
  }
  .titik {
    animation: munculTitik 1s linear both;
    animation-timeline: --gulir;
  }
  .t1 { animation-range: 32% 44%; }
  .t2 { animation-range: 64% 76%; }
  .t3 { animation-range: 82% 94%; }
  .chip {
    animation: sorotChip 1s linear both;
    animation-timeline: --gulir;
  }
  .c1 { animation-range: 30% 45%; }
  .c2 { animation-range: 60% 75%; }
  .c3 { animation-range: 80% 95%; }
}
@keyframes gambarGaris {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}
@keyframes bukaLuas {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0% 0 0); }
}
@keyframes munculTitik {
  from { opacity: 0; transform: scale(0.2); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes sorotChip {
  from { opacity: 0.32; transform: translateY(1.5cqh); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .garis, .luas, .titik, .chip {
    animation: none;
    stroke-dashoffset: 0;
    clip-path: inset(0 0% 0 0);
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Linimasa garis dan titik nyala",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pas untuk menceritakan sejarah pengembangan, peta jalan rilis, atau tahapan proses produksi secara kronologis.",
    butuh: [
      "4 sampai 6 tahapan dengan judul singkat (2-4 kata) dan deskripsi 1 kalimat",
      "Penanda waktu atau nomor urutan konsisten di setiap titik",
      "Dukungan scroll-timeline dengan cadangan seluruh tahapan tetap terbaca jelas"
    ],
    prompt: "Buat linimasa vertikal 4 tahap yang garis penghubungnya terisi dari atas ke bawah saat digulir di dalam panggung sticky 100% dengan lintasan 280%. Pakai palet hangat kertas krem dengan aksen terakota. Garis isi dianimasikan memakai scaleY dari 0 ke 1 dengan transform-origin top pada rentang scroll 5% sampai 95% secara linear. Setiap titik dan kartu tahap menyala bertahap memakai scale 0.85 ke 1 dan opacity 0.35 ke 1 sesuai urutan rentang scroll. Tidak butuh gambar eksternal. Di HP, pertahankan rel kiri yang ramping agar teks tetap lega. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan garis penuh dan semua tahap menyala.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">PERJALANAN PRODUK</span>
        <h2 class="judul">Dari gagasan awal hingga siap pakai</h2>
      </div>
      <div class="linimasa">
        <div class="rel">
          <div class="isi-rel"></div>
        </div>
        <div class="daftar">
          <div class="tahap h1">
            <span class="titik d1"></span>
            <div class="konten">
              <span class="waktu">TAHAP 01</span>
              <h3>Riset bahan baku</h3>
              <p>Memilih paduan aluminium ringan yang tahan gores dan mudah didaur ulang.</p>
            </div>
          </div>
          <div class="tahap h2">
            <span class="titik d2"></span>
            <div class="konten">
              <span class="waktu">TAHAP 02</span>
              <h3>Purwarupa presisi</h3>
              <p>Merancang struktur dalam ringkas dengan toleransi potongan sepersekian milimeter.</p>
            </div>
          </div>
          <div class="tahap h3">
            <span class="titik d3"></span>
            <div class="konten">
              <span class="waktu">TAHAP 03</span>
              <h3>Uji ketahanan ekstrem</h3>
              <p>Menjalankan sepuluh ribu siklus beban panas dan dingin tanpa penurunan mutu.</p>
            </div>
          </div>
          <div class="tahap h4">
            <span class="titik d4"></span>
            <div class="konten">
              <span class="waktu">TAHAP 04</span>
              <h3>Rilis ke pengguna</h3>
              <p>Dikirim dengan kalibrasi pabrik siap pakai dan jaminan pembaruan jangka panjang.</p>
            </div>
          </div>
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
  background: #faf7f2;
  color: #1f1b18;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 280cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4cqh;
  padding: 5cqh 7cqw;
  overflow: clip;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.15em;
  font-weight: 700;
  color: #c2410c;
  margin-bottom: 1cqh;
}
.judul {
  font-size: clamp(18px, 5.4cqmin, 38px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.linimasa {
  position: relative;
  padding-left: 7cqw;
}
.rel {
  position: absolute;
  left: 2.2cqw;
  top: 2cqh;
  bottom: 2cqh;
  width: clamp(2px, 0.5cqmin, 4px);
  background: #e5ddd2;
  border-radius: 99cqmin;
  overflow: clip;
}
.isi-rel {
  width: 100%;
  height: 100%;
  background: #c2410c;
  transform-origin: top;
  transform: scaleY(1);
}
.daftar {
  display: flex;
  flex-direction: column;
  gap: 2.6cqh;
}
.tahap {
  position: relative;
  background: #ffffff;
  border: clamp(1px, 0.2cqmin, 2px) solid #e8e0d5;
  border-radius: 2.5cqmin;
  padding: 2.2cqh 3cqw;
}
.titik {
  position: absolute;
  left: calc(-4.8cqw - clamp(5px, 1.3cqmin, 8px));
  top: 50%;
  width: clamp(12px, 2.8cqmin, 18px);
  height: clamp(12px, 2.8cqmin, 18px);
  border-radius: 50%;
  background: #c2410c;
  border: clamp(2px, 0.5cqmin, 3px) solid #faf7f2;
  box-shadow: 0 0 0 clamp(2px, 0.5cqmin, 4px) #fed7aa;
  transform: translateY(-50%) scale(1);
}
.waktu {
  display: block;
  font-size: clamp(9px, 1.8cqmin, 11px);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #c2410c;
  margin-bottom: 0.4cqh;
}
.konten h3 {
  font-size: clamp(13px, 3cqmin, 20px);
  line-height: 1.2;
  margin-bottom: 0.5cqh;
}
.konten p {
  font-size: clamp(10px, 2.1cqmin, 14px);
  line-height: 1.4;
  color: #575049;
}
@supports (animation-timeline: scroll()) {
  .isi-rel {
    animation: isiRel 1s linear both;
    animation-timeline: --gulir;
    animation-range: 5% 92%;
  }
  .tahap {
    animation: nyalaTahap 1s linear both;
    animation-timeline: --gulir;
  }
  .h1 { animation-range: 0% 18%; }
  .h2 { animation-range: 24% 44%; }
  .h3 { animation-range: 50% 70%; }
  .h4 { animation-range: 76% 94%; }
  .titik {
    animation: nyalaTitik 1s linear both;
    animation-timeline: --gulir;
  }
  .d1 { animation-range: 0% 18%; }
  .d2 { animation-range: 24% 44%; }
  .d3 { animation-range: 50% 70%; }
  .d4 { animation-range: 76% 94%; }
}
@keyframes isiRel {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
@keyframes nyalaTahap {
  from { opacity: 0.35; transform: translateX(1.5cqw); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes nyalaTitik {
  from {
    background: #d6ccc0;
    box-shadow: 0 0 0 0 #fed7aa;
    transform: translateY(-50%) scale(0.75);
  }
  to {
    background: #c2410c;
    box-shadow: 0 0 0 clamp(3px, 0.7cqmin, 6px) #fed7aa;
    transform: translateY(-50%) scale(1.05);
  }
}
@media (prefers-reduced-motion: reduce) {
  .isi-rel, .tahap, .titik {
    animation: none;
    opacity: 1;
    transform: none;
  }
  .titik {
    transform: translateY(-50%) scale(1);
  }
}`
  },
  {
    nama: "Balapan batang performa",
    kategori: "Data & cerita",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Sangat efektif di halaman spesifikasi perangkat keras untuk menonjolkan lompatan kecepatan atas generasi sebelumnya.",
    butuh: [
      "3 sampai 4 skenario uji nyata lengkap dengan rasio pengali (misalnya 2,4x lebih cepat)",
      "Perbandingan rasio panjang batang yang jujur sesuai data tolok ukur",
      "Catatan kaki metodologi uji yang singkat jika dipakai di halaman produksi"
    ],
    prompt: "Buat perbandingan performa 3 skenario uji dengan dua batang horizontal per baris (Seri Baru vs Seri Lama) yang melaju dari kiri ke kanan saat digulir. Gunakan latar gelap arang, batang seri baru hijau limau terang, dan batang seri lama abu-abu redup. Di dalam lintasan gulir 250% dan panggung sticky 100%, animasikan scaleX batang secara linear pada rentang scroll 10% sampai 85%, lalu munculkan lencana pengali (2,4x, 2,6x, 2,1x) dengan opacity dan translateX. Tidak memakai gambar luar. Di HP, jaga tinggi batang cukup tebal dan label tetap satu baris. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan batang dan lencana di posisi akhir.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">UJI TOLOK UKUR</span>
        <h2 class="judul">Lebih kencang di beban kerja berat</h2>
        <div class="legenda">
          <span class="leg"><i class="dot baru"></i>Seri Baru</span>
          <span class="leg"><i class="dot lama"></i>Generasi Sebelumnya</span>
        </div>
      </div>
      <div class="daftar">
        <div class="baris">
          <div class="info">
            <span class="tugas">Kompilasi proyek besar</span>
            <strong class="pengali g1">2,4x lebih cepat</strong>
          </div>
          <div class="trek"><span class="batang baru b1"></span></div>
          <div class="trek"><span class="batang lama l1"></span></div>
        </div>
        <div class="baris">
          <div class="info">
            <span class="tugas">Ekspor video resolusi 4K</span>
            <strong class="pengali g2">2,6x lebih cepat</strong>
          </div>
          <div class="trek"><span class="batang baru b2"></span></div>
          <div class="trek"><span class="batang lama l2"></span></div>
        </div>
        <div class="baris">
          <div class="info">
            <span class="tugas">Olah seratus foto RAW</span>
            <strong class="pengali g3">2,1x lebih cepat</strong>
          </div>
          <div class="trek"><span class="batang baru b3"></span></div>
          <div class="trek"><span class="batang lama l3"></span></div>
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
  background: #101312;
  color: #f4f7f5;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 250cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4.5cqh;
  padding: 5cqh 6cqw;
  overflow: clip;
}
.kepala {
  display: flex;
  flex-direction: column;
  gap: 1.5cqh;
}
.label {
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #a3e635;
}
.judul {
  font-size: clamp(18px, 5.6cqmin, 40px);
  line-height: 1.1;
  letter-spacing: -0.025em;
}
.legenda {
  display: flex;
  gap: 4cqw;
  margin-top: 0.5cqh;
}
.leg {
  display: inline-flex;
  align-items: center;
  gap: 1.2cqw;
  font-size: clamp(10px, 2.1cqmin, 14px);
  color: #cbd5d0;
}
.dot {
  width: clamp(8px, 1.8cqmin, 12px);
  height: clamp(8px, 1.8cqmin, 12px);
  border-radius: 50%;
}
.dot.baru { background: #a3e635; }
.dot.lama { background: #4b5550; }
.daftar {
  display: flex;
  flex-direction: column;
  gap: 3.5cqh;
}
.baris {
  display: flex;
  flex-direction: column;
  gap: 1.1cqh;
}
.info {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 2cqw;
}
.tugas {
  font-size: clamp(12px, 2.6cqmin, 18px);
  font-weight: 600;
}
.pengali {
  font-size: clamp(12px, 2.8cqmin, 19px);
  color: #a3e635;
  font-variant-numeric: tabular-nums;
}
.trek {
  height: clamp(8px, 2.2cqh, 16px);
  background: #1b211e;
  border-radius: 99cqmin;
  overflow: clip;
}
.batang {
  display: block;
  height: 100%;
  border-radius: 99cqmin;
  transform-origin: left;
  transform: scaleX(var(--rasio));
}
.batang.baru {
  background: linear-gradient(90deg, #65a30d, #a3e635);
}
.batang.lama {
  background: #4b5550;
}
.b1 { --rasio: 1; }
.l1 { --rasio: 0.42; }
.b2 { --rasio: 0.96; }
.l2 { --rasio: 0.37; }
.b3 { --rasio: 0.88; }
.l3 { --rasio: 0.42; }
@supports (animation-timeline: scroll()) {
  .batang {
    animation: melaju 1s linear both;
    animation-timeline: --gulir;
  }
  .b1, .l1 { animation-range: 8% 58%; }
  .b2, .l2 { animation-range: 20% 72%; }
  .b3, .l3 { animation-range: 32% 86%; }
  .pengali {
    animation: munculPengali 1s linear both;
    animation-timeline: --gulir;
  }
  .g1 { animation-range: 44% 62%; }
  .g2 { animation-range: 58% 76%; }
  .g3 { animation-range: 72% 90%; }
}
@keyframes melaju {
  from { transform: scaleX(0.05); }
  to { transform: scaleX(var(--rasio)); }
}
@keyframes munculPengali {
  from { opacity: 0.2; transform: translateX(-2cqw); }
  to { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .batang {
    animation: none;
    transform: scaleX(var(--rasio));
  }
  .pengali {
    animation: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Rute peta dan penanda gerak",
    kategori: "Data & cerita",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Cocok untuk kisah logistik, perjalanan ekspedisi, atau pelacakan pengiriman yang memadukan peta dengan progres baca.",
    butuh: [
      "Peta vektor SVG sederhana dengan jalur rute ber-pathLength=100 yang koordinatnya cocok dengan offset-path",
      "3 titik perhentian dengan nama lokasi singkat agar tidak saling bertabrakan",
      "Dukungan CSS offset-path dan scroll-timeline dengan cadangan rute tergambar penuh"
    ],
    prompt: "Buat peta topografi vektor SVG dengan jalur rute melengkung yang tergambar saat digulir serta penanda titik oranye yang meluncur tepat mengikuti lengkungan rute. Gunakan lintasan gulir 280% dan panggung sticky 100% berlatar hijau abu terang. Animasikan stroke-dashoffset rute dari 100 ke 0 serta offset-distance penanda dari 0% ke 100% secara linear pada rentang scroll 8% sampai 90%. Nyalakan 3 kartu perhentian secara berurutan. Tidak memakai peta eksternal, cukup SVG inline kontur dan sungai. Di HP, pertahankan rasio peta tetap utuh. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan rute penuh dan penanda di titik akhir.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">JALUR DISTRIBUSI</span>
        <h2 class="judul">Pengiriman terukur lintas tiga titik</h2>
      </div>
      <div class="bingkai-peta">
        <svg class="peta" viewBox="0 0 600 280" aria-hidden="true">
          <rect x="0" y="0" width="600" height="280" fill="#e6eee9" />
          <path class="kontur" d="M -20 90 Q 140 40 280 95 T 620 60" />
          <path class="kontur" d="M -20 185 Q 180 140 340 200 T 620 155" />
          <path class="sungai" d="M 190 -10 C 210 85, 250 150, 225 290" />
          <path class="rute-dasar" d="M 70 220 C 160 215, 195 110, 305 135 S 445 85, 530 62" />
          <path class="rute-isi" pathLength="100" d="M 70 220 C 160 215, 195 110, 305 135 S 445 85, 530 62" />
          <circle class="simpul" cx="70" cy="220" r="7" />
          <circle class="simpul" cx="305" cy="135" r="7" />
          <circle class="simpul" cx="530" cy="62" r="7" />
          <g class="penanda">
            <circle class="cincin-penanda" cx="0" cy="0" r="14" />
            <circle class="inti-penanda" cx="0" cy="0" r="7" />
          </g>
        </svg>
      </div>
      <div class="perhentian">
        <div class="pos p1"><strong>01 · Gudang Barat</strong><span>00 km · Muat awal</span></div>
        <div class="pos p2"><strong>02 · Hub Tengah</strong><span>148 km · Sortir cepat</span></div>
        <div class="pos p3"><strong>03 · Pelabuhan Timur</strong><span>312 km · Siap kirim</span></div>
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
  background: #f2f6f4;
  color: #13221d;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 280cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3.5cqh;
  padding: 5cqh 6cqw;
  overflow: clip;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #0f766e;
  margin-bottom: 0.8cqh;
}
.judul {
  font-size: clamp(17px, 5.2cqmin, 36px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.bingkai-peta {
  border-radius: 3cqmin;
  overflow: clip;
  border: clamp(1px, 0.2cqmin, 2px) solid #cddcd5;
  background: #e6eee9;
}
.peta {
  width: 100%;
  height: 44cqh;
  display: block;
}
.kontur {
  fill: none;
  stroke: #d1dfd8;
  stroke-width: 2;
}
.sungai {
  fill: none;
  stroke: #bfd8e6;
  stroke-width: 18;
  stroke-linecap: round;
}
.rute-dasar {
  fill: none;
  stroke: #b5cbc2;
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 8 8;
}
.rute-isi {
  fill: none;
  stroke: #0f766e;
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 0;
}
.simpul {
  fill: #ffffff;
  stroke: #0f766e;
  stroke-width: 3;
}
.penanda {
  offset-path: path("M 70 220 C 160 215, 195 110, 305 135 S 445 85, 530 62");
  offset-distance: 100%;
  offset-rotate: 0deg;
}
.cincin-penanda {
  fill: #ea580c;
  fill-opacity: 0.24;
}
.inti-penanda {
  fill: #ea580c;
  stroke: #ffffff;
  stroke-width: 2.5;
}
.perhentian {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5cqw;
}
.pos {
  background: #ffffff;
  border: clamp(1px, 0.2cqmin, 2px) solid #d5e2dc;
  border-radius: 2cqmin;
  padding: 2cqh 2.4cqw;
  display: flex;
  flex-direction: column;
  gap: 0.5cqh;
}
.pos strong {
  font-size: clamp(11px, 2.2cqmin, 15px);
  color: #13221d;
}
.pos span {
  font-size: clamp(10px, 1.9cqmin, 13px);
  color: #4b6159;
}
@supports (animation-timeline: scroll()) {
  .rute-isi {
    animation: tarikRute 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 90%;
  }
  .penanda {
    animation: jalanPenanda 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 90%;
  }
  .pos {
    animation: aktifPos 1s linear both;
    animation-timeline: --gulir;
  }
  .p1 { animation-range: 0% 20%; }
  .p2 { animation-range: 42% 60%; }
  .p3 { animation-range: 78% 94%; }
}
@keyframes tarikRute {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}
@keyframes jalanPenanda {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}
@keyframes aktifPos {
  from { opacity: 0.38; transform: translateY(1.2cqh); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .rute-isi, .penanda, .pos {
    animation: none;
    stroke-dashoffset: 0;
    offset-distance: 100%;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Bento ubin hidup interaktif",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Berguna untuk ringkasan fitur produk multi-aspek yang ingin langsung terasa hidup tanpa perlu menggulir.",
    butuh: [
      "4 sampai 6 fitur inti yang bisa diwakili visual mikro (gelombang, cincin progres, denyut status)",
      "Teks maksimal 2 baris per ubin agar ruang kosong tetap lega",
      "Status fokus dan klik pada setiap ubin tombol untuk aksesibilitas papan ketik"
    ],
    prompt: "Buat kisi bento 4 ubin asimetris berlatar terang yang langsung hidup lewat animasi mikro halus serta bereaksi saat diklik, di-hover, atau difokuskan lewat papan ketik. Sertakan ubin gelombang audio dengan 6 batang scaleY berulang 1,2 detik ease-in-out, ubin orbit suhu berputar 10 detik linear, ubin status jaringan dengan denyut radar, dan ubin target harian dengan cincin SVG. Klik ubin tombol untuk mengaktifkan mode sorot dengan aksen biru kobalt dan angkat translateY -1%. Tidak memakai gambar luar atau library. Di HP, ubah proporsi kisi tetap rapi tanpa teks terpotong. Pada prefers-reduced-motion, hentikan semua animasi berulang namun pertahankan status sorot klik.",
    html: `<div class="layar">
  <div class="panggung">
    <div class="kepala">
      <span class="label">EKOSISTEM CERDAS</span>
      <h2 class="judul">Empat sinyal aktif dalam satu pandangan</h2>
    </div>
    <div class="bento">
      <button type="button" class="ubin u-besar" aria-pressed="true">
        <div class="tajuk">
          <span class="tag">AUDIO ADAPTIF</span>
          <strong>Peredam bising aktif</strong>
        </div>
        <div class="gelombang" aria-hidden="true">
          <span class="g b1"></span>
          <span class="g b2"></span>
          <span class="g b3"></span>
          <span class="g b4"></span>
          <span class="g b5"></span>
          <span class="g b6"></span>
          <span class="g b7"></span>
        </div>
        <span class="sub">Menyesuaikan ruang dalam 4 ms</span>
      </button>
      <button type="button" class="ubin" aria-pressed="false">
        <div class="tajuk">
          <span class="tag">TERMAL</span>
          <strong>24°C stabil</strong>
        </div>
        <div class="orbit" aria-hidden="true">
          <span class="cincin"></span>
          <span class="satelit"></span>
        </div>
        <span class="sub">Pendinginan pasif senyap</span>
      </button>
      <button type="button" class="ubin" aria-pressed="false">
        <div class="tajuk">
          <span class="tag">SINKRON</span>
          <strong>Terhubung</strong>
        </div>
        <div class="radar" aria-hidden="true">
          <span class="denyut"></span>
          <span class="pusat"></span>
        </div>
        <span class="sub">Latensi lokal 1,8 ms</span>
      </button>
      <button type="button" class="ubin u-lebar" aria-pressed="false">
        <div class="tajuk">
          <span class="tag">TARGET HARIAN</span>
          <strong>92% tercapai</strong>
          <span class="sub">Ringkasan otomatis tiap malam</span>
        </div>
        <svg class="cincin-mini" viewBox="0 0 80 80" aria-hidden="true">
          <circle class="latar-cincin" cx="40" cy="40" r="30" />
          <circle class="isi-cincin" pathLength="100" cx="40" cy="40" r="30" />
        </svg>
      </button>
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
  overflow: clip;
  background: #f1f4f8;
  color: #111827;
  font-family: system-ui, -apple-system, sans-serif;
}
.panggung {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3.5cqh;
  padding: 5cqh 5.5cqw;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.15em;
  font-weight: 700;
  color: #1d4ed8;
  margin-bottom: 0.8cqh;
}
.judul {
  font-size: clamp(17px, 5cqmin, 34px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.bento {
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 2.4cqmin;
  height: 66cqh;
}
.ubin {
  appearance: none;
  font: inherit;
  color: inherit;
  text-align: left;
  background: #ffffff;
  border: clamp(1px, 0.25cqmin, 2px) solid #dde3ec;
  border-radius: 3cqmin;
  padding: 3cqh 2.8cqw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
}
.ubin:hover,
.ubin:focus-visible {
  outline: none;
  transform: translateY(-0.8cqh);
  border-color: #2563eb;
  box-shadow: 0 2cqh 4cqh rgba(37, 99, 235, 0.12);
}
.ubin[aria-pressed="true"] {
  background: #0f172a;
  color: #f8fafc;
  border-color: #2563eb;
}
.ubin[aria-pressed="true"] .tag {
  color: #60a5fa;
}
.ubin[aria-pressed="true"] .sub {
  color: #94a3b8;
}
.u-besar {
  grid-row: span 2;
}
.u-lebar {
  grid-column: span 2;
  flex-direction: row;
  align-items: center;
}
.tajuk {
  display: flex;
  flex-direction: column;
  gap: 0.6cqh;
}
.tag {
  font-size: clamp(9px, 1.7cqmin, 11px);
  letter-spacing: 0.12em;
  font-weight: 700;
  color: #1d4ed8;
}
.tajuk strong {
  font-size: clamp(13px, 3cqmin, 21px);
  line-height: 1.2;
}
.sub {
  font-size: clamp(10px, 1.9cqmin, 13px);
  color: #4b5563;
}
.gelombang {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.4cqw;
  height: 18cqh;
}
.g {
  width: clamp(4px, 1.1cqmin, 8px);
  height: 100%;
  border-radius: 99cqmin;
  background: #2563eb;
  animation: gerakBar 1.3s ease-in-out infinite alternate;
}
.ubin[aria-pressed="true"] .g {
  background: #60a5fa;
}
.b1 { animation-delay: 0s; }
.b2 { animation-delay: 0.18s; }
.b3 { animation-delay: 0.36s; }
.b4 { animation-delay: 0.12s; }
.b5 { animation-delay: 0.42s; }
.b6 { animation-delay: 0.24s; }
.b7 { animation-delay: 0.08s; }
.orbit {
  position: relative;
  width: clamp(34px, 9cqmin, 56px);
  height: clamp(34px, 9cqmin, 56px);
  align-self: flex-end;
}
.cincin {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: clamp(2px, 0.4cqmin, 3px) dashed #cbd5e1;
}
.satelit {
  position: absolute;
  inset: 0;
  animation: putarOrbit 8s linear infinite;
}
.satelit::after {
  content: "";
  position: absolute;
  top: -0.6cqmin;
  left: 50%;
  width: clamp(8px, 2cqmin, 12px);
  height: clamp(8px, 2cqmin, 12px);
  border-radius: 50%;
  background: #d97706;
  transform: translateX(-50%);
}
.radar {
  position: relative;
  width: clamp(32px, 8cqmin, 50px);
  height: clamp(32px, 8cqmin, 50px);
  align-self: flex-end;
  display: grid;
  place-items: center;
}
.denyut {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #059669;
  animation: denyutRadar 2s ease-out infinite;
}
.pusat {
  width: clamp(10px, 2.5cqmin, 14px);
  height: clamp(10px, 2.5cqmin, 14px);
  border-radius: 50%;
  background: #059669;
  position: relative;
}
.cincin-mini {
  width: clamp(48px, 13cqmin, 84px);
  height: clamp(48px, 13cqmin, 84px);
  transform: rotate(-90deg);
  flex-shrink: 0;
}
.latar-cincin {
  fill: none;
  stroke: #e2e8f0;
  stroke-width: 8;
}
.ubin[aria-pressed="true"] .latar-cincin {
  stroke: #1e293b;
}
.isi-cincin {
  fill: none;
  stroke: #2563eb;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 8;
  animation: napasCincin 3.2s ease-in-out infinite alternate;
}
@keyframes gerakBar {
  from { transform: scaleY(0.24); }
  to { transform: scaleY(1); }
}
@keyframes putarOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes denyutRadar {
  0% { transform: scale(0.35); opacity: 0.7; }
  100% { transform: scale(1.1); opacity: 0; }
}
@keyframes napasCincin {
  from { stroke-dashoffset: 24; }
  to { stroke-dashoffset: 8; }
}
@media (prefers-reduced-motion: reduce) {
  .g, .satelit, .denyut, .isi-cincin {
    animation: none;
  }
  .denyut {
    opacity: 0.2;
  }
}`,
    js: `const daftar = akar.querySelectorAll(".ubin");
daftar.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    daftar.forEach((lain) => lain.setAttribute("aria-pressed", "false"));
    tombol.setAttribute("aria-pressed", "true");
  });
});`
  },
  {
    nama: "Pengukur melingkar terisi",
    kategori: "Data & cerita",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Tepat untuk menyorot satu skor utama seperti indeks kesehatan sistem, tingkat kepuasan, atau capaian daur ulang.",
    butuh: [
      "Satu angka persentase utama (0-100%) sebagai pusat perhatian",
      "3 sub-indikator pendukung singkat di samping pengukur",
      "Lingkaran SVG dengan pathLength=100 agar stroke-dashoffset langsung sesuai persentase"
    ],
    prompt: "Buat pengukur melingkar besar berlatar hijau hutan gelap yang busurnya terisi searah jarum jam mengikuti scroll. Di dalam lintasan gulir 250% dan panggung sticky 100%, pasang lingkaran SVG ber-pathLength 100 yang diputar -90 derajat dan dianimasikan stroke-dashoffset dari 100 ke 13 (mewakili 87%) secara linear pada rentang scroll 10% sampai 88%, disertai titik ujung bercahaya yang berputar 0 sampai 313 derajat. Letakkan 3 metrik ringkas di sampingnya. Tidak memakai gambar luar. Di HP, susun pengukur dan metrik secara kompak agar tetap muat satu layar. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan busur langsung terisi 87%.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kiri">
        <div class="cincin-wadah">
          <svg class="cincin-svg" viewBox="0 0 220 220" aria-hidden="true">
            <circle class="jalur-cincin" cx="110" cy="110" r="86" />
            <circle class="isi-cincin" pathLength="100" cx="110" cy="110" r="86" />
          </svg>
          <div class="jarum">
            <span class="ujung"></span>
          </div>
          <div class="tengah">
            <strong>87%</strong>
            <span>Skor optimal</span>
          </div>
        </div>
      </div>
      <div class="kanan">
        <span class="label">INDEKS KESEHATAN</span>
        <h2 class="judul">Stabilitas tinggi di setiap sesi kerja</h2>
        <div class="metrik">
          <div class="butir m1">
            <span>Efisiensi daya</span>
            <strong>94%</strong>
          </div>
          <div class="butir m2">
            <span>Suhu operasi</span>
            <strong>38°C</strong>
          </div>
          <div class="butir m3">
            <span>Beban memori</span>
            <strong>41%</strong>
          </div>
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
  background: #0a1512;
  color: #ecfdf5;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 250cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: 5cqw;
  padding: 6cqh 6cqw;
  overflow: clip;
}
.kiri {
  display: grid;
  place-items: center;
}
.cincin-wadah {
  position: relative;
  width: clamp(140px, 44cqmin, 280px);
  height: clamp(140px, 44cqmin, 280px);
  display: grid;
  place-items: center;
}
.cincin-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.jalur-cincin {
  fill: none;
  stroke: #18322a;
  stroke-width: 14;
}
.isi-cincin {
  fill: none;
  stroke: #34d399;
  stroke-width: 14;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 13;
}
.jarum {
  position: absolute;
  inset: 0;
  transform: rotate(313deg);
}
.ujung {
  position: absolute;
  top: 7.5%;
  left: 50%;
  width: clamp(10px, 2.8cqmin, 18px);
  height: clamp(10px, 2.8cqmin, 18px);
  border-radius: 50%;
  background: #ecfdf5;
  box-shadow: 0 0 2.5cqmin #34d399;
  transform: translate(-50%, -50%);
}
.tengah {
  position: absolute;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.6cqh;
}
.tengah strong {
  font-size: clamp(24px, 9cqmin, 58px);
  line-height: 1;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
}
.tengah span {
  font-size: clamp(10px, 2.2cqmin, 14px);
  color: #6ee7b7;
  font-weight: 600;
}
.kanan {
  display: flex;
  flex-direction: column;
  gap: 2.5cqh;
}
.label {
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #34d399;
}
.judul {
  font-size: clamp(17px, 5cqmin, 36px);
  line-height: 1.14;
  letter-spacing: -0.025em;
}
.metrik {
  display: flex;
  flex-direction: column;
  gap: 1.8cqh;
}
.butir {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #11241e;
  border: clamp(1px, 0.2cqmin, 2px) solid #1d3c32;
  border-radius: 2cqmin;
  padding: 2cqh 2.8cqw;
}
.butir span {
  font-size: clamp(11px, 2.2cqmin, 15px);
  color: #a7f3d0;
}
.butir strong {
  font-size: clamp(13px, 2.8cqmin, 19px);
  font-variant-numeric: tabular-nums;
}
@supports (animation-timeline: scroll()) {
  .isi-cincin {
    animation: isiBusur 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 88%;
  }
  .jarum {
    animation: putarJarum 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 88%;
  }
  .butir {
    animation: masukButir 1s linear both;
    animation-timeline: --gulir;
  }
  .m1 { animation-range: 18% 38%; }
  .m2 { animation-range: 42% 62%; }
  .m3 { animation-range: 66% 86%; }
}
@keyframes isiBusur {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 13; }
}
@keyframes putarJarum {
  from { transform: rotate(0deg); }
  to { transform: rotate(313deg); }
}
@keyframes masukButir {
  from { opacity: 0.3; transform: translateX(2cqw); }
  to { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .isi-cincin, .jarum, .butir {
    animation: none;
    stroke-dashoffset: 13;
    opacity: 1;
    transform: none;
  }
  .jarum {
    transform: rotate(313deg);
  }
}`
  },
  {
    nama: "Cerita bergulir ganti adegan",
    kategori: "Data & cerita",
    tingkat: "Sulit",
    gulung: true,
    catatan: "Sangat cocok untuk artikel produk bergaya editorial saat narasi di satu sisi memicu pergantian visual di sisi lain.",
    butuh: [
      "3 sampai 5 bab narasi singkat (masing-masing 20-35 kata) agar ritme scroll konsisten",
      "1 ilustrasi, foto, atau komposisi produk beresolusi 1200px untuk setiap bab",
      "Uji posisi sticky tanpa overflow hidden di seluruh elemen pembungkus"
    ],
    prompt: "Buat tata letak cerita bergulir dua kolom: kolom kiri berisi 3 bab narasi bertumpuk vertikal sepanjang 300% tinggi wadah, sedangkan kolom kanan berupa panggung visual sticky 100% yang menampung 3 adegan berlapis. Saat halaman digulir, adegan berganti dengan crossfade opacity dan zoom halus scale 0.94 ke 1 secara linear (adegan 1 keluar di 28%-40%, adegan 2 aktif di 30%-72%, adegan 3 masuk di 64%-78%). Ganti foto dengan ilustrasi geometris CSS/SVG yang rapi di tiap adegan. Di HP, perkecil jarak kolom agar narasi dan visual tetap berdampingan atau terbaca jelas. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan adegan utama dan biarkan seluruh bab terbaca.",
    html: `<div class="layar">
  <div class="wadah">
    <div class="kolom-teks">
      <section class="bab">
        <span class="nomor">01 / BAHAN</span>
        <h2>Serat daur ulang pilihan</h2>
        <p>Setiap lembaran dipilah dari bahan pascakonsumsi lalu dipadatkan pada suhu terkendali agar ringan namun tetap kokoh.</p>
      </section>
      <section class="bab">
        <span class="nomor">02 / RAKIT</span>
        <h2>Sambungan tanpa celah</h2>
        <p>Rangka inti disusun dengan pola cincin konsentris sehingga tekanan tersebar merata di seluruh permukaan badan.</p>
      </section>
      <section class="bab">
        <span class="nomor">03 / HASIL</span>
        <h2>Tahan dipakai bertahun-tahun</h2>
        <p>Lapisan akhir matte tahan noda menjaga tampilan tetap bersih dari hari pertama hingga pemakaian jangka panjang.</p>
      </section>
    </div>
    <div class="kolom-visual">
      <div class="bingkai">
        <div class="adegan a1">
          <div class="komposisi-bahan">
            <span class="lapis l1"></span>
            <span class="lapis l2"></span>
            <span class="lapis l3"></span>
          </div>
          <span class="takarir">Lapisan serat terkompresi</span>
        </div>
        <div class="adegan a2">
          <div class="komposisi-rakit">
            <span class="lingkar r1"></span>
            <span class="lingkar r2"></span>
            <span class="lingkar r3"></span>
          </div>
          <span class="takarir">Struktur cincin presisi</span>
        </div>
        <div class="adegan a3">
          <div class="komposisi-hasil">
            <span class="badan"></span>
            <span class="kilau"></span>
          </div>
          <span class="takarir">Siluet akhir siap pakai</span>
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
  background: #f6f2eb;
  color: #1c1917;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.wadah {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  align-items: start;
  padding: 0 5.5cqw;
  gap: 4.5cqw;
}
.kolom-teks {
  display: flex;
  flex-direction: column;
}
.bab {
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.8cqh;
  padding: 4cqh 0;
}
.nomor {
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #9a3412;
}
.bab h2 {
  font-size: clamp(17px, 5cqmin, 36px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.bab p {
  font-size: clamp(11px, 2.3cqmin, 16px);
  line-height: 1.55;
  color: #44403c;
  max-width: 34ch;
}
.kolom-visual {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  align-items: center;
}
.bingkai {
  position: relative;
  width: 100%;
  height: 76cqh;
  border-radius: 3.5cqmin;
  overflow: clip;
  border: clamp(1px, 0.2cqmin, 2px) solid #e3dbd0;
}
.adegan {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3cqh;
  padding: 4cqh 4cqw;
}
.a1 {
  background: linear-gradient(155deg, #dbeafe, #eff6ff);
  color: #1e3a8a;
  opacity: 1;
}
.a2 {
  background: linear-gradient(155deg, #dcfce7, #f0fdf4);
  color: #14532d;
  opacity: 0;
}
.a3 {
  background: linear-gradient(155deg, #ffedd5, #fff7ed);
  color: #7c2d12;
  opacity: 0;
}
.takarir {
  font-size: clamp(10px, 2.1cqmin, 14px);
  font-weight: 600;
  letter-spacing: 0.04em;
}
.komposisi-bahan {
  position: relative;
  width: 34cqmin;
  height: 30cqmin;
}
.lapis {
  position: absolute;
  inset: 14%;
  border-radius: 3cqmin;
}
.l1 { background: #1d4ed8; transform: translate(-12%, -10%) rotate(-8deg); }
.l2 { background: #3b82f6; transform: translate(0%, 0%) rotate(2deg); }
.l3 { background: #93c5fd; transform: translate(12%, 10%) rotate(8deg); }
.komposisi-rakit {
  position: relative;
  width: 34cqmin;
  height: 34cqmin;
  display: grid;
  place-items: center;
}
.lingkar {
  position: absolute;
  border-radius: 50%;
  border: clamp(3px, 0.9cqmin, 7px) solid #15803d;
}
.r1 { width: 100%; height: 100%; opacity: 0.28; }
.r2 { width: 68%; height: 68%; opacity: 0.6; border-style: dashed; }
.r3 { width: 34%; height: 34%; background: #166534; }
.komposisi-hasil {
  position: relative;
  width: 28cqmin;
  height: 38cqmin;
  display: grid;
  place-items: center;
}
.badan {
  width: 100%;
  height: 100%;
  border-radius: 5cqmin;
  background: linear-gradient(145deg, #9a3412, #ea580c);
  box-shadow: 0 3cqh 5cqh rgba(124, 45, 18, 0.24);
}
.kilau {
  position: absolute;
  top: 12%;
  left: 16%;
  width: 24%;
  height: 55%;
  border-radius: 99cqmin;
  background: rgba(255, 255, 255, 0.28);
}
@supports (animation-timeline: scroll()) {
  .a1 {
    animation: keluarSatu 1s linear both;
    animation-timeline: --gulir;
    animation-range: 26% 42%;
  }
  .a2 {
    animation: lintasDua 1s linear both;
    animation-timeline: --gulir;
    animation-range: 26% 78%;
  }
  .a3 {
    animation: masukTiga 1s linear both;
    animation-timeline: --gulir;
    animation-range: 62% 78%;
  }
}
@keyframes keluarSatu {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.94); }
}
@keyframes lintasDua {
  0% { opacity: 0; transform: scale(1.06); }
  25% { opacity: 1; transform: scale(1); }
  75% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.94); }
}
@keyframes masukTiga {
  from { opacity: 0; transform: scale(1.06); }
  to { opacity: 1; transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .a1, .a2, .a3 {
    animation: none;
    transform: none;
  }
  .a1 { opacity: 1; }
  .a2, .a3 { opacity: 0; }
}`
  },
  {
    nama: "Harga bulanan tahunan bergulir",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Ideal untuk tabel paket langganan SaaS agar pergantian tarif bulanan dan tahunan terasa mulus dan meyakinkan.",
    butuh: [
      "2 sampai 3 paket harga dengan tarif bulanan dan tahunan yang konsisten jumlah digitnya",
      "Komponen sakelar berbasis checkbox atau radio agar bisa dioperasikan dengan papan ketik",
      "Lencana penghematan jelas untuk mendorong pilihan paket tahunan"
    ],
    prompt: "Buat kartu harga dua paket (Standar dan Pro) dengan sakelar Bulanan dan Tahunan yang menggulirkan angka harga secara vertikal saat diganti. Gunakan checkbox tersembunyi dan label aksesibel tanpa JavaScript. Saat sakelar aktif, geser indikator kapsul memakai translateX 100% selama 0,35 detik cubic-bezier(0.22, 1, 0.36, 1) dan gulir pita angka harga translateY dari 0% ke -50% selama 0,45 detik, sekaligus nyalakan lencana hemat 20%. Pakai palet putih alabaster dan aksen nila tua dengan kontras tinggi. Di HP, jaga 2 kartu tetap rapi atau bertumpuk tanpa memotong angka. Pada prefers-reduced-motion, ganti harga seketika tanpa transisi gulir.",
    html: `<div class="layar">
  <div class="panggung">
    <input type="checkbox" id="sakelar-harga" class="cek" />
    <div class="kepala">
      <div class="judul-blok">
        <span class="label">PAKET LANGGANAN</span>
        <h2 class="judul">Pilih ritme tagihan sesuai tim</h2>
      </div>
      <label for="sakelar-harga" class="sakelar">
        <span class="geser" aria-hidden="true"></span>
        <span class="opsi o-bln">Bulanan</span>
        <span class="opsi o-thn">Tahunan</span>
      </label>
    </div>
    <div class="kisi">
      <div class="kartu">
        <div class="atas-kartu">
          <h3>Standar</h3>
          <span class="hemat">Hemat 20%</span>
        </div>
        <div class="harga">
          <span class="mata">Rp</span>
          <span class="jendela">
            <span class="gulungan">
              <span>149rb</span>
              <span>119rb</span>
            </span>
          </span>
          <span class="periode">/bln</span>
        </div>
        <ul class="fitur">
          <li>Hingga 5 ruang kerja proyek</li>
          <li>Riwayat versi 30 hari</li>
          <li>Ekspor laporan otomatis</li>
        </ul>
      </div>
      <div class="kartu unggulan">
        <div class="atas-kartu">
          <h3>Pro Tim</h3>
          <span class="hemat">Hemat 20%</span>
        </div>
        <div class="harga">
          <span class="mata">Rp</span>
          <span class="jendela">
            <span class="gulungan">
              <span>349rb</span>
              <span>279rb</span>
            </span>
          </span>
          <span class="periode">/bln</span>
        </div>
        <ul class="fitur">
          <li>Ruang kerja dan anggota tanpa batas</li>
          <li>Riwayat versi penuh dan audit</li>
          <li>Dukungan prioritas tiap hari</li>
        </ul>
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
  overflow: clip;
  background: #f6f7fb;
  color: #171636;
  font-family: system-ui, -apple-system, sans-serif;
}
.panggung {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4.5cqh;
  padding: 5cqh 6cqw;
}
.cek {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.kepala {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3cqw;
  flex-wrap: wrap;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.15em;
  font-weight: 700;
  color: #4338ca;
  margin-bottom: 0.8cqh;
}
.judul {
  font-size: clamp(17px, 5cqmin, 36px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.sakelar {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #e4e7f4;
  border-radius: 99cqmin;
  padding: clamp(3px, 0.7cqmin, 5px);
  cursor: pointer;
  user-select: none;
  min-width: clamp(150px, 26cqw, 220px);
}
.cek:focus-visible ~ .kepala .sakelar {
  outline: clamp(2px, 0.4cqmin, 3px) solid #4338ca;
  outline-offset: clamp(2px, 0.4cqmin, 3px);
}
.geser {
  position: absolute;
  top: clamp(3px, 0.7cqmin, 5px);
  bottom: clamp(3px, 0.7cqmin, 5px);
  left: clamp(3px, 0.7cqmin, 5px);
  width: calc(50% - clamp(3px, 0.7cqmin, 5px));
  background: #ffffff;
  border-radius: 99cqmin;
  box-shadow: 0 0.6cqh 1.6cqh rgba(23, 22, 54, 0.12);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.opsi {
  position: relative;
  text-align: center;
  padding: 1.2cqh 1.8cqw;
  font-size: clamp(11px, 2.2cqmin, 14px);
  font-weight: 700;
  color: #4b5073;
  transition: color 0.25s ease;
}
.o-bln {
  color: #171636;
}
.cek:checked ~ .kepala .geser {
  transform: translateX(100%);
}
.cek:checked ~ .kepala .o-bln {
  color: #4b5073;
}
.cek:checked ~ .kepala .o-thn {
  color: #171636;
}
.kisi {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3cqw;
}
.kartu {
  background: #ffffff;
  border: clamp(1px, 0.25cqmin, 2px) solid #e2e5f0;
  border-radius: 3cqmin;
  padding: 4cqh 3.5cqw;
  display: flex;
  flex-direction: column;
  gap: 2.6cqh;
}
.kartu.unggulan {
  background: #171636;
  color: #f8fafc;
  border-color: #4338ca;
}
.atas-kartu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2cqw;
}
.atas-kartu h3 {
  font-size: clamp(14px, 3.2cqmin, 22px);
}
.hemat {
  font-size: clamp(9px, 1.8cqmin, 12px);
  font-weight: 700;
  padding: 0.7cqh 1.6cqw;
  border-radius: 99cqmin;
  background: #dcfce7;
  color: #166534;
  opacity: 0;
  transform: scale(0.85);
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.cek:checked ~ .kisi .hemat {
  opacity: 1;
  transform: scale(1);
}
.harga {
  display: inline-flex;
  align-items: baseline;
  gap: 0.6cqw;
  font-variant-numeric: tabular-nums;
}
.mata {
  font-size: clamp(13px, 3cqmin, 20px);
  font-weight: 700;
  color: #6366f1;
}
.jendela {
  display: inline-block;
  height: 1.05em;
  overflow: clip;
  font-size: clamp(24px, 8cqmin, 54px);
  line-height: 1.05;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.gulungan {
  display: flex;
  flex-direction: column;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.cek:checked ~ .kisi .gulungan {
  transform: translateY(-50%);
}
.periode {
  font-size: clamp(11px, 2.2cqmin, 15px);
  color: #64748b;
}
.unggulan .periode {
  color: #a5b4fc;
}
.fitur {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.2cqh;
  font-size: clamp(10px, 2.1cqmin, 14px);
  color: #475569;
}
.unggulan .fitur {
  color: #cbd5e1;
}
.fitur li::before {
  content: "— ";
  color: #4f46e5;
  font-weight: 700;
}
.unggulan .fitur li::before {
  color: #818cf8;
}
@media (prefers-reduced-motion: reduce) {
  .geser, .gulungan, .hemat {
    transition: none;
  }
}`
  },
  {
    nama: "Perbandingan ukuran produk",
    kategori: "Data & cerita",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pas untuk halaman perbandingan varian perangkat keras agar pembeli langsung merasakan selisih dimensi fisiknya.",
    butuh: [
      "Dua foto tampak depan atau siluet vektor produk dengan skala piksel per milimeter yang sama persis",
      "Angka dimensi resmi (tinggi, lebar, atau diagonal layar) untuk label garis ukur",
      "Dukungan scroll-timeline dengan tampilan perbandingan penuh sebagai cadangan"
    ],
    prompt: "Buat panggung perbandingan dua ukuran perangkat (Seri Ringkas 128 mm dan Seri Lega 162 mm) yang membesar mulus mengikuti scroll. Gunakan lintasan gulir 260% dan panggung sticky 100% berlatar putih galeri dengan aksen biru dimensi. Animasikan scale kedua siluet produk dari 0,72 ke 1,06 secara linear pada rentang scroll 10% sampai 86%, sementara garis ukur selisih +34 mm dan lencana luas layar muncul bertahap di 45% sampai 86%. Bangun siluet perangkat dengan gradien logam CSS bersih tanpa gambar luar. Di HP, pertahankan keduanya berdampingan agar perbandingan proporsi tetap terasa. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan ukuran akhir dan label dimensi langsung terbaca.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">PERBANDINGAN DIMENSI</span>
        <h2 class="judul">Dua ukuran, satu proporsi presisi</h2>
      </div>
      <div class="arena">
        <div class="grup-produk">
          <div class="perangkat mini">
            <div class="layar-alat">
              <span class="kode">6,1 inci</span>
            </div>
            <span class="nama-alat">Seri Ringkas · 128 mm</span>
          </div>
          <div class="selisih" aria-hidden="true">
            <span class="garis-ukur"></span>
            <span class="label-ukur">+34 mm</span>
          </div>
          <div class="perangkat ultra">
            <div class="layar-alat">
              <span class="kode">6,9 inci</span>
            </div>
            <span class="nama-alat">Seri Lega · 162 mm</span>
          </div>
        </div>
      </div>
      <div class="ringkas">
        <span>+26% luas tampilan kerja</span>
        <span>Ketebalan sama 7,4 mm</span>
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
  background: #f5f5f7;
  color: #1d1d1f;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 260cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 5cqh 6cqw;
  overflow: clip;
}
.kepala {
  text-align: center;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #0058b0;
  margin-bottom: 0.8cqh;
}
.judul {
  font-size: clamp(17px, 5cqmin, 36px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.arena {
  flex: 1;
  width: 100%;
  display: grid;
  place-items: center;
}
.grup-produk {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 5cqw;
  transform: scale(1);
}
.perangkat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6cqh;
}
.layar-alat {
  border-radius: 3.5cqmin;
  background: linear-gradient(155deg, #27272a, #09090b);
  border: clamp(2px, 0.7cqmin, 5px) solid #c8c8ce;
  box-shadow: 0 2.5cqh 5cqh rgba(0, 0, 0, 0.16);
  display: grid;
  place-items: center;
  position: relative;
}
.layar-alat::before {
  content: "";
  position: absolute;
  top: 6%;
  width: 28%;
  height: 3.5%;
  border-radius: 99cqmin;
  background: #000000;
}
.mini .layar-alat {
  width: clamp(68px, 19cqmin, 126px);
  height: clamp(128px, 36cqmin, 240px);
}
.ultra .layar-alat {
  width: clamp(86px, 24cqmin, 158px);
  height: clamp(162px, 46cqmin, 304px);
  background: linear-gradient(155deg, #1e293b, #0f172a);
  border-color: #94a3b8;
}
.kode {
  color: #f8fafc;
  font-size: clamp(11px, 2.8cqmin, 18px);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.nama-alat {
  font-size: clamp(10px, 2.1cqmin, 14px);
  font-weight: 600;
  color: #424245;
  white-space: nowrap;
}
.selisih {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 2cqh;
  gap: 1cqh;
}
.garis-ukur {
  width: clamp(2px, 0.4cqmin, 3px);
  height: 11cqmin;
  background: #0058b0;
  border-radius: 99cqmin;
}
.label-ukur {
  font-size: clamp(10px, 2.2cqmin, 14px);
  font-weight: 700;
  color: #0058b0;
  background: #e0efff;
  padding: 0.6cqh 1.6cqw;
  border-radius: 99cqmin;
  font-variant-numeric: tabular-nums;
}
.ringkas {
  display: flex;
  gap: 3cqw;
  flex-wrap: wrap;
  justify-content: center;
  font-size: clamp(10px, 2.1cqmin, 14px);
  font-weight: 600;
  color: #424245;
}
@supports (animation-timeline: scroll()) {
  .grup-produk {
    animation: besarProduk 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 86%;
  }
  .selisih {
    animation: munculUkur 1s linear both;
    animation-timeline: --gulir;
    animation-range: 42% 84%;
  }
  .ringkas {
    animation: munculRingkas 1s linear both;
    animation-timeline: --gulir;
    animation-range: 55% 88%;
  }
}
@keyframes besarProduk {
  from { transform: scale(0.72); }
  to { transform: scale(1.04); }
}
@keyframes munculUkur {
  from { opacity: 0; transform: translateY(2cqh); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes munculRingkas {
  from { opacity: 0.2; transform: translateY(1.5cqh); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .grup-produk, .selisih, .ringkas {
    animation: none;
    opacity: 1;
    transform: none;
  }
}`
  },
  {
    nama: "Baterai terisi ikut scroll",
    kategori: "Data & cerita",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Cocok untuk menonjolkan daya tahan atau kecepatan pengisian daya perangkat secara visual yang langsung dipahami.",
    butuh: [
      "Klaim durasi pakai dan 3 tonggak waktu pengisian (misalnya 10 menit, 25 menit, penuh)",
      "Kontras tinggi antara cangkang baterai gelap dan batang isi hijau bercahaya",
      "Cadangan tampilan baterai penuh di browser yang belum mendukung scroll-timeline"
    ],
    prompt: "Buat ilustrasi baterai horizontal berukuran besar yang dayanya terisi dari kiri ke kanan mengikuti scroll di dalam lintasan 250% dan panggung sticky 100%. Pakai latar gelap studio dengan bingkai logam tipis, kutub positif di kanan, dan batang pengisi gradien hijau zamrud bersekat 5 segmen. Animasikan scaleX batang isi dari 0,08 ke 1 secara linear pada rentang scroll 8% sampai 90%, sementara 3 tonggak waktu (20%, 60%, 100%) menyala bertahap di bawahnya. Tidak memakai gambar luar. Di HP, sesuaikan lebar baterai memakai persentase wadah agar tetap proporsional. Pada prefers-reduced-motion atau tanpa animation-timeline, tampilkan baterai terisi penuh dan seluruh tonggak menyala.",
    html: `<div class="layar">
  <div class="jalur">
    <div class="panggung">
      <div class="kepala">
        <span class="label">DAYA TAHAN SEHARIAN</span>
        <h2 class="judul">Pengisian cepat hingga 32 jam pakai</h2>
      </div>
      <div class="baterai-wrap">
        <div class="cangkang">
          <div class="ruang-isi">
            <div class="isi-daya"></div>
            <div class="sekat" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        </div>
        <span class="kutub" aria-hidden="true"></span>
      </div>
      <div class="tonggak">
        <div class="titik-daya d1">
          <strong>20%</strong>
          <span>10 menit isi cepat</span>
        </div>
        <div class="titik-daya d2">
          <strong>60%</strong>
          <span>25 menit siap kerja</span>
        </div>
        <div class="titik-daya d3">
          <strong>100%</strong>
          <span>Penuh 32 jam</span>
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
  background: #090d0b;
  color: #f0fdf4;
  font-family: system-ui, -apple-system, sans-serif;
  scroll-timeline-name: --gulir;
  scroll-timeline-axis: block;
}
.jalur {
  height: 250cqh;
}
.panggung {
  position: sticky;
  top: 0;
  height: 100cqh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5.5cqh;
  padding: 6cqh 6cqw;
  overflow: clip;
}
.kepala {
  text-align: center;
}
.label {
  display: block;
  font-size: clamp(10px, 2cqmin, 12px);
  letter-spacing: 0.16em;
  font-weight: 700;
  color: #4ade80;
  margin-bottom: 1cqh;
}
.judul {
  font-size: clamp(18px, 5.4cqmin, 38px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}
.baterai-wrap {
  display: flex;
  align-items: center;
  width: min(84cqw, 120cqh);
  max-width: 92%;
}
.cangkang {
  flex: 1;
  height: clamp(72px, 24cqh, 150px);
  border-radius: 4cqmin;
  border: clamp(3px, 0.8cqmin, 6px) solid #2f4038;
  background: #121a16;
  padding: clamp(6px, 1.8cqmin, 12px);
  box-shadow: 0 2cqh 6cqh rgba(34, 197, 94, 0.14);
}
.ruang-isi {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 2.2cqmin;
  overflow: clip;
  background: #18231e;
}
.isi-daya {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #16a34a, #22c55e 60%, #86efac);
  transform-origin: left;
  transform: scaleX(1);
}
.sekat {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  pointer-events: none;
}
.sekat span {
  border-right: clamp(2px, 0.6cqmin, 5px) solid #121a16;
}
.kutub {
  width: clamp(8px, 2.2cqw, 16px);
  height: clamp(28px, 9cqh, 56px);
  background: #2f4038;
  border-radius: 0 1.4cqmin 1.4cqmin 0;
  margin-left: clamp(3px, 0.6cqw, 6px);
}
.tonggak {
  width: min(84cqw, 120cqh);
  max-width: 92%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5cqw;
}
.titik-daya {
  background: #121a16;
  border: clamp(1px, 0.2cqmin, 2px) solid #21312a;
  border-radius: 2.2cqmin;
  padding: 2.2cqh 2.4cqw;
  display: flex;
  flex-direction: column;
  gap: 0.5cqh;
}
.titik-daya strong {
  font-size: clamp(15px, 3.8cqmin, 26px);
  color: #4ade80;
  font-variant-numeric: tabular-nums;
}
.titik-daya span {
  font-size: clamp(10px, 2cqmin, 13px);
  color: #bbf7d0;
}
@supports (animation-timeline: scroll()) {
  .isi-daya {
    animation: isiBaterai 1s linear both;
    animation-timeline: --gulir;
    animation-range: 8% 90%;
  }
  .titik-daya {
    animation: nyalaDaya 1s linear both;
    animation-timeline: --gulir;
  }
  .d1 { animation-range: 12% 28%; }
  .d2 { animation-range: 46% 64%; }
  .d3 { animation-range: 80% 94%; }
}
@keyframes isiBaterai {
  from { transform: scaleX(0.08); filter: hue-rotate(-90deg); }
  25% { filter: hue-rotate(-30deg); }
  to { transform: scaleX(1); filter: hue-rotate(0deg); }
}
@keyframes nyalaDaya {
  from { opacity: 0.32; transform: translateY(1.2cqh); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .isi-daya, .titik-daya {
    animation: none;
    opacity: 1;
    transform: none;
    filter: none;
  }
}`
  }
);
