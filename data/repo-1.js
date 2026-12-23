REPO.push(
  {
    nama: "mattpocock/skills",
    kategori: "Alur kerja",
    url: "https://github.com/mattpocock/skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "GitHub Copilot"],
    fungsi: "Kumpulan skill rekayasa kecil dan mudah diubah untuk membantu alur kerja coding harian.",
    pasang: `claude plugin install mattpocock-skills@claude-plugins-official`,
    pakai: [
      "Pasang plugin di Claude Code atau Codex",
      "Sesuaikan isi skill dengan alur kerja proyek",
      "Pakai skill secara terpisah sesuai kebutuhan tugas"
    ]
  },
  {
    nama: "affaan-m/ECC",
    kategori: "Alur kerja",
    url: "https://github.com/affaan-m/ECC",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Sistem optimasi agent dengan skill, memori, keamanan, dan alur kerja berbasis riset.",
    pasang: `npx ecc-universal@2.2.3 setup`,
    pakai: [
      "Jalankan setup dari sumber resmi ecc-universal",
      "Atau pakai mode instalasi terpandu untuk memilih harness",
      "Aktifkan skill dan memori di agent yang didukung"
    ]
  },
  {
    nama: "nextlevelbuilder/ui-ux-pro-max-skill",
    kategori: "Desain web",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Skill kecerdasan desain untuk membangun UI/UX di berbagai platform dan framework.",
    pasang: `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`,
    pakai: [
      "Tambahkan marketplace lalu pasang plugin ui-ux-pro-max",
      "Atau inisialisasi dengan npx ui-ux-pro-max-cli init --ai claude",
      "Minta agent merancang antarmuka sesuai platform proyek"
    ]
  },
  {
    nama: "garrytan/gstack",
    kategori: "Kualitas kode",
    url: "https://github.com/garrytan/gstack",
    jenis: "Skill",
    agent: ["Claude Code", "Codex"],
    fungsi: "Peran slash command untuk tinjauan diff, QA di browser asli, penjaga perintah berbahaya, dan PR.",
    pasang: `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`,
    pakai: [
      "Gunakan /office-hours untuk menguji ide awal",
      "Jalankan /review pada diff lokal atau /qa di browser asli",
      "Pakai /gstack-ship untuk menjalankan tes dan membuka PR"
    ]
  },
  {
    nama: "pbakaus/impeccable",
    kategori: "Desain web",
    url: "https://github.com/pbakaus/impeccable",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "OpenCode", "GitHub Copilot"],
    fungsi: "Kosakata desain dan pemindai untuk merapikan, meninjau, dan mengaudit tampilan buatan agent.",
    pasang: `npx impeccable install`,
    pakai: [
      "Jalankan npx impeccable install dari akar proyek",
      "Muat ulang agent lalu jalankan /impeccable init",
      "Pindai direktori atau halaman dengan npx impeccable detect"
    ]
  },
  {
    nama: "JuliusBrussee/caveman",
    kategori: "Hemat token",
    url: "https://github.com/JuliusBrussee/caveman",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "OpenCode", "GitHub Copilot"],
    fungsi: "Skill dan proxy lokal agar jawaban agent lebih singkat dan penggunaan token lebih kecil.",
    pasang: `claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman`,
    pakai: [
      "Pasang plugin caveman atau jalankan npx @caveman-ai/cli@latest",
      "Gunakan agent seperti biasa dengan jawaban yang lebih ringkas"
    ]
  },
  {
    nama: "addyosmani/agent-skills",
    kategori: "Alur kerja",
    url: "https://github.com/addyosmani/agent-skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Kumpulan skill rekayasa untuk memandu fase definisi, rencana, bangun, uji, tinjau, hingga rilis.",
    pasang: `/plugin marketplace add addyosmani/agent-skills
/plugin install agent-skills@addy-agent-skills`,
    pakai: [
      "Pasang semua skill atau pilih satuan dengan npx skills add",
      "Jalankan slash command seperti /spec, /plan, /build, /test, dan /review",
      "Tutup alur kerja dengan /ship setelah pemeriksaan selesai"
    ]
  },
  {
    nama: "thedotmack/claude-mem",
    kategori: "Alur kerja",
    url: "https://github.com/thedotmack/claude-mem",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode"],
    fungsi: "Menangkap aktivitas sesi agent agar konteks tetap tersimpan saat berpindah sesi.",
    pasang: `/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem`,
    pakai: [
      "Pasang plugin di Claude Code atau jalankan npx claude-mem install",
      "Tambahkan opsi --ide untuk OpenCode atau Antigravity bila perlu",
      "Biarkan konteks sesi direkam otomatis untuk sesi berikutnya"
    ]
  },
  {
    nama: "Panniantong/Agent-Reach",
    kategori: "Tulisan & riset",
    url: "https://github.com/Panniantong/Agent-Reach",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Cursor"],
    fungsi: "Membantu agent membaca dan mencari konten dari Twitter, Reddit, YouTube, GitHub, dan Bilibili.",
    pakai: [
      "Pasang dari rilis resmi GitHub atau gunakan layanan web di agent-reach.ai",
      "Minta agent mencari dan membaca konten dari platform yang didukung"
    ]
  },
  {
    nama: "tt-a1i/archify",
    kategori: "Dokumentasi & browser",
    url: "https://github.com/tt-a1i/archify",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Mengubah ide, dokumen, atau codebase menjadi diagram HTML interaktif dan ringkasan satu halaman.",
    pasang: `npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent cursor --agent codex --agent claude-code --agent opencode --agent github-cop`,
    pakai: [
      "Jelaskan ide, dokumen, atau repositori ke agent",
      "Buat diagram HTML interaktif yang bisa dibuka offline",
      "Sunting atau bagikan hasilnya langsung dari file HTML"
    ]
  },
  {
    nama: "nexu-io/open-design",
    kategori: "Desain web",
    url: "https://github.com/nexu-io/open-design",
    jenis: "CLI",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Ruang kerja desain lokal dan open source untuk membuat prototipe, situs, slide, dan video gerak.",
    pasang: `curl -fsSL https://open-design.ai/install.sh | sh -s <agent>`,
    pakai: [
      "Pasang lewat skrip instalasi sesuai nama agent atau clone repositori",
      "Atau buka OpenDesign Cloud langsung di browser tanpa instalasi lokal"
    ]
  },
  {
    nama: "heygen-com/hyperframes",
    kategori: "Video & media",
    url: "https://github.com/heygen-com/hyperframes",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode"],
    fungsi: "Editor video open source untuk membuat, mengedit, dan merender HTML, CSS, dan animasi menjadi MP4.",
    pasang: `claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes`,
    pakai: [
      "Pasang plugin atau jalankan npx hyperframes init my-video",
      "Jelaskan video atau masukkan rekaman milik sendiri",
      "Ubah detail seperti judul, potongan, atau takarir lewat agent"
    ]
  },
  {
    nama: "KnowifyLab/Understand-Anything",
    kategori: "Paham codebase",
    url: "https://github.com/KnowifyLab/Understand-Anything",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Mengubah codebase atau dokumen menjadi grafik pengetahuan interaktif untuk dijelajahi dan dicari.",
    pasang: `/plugin marketplace add KnowifyLab/Understand-Anything
/plugin install understand-anything`,
    pakai: [
      "Pasang plugin di agent lalu jalankan analisis pada codebase atau dokumen",
      "Jelajahi, cari, dan ajukan pertanyaan pada grafik pengetahuan",
      "Bagikan tautan grafik ke tim dengan /understand-publish"
    ]
  },
  {
    nama: "rtk-ai/rtk",
    kategori: "Hemat token",
    url: "https://github.com/rtk-ai/rtk",
    jenis: "CLI",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Proxy CLI yang memadatkan output tes, diff, log, dan build sebelum dibaca oleh agent.",
    pasang: `curl -fsSL https://raw.githubusercontent.com/rtk-ai/rtk/refs/heads/master/install.sh | sh`,
    pakai: [
      "Pasang biner rtk lewat Homebrew atau skrip instalasi",
      "Jalankan perintah pengembangan seperti biasa agar output dipadatkan",
      "Cek ringkasan pemakaian dengan perintah rtk gain"
    ]
  }
);
