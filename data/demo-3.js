Object.assign(DEMO, {
  "AI SDK": {
    cocok: "Paling pas untuk aplikasi TypeScript yang ingin memakai beberapa penyedia model lewat antarmuka yang sama.",
    kurang: "Pakai SDK penyedia jika aplikasi bergantung pada fitur khusus yang belum didukung adaptor AI SDK.",
    contoh: ["Ringkasan tiket bantuan", "Asisten yang menjawab sambil mengetik", "Usulan judul artikel"],
    kode: `import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
const hasil = streamText({
  model: openai('gpt-4.1-mini'),
  prompt: 'Ringkas tiket ini: pesanan dibayar dua kali.',
});
for await (const bagian of hasil.textStream) process.stdout.write(bagian);`,
    keluaran: "Pelanggan melaporkan dua pembayaran untuk satu pesanan."
  },
  "Anthropic SDK": {
    cocok: "Paling pas untuk aplikasi yang memakai Claude lewat API Messages resmi.",
    kurang: "Pakai antarmuka lintas penyedia jika model perlu sering diganti tanpa mengubah cara memanggilnya.",
    contoh: ["Draf balasan tiket", "Intisari catatan rapat", "Umpan balik tulisan"],
    kode: `import Anthropic from '@anthropic-ai/sdk';
const claude = new Anthropic();
const pesan = await claude.messages.create({
  model: 'claude-sonnet-4-6',
  max_tokens: 100,
  messages: [{ role: 'user', content: 'Balas singkat: paket saya belum tiba.' }],
});
console.log(pesan.content.find((bagian) => bagian.type === 'text')?.text);`,
    keluaran: "Boleh kirim nomor pesanan? Kami akan cek posisi paket Anda."
  },
  "OpenAI SDK": {
    cocok: "Paling pas untuk aplikasi yang memakai Responses API OpenAI atau endpoint penyedia yang mendukung format yang sama.",
    kurang: "Pakai SDK penyedia lain jika layanan tersebut memiliki format atau fitur yang hanya tersedia lewat API aslinya.",
    contoh: ["Ringkasan ulasan toko", "Draf deskripsi barang", "Jawaban atas pertanyaan pelanggan"],
    kode: `import OpenAI from 'openai';
const klien = new OpenAI();
const respons = await klien.responses.create({
  model: 'gpt-4.1-mini',
  input: 'Buat deskripsi satu kalimat untuk botol minum 500 ml.',
});
console.log(respons.output_text);`,
    keluaran: "Botol minum 500 ml yang mudah dibawa untuk kegiatan sehari-hari."
  },
  "Google Gen AI SDK": {
    cocok: "Paling pas untuk aplikasi yang perlu mengirim teks dan gambar ke Gemini dalam satu permintaan.",
    kurang: "Pakai SDK lain jika aplikasi bergantung pada API model di luar ekosistem Gemini.",
    contoh: ["Keterangan foto produk", "Ringkasan isi poster", "Ekstraksi teks dari struk"],
    kode: `import { GoogleGenAI, createPartFromBase64 } from '@google/genai';
import { readFile } from 'node:fs/promises';
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const foto = await readFile('produk.jpg', 'base64');
const hasil = await ai.models.generateContent({
  model: 'gemini-2.5-flash',
  contents: ['Buat keterangan singkat untuk foto ini.', createPartFromBase64(foto, 'image/jpeg')],
});
console.log(hasil.text);`,
    keluaran: "Gelas keramik putih bergagang bulat di atas meja kayu."
  },
  "LangChain": {
    cocok: "Paling pas untuk merangkai model dan alat agar agen bisa mengambil data sebelum menjawab.",
    kurang: "Pakai SDK model langsung jika aplikasi hanya membutuhkan satu panggilan model per permintaan.",
    contoh: ["Asisten pengecek stok", "Pencarian dalam panduan internal", "Asisten status pengiriman"],
    kode: `import { createAgent, tool } from 'langchain';
import { ChatOpenAI } from '@langchain/openai';
import { z } from 'zod';
const cekStok = tool(async ({ sku }) => (sku === 'A12' ? 7 : 0), {
  name: 'cek_stok',
  description: 'Ambil jumlah stok berdasarkan SKU.',
  schema: z.object({ sku: z.string() }),
});
const agen = createAgent({ model: new ChatOpenAI({ model: 'gpt-4.1-mini' }), tools: [cekStok] });
const hasil = await agen.invoke({ messages: [{ role: 'user', content: 'Pakai alat untuk cek stok A12.' }] });
console.log(hasil.messages.at(-1).content);`,
    keluaran: "Stok A12 tersisa 7 unit."
  },
  "React": {
    cocok: "Paling pas untuk membangun tampilan dari komponen dengan state dan perilaku yang bisa dipakai ulang.",
    kurang: "Pakai HTML dan JavaScript biasa jika halaman hanya punya satu interaksi sederhana.",
    contoh: ["Panel detail pesanan", "Keranjang dengan jumlah barang", "Formulir pendaftaran bertahap"],
    kode: `import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
const h = React.createElement;
export default function DetailPesanan() {
  const [panel, setPanel] = React.useState('');
  return h('section', null,
    h('p', null, panel ? 'Detail terbuka' : 'Detail tertutup'),
    h(Accordion.Root, { type: 'single', collapsible: true, value: panel, onValueChange: setPanel },
      h(Accordion.Item, { value: 'kirim' },
        h(Accordion.Header, null, h(Accordion.Trigger, null, 'Pengiriman')),
        h(Accordion.Content, null, 'Tiba dalam 2 hari kerja.'))));
}
const pendekatan = 'Tiruan Accordion shadcn/ui yang dibangun di atas Radix UI';`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Detail pesanan</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6faf8;color:#19332d;font:16px system-ui;padding:16px}main{max-width:480px;margin:auto}h1{font-size:22px;margin:0 0 8px}p{margin:0 0 12px}h2{margin:0;font-size:16px}button{font:inherit;width:100%;min-height:44px;padding:8px 12px;text-align:left;color:#0f6b5c;background:white;border:1px solid #b8d4ca;border-radius:8px;cursor:pointer}button[data-state=open]{background:#0f6b5c;color:white}.item+.item{margin-top:8px}.isi{padding:8px 12px}
</style>
</head>
<body><main id="app"></main>
<script type="module">
import React from 'https://esm.sh/react@19.3.1';
import { createRoot } from 'https://esm.sh/react-dom@19.3.1/client?deps=react@19.3.1,react-dom@19.3.1';
import * as Accordion from 'https://esm.sh/@radix-ui/react-accordion@1.2.12?deps=react@19.3.1,react-dom@19.3.1';
const h = React.createElement;
const bagian = [
  ['kirim', 'Pengiriman', 'Tiba dalam 2 hari kerja.'],
  ['bayar', 'Pembayaran', 'Lunas lewat transfer bank.']
];
function Pesanan() {
  const [panel, setPanel] = React.useState('');
  const aktif = bagian.find(([id]) => id === panel);
  return h(React.Fragment, null,
    h('h1', null, 'Detail pesanan'),
    h('p', { 'aria-live': 'polite' }, aktif ? 'Terbuka: ' + aktif[1] : 'Pilih detail untuk dibuka.'),
    h(Accordion.Root, { type: 'single', collapsible: true, value: panel, onValueChange: setPanel },
      bagian.map(([id, judul, isi]) => h(Accordion.Item, { key: id, value: id, className: 'item' },
        h(Accordion.Header, null, h(Accordion.Trigger, null, judul)),
        h(Accordion.Content, { className: 'isi' }, isi)))));
}
createRoot(document.getElementById('app')).render(h(Pesanan));
<\/script>
</body>
</html>`
  },
  "Next.js": {
    cocok: "Paling pas untuk aplikasi React yang perlu halaman berdasarkan URL dan logika server dalam satu proyek.",
    kurang: "Pakai React dengan Vite jika aplikasi hanya butuh antarmuka klien dan API sudah tersedia terpisah.",
    contoh: ["Halaman produk berdasarkan ID", "Dasbor dengan akses pengguna", "Katalog dengan metadata per halaman"],
    kode: `import { notFound } from 'next/navigation';
const produk = { 'kopi-susu': 'Kopi Susu' };
export default async function HalamanProduk({ params }) {
  const { slug } = await params;
  const nama = produk[slug];
  if (!nama) notFound();
  return <h1>{nama}</h1>;
}`,
    keluaran: "Rute /produk/kopi-susu menampilkan judul Kopi Susu.\nRute /produk/teh menampilkan halaman 404."
  },
  "Vue": {
    cocok: "Paling pas untuk tampilan dengan banyak data turunan yang perlu ikut berubah saat pengguna mengedit pilihan.",
    kurang: "Pakai JavaScript biasa jika hanya satu elemen di halaman yang perlu diperbarui.",
    contoh: ["Total pesanan yang langsung berubah", "Pratinjau formulir profil", "Daftar menu dengan filter"],
    kode: `<script setup>
import { computed, ref } from 'vue';
const jumlah = ref(1);
const total = computed(() => jumlah.value * 18000);
<\/script>
<template>
  <input v-model.number="jumlah" type="range" min="1" max="8" aria-label="Jumlah gelas">
  <output>{{ jumlah }} gelas, Rp{{ total.toLocaleString('id-ID') }}</output>
</template>`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pesanan kopi</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6faf8;color:#19332d;font:16px system-ui;padding:16px}main{max-width:460px;margin:auto}h1{font-size:22px;margin:0 0 8px}p{margin:0 0 14px}label,output{display:block}input{width:100%;height:44px;accent-color:#0f6b5c;margin:0}output{padding:12px;background:white;border:1px solid #b8d4ca;border-radius:8px;color:#0f6b5c;font-weight:700}
</style>
</head>
<body>
<main id="app">
  <h1>Pesanan kopi</h1>
  <p>Rp18.000 per gelas</p>
  <label for="jumlah">Jumlah gelas: {{ jumlah }}</label>
  <input id="jumlah" v-model.number="jumlah" type="range" min="1" max="8">
  <output for="jumlah">Total Rp{{ total.toLocaleString('id-ID') }}</output>
</main>
<script type="module">
import { createApp, computed, ref } from 'https://cdn.jsdelivr.net/npm/vue@3.5.48/dist/vue.esm-browser.prod.js';
createApp({
  setup() {
    const jumlah = ref(1);
    const total = computed(() => jumlah.value * 18000);
    return { jumlah, total };
  }
}).mount('#app');
<\/script>
</body>
</html>`
  },
  "Svelte": {
    cocok: "Paling pas untuk komponen interaktif yang ingin memakai reaktivitas dan transisi bawaan lewat kompilasi.",
    kurang: "Pakai framework yang sudah dipakai tim jika proyek bergantung pada banyak komponen dari ekosistemnya.",
    contoh: ["Panel saringan yang meluncur", "Ringkasan pesanan yang bisa dilipat", "Rincian tagihan yang bisa dibuka"],
    kode: `<script>
  import { slide } from 'svelte/transition';
  let terbuka = $state(false);
  const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)');
<\/script>
<button aria-expanded={terbuka} onclick={() => terbuka = !terbuka}>Rincian tagihan</button>
{#if terbuka}
  <p transition:slide={{ duration: kurangiGerak.matches ? 0 : 240 }}>Total Rp42.000</p>
{/if}`,
    demo: `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tagihan kopi</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6faf8;color:#19332d;font:16px system-ui;padding:16px}main{max-width:460px;margin:auto}h1{font-size:22px;margin:0 0 12px}button{font:inherit;min-height:44px;padding:8px 14px;background:#0f6b5c;color:white;border:0;border-radius:8px;cursor:pointer}section{margin-top:12px;padding:8px 12px;background:white;border:1px solid #b8d4ca;border-radius:8px}p{margin:6px 0}
</style>
<script type="importmap">
{"imports":{"svelte":"https://esm.sh/svelte@5.63.0","svelte/":"https://esm.sh/svelte@5.63.0/"}}
<\/script>
</head>
<body>
<main id="app"></main>
<script type="module">
import { mount } from 'svelte';
import { compile } from 'svelte/compiler';
const sumber = '<script>'
  + 'import { slide } from "svelte/transition";'
  + 'let terbuka = $state(false);'
  + 'const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)");'
  + '<' + '/script>'
  + '<h1>Tagihan kopi</h1>'
  + '<button aria-expanded={terbuka} onclick={() => terbuka = !terbuka}>'
  + '{terbuka ? "Tutup rincian" : "Buka rincian"}</button>'
  + '{#if terbuka}<section aria-label="Rincian tagihan" transition:slide={{ duration: kurangiGerak.matches ? 0 : 240 }}>'
  + '<p>Kopi Rp36.000</p><p>Ongkir Rp6.000</p><p><strong>Total Rp42.000</strong></p>'
  + '</section>{/if}';
const { js } = compile(sumber, { filename: 'Tagihan.svelte', generate: 'client' });
const url = URL.createObjectURL(new Blob([js.code], { type: 'text/javascript' }));
try {
  const { default: Tagihan } = await import(url);
  mount(Tagihan, { target: document.getElementById('app') });
} finally {
  URL.revokeObjectURL(url);
}
<\/script>
</body>
</html>`
  },
  "Astro": {
    cocok: "Paling pas untuk blog, dokumentasi, atau portofolio yang sebagian besar halamannya berisi konten untuk dibaca.",
    kurang: "Pakai framework aplikasi jika sebagian besar halaman berbagi state yang terus berubah di klien.",
    contoh: ["Indeks artikel blog", "Galeri proyek portofolio", "Halaman panduan dengan pencarian interaktif"],
    kode: `---
import Pencarian from '../components/Pencarian.svelte';
const panduan = ['Mulai memakai aplikasi', 'Mengatur profil', 'Melacak pesanan'];
---
<h1>Panduan pengguna</h1>
<Pencarian client:idle judul={panduan} />
<ul>{panduan.map((judul) => <li>{judul}</li>)}</ul>`,
    keluaran: "Panduan pengguna\nMulai memakai aplikasi\nMengatur profil\nMelacak pesanan\nPencarian aktif saat browser senggang."
  }
});
