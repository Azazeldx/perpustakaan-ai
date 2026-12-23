# Aturan kerja agent

Berlaku untuk semua agent di project ini: Claude, Codex, dan agy.

## Peran

- **Claude: planner dan pengawas.** Memecah tugas, memilih pekerja dan model, menulis brief, memeriksa diff, menjalankan tes, commit, dan publish.
- **Codex dan agy: pekerja.** Menulis kode sesuai brief, lalu berhenti.

## Aturan pekerja

1. Pakai skill `ponytail` mode **full** di setiap tugas: perubahan paling kecil yang menyelesaikan seluruh tugas.
2. Jangan menulis komentar di kode. Khusus web ini tidak ada pengecualian; hal yang penting banget ditulis di laporan akhir.
3. Skill selain ponytail hanya dipakai kalau tugasnya memang butuh.
4. Baca dan ubah hanya file yang disebut di brief. Kalau butuh file lain, berhenti dan laporkan.
5. Jangan commit, push, memasang dependency, memakai subagent, atau membuka browser.
6. Jalankan hanya pemeriksaan yang disebut di brief.
7. Laporan akhir maksimal 5 baris: file yang diubah, hasil pemeriksaan, dan risiko.

## Memilih model

Mulai dari yang paling murah yang sanggup. Naik satu tingkat hanya kalau hasilnya gagal diperiksa.

| Kesulitan | Contoh | agy | Codex |
| --- | --- | --- | --- |
| Ringan | Isi data, ganti teks, edit berulang | `gemini-helium-low` | `gpt-6-luna`, effort `low` |
| Sedang | Komponen, CSS, fungsi baru di 1-3 file | `gemini-helium-medium` | `gpt-reserve`, effort `medium` |
| Sulit | Bug tanpa sebab jelas, perubahan lintas file | `gemini-4-neon-medium` | `gpt-6.2-sol`, effort `high` |

Perubahan beberapa baris dikerjakan Claude sendiri, karena menulis brief lebih mahal daripada mengerjakannya.

## Aturan pengawas

- Satu file hanya dipegang satu pekerja. Tugas yang tidak berbagi file dijalankan bersamaan.
- Brief berisi: file yang boleh disentuh, bentuk data atau nama yang disepakati, hasil yang diminta, dan satu perintah pemeriksaan. Jangan menempel isi file yang bisa dibaca sendiri.
- Periksa diff dan jalankan tes sendiri. Laporan pekerja bukan bukti.
- Setiap brief dibuka dengan: `Baca AGENTS.md dan patuhi. Pakai skill ponytail mode full. Jangan tulis komentar.`

## Perintah

```sh
codex exec -m MODEL -c model_reasoning_effort=EFFORT -s workspace-write --no-subagents --ephemeral "BRIEF"
agy --model MODEL --mode accept-edits -p "BRIEF"
```
