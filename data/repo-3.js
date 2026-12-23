REPO.push(
  {
    nama: "anthropics/claude-plugins-official",
    kategori: "Kumpulan skill",
    url: "https://github.com/anthropics/claude-plugins-official",
    jenis: "Kumpulan link",
    agent: ["Claude Code"],
    fungsi: "Direktori resmi plugin Claude Code buatan Anthropic yang juga mencakup marketplace claude-plugins-official.",
    pakai: [
      "Buka claude.ai/plugins untuk mencari plugin",
      "Pasang plugin resmi Anthropic di Claude Code",
      "Kirim plugin baru lewat claude.ai/directory/manage"
    ]
  },
  {
    nama: "Donchitos/Claude-Code-Game-Studios",
    kategori: "Game",
    url: "https://github.com/Donchitos/Claude-Code-Game-Studios",
    jenis: "Plugin + skill",
    agent: ["Claude Code"],
    fungsi: "Mengubah Claude Code jadi studio game untuk menyusun brief dan membangun game browser yang bisa dimainkan.",
    pasang: `git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game`,
    pakai: [
      "Buka Claude Code di salinan repositori ini",
      "Jalankan /prototype dengan ide game yang kamu mau",
      "Jawab pertanyaan singkat lalu kembangkan game bertahap"
    ]
  },
  {
    nama: "mksglu/context-mode",
    kategori: "Hemat token",
    url: "https://github.com/mksglu/context-mode",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "OpenCode"],
    fungsi: "Plugin lokal untuk menahan output tool agar tidak memenuhi jendela konteks agent.",
    pasang: `claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode`,
    pakai: [
      "Tambahkan marketplace lalu pasang plugin context-mode",
      "Jalankan agent seperti biasa dengan penyimpanan lokal",
      "Perbarui plugin lewat claude plugin update bila perlu"
    ]
  },
  {
    nama: "wshobson/agents",
    kategori: "Kumpulan skill",
    url: "https://github.com/wshobson/agents",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Kumpulan plugin, agent, skill, dan perintah yang bisa dipakai lintas berbagai tool coding AI.",
    pasang: `/plugin marketplace add wshobson/agents
/plugin install python-development@claude-code-workflows`,
    pakai: [
      "Tambahkan marketplace wshobson/agents ke Claude Code",
      "Pasang plugin atau skill tertentu sesuai kebutuhan",
      "Gunakan adapter bila dipakai di tool coding lain"
    ]
  },
  {
    nama: "github/awesome-copilot",
    kategori: "Kumpulan skill",
    url: "https://github.com/github/awesome-copilot",
    jenis: "Kumpulan link",
    agent: ["GitHub Copilot"],
    fungsi: "Kumpulan instruksi, agent, skill, hook, dan konfigurasi komunitas untuk GitHub Copilot.",
    pakai: [
      "Kunjungi awesome-copilot.github.com untuk mencari resource",
      "Saring instruksi, agent, atau skill sesuai kebutuhan",
      "Pakai file llms.txt jika ingin dibaca oleh AI agent"
    ]
  },
  {
    nama: "virgiliojr94/book-to-skill",
    kategori: "Dokumen & presentasi",
    url: "https://github.com/virgiliojr94/book-to-skill",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "OpenCode", "GitHub Copilot"],
    fungsi: "Mengubah buku teknis dan folder dokumen jadi skill agent terstruktur yang siap dipakai sebagai referensi.",
    pasang: `npx skills add virgiliojr94/book-to-skill`,
    pakai: [
      "Pasang skill lewat npx atau clone ke folder skills",
      "Arahkan ke buku atau folder dokumen yang ingin diolah",
      "Pakai skill hasil olahan saat bekerja di agent"
    ]
  },
  {
    nama: "AgriciDaniel/claude-seo",
    kategori: "Marketing",
    url: "https://github.com/AgriciDaniel/claude-seo",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex"],
    fungsi: "Plugin audit SEO di Claude Code untuk memeriksa teknis, kualitas konten, dan data terstruktur situs.",
    pasang: `/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo`,
    pakai: [
      "Pasang plugin claude-seo lewat marketplace Claude Code",
      "Berikan alamat website yang ingin diaudit",
      "Ikuti rencana tindakan berdasarkan prioritas hasil audit"
    ]
  },
  {
    nama: "vercel-labs/agent-skills",
    kategori: "Kumpulan skill",
    url: "https://github.com/vercel-labs/agent-skills",
    jenis: "Skill",
    agent: [],
    fungsi: "Koleksi resmi agent skill dari Vercel, termasuk skill untuk audit biaya dan performa proyek Vercel.",
    pasang: `npx skills add vercel-labs/agent-skills`,
    pakai: [
      "Pasang koleksi skill menggunakan npx skills add",
      "Jalankan vercel-optimize pada proyek Vercel yang sudah tayang",
      "Tinjau rute atau file yang ditunjuk dari hasil metrik"
    ]
  },
  {
    nama: "github/github-mcp-server",
    kategori: "Otomasi",
    url: "https://github.com/github/github-mcp-server",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Server MCP resmi GitHub untuk menghubungkan AI tool ke repo, issue, PR, dan alur kerja GitHub.",
    pasang: `claude mcp add github -e GITHUB_PERSONAL_ACCESS_TOKEN=$GITHUB_PAT -- docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server`,
    pakai: [
      "Siapkan token GITHUB_PAT untuk akses GitHub",
      "Tambahkan server MCP GitHub ke Claude Code lewat Docker",
      "Minta agent membaca kode, mengelola issue, atau PR"
    ]
  },
  {
    nama: "davila7/claude-code-templates",
    kategori: "Kumpulan skill",
    url: "https://github.com/davila7/claude-code-templates",
    jenis: "CLI",
    agent: ["Claude Code"],
    fungsi: "Katalog terbuka dan CLI untuk memasang agent, perintah, skill, hook, MCP, dan pengaturan Claude Code.",
    pasang: `npx claude-code-templates@latest`,
    pakai: [
      "Jalankan CLI npx claude-code-templates@latest",
      "Pilih komponen seperti skill, agent, atau MCP lewat flag",
      "Telusuri katalog komponen sesuai kebutuhan proyek"
    ]
  },
  {
    nama: "zarazhangrui/frontend-slides",
    kategori: "Dokumen & presentasi",
    url: "https://github.com/zarazhangrui/frontend-slides",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "OpenCode"],
    fungsi: "Skill untuk membuat presentasi HTML dari awal atau mengubah file PowerPoint menjadi slide web.",
    pasang: `/plugin marketplace add https://github.com/zarazhangrui/frontend-slides
/plugin install frontend-slides@frontend-slides`,
    pakai: [
      "Pasang plugin lewat marketplace atau clone ke folder skills",
      "Minta agent membuat slide HTML atau konversi file PowerPoint",
      "Sesuaikan tampilan slide tanpa perlu menulis CSS atau JS"
    ]
  },
  {
    nama: "wheresryan22/anatomy",
    kategori: "Desain web",
    url: "https://github.com/wheresryan22/anatomy",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Antigravity", "OpenCode"],
    fungsi: "Skill untuk menjelaskan konsep teknis lewat ilustrasi isometrik interaktif dalam bentuk SVG, WebGL, dan 3D.",
    pasang: `npx skills add wheresryan22/anatomy -g`,
    pakai: [
      "Pasang skill secara global lewat npx skills add",
      "Minta agent membuat figur yang menjelaskan ide teknis",
      "Lihat hasil ilustrasi isometrik interaktif yang dibuat"
    ]
  },
  {
    nama: "alchaincyf/huashu-design",
    kategori: "Desain web",
    url: "https://github.com/alchaincyf/huashu-design",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Cursor"],
    fungsi: "Skill desain untuk membuat prototipe web atau aplikasi, slide yang bisa diedit, animasi, dan infografis.",
    pasang: `npx skills add alchaincyf/huashu-design`,
    pakai: [
      "Pasang skill lewat npx atau clone ke folder skills",
      "Tulis satu kalimat kebutuhan desain dan sertakan aset brand bila ada",
      "Pilih arah desain dari opsi yang ditawarkan skill"
    ]
  },
  {
    nama: "oraios/serena",
    kategori: "Paham codebase",
    url: "https://github.com/oraios/serena",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Cursor", "OpenCode"],
    fungsi: "Toolkit MCP untuk pencarian, penyuntingan, refactoring, dan debugging kode secara semantik di level simbol.",
    pasang: `uv tool install -p 3.13 serena-agent`,
    pakai: [
      "Pasang serena-agent lewat perintah uv tool install",
      "Hubungkan Serena ke coding agent melalui protokol MCP",
      "Gunakan alat semantik saat menelusuri atau mengubah kode"
    ]
  }
);
