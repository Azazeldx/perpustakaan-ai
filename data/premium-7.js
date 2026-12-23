PREMIUM.push(
  {
    nama: "Navbar Ikuti Arah",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pakai pada katalog panjang agar navigasi siap saat pembaca kembali ke atas.",
    butuh: ["3 tujuan navigasi dengan label maksimal 12 karakter", "Foto lanskap rasio 16:9 minimal 1600px untuk tiap koleksi", "Area sentuh navigasi minimal 44px pada layar HP"],
    prompt: "Buat katalog perjalanan dengan navbar lengket, tiga tujuan, judul besar, dan tiga bidang lanskap beresolusi minimal 1600px. Pantau arah gulir pada kontainer pasif dan abaikan gerakan kurang dari 8 piksel. Setelah posisi melewati 60 piksel, geser navbar ke atas sejauh tinggi sendiri saat turun dan munculkan saat naik dalam 320 milidetik dengan easing cubic-bezier(.22,1,.36,1). Kembalikan navbar ketika mencapai puncak atau mendapat fokus keyboard. Di HP pertahankan dua tautan utama. Saat prefers-reduced-motion, ganti posisi seketika. Jika animation-timeline tidak didukung, pertahankan listener lokal dan tampilkan semua isi sejak awal.",
    html: `
<div class="layar">
  <nav class="palang" aria-label="Jelajah koleksi">
    <a href="#awal-arah">Lintang</a>
    <a href="#lereng-arah">Lereng</a>
    <a href="#pesisir-arah">Pesisir</a>
  </nav>
  <section class="bidang pagi" id="awal-arah">
    <div class="salin"><p>Koleksi perjalanan</p><h2>Garis<br>cakrawala</h2></div>
  </section>
  <section class="bidang tanah" id="lereng-arah">
    <div class="salin"><p>Dataran tinggi</p><h2>Di atas<br>kabut</h2></div>
  </section>
  <section class="bidang laut" id="pesisir-arah">
    <div class="salin"><p>Pesisir selatan</p><h2>Menjelang<br>pasang</h2></div>
  </section>
</div>`,
    css: `
  .layar { position: relative; height: 100%; overflow-y: auto; overflow-x: hidden; background: #1b302d; color: #fff9eb; font: 500 clamp(2.5cqmin, 2cqw, 4cqmin) system-ui; }
  .palang { position: sticky; top: 0; z-index: 2; box-sizing: border-box; height: 14cqh; margin-bottom: -14cqh; padding: 0 6cqw; display: flex; align-items: center; gap: 5cqw; background: #fff7e5; transition: translate 320ms cubic-bezier(.22,1,.36,1); }
  .palang a { color: #20332d; }
  .palang a:first-child { margin-inline-end: auto; font-weight: 800; text-decoration: none; }
  .palang.surut:not(:focus-within) { translate: 0 -105%; }
  .bidang { position: relative; isolation: isolate; overflow: clip; box-sizing: border-box; height: 100cqh; display: grid; align-items: end; padding: 10cqh 8cqw; }
  .bidang::before, .bidang::after { content: ""; position: absolute; z-index: -1; inset: 17% 0 0; }
  .bidang::before { background: var(--jauh); clip-path: polygon(0 56%, 17% 32%, 33% 43%, 54% 8%, 72% 34%, 86% 17%, 100% 44%, 100% 100%, 0 100%); }
  .bidang::after { background: linear-gradient(165deg, var(--dekat), #101c1a 83%); clip-path: polygon(0 49%, 21% 57%, 46% 30%, 65% 50%, 82% 42%, 100% 55%, 100% 100%, 0 100%); }
  .pagi { background: radial-gradient(circle at 76% 34%, #ffe4a9 0 8cqmin, transparent 8.2cqmin), linear-gradient(#52776d, #d6a27d); --jauh: #658778; --dekat: #304b3c; }
  .tanah { background: linear-gradient(#72898c, #e1c0a0); --jauh: #828c82; --dekat: #554a3c; }
  .laut { background: radial-gradient(ellipse at 70% 43%, #ffceb4, #526475 60%); --jauh: #4d7076; --dekat: #224d57; }
  .salin p { margin: 0 0 2cqh; }
  .salin h2 { margin: 0; font-size: clamp(10cqmin, 11cqw, 19cqmin); line-height: .86; letter-spacing: -.075em; }
  @media (prefers-reduced-motion: reduce) { .palang { transition: none; } }
`,
    js: `
  const layar = akar.querySelector(".layar");
  const palang = akar.querySelector(".palang");
  let patokan = layar.scrollTop;
  layar.addEventListener("scroll", () => {
    const posisi = Math.max(0, layar.scrollTop);
    const selisih = posisi - patokan;
    if (posisi > 60 && Math.abs(selisih) < 8) return;
    palang.classList.toggle("surut", posisi > 60 && selisih > 0);
    patokan = posisi;
  }, { passive: true });
  palang.addEventListener("focusin", () => palang.classList.remove("surut"));
  palang.addEventListener("click", (event) => {
    const tautan = event.target.closest("a");
    if (!tautan) return;
    event.preventDefault();
    layar.scrollTop = akar.querySelector(tautan.hash).offsetTop;
  });
`
  },
  {
    nama: "Pil Kabar",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk memberi kabar singkat tentang proses yang baru selesai.",
    butuh: ["Ikon status SVG 24 × 24 dengan goresan 2px", "Judul maksimal 24 karakter dan keterangan maksimal 42 karakter", "Ruang kosong minimal 320 × 100px untuk panel terbuka"],
    prompt: "Buat pil status di tengah atas halaman dengan indikator kecil dan judul produk tipografis di bawahnya. Jadikan pil sakelar yang dapat dibuka dengan sentuhan dan tombol spasi. Lebarkan permukaan dari 120 ke 320 piksel dengan transform scaleX selama 440 milidetik, easing cubic-bezier(.22,1,.36,1). Setelah 100 milidetik, munculkan rincian dengan opacity dan pergeseran 8 piksel. Pakai ikon SVG 24 piksel dan dua baris teks pendek. Di HP batasi panel ke 88 persen lebar. Untuk prefers-reduced-motion, tampilkan perubahan seketika. Jika animation-timeline tidak didukung, jalankan transisi CSS yang sama tanpa keterkaitan dengan scroll.",
    html: `
<div class="layar">
  <div class="kabar">
    <input class="tombol" id="pil-kabar" type="checkbox" aria-label="Buka atau tutup kabar ekspor">
    <label class="pil" for="pil-kabar">
      <span class="isi ringkas"><span class="titik"></span> Status ekspor</span>
      <span class="isi rincian"><strong>Ekspor selesai</strong><small>Berkas siap diunduh</small></span>
    </label>
  </div>
  <div class="judul"><p>Studio digital</p><h2>Ruang<br>untuk ide.</h2></div>
</div>`,
    css: `
  .layar { height: 100%; overflow: clip; position: relative; display: grid; align-items: center; background: radial-gradient(ellipse at 80% 110%, #b4c9fd, transparent 63%), #f0f2ff; color: #17264c; font-family: system-ui; }
  .judul { padding: 17cqh 8cqw 0; }
  .judul p { margin: 0 0 3cqh; font-size: 4cqmin; }
  .judul h2 { margin: 0; font-size: clamp(12cqmin, 14cqw, 22cqmin); line-height: .87; letter-spacing: -.085em; }
  .kabar { position: absolute; z-index: 1; inset: 5cqh 0 auto; display: grid; justify-items: center; }
  .tombol { position: absolute; opacity: 0; }
  .pil { position: relative; isolation: isolate; display: grid; place-items: center; width: min(85cqw, 77cqmin); height: 19cqh; cursor: pointer; color: #f8faff; font-size: 3.5cqmin; }
  .pil::before { content: ""; position: absolute; z-index: -1; inset: 0; border-radius: 7cqmin; background: #19274c; scale: .46 .68; transition: scale 440ms cubic-bezier(.22,1,.36,1); }
  .tombol:focus-visible + .pil::before { outline: .7cqmin solid #3357bd; outline-offset: .8cqmin; }
  .isi { grid-area: 1 / 1; transition: opacity 160ms, translate 260ms cubic-bezier(.22,1,.36,1); }
  .ringkas { display: flex; align-items: center; gap: 1.5cqmin; }
  .titik { width: 1.6cqmin; aspect-ratio: 1; border-radius: 50%; background: #a7f5c1; }
  .rincian { display: grid; text-align: center; gap: 1cqh; opacity: 0; visibility: hidden; translate: 0 2cqh; }
  .tombol:checked + .pil::before { scale: 1; }
  .tombol:checked + .pil .ringkas { opacity: 0; visibility: hidden; translate: 0 -2cqh; }
  .tombol:checked + .pil .rincian { opacity: 1; visibility: visible; translate: 0; transition-delay: 100ms; }
  @media (prefers-reduced-motion: reduce) { .layar *, .pil::before { transition: none !important; } }
`
  },
  {
    nama: "Mega Menu Lentur",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai saat kelompok navigasi memiliki jumlah tujuan dan isi yang berbeda.",
    butuh: ["2 kelompok navigasi dan satu pilihan tutup", "2–3 tautan per kelompok dengan label maksimal 18 karakter", "Satu ilustrasi abstrak persegi minimal 600px per kelompok jika dibutuhkan"],
    prompt: "Buat mega menu bernuansa krem dengan dua kelompok, daftar tautan pendek, dan ilustrasi abstrak di sisi kanan. Saat kelompok berubah, sesuaikan lebar dan tinggi permukaan lewat scaleX dan scaleY selama 380 milidetik dengan easing cubic-bezier(.22,1,.36,1). Jaga teks pada ukuran aslinya dan munculkan dalam 200 milidetik dari pergeseran 8 piksel. Sediakan pilihan Tutup yang dapat dijangkau keyboard. Di HP gunakan satu kolom tautan dan sembunyikan ilustrasi. Jika prefers-reduced-motion aktif, perbarui permukaan seketika. Jika animation-timeline tidak tersedia, gunakan transisi yang dipicu pilihan pengguna karena menu berdiri sendiri.",
    html: `
<div class="layar">
  <fieldset class="menu">
    <legend class="bisu">Jelajahi ruang</legend>
    <input class="bisu" id="ruang-mega" name="kelompok" type="radio" checked><label for="ruang-mega">Ruang</label>
    <input class="bisu" id="bahan-mega" name="kelompok" type="radio"><label for="bahan-mega">Bahan</label>
    <input class="bisu" id="tutup-mega" name="kelompok" type="radio"><label for="tutup-mega">Tutup</label>
    <div class="panel">
      <div class="isi ruang"><strong>Ruang pilihan</strong><button type="button">Ruang kerja</button><button type="button">Ruang santai</button></div>
      <div class="isi bahan"><strong>Jelajahi bahan</strong><button type="button">Kayu terang</button><button type="button">Batu alam</button><button type="button">Tenun halus</button></div>
      <div class="motif" aria-hidden="true"></div>
    </div>
  </fieldset>
  <div class="judul"><h2 tabindex="-1">Ruang<br>sehari-hari.</h2></div>
</div>`,
    css: `
  .layar { height: 100%; overflow: clip; background: #f4e7d5; color: #39261c; font: 500 4cqmin system-ui; position: relative; }
  .menu { position: absolute; z-index: 1; inset: 4cqh 6cqw auto; border: 0; margin: 0; padding: 0; min-inline-size: 0; display: flex; gap: 2cqw; }
  .bisu { position: absolute; width: 1%; height: 1%; opacity: 0; }
  .menu label { padding: 2cqh 3cqw; border-radius: 6cqmin; cursor: pointer; }
  .menu input:checked + label { background: #41281c; color: #fff3e3; }
  .menu input:focus-visible + label { outline: .6cqmin solid #833922; }
  .panel { position: absolute; isolation: isolate; inset: 11cqh auto auto 0; width: 88cqw; height: 57cqh; }
  .panel::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #472b21; border-radius: 5cqmin; transform-origin: top left; scale: .78 .77; transition: scale 380ms cubic-bezier(.22,1,.36,1); }
  .isi { position: absolute; inset: 5cqh auto auto 6cqw; display: grid; gap: 2cqh; color: #fff4e7; opacity: 0; visibility: hidden; translate: 0 2cqh; transition: opacity 200ms, translate 220ms; }
  .isi strong { font-size: 6cqmin; letter-spacing: -.04em; }
  .isi button { width: fit-content; border: 0; padding: 0; color: inherit; background: transparent; font: inherit; text-decoration: underline; cursor: pointer; }
  .motif { position: absolute; inset: 5cqh auto auto 52cqw; width: 12cqw; height: 31cqh; border-radius: 50% 50% 12% 12%; background: repeating-linear-gradient(112deg, #bc7954 0 1cqmin, #edc69e 1cqmin 3cqmin); transition: translate 380ms cubic-bezier(.22,1,.36,1), opacity 220ms, scale 380ms; }
  #ruang-mega:checked ~ .panel .ruang, #bahan-mega:checked ~ .panel .bahan { opacity: 1; visibility: visible; translate: 0; }
  #bahan-mega:checked ~ .panel::before { scale: 1; }
  #bahan-mega:checked ~ .panel .motif { translate: 12cqw 3cqh; scale: 1.25; }
  #tutup-mega:checked ~ .panel { pointer-events: none; }
  #tutup-mega:checked ~ .panel::before { scale: .25 0; }
  #tutup-mega:checked ~ .panel .motif { opacity: 0; }
  .judul { position: absolute; inset: auto 7cqw 7cqh; }
  .judul h2 { margin: 0; font-size: clamp(10cqmin, 13cqw, 20cqmin); line-height: .88; letter-spacing: -.08em; }
  .menu:has(input:not(#tutup-mega):checked) + .judul { visibility: hidden; }
  @container (aspect-ratio < 6 / 5) { .motif { display: none; } }
  @media (prefers-reduced-motion: reduce) { .panel::before, .panel * { transition: none; } }
`,
    js: `
  const panel = akar.querySelector(".panel");
  const tutup = akar.querySelector("#tutup-mega");
  const judul = akar.querySelector(".judul h2");
  panel.addEventListener("click", (event) => {
    const pilihan = event.target.closest("button");
    if (!pilihan) return;
    judul.textContent = pilihan.textContent;
    tutup.checked = true;
    judul.focus();
  });
`
  },
  {
    nama: "Menu Judul Beruntun",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai pada situs portofolio dengan sedikit tujuan utama dan identitas tipografis yang kuat.",
    butuh: ["Tiga tujuan utama dengan label maksimal 14 karakter", "Font sistem dengan bobot tebal dan tinggi baris sekitar 1", "Ruang untuk kontrol menu di luar area tautan"],
    prompt: "Buat menu layar penuh dengan permukaan hijau gelap, tiga tautan besar, dan kontrol buka tutup di sudut atas. Buka permukaan dari atas memakai clip-path selama 480 milidetik dengan easing cubic-bezier(.22,1,.36,1). Geser tiap judul 24 piksel sambil menaikkan opacity selama 320 milidetik, dengan selang 65 milidetik antartautan. Gunakan font sistem tebal dan label pendek. Di HP susun tautan satu kolom dengan jarak sentuh lega. Sediakan fokus keyboard yang terlihat. Saat prefers-reduced-motion, tampilkan seluruh menu seketika. Jika animation-timeline tidak tersedia, jalankan transisi CSS berdasarkan keadaan kontrol.",
    html: `
<div class="layar">
  <div class="muka"><p>Arsip visual</p><h2 tabindex="-1">Bentuk<br>yang hidup.</h2></div>
  <input class="tombol" id="layar-menu" type="checkbox" aria-label="Buka atau tutup menu layar penuh">
  <label class="label" for="layar-menu"><span class="buka">Buka menu</span><span class="tutup">Tutup menu</span></label>
  <nav class="panel" aria-label="Menu utama">
    <button type="button">Karya</button>
    <button type="button">Catatan</button>
    <button type="button">Kontak</button>
  </nav>
</div>`,
    css: `
  .layar { height: 100%; position: relative; isolation: isolate; overflow: clip; background: #dcebbd; color: #213226; font-family: system-ui; }
  .muka { position: absolute; inset: auto 8cqw 11cqh; }
  .muka p { margin: 0 0 3cqh; font-size: 4cqmin; }
  .muka h2 { margin: 0; font-size: clamp(11cqmin, 14cqw, 22cqmin); line-height: .86; letter-spacing: -.08em; }
  .tombol { position: absolute; opacity: 0; }
  .label { position: absolute; z-index: 2; inset: 5cqh 7cqw auto auto; padding: 2cqh 4cqmin; border-radius: 8cqmin; background: #253c2d; color: #f4ffda; font-size: 4cqmin; cursor: pointer; }
  .tombol:focus-visible + .label { outline: .7cqmin solid #699b43; outline-offset: .8cqmin; }
  .tutup, .tombol:checked + .label .buka { display: none; }
  .tombol:checked + .label .tutup { display: inline; }
  .panel { position: absolute; inset: 0; padding: 19cqh 8cqw 9cqh; display: flex; flex-direction: column; justify-content: center; gap: 2cqh; background: radial-gradient(ellipse at 100% 100%, #456748, transparent 66%), #15291f; visibility: hidden; clip-path: inset(0 0 100% 0); transition: clip-path 480ms cubic-bezier(.22,1,.36,1), visibility 480ms; }
  .panel button { width: fit-content; border: 0; padding: 0; background: transparent; color: #f4ffda; font: inherit; font-size: clamp(10cqmin, 12cqw, 18cqmin); font-weight: 750; line-height: .97; letter-spacing: -.07em; text-decoration: underline; text-decoration-thickness: .05em; text-underline-offset: .12em; cursor: pointer; visibility: hidden; opacity: 0; translate: 0 5cqh; transition: opacity 250ms, translate 320ms cubic-bezier(.22,1,.36,1); }
  .tombol:checked ~ .panel { visibility: visible; clip-path: inset(0); }
  .tombol:checked ~ .panel button { visibility: visible; opacity: 1; translate: 0; transition-delay: 80ms; }
  .tombol:checked ~ .panel button:nth-child(2) { transition-delay: 145ms; }
  .tombol:checked ~ .panel button:nth-child(3) { transition-delay: 210ms; }
  @media (prefers-reduced-motion: reduce) { .panel, .panel button { transition: none !important; } }
`,
    js: `
  const panel = akar.querySelector(".panel");
  const tombol = akar.querySelector(".tombol");
  const judul = akar.querySelector(".muka h2");
  panel.addEventListener("click", (event) => {
    const pilihan = event.target.closest("button");
    if (!pilihan) return;
    judul.textContent = pilihan.textContent;
    tombol.checked = false;
    judul.focus();
  });
`
  },
  {
    nama: "Penanda Bab Meluncur",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pakai untuk menunjukkan posisi pembaca dalam panduan dengan beberapa bab berurutan.",
    butuh: ["3 bab sepanjang satu panggung dengan titik awal yang jelas", "3 label pendek dengan lebar kolom sama", "Dukungan scroll-timeline bernama untuk indikator otomatis"],
    prompt: "Buat panduan tiga bab setinggi masing-masing satu panggung, dengan navigasi lengket di atasnya. Pakai tiga kolom sama lebar dan garis yang meluncur satu kolom pada progres scroll 22–28 persen, lalu satu kolom lagi pada 72–78 persen dengan interpolasi linear. Hubungkan setiap label ke awal bab dan beri tiap bab ilustrasi geometri dengan warna khas. Di HP pertahankan label satu kata dan area sentuh selebar kolom. Jika prefers-reduced-motion aktif, pindahkan garis dengan langkah diskret. Jika animation-timeline tidak didukung, sembunyikan garis otomatis dan pertahankan tautan beserta judul bab.",
    html: `
<div class="layar">
  <nav class="bab" aria-label="Bab panduan">
    <a href="#garis-bab">Garis</a><a href="#bidang-bab">Bidang</a><a href="#ruang-bab">Ruang</a>
    <span class="tanda" aria-hidden="true"></span>
  </nav>
  <section class="bagian garis" id="garis-bab"><p>Dasar komposisi</p><h2>Garis</h2></section>
  <section class="bagian bidang" id="bidang-bab"><p>Dasar komposisi</p><h2>Bidang</h2></section>
  <section class="bagian ruang" id="ruang-bab"><p>Dasar komposisi</p><h2>Ruang</h2></section>
</div>`,
    css: `
  .layar { position: relative; height: 100%; overflow-y: auto; overflow-x: hidden; background: #fbe9df; color: #38211e; font-family: system-ui; }
  .bab { z-index: 1; position: sticky; top: 0; margin-bottom: -13cqh; height: 13cqh; display: grid; grid-template-columns: repeat(3, 1fr); background: #fff3ea; }
  .bab a { display: grid; place-items: center; color: #38211e; font-size: 4cqmin; font-weight: 700; }
  .tanda { display: none; position: absolute; bottom: 0; left: 0; width: calc(100% / 3); height: 1cqh; background: #a53d26; }
  .bagian { height: 100cqh; box-sizing: border-box; padding: 0 8cqw 11cqh; position: relative; display: flex; flex-direction: column; justify-content: end; isolation: isolate; overflow: clip; }
  .bagian::before { content: ""; position: absolute; z-index: -1; inset: 20% 7% auto auto; width: 51cqmin; aspect-ratio: 1; background: var(--motif); border-radius: var(--sudut); rotate: -14deg; }
  .garis { background: #fbe9df; --motif: repeating-linear-gradient(127deg, #a6412f 0 1cqmin, transparent 1cqmin 4cqmin); --sudut: 50%; }
  .bidang { background: #f1cfad; --motif: linear-gradient(135deg, #d68151, #87331f); --sudut: 28% 0; }
  .ruang { background: #eed6c6; --motif: radial-gradient(circle at 30% 25%, #f8c9a4, #b15037 46%, #713328 75%); --sudut: 50%; }
  .bagian p { margin: 0 0 2cqh; font-size: 4cqmin; }
  .bagian h2 { margin: 0; font-size: clamp(12cqmin, 15cqw, 25cqmin); line-height: .9; letter-spacing: -.08em; }
  @keyframes luncur { 0%, 22% { translate: 0; } 28%, 72% { translate: 100%; } 78%, 100% { translate: 200%; } }
  @keyframes pindah { 0% { translate: 0; } 25% { translate: 100%; } 75%, 100% { translate: 200%; } }
  @supports (animation-timeline: scroll()) {
    .layar { scroll-timeline-name: --bab; }
    .tanda { display: block; animation: luncur 1ms linear both; animation-timeline: --bab; }
    @media (prefers-reduced-motion: reduce) {
      .tanda { animation-name: pindah; animation-timing-function: step-end; }
    }
  }
`,
    js: `
  const layar = akar.querySelector(".layar");
  akar.querySelector(".bab").addEventListener("click", (event) => {
    const tautan = event.target.closest("a");
    if (!tautan) return;
    event.preventDefault();
    layar.scrollTop = akar.querySelector(tautan.hash).offsetTop;
  });
`
  },
  {
    nama: "Garis Progres Baca",
    kategori: "Navigasi",
    tingkat: "Mudah",
    gulung: true,
    catatan: "Pakai pada artikel panjang agar pembaca dapat memperkirakan sisa bacaan.",
    butuh: ["Naskah sekitar 600–1200 kata yang dibagi menjadi beberapa subjudul", "Warna progres dengan kontras minimal 4.5:1 terhadap rel", "Dukungan CSS scroll-driven animations untuk indikator otomatis"],
    prompt: "Buat artikel editorial dengan judul besar, tiga bagian, dan garis progres tiga piksel di tepi bawah palang lengket. Isi garis memakai scaleX dari 0 sampai 1 sepanjang rentang scroll 0–100 persen dengan easing linear dan titik asal di kiri. Siapkan naskah sekitar 600 kata, satu ilustrasi abstrak, dan subjudul yang mudah dipindai. Di HP pertahankan satu kolom dan pendekkan judul palang. Saat prefers-reduced-motion, tampilkan posisi dalam sepuluh langkah. Jika animation-timeline tidak didukung, sembunyikan rel dan biarkan artikel terbaca utuh.",
    html: `
<div class="layar" tabindex="0" role="region" aria-label="Jurnal bunyi">
  <header class="palang">Jurnal bunyi<span aria-hidden="true"></span></header>
  <article class="isi">
    <section class="bab muka"><p>Esai pendengaran</p><h2>Di sela<br>hening.</h2><div class="gelombang" aria-hidden="true"></div></section>
    <section class="bab"><h3>Dengarkan ruang</h3><p>Di antara dua nada, ruang ikut berbunyi. Dinding memantulkan frekuensi yang berbeda, sedangkan kain dan kayu menyerap sebagian gema. Pindah beberapa langkah dan bunyinya pun berubah.</p></section>
    <section class="bab"><h3>Sisakan jeda</h3><p>Setelah nada terakhir reda, tunggu sebentar sebelum beranjak. Bunyi yang tadinya tenggelam mulai terdengar, dari gesekan kursi hingga napas orang di sebelah.</p></section>
  </article>
</div>`,
    css: `
  .layar { height: 100%; overflow-y: auto; overflow-x: hidden; background: #f0eee5; color: #242422; font-family: system-ui; }
  .palang { position: sticky; z-index: 1; top: 0; box-sizing: border-box; height: 12cqh; padding: 0 8cqw; display: flex; align-items: center; background: #f0eee5; font-size: 4cqmin; font-weight: 800; }
  .palang span { display: none; position: absolute; inset: auto 0 0; height: 1.2cqh; background: #c8bca2; }
  .palang span::before { content: ""; display: block; height: 100%; background: #52402a; transform-origin: left; scale: 0 1; }
  .bab { box-sizing: border-box; min-height: 78cqh; padding: 12cqh 8cqw 8cqh; }
  .muka { position: relative; isolation: isolate; overflow: clip; min-height: 88cqh; }
  .bab p { max-width: min(83cqw, 105cqmin); font-size: clamp(4cqmin, 4cqw, 6cqmin); line-height: 1.45; margin: 0; }
  .bab h2, .bab h3 { margin: 0 0 3cqh; letter-spacing: -.07em; line-height: .9; }
  .bab h2 { margin-top: 4cqh; font-size: clamp(12cqmin, 13cqw, 22cqmin); }
  .bab h3 { font-size: clamp(9cqmin, 10cqw, 16cqmin); }
  .bab:last-child { background: #dfd8c5; }
  .gelombang { position: absolute; z-index: -1; inset: 8cqh 4cqw auto auto; width: 65cqmin; aspect-ratio: 1; border-radius: 50%; rotate: -22deg; background: repeating-radial-gradient(ellipse at 52% 64%, transparent 0 2cqmin, #aa9571 2.1cqmin 2.5cqmin); opacity: .45; }
  @keyframes baca { to { scale: 1 1; } }
  @supports (animation-timeline: scroll()) {
    .layar { scroll-timeline-name: --baca; }
    .palang span { display: block; }
    .palang span::before { animation: baca 1ms linear both; animation-timeline: --baca; }
    @media (prefers-reduced-motion: reduce) { .palang span::before { animation-timing-function: steps(10, end); } }
  }
`
  },
  {
    nama: "Dock Ikon Responsif",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk memberi akses cepat ke beberapa alat dengan ikon yang mudah dibedakan.",
    butuh: ["5 ikon SVG 24 × 24 dengan bahasa bentuk seragam", "Area sentuh minimal 44px per ikon dan label maksimal satu kata", "Pointer Events untuk pembesaran pada perangkat berkursor"],
    prompt: "Buat dock lima tombol dengan ikon SVG 24 piksel, dasar gelap, dan nama alat yang muncul saat dipilih. Pada pointermove, hitung jarak horizontal dari pusat tiap tombol. Dalam radius 110 piksel, besarkan ikon hingga 1,48 kali dan angkat maksimal 14 piksel. Gunakan easing cubic-bezier(.22,1,.36,1) selama 160 milidetik dan kembalikan saat pointer keluar. Di HP gunakan sentuhan untuk memilih alat; fokus keyboard menonjolkan tombol aktif. Saat prefers-reduced-motion, pertahankan ukuran dasar. Jika animation-timeline tidak didukung, biarkan interaksi berjalan lewat Pointer Events dan transisi biasa.",
    html: `
<div class="layar">
  <div class="judul"><p>Meja kerja</p><h2>Susun ide.</h2><output class="status">Alat aktif: Sketsa</output></div>
  <div class="dok" role="group" aria-label="Alat meja kerja">
    <button type="button" aria-label="Sketsa" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 5-1 11-11-4-4L5 15z M13 7l4 4"/></svg></button>
    <button type="button" aria-label="Warna" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z"/></svg></button>
    <button type="button" aria-label="Bentuk" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8"/></svg></button>
    <button type="button" aria-label="Lapisan" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5"/></svg></button>
    <button type="button" aria-label="Arsip" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v12H4z M3 4h18v4H3z M9 12h6"/></svg></button>
  </div>
</div>`,
    css: `
  .layar { height: 100%; overflow: clip; position: relative; background: radial-gradient(ellipse at 50% 110%, #247d83, transparent 72%), #112a39; color: #eaffff; font-family: system-ui; }
  .judul { position: absolute; inset: 15cqh 8cqw auto; }
  .judul p, .status { font-size: 4cqmin; margin: 0; }
  .judul h2 { margin: 3cqh 0 4cqh; font-size: clamp(11cqmin, 15cqw, 22cqmin); line-height: .88; letter-spacing: -.08em; }
  .dok { position: absolute; inset: auto 0 8cqh; margin-inline: auto; width: fit-content; display: flex; gap: 2cqmin; padding: 2cqmin; border-radius: 6cqmin; background: #0c202b; }
  .dok button { display: grid; place-items: center; width: 14cqmin; aspect-ratio: 1; padding: 0; border: 0; border-radius: 4cqmin; background: #213e50; color: #e8ffff; cursor: pointer; }
  .dok button[aria-pressed="true"] { background: #95ece3; color: #102e38; }
  .dok button:focus-visible { outline: .7cqmin solid #fff; outline-offset: .5cqmin; }
  .dok svg { width: 53%; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; pointer-events: none; scale: var(--besar, 1); translate: 0 var(--angkat, 0%); transition: scale 160ms cubic-bezier(.22,1,.36,1), translate 160ms cubic-bezier(.22,1,.36,1); }
  .dok button:hover svg, .dok button:focus-visible svg { scale: var(--besar, 1.3); }
  @media (prefers-reduced-motion: reduce) { .dok button svg, .dok button:hover svg, .dok button:focus-visible svg { scale: 1; translate: 0; transition: none; } }
`,
    js: `
  const dok = akar.querySelector(".dok");
  const status = akar.querySelector(".status");
  const tombol = [...dok.children];
  let aktif = akar.querySelector(".dok [aria-pressed=true]");
  dok.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const kotak = tombol.map((item) => item.getBoundingClientRect());
    tombol.forEach((item, indeks) => {
      const { left, width } = kotak[indeks];
      const bobot = Math.max(0, 1 - Math.abs(event.clientX - left - width / 2) / (width * 2));
      item.style.setProperty("--besar", 1 + bobot * .48);
      item.style.setProperty("--angkat", -bobot * 45 + "%");
    });
  });
  dok.addEventListener("pointerleave", () => {
    tombol.forEach((item) => {
      item.style.removeProperty("--besar");
      item.style.removeProperty("--angkat");
    });
  });
  dok.addEventListener("click", (event) => {
    const dipilih = event.target.closest("button");
    if (!dipilih) return;
    aktif.setAttribute("aria-pressed", "false");
    dipilih.setAttribute("aria-pressed", "true");
    status.textContent = "Alat aktif: " + dipilih.getAttribute("aria-label");
    aktif = dipilih;
  });
`
  },
  {
    nama: "Tab Geser Searah",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: false,
    catatan: "Pakai untuk membandingkan beberapa tampilan yang punya urutan alami.",
    butuh: ["3 panel dengan struktur dan tinggi yang setara", "3 label tab maksimal 10 karakter", "3 ilustrasi dengan ruang kosong di sekeliling objek utama"],
    prompt: "Buat tiga tab untuk varian dengan label singkat, ilustrasi senada, dan konten dalam satu lajur horizontal. Pindahkan lajur satu lebar panel per langkah selama 450 milidetik memakai cubic-bezier(.65,0,.25,1). Ketika pindah ke kanan, panel baru masuk dari kanan; ketika kembali, panel masuk dari kiri. Sediakan tombol tab yang bisa dipilih dengan keyboard dan beri penanda pada pilihan. Di HP pertahankan panel selebar kontainer dengan komposisi satu kolom. Jika prefers-reduced-motion aktif, lompat langsung ke posisi tujuan. Jika animation-timeline tidak tersedia, gunakan transisi transform biasa yang dipicu pilihan tab.",
    html: `
<div class="layar">
  <fieldset class="tab">
    <legend class="bisu">Waktu pencahayaan</legend>
    <input class="bisu" id="fajar-tab" name="waktu" type="radio" checked><label for="fajar-tab">Fajar</label>
    <input class="bisu" id="siang-tab" name="waktu" type="radio"><label for="siang-tab">Siang</label>
    <input class="bisu" id="senja-tab" name="waktu" type="radio"><label for="senja-tab">Senja</label>
    <div class="jendela">
      <div class="jalur">
        <section class="panel fajar"><div class="cakra" aria-hidden="true"></div><h2>Terang<br>pertama.</h2></section>
        <section class="panel siang"><div class="cakra" aria-hidden="true"></div><h2>Cahaya<br>penuh.</h2></section>
        <section class="panel senja"><div class="cakra" aria-hidden="true"></div><h2>Bias<br>terakhir.</h2></section>
      </div>
    </div>
  </fieldset>
</div>`,
    css: `
  .layar { height: 100%; overflow: clip; background: #f5e4e8; color: #4a2434; font-family: system-ui; }
  .tab { position: relative; box-sizing: border-box; height: 100%; min-inline-size: 0; border: 0; margin: 0; padding: 4cqh 6cqw 0; display: flex; align-items: start; justify-content: center; gap: 2cqw; }
  .bisu { position: absolute; width: 1%; height: 1%; opacity: 0; }
  .tab label { z-index: 1; padding: 2cqh 5cqmin; border-radius: 8cqmin; font-size: 4cqmin; cursor: pointer; }
  .tab input:checked + label { background: #552a3c; color: #fff5f7; }
  .tab input:focus-visible + label { outline: .7cqmin solid #894c62; }
  .jendela { position: absolute; inset: 18cqh 5cqw 6cqh; overflow: clip; border-radius: 5cqmin; }
  .jalur { display: flex; height: 100%; transition: translate 450ms cubic-bezier(.65,0,.25,1); }
  .panel { position: relative; isolation: isolate; box-sizing: border-box; flex: 0 0 100%; display: grid; align-items: end; padding: 8cqh 7cqw; background: var(--latar); color: var(--tinta); }
  .panel h2 { margin: 0; font-size: clamp(10cqmin, 12cqw, 18cqmin); line-height: .86; letter-spacing: -.08em; }
  .cakra { position: absolute; z-index: -1; inset: 8cqh 8cqw auto auto; width: 42cqmin; aspect-ratio: 1; border-radius: 50%; background: var(--cahaya); }
  .fajar { --latar: #f4c9b4; --tinta: #402135; --cahaya: linear-gradient(150deg, #fff2df, #d27678); }
  .siang { --latar: #f9e3a7; --tinta: #382d1e; --cahaya: radial-gradient(circle at 31% 26%, #fff7df, #d1942f); }
  .senja { --latar: #442a51; --tinta: #fff4f4; --cahaya: linear-gradient(150deg, #fdc892, #ab4a6e 70%, #68486f); }
  #siang-tab:checked ~ .jendela .jalur { translate: -100%; }
  #senja-tab:checked ~ .jendela .jalur { translate: -200%; }
  #fajar-tab:not(:checked) ~ .jendela .fajar h2, #siang-tab:not(:checked) ~ .jendela .siang h2, #senja-tab:not(:checked) ~ .jendela .senja h2 { visibility: hidden; transition: visibility 450ms step-end; }
  @media (prefers-reduced-motion: reduce) { .jalur, .panel h2 { transition: none !important; } }
`
  },
  {
    nama: "Sapuan Antarhalaman",
    kategori: "Navigasi",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Pakai pada perpindahan antartampilan ketika kedua halaman punya palet yang berbeda.",
    butuh: ["Dua tampilan dengan judul maksimal dua baris", "Satu warna solid untuk menutup seluruh panggung saat pergantian", "Web Animations API untuk sapuan yang dapat diulang pada navigasi lokal"],
    prompt: "Buat dua tampilan satu panggung dengan judul editorial dan ilustrasi lingkaran berlapis. Saat tombol navigasi dipilih, sapu permukaan warna dari kiri hingga menutup panggung dalam 280 milidetik dengan cubic-bezier(.65,0,.25,1). Ganti isi tepat saat layar tertutup, lalu keluarkan permukaan ke kanan dalam 380 milidetik dengan easing yang sama. Di HP pastikan judul maksimal dua baris dan tombol tetap mudah ditekan. Jika prefers-reduced-motion aktif, ganti konten seketika. Jika animation-timeline tidak tersedia, jalankan sapuan melalui Web Animations API atau langsung ganti konten bila API itu juga absen.",
    html: `
<div class="layar">
  <section class="muka pasir"><p>Catatan pesisir</p><h2>Pasir<br>terang.</h2></section>
  <section class="muka arus" hidden><p>Catatan pesisir</p><h2>Arus<br>dalam.</h2></section>
  <button class="alih" type="button">Lihat arus</button>
  <div class="sapu" aria-hidden="true"></div>
</div>`,
    css: `
  .layar { height: 100%; position: relative; overflow: clip; background: #eed3a3; color: #2c2521; font-family: system-ui; }
  .muka { position: absolute; inset: 0; box-sizing: border-box; padding: 14cqh 8cqw 20cqh; isolation: isolate; background: var(--latar); color: var(--tinta); }
  .muka::before { content: ""; position: absolute; z-index: -1; inset: 9cqh 8cqw auto auto; width: 62cqmin; aspect-ratio: 1; border-radius: 50%; background: var(--motif); opacity: .75; }
  .pasir { --latar: #eed3a3; --tinta: #392918; --motif: repeating-radial-gradient(ellipse at 40% 53%, #eac68d 0 2cqmin, #ad733e 2.2cqmin 2.6cqmin); }
  .arus { --latar: #183f4a; --tinta: #effaf6; --motif: repeating-radial-gradient(ellipse at 60% 47%, #235562 0 2cqmin, #78a8a3 2.2cqmin 2.6cqmin); }
  .muka p { margin: 0 0 3cqh; font-size: 4cqmin; }
  .muka h2 { margin: 0; font-size: clamp(12cqmin, 16cqw, 24cqmin); line-height: .86; letter-spacing: -.08em; }
  .alih { position: absolute; inset: auto auto 7cqh 8cqw; padding: 2.4cqh 5cqmin; border: 0; border-radius: 8cqmin; background: #fff6e7; color: #362318; font: 700 4cqmin system-ui; cursor: pointer; }
  .alih:focus-visible { outline: .7cqmin solid #9f5a2d; outline-offset: .8cqmin; }
  .sapu { position: absolute; inset: 0; background: #9b482c; translate: -100%; pointer-events: none; }
`,
    js: `
  const tombol = akar.querySelector(".alih");
  const pasir = akar.querySelector(".pasir");
  const arus = akar.querySelector(".arus");
  const sapu = akar.querySelector(".sapu");
  let bergerak = false;
  tombol.addEventListener("click", async () => {
    if (bergerak) return;
    bergerak = true;
    const animasi = sapu.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const easing = "cubic-bezier(.65,0,.25,1)";
    try {
      if (animasi) {
        sapu.style.translate = "0%";
        await sapu.animate([{ translate: "-100%" }, { translate: "0%" }], { duration: 280, easing }).finished;
      }
      arus.hidden = !arus.hidden;
      pasir.hidden = !arus.hidden;
      tombol.textContent = arus.hidden ? "Lihat arus" : "Lihat pasir";
      if (animasi) {
        sapu.style.translate = "-100%";
        await sapu.animate([{ translate: "0%" }, { translate: "100%" }], { duration: 380, easing }).finished;
      }
    } finally {
      sapu.style.removeProperty("translate");
      bergerak = false;
    }
  });
`
  },
  {
    nama: "Kartu Jadi Halaman",
    kategori: "Navigasi",
    tingkat: "Sulit",
    gulung: false,
    catatan: "Pakai ketika satu objek unggulan perlu dibuka menjadi tampilan detail tanpa kehilangan konteks visual.",
    butuh: ["Satu foto produk transparan sekitar 1200 × 1200px atau render SVG asli", "Judul maksimal 24 karakter dan deskripsi 20–35 kata", "Satu kontrol buka tutup yang selalu terlihat pada layar HP"],
    prompt: "Buat kartu produk di tengah panggung yang mengembang menjadi halaman detail. Gunakan satu permukaan latar dan ilustrasi produk agar posisi keduanya terasa tersambung. Buka latar dari inset 22 persen vertikal dan 14 persen horizontal ke nol memakai clip-path selama 520 milidetik, easing cubic-bezier(.22,1,.36,1). Geser produk ke kanan 10 persen dan besarkan tipis, kemudian munculkan deskripsi setelah 120 milidetik. Di HP beri ruang tersendiri untuk deskripsi di bawah judul. Saat prefers-reduced-motion, tampilkan posisi akhir seketika. Jika animation-timeline tidak didukung, pertahankan transisi CSS berbasis kontrol.",
    html: `
<div class="layar">
  <input class="tombol" id="detail-kartu" type="checkbox" aria-label="Buka atau tutup detail lampu">
  <div class="kartu">
    <div class="benda" aria-hidden="true"><span></span></div>
    <div class="salin"><h2>Lampu<br>Laras</h2><p class="detail">Kap keramik memantulkan cahaya hangat ke meja baca. Batangnya yang ramping menyisakan ruang untuk buku dan catatan.</p></div>
  </div>
  <label class="label" for="detail-kartu"><span class="buka">Lihat detail</span><span class="tutup">Tutup detail</span></label>
</div>`,
    css: `
  .layar { height: 100%; position: relative; overflow: clip; background: #eee9dd; color: #2e361f; font-family: system-ui; }
  .tombol { position: absolute; opacity: 0; }
  .kartu { position: absolute; inset: 0; isolation: isolate; clip-path: inset(18% 9% round 5cqmin); background: radial-gradient(ellipse at 77% 69%, #f7dfa0, transparent 48%), linear-gradient(145deg, #f0e9c7, #c9bd83); transition: clip-path 520ms cubic-bezier(.22,1,.36,1); }
  .salin { position: absolute; inset: 29cqh auto auto 15cqw; transition: translate 520ms cubic-bezier(.22,1,.36,1); }
  .salin h2 { margin: 0; font-size: clamp(9cqmin, 10cqw, 17cqmin); line-height: .87; letter-spacing: -.075em; }
  .detail { max-width: min(39cqw, 75cqmin); margin: 3cqh 0 0; font-size: 3.8cqmin; line-height: 1.35; opacity: 0; visibility: hidden; translate: 0 2cqh; transition: opacity 220ms, translate 260ms; }
  .benda { position: absolute; z-index: -1; inset: 23cqh 17cqw auto auto; width: 37cqmin; height: 51cqh; transition: translate 520ms cubic-bezier(.22,1,.36,1), scale 520ms cubic-bezier(.22,1,.36,1); }
  .benda::before, .benda::after { content: ""; position: absolute; }
  .benda::before { inset: 0 0 auto; height: 50%; z-index: 1; border-radius: 55% 55% 26% 26% / 80% 80% 20% 20%; background: repeating-linear-gradient(95deg, #ffffff00 0 2cqmin, #68492a33 2.1cqmin 2.3cqmin), linear-gradient(90deg, #986838, #f3cc82 40%, #c08b50 90%); }
  .benda::after { inset: 41% 46% 12%; background: linear-gradient(90deg, #685036, #b18b53, #5b462d); }
  .benda span { position: absolute; inset: auto 14% 5%; height: 13%; border-radius: 50%; background: linear-gradient(#6c6340, #383822); box-shadow: 0 2cqmin 4cqmin #51402866; }
  .label { position: absolute; inset: auto auto 23cqh 15cqw; padding: 2cqh 4cqmin; border-radius: 7cqmin; background: #354023; color: #fffae5; font-size: 3.7cqmin; cursor: pointer; transition: translate 520ms cubic-bezier(.22,1,.36,1); }
  .tombol:focus-visible ~ .label { outline: .7cqmin solid #586934; outline-offset: .8cqmin; }
  .tutup, .tombol:checked ~ .label .buka { display: none; }
  .tombol:checked ~ .label .tutup { display: inline; }
  .tombol:checked ~ .kartu { clip-path: inset(0 round 0); }
  .tombol:checked ~ .kartu .salin { translate: -6cqw -10cqh; }
  .tombol:checked ~ .kartu .benda { translate: 8cqw 0; scale: 1.13; }
  .tombol:checked ~ .kartu .detail { opacity: 1; visibility: visible; translate: 0; transition-delay: 120ms; }
  .tombol:checked ~ .label { translate: -6cqw 12cqh; }
  @media (prefers-reduced-motion: reduce) { .layar * { transition: none !important; } }
`
  },
  {
    nama: "Navbar Kaca ke Padat",
    kategori: "Navigasi",
    tingkat: "Sedang",
    gulung: true,
    catatan: "Pakai ketika navigasi perlu menyatu dengan hero dan tetap terbaca di atas bagian berikutnya.",
    butuh: ["Hero dengan bagian atas gelap dan rasio sekitar 16:9", "3 tautan pendek dengan kontras minimal 4.5:1 sepanjang transisi", "Dukungan scroll-driven animations untuk perubahan opacity palang"],
    prompt: "Buat halaman koleksi dengan hero bernuansa biru malam, visual geometris, dan navbar lengket berisi tiga tautan pendek. Mulai dengan permukaan transparan di atas area hero yang gelap. Naikkan opacity permukaan navy dari 0 ke 1 pada progres scroll 0–22 persen, lalu pertahankan hingga akhir dengan easing linear. Gunakan satu visual utama bersih dan dua bagian lanjutan. Di HP rapatkan jarak tautan tanpa mengurangi tinggi area sentuh. Saat prefers-reduced-motion, pakai permukaan padat sejak awal. Jika animation-timeline tidak tersedia, pakai latar navbar padat agar tautan selalu terbaca.",
    html: `
<div class="layar">
  <nav class="palang" aria-label="Koleksi pasang">
    <a href="#awal-kaca">Pasang</a><a href="#bentuk-kaca">Bentuk</a><a href="#warna-kaca">Warna</a>
  </nav>
  <section class="bagian muka" id="awal-kaca"><div class="orbit" aria-hidden="true"></div><p>Koleksi kaca</p><h2>Jejak<br>air.</h2></section>
  <section class="bagian bentuk" id="bentuk-kaca"><p>Permukaan bertekstur</p><h2>Bentuk<br>aliran.</h2></section>
  <section class="bagian warna" id="warna-kaca"><p>Palet pesisir</p><h2>Warna<br>pasang.</h2></section>
</div>`,
    css: `
  .layar { position: relative; height: 100%; overflow-y: auto; overflow-x: hidden; background: #101f38; color: #eef8ff; font-family: system-ui; }
  .palang { position: sticky; top: 0; z-index: 1; isolation: isolate; box-sizing: border-box; display: flex; align-items: center; gap: 5cqw; height: 14cqh; margin-bottom: -14cqh; padding: 0 7cqw; }
  .palang::before { content: ""; position: absolute; z-index: -1; inset: 0; background: #111f39; }
  .palang a { color: #eef8ff; font-size: 4cqmin; }
  .palang a:first-child { margin-right: auto; font-weight: 800; text-decoration: none; }
  .bagian { box-sizing: border-box; height: 100cqh; padding: 0 8cqw 12cqh; display: flex; flex-direction: column; justify-content: end; isolation: isolate; position: relative; overflow: clip; }
  .muka { background: radial-gradient(ellipse at 75% 102%, #234e73, transparent 70%), #101f38; }
  .orbit { position: absolute; z-index: -1; inset: 29cqh 9cqw auto auto; width: 63cqmin; aspect-ratio: 1.4; border-radius: 50%; rotate: -25deg; background: repeating-radial-gradient(ellipse, transparent 0 3cqmin, #83bfc7 3.2cqmin 3.65cqmin); opacity: .6; }
  .bentuk { color: #132840; background: radial-gradient(ellipse at 82% 32%, #f1fbff, transparent 56%), #b3d1db; }
  .warna { background: radial-gradient(ellipse at 79% 33%, #347783, transparent 60%), #143748; }
  .bagian p { margin: 0 0 3cqh; font-size: 4cqmin; font-weight: 600; }
  .bagian h2 { margin: 0; font-size: clamp(12cqmin, 14cqw, 23cqmin); line-height: .86; letter-spacing: -.08em; }
  @keyframes pekat { from { opacity: 0; } 22%, 100% { opacity: 1; } }
  @supports (animation-timeline: scroll()) {
    .layar { scroll-timeline-name: --kaca; }
    .palang::before { animation: pekat 1ms linear both; animation-timeline: --kaca; }
    @media (prefers-reduced-motion: reduce) { .palang::before { animation: none; } }
  }
`,
    js: `
  const layar = akar.querySelector(".layar");
  akar.querySelector(".palang").addEventListener("click", (event) => {
    const tautan = event.target.closest("a");
    if (!tautan) return;
    event.preventDefault();
    layar.scrollTop = akar.querySelector(tautan.hash).offsetTop;
  });
`
  }
);
