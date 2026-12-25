async function pasangLencana() {
  if (!localStorage.getItem(`sb-${new URL(URL_SUPABASE).hostname.split(".")[0]}-auth-token`)) return;
  await new Promise((resolve, reject) => {
    document.head.append(Object.assign(document.createElement("script"), {
      src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js",
      integrity: "sha256-TsO36HseQcOxHmL/OloGa7jzXMGKnwbql+A+1YlSt4I=",
      crossOrigin: "anonymous",
      onload: resolve,
      onerror: reject,
    }));
  });
  const { data } = await window.supabase.createClient(URL_SUPABASE, KUNCI_SUPABASE, { auth: { flowType: "pkce" } }).rpc("perlu_dicek");
  for (const [halaman, jumlah] of Object.entries(data?.[0] ?? {})) {
    if (!jumlah) continue;
    const angka = Object.assign(document.createElement("span"), { className: "lencana", textContent: jumlah });
    angka.append(Object.assign(document.createElement("span"), { className: "sr-only", textContent: " perlu dicek" }));
    document.querySelector(`#nav > a[href="${{ kiriman: "kontribusi.html", tierlist: "tierlist.html" }[halaman]}"]`).append(angka);
  }
}

pasangLencana().catch(() => {});
