const BENCHMARK = {
  "frontiercode-2-0": {
    nama: "FrontierCode-AA 2.0",
    bidang: "Coding",
    bobot: "15%",
    satuan: "%",
    uji: "Menguji kemampuan model mengubah kode di repositori open-source asli agar layak digabung oleh pengelolanya. Ada 132 tugas yang dikerjakan tiga kali per tugas dengan batas 500 langkah.",
    nilai: "Skor rata-rata dari rubrik (daftar syarat penilaian) setelah lulus tes tersembunyi. Percobaan yang gagal di syarat wajib atau terdeteksi mencari contekan langsung mendapat nilai 0.",
    guna: "Penting saat memilih model untuk memperbaiki bug atau menambah fitur di proyek kode besar yang sudah berjalan. Makin tinggi skornya, makin jarang hasil kerjanya ditolak saat dicek pengembang lain.",
    contoh: "Misalnya kamu meminta model menambah opsi ekspor CSV di aplikasi web milik tim tanpa merusak fitur lama. Hasilnya tetap mengikuti gaya kode repo sehingga tinggal ditinjau dan digabung.",
    sumber: "https://cognition.com/blog/frontier-code-2.0"
  },
  "terminalbench-4-1": {
    nama: "Terminal-Bench 4.1",
    bidang: "Coding",
    bobot: "10%",
    satuan: "%",
    uji: "Menguji kemampuan model menyelesaikan 66 tugas nyata lewat perintah terminal dalam batas 500 langkah. Setiap tugas dijalankan tiga kali di lingkungan terisolasi.",
    nilai: "Persentase tugas yang lulus semua tesnya (pass@1, artinya sekali percobaan dihitung sukses jika semua tes lewat), lalu dirata-rata dari tiga pengulangan. Pemeriksa yang melewati batas waktu dianggap gagal.",
    guna: "Berguna saat mencari model yang andal mengurus lingkungan kerja, skrip, build, atau perbaikan error dari baris perintah. Skor tinggi menandakan model teliti menjalankan langkah sampai beres.",
    contoh: "Misalnya kamu menyuruh model mengatur Docker, memperbaiki konfigurasi server lokal yang error, dan memastikan semua tes otomatis berjalan hijau lewat terminal.",
    sumber: "https://github.com/harbor-framework/terminal-bench"
  },
  "aa-briefcase": {
    nama: "AA-Briefcase v1.1",
    bidang: "Kerja kantoran",
    bobot: "15%",
    satuan: "Elo",
    uji: "Menguji pekerjaan kantor nyata dalam proyek bisnis multi-minggu: 91 tugas dalam 4 skenario, dengan ribuan file sumber dan tanpa akses internet. Model bekerja hingga 500 langkah untuk menyerahkan file hasil akhir.",
    nilai: "Skor Elo, yaitu angka hasil adu perbandingan antar model yang digabung dengan rubrik (daftar syarat penilaian), bukan persentase. Makin tinggi nilainya, makin baik kualitas analisis dan penyajian hasilnya.",
    guna: "Relevan saat memilih model untuk tugas riset bisnis, olah data, atau menyusun laporan dari banyak dokumen sekaligus. Cocok untuk melihat seberapa rapi model menyelesaikan kerjaan proyek panjang.",
    contoh: "Misalnya seorang analis meminta model membaca kumpulan email, spreadsheet penjualan, dan laporan rapat untuk menyusun ringkasan rekomendasi kuartal berikutnya.",
    sumber: "https://huggingface.co/datasets/ArtificialAnalysis/AA-Briefcase-Lite"
  },
  "automationbench-aa": {
    nama: "AutomationBench-AA v1.5",
    bidang: "Kerja kantoran",
    bobot: "5%",
    satuan: "%",
    uji: "Menguji kemampuan model menjalankan alur kerja lintas aplikasi bisnis seperti email, spreadsheet, dan CRM lewat REST API (antarmuka pemrograman antar aplikasi). Ada 100 tugas dari enam bidang kerja yang masing-masing diuji tiga kali.",
    nilai: "Rata-rata persentase tujuan yang tercapai per tugas setelah dicek program secara otomatis. Jika model melanggar satu saja batasan aman atau mengalami error, skor tugas itu langsung 0.",
    guna: "Penting jika kamu ingin memakai model sebagai agen otomasi yang memanggil banyak aplikasi sekaligus. Skor tinggi berarti model mampu bekerja tuntas tanpa mengacaukan data yang sudah benar.",
    contoh: "Misalnya tim operasional meminta model membaca tiket keluhan pelanggan, memperbarui status di spreadsheet, lalu mengirim balasan email yang sesuai tanpa mengubah catatan pelanggan lain.",
    sumber: "https://github.com/zapier/AutomationBench"
  },
  "gdp-pdf": {
    nama: "GDP.pdf v1.1",
    bidang: "Kerja kantoran",
    bobot: "5%",
    satuan: "%",
    uji: "Menguji kemampuan model membaca dan menganalisis file PDF panjang secara mandiri, termasuk memakai OCR (alat pembaca teks dari gambar) pada halaman pindaian. Ada 100 tugas dari 4.592 halaman PDF dengan 1.275 kriteria penilaian.",
    nilai: "Persentase percobaan yang memenuhi semua kriteria tugasnya, dari lima percobaan per tugas. Satu kriteria saja meleset, percobaan itu tidak lulus, jadi skornya wajar terlihat rendah.",
    guna: "Berguna saat memilih model untuk membedah dokumen hukum, laporan keuangan, atau arsip PDF tebal yang tidak punya salinan teks rapi. Skor tinggi menunjukkan model tidak mudah melewatkan detail penting.",
    contoh: "Misalnya bagian keuangan meminta model memeriksa kontrak PDF ratusan halaman hasil pindaian untuk menemukan syarat denda dan jadwal pembayaran yang berlaku.",
    sumber: "https://surgehq.ai/benchmarks/gdp-pdf"
  },
  "terminal-bench-science": {
    nama: "Terminal-Bench-Science 0.1",
    bidang: "Sains",
    bobot: "15%",
    satuan: "%",
    uji: "Menguji alur kerja riset ilmiah nyata yang dijalankan lewat terminal. Ada 70 tugas dari ilmu hayati, fisika, matematika, teknik, dan kebumian, masing-masing dibatasi 1.000 langkah.",
    nilai: "Persentase tugas yang lulus seluruh tesnya (pass@1, artinya satu kali jalan harus benar semua), dirata-rata dari tiga pengulangan. Pengujian dilakukan di wadah terpisah agar tidak tercampur lingkungan agen.",
    guna: "Penting bagi peneliti atau insinyur yang memakai model untuk mengolah data eksperimen dan menjalankan perhitungan sains lewat kode. Skor tinggi menandakan hasil teknisnya lebih konsisten.",
    contoh: "Misalnya mahasiswa pascasarjana meminta model membersihkan data pengukuran laboratorium, menjalankan skrip analisis statistik di terminal, dan menghasilkan angka keluaran yang lolos cek.",
    sumber: "https://terminal-bench-science.ai/"
  },
  "frontierphysics": {
    nama: "FrontierPhysics",
    bidang: "Sains",
    bobot: "10%",
    satuan: "%",
    uji: "Menguji kemampuan model meriset fisika secara mandiri: membaca literatur, merancang simulasi, lalu menulis naskah hasil. Ada 54 tugas dari sembilan bidang fisika dengan batas 750 langkah per percobaan.",
    nilai: "Rata-rata nilai kualitas dari tiga penilai LLM terhadap rubrik (daftar syarat penilaian). Percobaan yang gagal di pemeriksa otomatis atau melanggar syarat wajib langsung mendapat skor 0.",
    guna: "Cocok untuk menilai seberapa jauh model sanggup membantu riset komputasi fisika yang panjang dan rumit. Skor ini memisahkan model yang cuma bisa menjawab soal pendek dari yang mampu merampungkan studi utuh.",
    contoh: "Misalnya peneliti meminta model mencari referensi rumus, menjalankan simulasi numerik di server CPU selama beberapa jam, lalu merangkum temuan utamanya dalam format laporan ilmiah.",
    sumber: "https://arxiv.org/abs/2611.06910"
  },
  "critpt-v2-hard": {
    nama: "CritPt v2 (soal sulit)",
    bidang: "Sains",
    bobot: "",
    satuan: "%",
    uji: "Menguji 40 soal paling sulit dari 70 tantangan fisika tingkat riset pada CritPt v2. Model bekerja tanpa internet dengan alat Python hingga 50 langkah per soal.",
    nilai: "Rata-rata akurasi dari lima pengulangan per soal (pass@1). Soal yang tidak dijawab karena kehabisan langkah, terblokir filter keamanan, atau melebihi batas keluaran langsung diberi nilai 0.",
    guna: "Berguna sebagai pembeda antar model kelas atas saat menghadapi hitungan fisika teoretis yang sangat berat. Nilai ini tidak masuk bobot indeks utama, tetapi tetap informatif untuk riset.",
    contoh: "Misalnya fisikawan meminta model menurunkan persamaan analitik rumit lalu mengecek angkanya dengan skrip Python sampai ketemu hasil akhir yang sesuai template.",
    sumber: "https://critpt.com/"
  },
  "mlcr-aa": {
    nama: "MLCR-AA",
    bidang: "Sains",
    bobot: "",
    satuan: "%",
    uji: "Menguji penalaran medis atas rekam medis sintetis yang panjang dan terpecah, sekitar 25.000 sampai 64.000 token (potongan kata atau simbol). Ada 60 soal tersulit yang masing-masing dijalankan tiga kali.",
    nilai: "Persentase lulus (pass rate) saat mayoritas dari tiga juri LLM menilai jawaban lengkap dan akurat sesuai bukti dokumen. Jawaban juga harus menyebut celah data jika hal itu memengaruhi kesimpulan.",
    guna: "Relevan saat memilih model untuk menelaah klaim asuransi kesehatan atau merangkum riwayat pasien yang sangat panjang. Skor ini tidak masuk indeks utama, tetapi menjadi tolok ukur bidang kesehatan.",
    contoh: "Misalnya penelaah klaim meminta model mengurutkan jadwal perawatan pasien dari berkas medis tebal dan menunjukkan apakah ada catatan dokter yang hilang.",
    sumber: "https://huggingface.co/datasets/Wisedocs/mlcr-dataset"
  },
  "omniscience-accuracy": {
    nama: "AA-Omniscience: akurasi",
    bidang: "Pengetahuan",
    bobot: "10%",
    satuan: "%",
    uji: "Menguji ketepatan pengetahuan faktual pada 3.000 pertanyaan dari 42 topik seperti bisnis, hukum, kesehatan, humaniora, rekayasa perangkat lunak, dan sains. Pencocokan jawaban memakai GPT-5.6 Luna (medium).",
    nilai: "Proporsi jawaban yang dinilai benar dibandingkan seluruh pertanyaan. Skor ini hanya melihat seberapa banyak fakta yang berhasil dijawab dengan tepat.",
    guna: "Penting saat kamu butuh model dengan wawasan luas untuk tanya jawab cepat di banyak bidang. Biasanya dibaca bareng skor tidak mengarang agar tahu risikonya saat model ragu.",
    contoh: "Misalnya seorang jurnalis menanyakan detail pasal hukum, tanggal peristiwa sejarah, atau istilah medis dasar untuk bahan awal tulisan.",
    sumber: "https://arxiv.org/abs/2511.13029"
  },
  "omniscience-non-hallucination": {
    nama: "AA-Omniscience: tidak mengarang",
    bidang: "Pengetahuan",
    bobot: "5%",
    satuan: "%",
    uji: "Mengukur kecenderungan model menahan diri dari menebak saat tidak tahu jawaban pada 3.000 pertanyaan yang sama dengan AA-Omniscience. Soal mencakup 42 topik lintas bidang.",
    nilai: "Dihitung dari 100% dikurangi tingkat halusinasi (mengarang jawaban salah). Mengaku tidak tahu jauh lebih baik daripada menebak salah.",
    guna: "Sangat penting untuk pekerjaan yang menuntut kejujuran fakta seperti hukum, kesehatan, atau layanan pelanggan. Makin tinggi skornya, makin jarang model mengarang saat tidak tahu.",
    contoh: "Misalnya staf klinik menanyakan dosis obat langka yang tidak diketahui pasti oleh model, lalu model memilih menyatakan tidak tahu alih-alih menyebut angka asal.",
    sumber: "https://arxiv.org/abs/2511.13029"
  },
  "hle-diamond": {
    nama: "HLE-Diamond",
    bidang: "Pengetahuan",
    bobot: "10%",
    satuan: "%",
    uji: "Menguji 1.000 pertanyaan hasil penyempurnaan Humanity's Last Exam tanpa bantuan alat tambahan, terbagi rata menjadi 500 soal penalaran dan 500 soal pengetahuan. Sebanyak 272 soal menyertakan gambar.",
    nilai: "Persentase jawaban benar (pass@1) yang dinilai dengan prompt juri resmi memakai GPT-5.6 Luna (medium). Model tanpa dukungan gambar tetap dinilai di semua 1.000 soal hanya bermodal teks.",
    guna: "Berguna untuk mengukur batas kecerdasan dan wawasan murni model tanpa bantuan pencarian atau eksekusi kode. Skor tinggi berarti model kuat di soal akademik yang sulit.",
    contoh: "Misalnya seorang peneliti menguji model dengan pertanyaan lintas disiplin yang disertai diagram ilmiah untuk melihat apakah logika dasarnya tepat tanpa alat bantu.",
    sumber: "https://lastexam.ai/blog/hle-diamond"
  }
};
