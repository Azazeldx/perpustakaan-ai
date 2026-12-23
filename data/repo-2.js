REPO.push(
  {
    nama: "cloudflare/security-audit-skill",
    kategori: "Keamanan",
    url: "https://github.com/cloudflare/security-audit-skill",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Antigravity", "OpenCode", "GitHub Copilot"],
    fungsi: "Skill audit keamanan multi-fase untuk memeriksa codebase dan memverifikasi temuan di sandbox.",
    pasang: `git clone https://github.com/cloudflare/security-audit-skill.git ~/src/security-audit-skill`,
    pakai: [
      "Clone repo ke folder lokal.",
      "Muat skill di coding agent untuk audit codebase.",
      "Gunakan di CI untuk meninjau perubahan terhadap hasil audit."
    ]
  },
  {
    nama: "mvanhorn/last30days-skill",
    kategori: "Tulisan & riset",
    url: "https://github.com/mvanhorn/last30days-skill",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor"],
    fungsi: "Skill riset topik terkini dari diskusi Reddit, X, YouTube, dan platform sosial lainnya.",
    pasang: `/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days`,
    pakai: [
      "Tambahkan marketplace lalu pasang plugin last30days.",
      "Jalankan perintah /last30days dengan topik yang ingin diriset.",
      "Cek skills/last30days/SKILL.md untuk opsi terbaru."
    ]
  },
  {
    nama: "cathrynlavery/diagram-design",
    kategori: "Desain web",
    url: "https://github.com/cathrynlavery/diagram-design",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Membuat 54 jenis diagram dalam satu file HTML dan SVG yang sesuai brand.",
    pasang: `npx skills add cathrynlavery/diagram-design`,
    pakai: [
      "Pasang skill melalui perintah npx atau marketplace.",
      "Minta agent membuat diagram dengan bahasa biasa.",
      "Sesuaikan hasil diagram HTML dan SVG dengan brand."
    ]
  },
  {
    nama: "headroomlabs-ai/headroom",
    kategori: "Hemat token",
    url: "https://github.com/headroomlabs-ai/headroom",
    jenis: "CLI",
    agent: ["Claude Code", "Codex", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Mengompres output tool, log, file, dan potongan RAG di lokal sebelum dikirim ke LLM.",
    pasang: `pip install headroom-ai`,
    pakai: [
      "Pasang paket headroom-ai lewat pip atau uv.",
      "Jalankan kompresi di mesin lokal sebelum input masuk ke LLM.",
      "Gunakan untuk output tool, log, file, dan riwayat percakapan."
    ]
  },
  {
    nama: "ComposioHQ/awesome-claude-skills",
    kategori: "Kumpulan skill",
    url: "https://github.com/ComposioHQ/awesome-claude-skills",
    jenis: "Kumpulan link",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode"],
    fungsi: "Daftar kurasi skill, plugin, dan resource praktis untuk berbagai alur kerja AI agent.",
    pakai: [
      "Buka README untuk menelusuri daftar skill dan plugin.",
      "Pilih resource sesuai kebutuhan alur kerja.",
      "Ikuti tautan ke masing-masing repo untuk pemasangan."
    ]
  },
  {
    nama: "shanraisshan/claude-code-best-practice",
    kategori: "Alur kerja",
    url: "https://github.com/shanraisshan/claude-code-best-practice",
    jenis: "Kumpulan link",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor"],
    fungsi: "Kumpulan praktik terbaik, implementasi, dan alur orkestrasi untuk kerja dengan Claude Code.",
    pakai: [
      "Buka bagian How to Use di README repo.",
      "Pelajari contoh best practice, implementasi, dan orchestration workflow.",
      "Terapkan konsep agent, command, dan skill ke proyek sendiri."
    ]
  },
  {
    nama: "Nutlope/hallmark",
    kategori: "Desain web",
    url: "https://github.com/Nutlope/hallmark",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Cursor", "OpenCode"],
    fungsi: "Skill desain antarmuka dengan pilihan tema dan pemeriksaan tampilan di browser nyata.",
    pasang: `npx skills add nutlope/hallmark -g`,
    pakai: [
      "Pasang skill secara global lewat npx.",
      "Minta agent membangun atau mendesain ulang halaman.",
      "Biarkan skill memeriksa hasil tampilan di browser nyata."
    ]
  },
  {
    nama: "coreyhaines31/marketingskills",
    kategori: "Marketing",
    url: "https://github.com/coreyhaines31/marketingskills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Cursor"],
    fungsi: "Kumpulan skill pemasaran untuk CRO, copywriting, SEO, analitik, dan growth engineering.",
    pasang: `/plugin marketplace add coreyhaines31/marketingskills
/plugin install marketing-skills`,
    pakai: [
      "Pasang semua skill atau pilih skill spesifik dengan flag --skill.",
      "Lihat daftar skill yang tersedia dengan flag --list.",
      "Panggil skill sesuai tugas pemasaran yang dibutuhkan."
    ]
  },
  {
    nama: "emilkowalski/skills",
    kategori: "Desain web",
    url: "https://github.com/emilkowalski/skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code"],
    fungsi: "Skill desain antarmuka dan animasi untuk membantu mengambil keputusan UI yang tepat.",
    pasang: `/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski`,
    pakai: [
      "Pasang plugin dari marketplace atau lewat npx.",
      "Gunakan saat merancang komponen dan animasi UI.",
      "Ikuti panduan skill untuk memperbaiki keputusan desain."
    ]
  },
  {
    nama: "ayghri/i-have-adhd",
    kategori: "Alur kerja",
    url: "https://github.com/ayghri/i-have-adhd",
    jenis: "Plugin + skill",
    agent: [],
    fungsi: "Skill agar jawaban coding agent langsung ke inti dengan langkah bernomor tanpa basa-basi.",
    pasang: `claude plugin marketplace add <your-username>/i-have-adhd
claude plugin install i-have-adhd@i-have-adhd`,
    pakai: [
      "Ganti <your-username> dengan username fork lalu pasang plugin.",
      "Atau minta agent memasangnya mengikuti AGENTS.md repo.",
      "Gunakan untuk mendapatkan jawaban singkat dengan langkah bernomor."
    ]
  },
  {
    nama: "ChromeDevTools/chrome-devtools-mcp",
    kategori: "Dokumentasi & browser",
    url: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor"],
    fungsi: "Server MCP dan CLI agar coding agent bisa mengontrol, memeriksa, dan men-debug Chrome.",
    pasang: `npm i chrome-devtools-mcp@latest -g`,
    pakai: [
      "Pasang paket chrome-devtools-mcp secara global lewat npm.",
      "Hubungkan sebagai MCP server atau jalankan lewat CLI.",
      "Gunakan untuk otomasi browser, debugging, dan analisis performa."
    ]
  },
  {
    nama: "hesreallyhim/awesome-claude-code",
    kategori: "Kumpulan skill",
    url: "https://github.com/hesreallyhim/awesome-claude-code",
    jenis: "Kumpulan link",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode"],
    fungsi: "Daftar kurasi skill, agent, status line, plugin, dan perkakas untuk Claude Code.",
    pakai: [
      "Buka daftar isi di README repo.",
      "Telusuri kategori dokumentasi, skill, plugin, atau tooling.",
      "Kunjungi repo yang dipilih untuk memasangnya."
    ]
  },
  {
    nama: "alibaba/open-code-review",
    kategori: "Kualitas kode",
    url: "https://github.com/alibaba/open-code-review",
    jenis: "CLI",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "OpenCode"],
    fungsi: "CLI code review berbasis AI yang membaca Git diff dan memeriksa perubahan lewat LLM.",
    pasang: `npx skills add alibaba/open-code-review`,
    pakai: [
      "Pasang sebagai skill atau CLI global lewat npm.",
      "Konfigurasi endpoint model LLM yang dipakai.",
      "Jalankan untuk meninjau Git diff dan file yang berubah."
    ]
  },
  {
    nama: "obsidianmd/obsidian-skills",
    kategori: "Dokumentasi & browser",
    url: "https://github.com/obsidianmd/obsidian-skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Skill agar agent memahami Obsidian dan format terbuka seperti Markdown, Bases, dan JSON Canvas.",
    pasang: `claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills`,
    pakai: [
      "Tambahkan marketplace lalu pasang plugin obsidian.",
      "Atau pasang lewat npx untuk agent selain Claude Code.",
      "Gunakan agent untuk mengelola catatan Markdown, Bases, dan JSON Canvas."
    ]
  }
);
