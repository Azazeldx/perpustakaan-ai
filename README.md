# Perpustakaan AI

Koleksi motion CSS, repo AI, tier list, extension, harness, library, vendor, dan video tips. Tanpa build dan tanpa database: buka `index.html` langsung juga jalan.

## Nambah isi

| Bagian | File |
| --- | --- |
| Motion CSS | `data/motion.js` |
| Repo, extension, harness | `data/alat.js` |
| Tier list | `data/tier.js` |
| Detail model | `data/model.js` |
| Benchmark | `data/benchmark.js` |
| Library | `data/library.js` |
| Vendor | `data/vendor.js` |
| Video Instagram | `data/video.js` |

1. Salin satu entri yang sudah ada, lalu ganti isinya. Contoh entri video ada di bawah.
2. Jalankan `node cek.mjs`. Kalau ada yang kurang, pesannya menyebut entri dan kolomnya.
3. Commit dan push ke `main`. Web ikut berubah setelah GitHub Pages selesai deploy.

Bisa juga dari HP: buka filenya di GitHub, tekan ikon pensil, lalu commit.

Contoh entri untuk `data/video.js`, ditaruh di antara `[` dan `]`:

```js
{
  judul: "Cara pakai subagent",
  kategori: "Tips",
  kreator: "@namaakun",
  url: "https://www.instagram.com/reel/KODE/",
  catatan: "Inti videonya dalam satu atau dua kalimat.",
},
```

Di repo, `jenis` menjelaskan bentuknya (skill, plugin, MCP server, atau CLI) dan `agent` berisi aplikasi yang didukung. Tabel "Bisa dipakai di mana" dibuat otomatis dari situ.

Tier list adalah potret per tanggal yang tertulis di `PAPAN`. Kalau skornya diperbarui, ganti juga tanggalnya.

Logo ada di folder `logo/` dan dipasang lewat `logo` di `data/tier.js`; wajib untuk model dan harness. Logo model dari [Lobe Icons](https://github.com/lobehub/lobe-icons) (MIT), logo harness dari [Harness Leaderboard](https://huggingface.co/spaces/harness-hub/harness-leaderboard). Semua merek milik pemiliknya masing-masing.

Untuk perintah khusus Windows, tambahkan `pasangWindows` di samping `pasang`. Jangan menulis komentar di file kode.

Kategori baru muncul sendiri di menu. Tiap kategori punya link sendiri, misalnya `#repo/Desain%20web`. Di dalam `html` dan `css`, tulis backtick sebagai `` \` ``.

Video hanya di-embed dari postingan publik aslinya, jangan upload ulang. Isi `catatan` supaya intinya tetap ada kalau postingannya dihapus.
