import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import { Inflate } from "npm:fflate@0.8.2";
import { periksa } from "./periksa.js";

const ASAL = "https://azazeldx.github.io";
const KEPALA = {
  "access-control-allow-origin": ASAL,
  "access-control-allow-headers": "authorization, x-client-info, apikey, content-type",
  "access-control-allow-methods": "POST",
  "content-type": "application/json",
  vary: "origin",
};
const layanan = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function jawab(isi: unknown, status = 200) {
  return new Response(JSON.stringify(isi), { status, headers: KEPALA });
}

async function cekVirusTotal(sha256: string) {
  const kunci = Deno.env.get("VIRUSTOTAL_KEY");
  if (!kunci) return "tidak dicek";
  try {
    const respons = await fetch(`https://www.virustotal.com/api/v3/files/${sha256}`, {
      headers: { "x-apikey": kunci },
      signal: AbortSignal.timeout(10000),
    });
    if (respons.status === 404) return "belum dikenal";
    if (!respons.ok) return "tidak dicek";
    const { malicious = 0, suspicious = 0 } = (await respons.json()).data.attributes.last_analysis_stats;
    return malicious + suspicious > 0 ? "berbahaya" : "aman";
  } catch {
    return "tidak dicek";
  }
}

Deno.serve(async (permintaan) => {
  if (permintaan.method === "OPTIONS") return new Response(null, { status: 204, headers: KEPALA });
  if (permintaan.method !== "POST") return jawab({ pesan: "Metode tidak didukung." }, 405);
  try {
    const token = permintaan.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1] ?? "";
    if (!token) return jawab({ pesan: "Masuk dengan Google dulu." }, 401);
    const { data: { user } } = await layanan.auth.getUser(token);
    if (!user) return jawab({ pesan: "Masuk dengan Google dulu." }, 401);
    const tubuh = await permintaan.json().catch(() => null);
    const path = tubuh && typeof tubuh === "object" ? (tubuh as Record<string, unknown>).path : null;
    const cocok = typeof path === "string" && path.length <= 200
      ? path.match(/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/[A-Za-z0-9][A-Za-z0-9._-]*\.(pdf|txt|docx?)$/i)
      : null;
    const jenis = cocok && cocok[1] === cocok[1].toLowerCase() ? cocok[2].toLowerCase() : null;
    if (!jenis) return jawab({ pesan: "Berkas tidak valid." }, 400);
    const pemilik = cocok![1];
    if (pemilik !== user.id) {
      const sebagaiPengguna = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: { headers: { authorization: `Bearer ${token}` } },
      });
      const { data: admin } = await sebagaiPengguna.rpc("saya_admin");
      if (admin !== true) return jawab({ pesan: "Berkas ini bukan milikmu." }, 403);
    }

    const { data: giliran, error: galatGiliran } = await layanan.rpc("mulai_pindai", { path_berkas: path });
    if (galatGiliran) throw galatGiliran;
    if (!giliran.length) return jawab({ pesan: "Berkas tidak ditemukan." }, 404);
    if (giliran[0].status !== "proses") return jawab({ status: giliran[0].status, alasan: giliran[0].alasan });
    if (!giliran[0].boleh) return jawab({ pesan: "Berkas ini sedang dipindai. Coba lagi sebentar lagi." }, 409);

    const { data: berkas, error: galatUnduh } = await layanan.storage.from("kiriman").download(path);
    if (galatUnduh) throw galatUnduh;
    const isi = new Uint8Array(await berkas.arrayBuffer());
    const sha256 = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", isi)), (b) => b.toString(16).padStart(2, "0")).join("");
    let alasan = periksa(isi, jenis, Inflate);
    const virustotal = alasan ? "tidak dicek" : await cekVirusTotal(sha256);
    if (virustotal === "berbahaya") alasan = "Dikenali sebagai berkas berbahaya oleh antivirus.";
    const status = alasan ? "bahaya" : "bersih";
    const { data: tersimpan, error: galatSimpan } = await layanan
      .from("pindaian")
      .update({ status, alasan, sha256, virustotal })
      .eq("path", path)
      .eq("status", "proses")
      .select("status, alasan, virustotal");
    if (galatSimpan) throw galatSimpan;
    if (!tersimpan.length) {
      const { data: kini, error: galatKini } = await layanan
        .from("pindaian")
        .select("status, alasan, virustotal")
        .eq("path", path)
        .maybeSingle();
      if (galatKini) throw galatKini;
      if (kini) return jawab({ status: kini.status, alasan: kini.alasan, virustotal: kini.virustotal });
    }
    if (alasan) {
      const { error } = await layanan.storage.from("kiriman").remove([path]);
      if (error) console.error("Gagal menghapus berkas berbahaya", error.message);
    }
    return jawab({ status, alasan, virustotal });
  } catch (galat) {
    console.error("Pemindaian gagal", galat instanceof Error ? galat.message : JSON.stringify(galat));
    return jawab({ pesan: "Berkas gagal dipindai. Coba lagi sebentar lagi." }, 500);
  }
});
