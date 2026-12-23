REPO.push(
  {
    nama: "op7418/guizang-ppt-skill",
    kategori: "Dokumen & presentasi",
    url: "https://github.com/op7418/guizang-ppt-skill",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Cursor"],
    fungsi: "Membuat slide presentasi HTML satu file dengan pilihan gaya majalah atau Swiss serta mode pembicara.",
    pasang: `npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill`,
    pakai: [
      "Pasang skill ke folder agent yang didukung.",
      "Pilih gaya majalah elektronik atau gaya Swiss.",
      "Minta agent membuat slide HTML, gambar pendukung, atau sampul."
    ]
  },
  {
    nama: "NVIDIA/SkillSpector",
    kategori: "Keamanan",
    url: "https://github.com/NVIDIA/SkillSpector",
    jenis: "CLI",
    agent: ["Claude Code", "Codex", "Gemini CLI", "OpenCode"],
    fungsi: "Memindai skill agent AI untuk mendeteksi kerentanan dan pola berbahaya sebelum dipasang.",
    pasang: `uv tool install --python 3.13 skillspector`,
    pakai: [
      "Pasang alat pemindai melalui uv atau pipx.",
      "Pindai skill agent AI sebelum dipasang.",
      "Tinjau risiko keamanan atau prompt injection yang ditemukan."
    ]
  },
  {
    nama: "phuryn/pm-skills",
    kategori: "Kumpulan skill",
    url: "https://github.com/phuryn/pm-skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode"],
    fungsi: "Kumpulan plugin dan skill manajemen produk dari tahap riset, strategi, hingga peluncuran.",
    pasang: `claude plugin marketplace add phuryn/pm-skills
claude plugin install pm-toolkit@pm-skills`,
    pakai: [
      "Tambahkan marketplace plugin ke Claude Code.",
      "Pasang plugin sesuai kebutuhan seperti strategi, riset, atau toolkit.",
      "Gunakan skill dan alur kerja yang tersedia untuk keputusan produk."
    ]
  },
  {
    nama: "OthmanAdi/planning-with-files",
    kategori: "Alur kerja",
    url: "https://github.com/OthmanAdi/planning-with-files",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Menyimpan tujuan, koreksi, dan hasil tes di file Markdown agar agent bisa melanjutkan kerja setelah reset konteks.",
    pasang: `npx skills add OthmanAdi/planning-with-files --skill planning-with-files -g`,
    pakai: [
      "Pasang skill secara global ke agent.",
      "Simpan tujuan, koreksi, dan hasil tes di tiga file Markdown.",
      "Lanjutkan tugas yang sama setelah reset konteks atau pindah tangan."
    ]
  },
  {
    nama: "Vincentwei1021/video-shotcraft",
    kategori: "Video & media",
    url: "https://github.com/Vincentwei1021/video-shotcraft",
    jenis: "Skill",
    agent: ["Claude Code", "Codex"],
    fungsi: "Membuat video promo produk yang bisa diedit dengan Remotion dari tangkapan halaman asli.",
    pasang: `npx skills add Vincentwei1021/video-shotcraft`,
    pakai: [
      "Pasang skill ke Claude Code atau Codex.",
      "Minta agent membuat video promo untuk produk Anda.",
      "Agent merekam halaman asli lalu menyusun adegan dengan Remotion."
    ]
  },
  {
    nama: "google/skills",
    kategori: "Kumpulan skill",
    url: "https://github.com/google/skills",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Antigravity"],
    fungsi: "Kumpulan skill resmi untuk membantu agent bekerja dengan produk dan teknologi Google.",
    pasang: `npx skills add google/skills`,
    pakai: [
      "Jalankan perintah pasang lalu pilih skill yang dibutuhkan.",
      "Tentukan target agent dan cakupan proyek atau global.",
      "Jalankan npx skills update untuk memperbarui skill."
    ]
  },
  {
    nama: "latent-spaces/brag",
    kategori: "Video & media",
    url: "https://github.com/latent-spaces/brag",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor"],
    fungsi: "Mengubah proyek yang baru dibuat menjadi video peluncuran singkat lengkap dengan musik dan teks promosi.",
    pasang: `npx skills add https://github.com/latent-spaces/brag --skill brag`,
    pakai: [
      "Pasang skill atau plugin brag ke agent.",
      "Jalankan /brag pada proyek yang sudah selesai dibuat.",
      "Terima video peluncuran singkat beserta teks untuk dibagikan."
    ]
  },
  {
    nama: "google-labs-code/stitch-skills",
    kategori: "Desain web",
    url: "https://github.com/google-labs-code/stitch-skills",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Kumpulan skill dan plugin desain yang terhubung dengan server MCP Google Stitch.",
    pasang: `npx skills add google-labs-code/stitch-skills --skill '*'`,
    pakai: [
      "Buat kunci API Stitch lalu tambahkan server MCP stitch.",
      "Pasang kumpulan skill ke agent coding Anda.",
      "Gunakan skill desain bersama server MCP Google Stitch."
    ]
  },
  {
    nama: "kajisho5/ffmpeg-skill",
    kategori: "Video & media",
    url: "https://github.com/kajisho5/ffmpeg-skill",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor"],
    fungsi: "Editor video lokal berbasis FFmpeg untuk agent coding dengan dukungan MCP tanpa cloud.",
    pasang: `npx ffmpeg-skill
npx ffmpeg-skill setup`,
    pakai: [
      "Jalankan npx ffmpeg-skill dan setup untuk menyiapkan alat.",
      "Jalankan npx ffmpeg-skill doctor untuk memeriksa lingkungan.",
      "Minta agent mengedit rekaman atau membuat klip lokal."
    ]
  },
  {
    nama: "gamedev-skills/awesome-gamedev-agent-skills",
    kategori: "Game",
    url: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cursor", "OpenCode", "GitHub Copilot"],
    fungsi: "Kumpulan skill pengembangan game untuk berbagai mesin seperti Godot, Unity, Unreal, dan Phaser.",
    pasang: `npx skills add gamedev-skills/awesome-gamedev-agent-skills -y`,
    pakai: [
      "Jalankan perintah pasang di folder proyek game.",
      "Ceritakan ide game atau fitur yang ingin dibuat.",
      "Agent memilih skill sesuai mesin dan menguji hasilnya."
    ]
  },
  {
    nama: "nidhinjs/prompt-master",
    kategori: "Kumpulan skill",
    url: "https://github.com/nidhinjs/prompt-master",
    jenis: "Skill",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "GitHub Copilot"],
    fungsi: "Membantu agent menulis prompt yang tepat untuk berbagai alat AI dengan konteks lengkap.",
    pasang: `git clone https://github.com/nidhinjs/prompt-master.git ~/.claude/skills/prompt-master`,
    pakai: [
      "Salin repo ke folder skills Claude Code.",
      "Sebutkan alat AI tujuan yang ingin dibuatkan prompt.",
      "Pakai prompt hasil skill untuk langsung dijalankan di alat tersebut."
    ]
  },
  {
    nama: "Orchestra-Research/AI-Research-SKILLs",
    kategori: "Tulisan & riset",
    url: "https://github.com/Orchestra-Research/AI-Research-SKILLs",
    jenis: "Plugin + skill",
    agent: ["Claude Code", "Codex", "Gemini CLI", "Cursor", "OpenCode"],
    fungsi: "Pustaka skill riset dan rekayasa AI dari tahap ide, pelatihan model, hingga penulisan makalah.",
    pasang: `npx @orchestra-research/ai-research-skills`,
    pakai: [
      "Pasang pustaka skill melalui npx atau marketplace plugin.",
      "Pilih kategori skill seperti fine-tuning atau inference.",
      "Gunakan list untuk melihat skill dan update untuk memperbarui."
    ]
  },
  {
    nama: "yusufkaraaslan/Skill_Seekers",
    kategori: "Dokumentasi & browser",
    url: "https://github.com/yusufkaraaslan/Skill_Seekers",
    jenis: "CLI",
    agent: ["Claude Code", "Codex"],
    fungsi: "Mengubah situs dokumentasi, repo GitHub, dan PDF menjadi skill agent lengkap dengan file SKILL.md.",
    pasang: `git clone https://github.com/yusufkaraaslan/Skill_Seekers.git`,
    pakai: [
      "Salin repo ke komputer lokal.",
      "Konversi dokumentasi, repo, atau PDF menjadi skill.",
      "Edit hasil SKILL.md secara lokal lalu pasang ke proyek."
    ]
  },
  {
    nama: "czlonkowski/n8n-mcp",
    kategori: "Otomasi",
    url: "https://github.com/czlonkowski/n8n-mcp",
    jenis: "MCP server",
    agent: ["Claude Code", "Codex", "Antigravity", "Cursor", "GitHub Copilot"],
    fungsi: "Server MCP agar asisten AI bisa mengoperasikan, mengedit, menguji, dan mendebug alur kerja n8n.",
    pakai: [
      "Ikuti panduan pemasangan server MCP di README repo.",
      "Hubungkan server MCP n8n ke asisten AI yang didukung.",
      "Minta asisten mengedit, memvalidasi, atau menguji alur n8n."
    ]
  }
);
