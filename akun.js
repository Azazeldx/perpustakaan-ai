const URL_SUPABASE = "https://pdtthbcwqwxasjgmdvxq.supabase.co";
const KUNCI_SUPABASE = "sb_publishable_aQn13kcgPQU7m_OGwbGM3w_FuDTz5EC";

const statusEl = document.querySelector("#status");
const logoGoogle = document.createElement("template");
logoGoogle.innerHTML = '<svg viewBox="0 0 48 48" width="24" height="24" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
let klien;
let pengguna;
let admin = false;

function pesan(teks, error = false) {
  statusEl.textContent = teks;
  statusEl.dataset.error = error ? "true" : "false";
  statusEl.scrollIntoView({ block: "nearest" });
}

function elemen(tag, teks, kelas) {
  const hasil = document.createElement(tag);
  if (teks !== undefined) hasil.textContent = teks;
  if (kelas) hasil.className = kelas;
  return hasil;
}

function tombol(teks, aksi) {
  const hasil = elemen("button", teks, "tombol");
  hasil.type = "button";
  hasil.addEventListener("click", aksi);
  return hasil;
}

function pesanError(error, fallback = "Terjadi masalah jaringan. Coba lagi.") {
  const teks = error?.message || "";
  return !teks || /fetch|network/i.test(teks) ? fallback : teks;
}

function urlAman(teks) {
  try {
    const url = new URL(teks);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function fotoAkun(alamat) {
  if (!urlAman(alamat)) return "";
  const foto = document.createElement("img");
  foto.src = urlAman(alamat);
  foto.referrerPolicy = "no-referrer";
  foto.alt = "";
  return foto;
}

function formatTanggal(teks) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(teks));
}

function tombolGoogle(sebelumMasuk) {
  const masuk = tombol("Masuk dengan Google", async () => {
    sebelumMasuk?.();
    const { error } = await klien.auth.signInWithOAuth({ provider: "google", options: { redirectTo: new URL("kontribusi.html", location.href).href } });
    if (error) pesan(pesanError(error), true);
  });
  masuk.classList.add("masuk-google");
  masuk.prepend(logoGoogle.content.cloneNode(true));
  return masuk;
}

function tombolKeluar() {
  return tombol("Keluar", async () => {
    const { error } = await klien.auth.signOut();
    if (error) pesan(pesanError(error), true);
    else location.reload();
  });
}

async function ambilAkun() {
  if (!window.supabase) {
    pesan("Halaman gagal dimuat. Cek koneksi lalu refresh.", true);
    return false;
  }
  klien = window.supabase.createClient(URL_SUPABASE, KUNCI_SUPABASE, { auth: { flowType: "pkce" } });
  const errorOAuth = new URLSearchParams(location.search).get("error_description");
  if (errorOAuth) pesan(errorOAuth, true);
  const { data, error } = await klien.auth.getSession();
  if (error) {
    pesan(pesanError(error), true);
    return false;
  }
  pengguna = data.session?.user;
  if (pengguna) {
    const hasil = await klien.rpc("saya_admin");
    admin = !hasil.error && hasil.data === true;
  }
  return true;
}
