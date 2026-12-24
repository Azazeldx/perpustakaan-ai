const rak = document.querySelector('.rak');
const bukuBesar = document.querySelector('.buku-besar');
const sampulJudul = bukuBesar.querySelector('.sampul-judul');
const sampulGambar = bukuBesar.querySelector('img');
const pilihan = document.querySelector('.pilihan-teks');
const pilihanJudul = pilihan.querySelector('h3');
const pilihanRingkasan = pilihan.querySelector('p');
const pilihanTautan = pilihan.querySelector('a');
const pilihanNama = pilihanTautan.querySelector('span');
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)');
let bukuTerpilih = rak.querySelector('[data-terpilih]');
let sentuhanPertama;
let balikBuku;

function tampilkanGambar() {
  sampulGambar.hidden = !sampulGambar.naturalWidth;
}

sampulGambar.addEventListener('load', tampilkanGambar);
sampulGambar.addEventListener('error', tampilkanGambar);
if (sampulGambar.complete) tampilkanGambar();

function pilihBuku(buku) {
  if (buku === bukuTerpilih) return;

  bukuTerpilih.removeAttribute('data-terpilih');
  buku.setAttribute('data-terpilih', '');
  bukuTerpilih = buku;

  const nama = buku.textContent.trim();
  const kain = [...buku.classList].find(kelas => kelas.startsWith('kain-'));
  bukuBesar.className = 'buku-besar ' + kain;
  sampulJudul.textContent = nama;
  sampulGambar.hidden = true;
  sampulGambar.src = 'landing/' + buku.hash.slice(1) + '.webp';
  if (sampulGambar.complete) tampilkanGambar();
  pilihanJudul.textContent = nama;
  pilihanRingkasan.textContent = buku.dataset.ringkasan;
  pilihanTautan.href = buku.href;
  pilihanNama.textContent = nama;

  balikBuku?.cancel();
  if (!kurangiGerak.matches) {
    balikBuku = bukuBesar.animate([
      { opacity: .55, transform: 'perspective(950px) rotateX(19deg) rotateY(-72deg) rotateZ(-8deg)' },
      { opacity: 1, transform: 'var(--posisi)' }
    ], { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)' });
  }
}

for (const buku of rak.querySelectorAll('.buku')) {
  buku.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') pilihBuku(buku);
  });
  buku.addEventListener('focus', () => {
    if (buku.matches(':focus-visible')) pilihBuku(buku);
  });
  buku.addEventListener('pointerdown', event => {
    sentuhanPertama = event.pointerType === 'touch' && buku !== bukuTerpilih ? buku : null;
  });
  buku.addEventListener('click', event => {
    if (event.detail && sentuhanPertama === buku) {
      event.preventDefault();
      pilihBuku(buku);
    }
    sentuhanPertama = null;
  });
}

const namaAnggota = document.querySelector('#nama-anggota');
const namaKartu = document.querySelector('.kartu-kamu strong');
const inisial = document.querySelector('.inisial');

namaAnggota.addEventListener('input', () => {
  const nama = namaAnggota.value.trim();
  namaKartu.textContent = nama || 'Kamu?';
  namaKartu.classList.toggle('nama-panjang', nama.length > 11);
  inisial.textContent = ([...nama][0] || '?').toLocaleUpperCase('id');
});

if (typeof MOTION !== 'undefined') {
  const tombolGerak = [...document.querySelectorAll('.gerakan button')];
  const entri = tombolGerak.map(tombol => MOTION.find(gerakan => gerakan.nama === tombol.textContent.trim()));
  const panggung = document.querySelector('.panggung');
  const kode = document.querySelector('.kode-panel code');
  const putar = document.querySelector('.putar');
  const salin = document.querySelector('.salin');

  if (entri.every(Boolean)) {
    const bayangan = panggung.attachShadow({ mode: 'open' });
    const gaya = document.createElement('style');
    const adegan = document.createElement('div');
    let gerakanAktif = entri[0];

    gaya.textContent = `
      .adegan { display: grid; place-items: center; padding: 12px; zoom: 1.6; }
      .adegan * { border-radius: 0 !important; }
      @media (prefers-reduced-motion: reduce) {
        .adegan * { animation: none !important; transition: none !important; }
      }
    `;
    adegan.className = 'adegan';
    bayangan.append(gaya, adegan);

    const gayaGerakan = document.createElement('style');
    bayangan.append(gayaGerakan);

    function putarGerakan() {
      gayaGerakan.textContent = gerakanAktif.css;
      adegan.innerHTML = gerakanAktif.html;
    }

    tombolGerak.forEach((tombol, indeks) => {
      tombol.disabled = false;
      tombol.addEventListener('click', () => {
        gerakanAktif = entri[indeks];
        tombolGerak.forEach(item => item.setAttribute('aria-pressed', String(item === tombol)));
        kode.textContent = gerakanAktif.css;
        salin.textContent = 'Salin kode';
        putarGerakan();
      });
    });

    putar.disabled = salin.disabled = false;
    putar.addEventListener('click', putarGerakan);
    salin.addEventListener('click', async () => {
      const gerakan = gerakanAktif;
      try {
        await navigator.clipboard.writeText(gerakan.css);
        if (gerakan === gerakanAktif) salin.textContent = 'Tersalin';
      } catch {
        if (gerakan === gerakanAktif) salin.textContent = 'Gagal, salin manual';
      }
    });
    kode.textContent = gerakanAktif.css;
    putarGerakan();
  }
}
