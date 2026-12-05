/* ==========================================================
   ANUFEST – script.js
   Fungsi: bikin poster band (kolase kanan + background buram)
   dari satu daftar data, jadi gampang ganti/tambah band.
   ========================================================== */

/* ---------- 1. DATA BAND ----------
   name  : nama band (tampil di poster)
   day   : hari tampil
   img   : (opsional) path gambar poster asli, misal "img/band1.jpg"
           kalau kosong, poster pakai gradasi warna (c1 -> c2) sebagai placeholder
   c1,c2 : warna gradasi placeholder

   5 band pertama = poster utama di kanan (urutan 1 = paling besar di tengah).
   Sisanya cuma dipakai untuk background buram. */
const bands = [
  { name: "Nada Senja",   day: "Headliner",  img: "", c1: "#8a4dff", c2: "#1a0640" },
  { name: "Kopi Hitam",   day: "Sabtu",      img: "", c1: "#ffffff", c2: "#6a3bd6" },
  { name: "Langit Malam", day: "Minggu",     img: "", c1: "#4b1fa8", c2: "#08040f" },
  { name: "Raungan",      day: "Sabtu",      img: "", c1: "#b48cff", c2: "#2a0a5e" },
  { name: "Fajar Biru",   day: "Minggu",     img: "", c1: "#2a0a5e", c2: "#8a4dff" },
  { name: "Sore Hari",    day: "Sabtu",      img: "", c1: "#6a3bd6", c2: "#ffffff" },
  { name: "Gelombang",    day: "Minggu",     img: "", c1: "#08040f", c2: "#4b1fa8" },
  { name: "Bising Kota",  day: "Sabtu",      img: "", c1: "#8a4dff", c2: "#08040f" },
  { name: "Lampu Jalan",  day: "Minggu",     img: "", c1: "#d9c6ff", c2: "#4b1fa8" },
  { name: "Aspal Basah",  day: "Sabtu",      img: "", c1: "#2a0a5e", c2: "#b48cff" }
];

/* ---------- 2. FUNGSI BIKIN SATU POSTER ----------
   index dipakai untuk delay animasi muncul bergantian (lihat --i di CSS) */
function createPoster(band, index) {
  const el = document.createElement("article");
  el.className = "poster";
  el.style.setProperty("--c1", band.c1);
  el.style.setProperty("--c2", band.c2);
  el.style.setProperty("--i", index);

  // Kalau ada gambar asli, tampilkan di belakang teks
  if (band.img) {
    const img = document.createElement("img");
    img.src = band.img;
    img.alt = "Poster " + band.name;
    el.appendChild(img);
  }

  const name = document.createElement("h3");
  name.className = "poster__name";
  name.textContent = band.name;

  const day = document.createElement("p");
  day.className = "poster__day";
  day.textContent = band.day;

  el.append(name, day);
  return el;
}

/* ---------- 3. ISI KOLASE POSTER UTAMA (5 band pertama) ---------- */
const postersBox = document.getElementById("posters");
bands.slice(0, 5).forEach((band, i) => {
  postersBox.appendChild(createPoster(band, i));
});

/* ---------- 4. ISI BACKGROUND BURAM ----------
   Daftar band diulang-ulang sampai grid penuh */
const bgBox = document.getElementById("bgPosters");
for (let i = 0; i < 40; i++) {
  bgBox.appendChild(createPoster(bands[i % bands.length], 0));
}

/* ---------- 5. TOMBOL BELI TIKET ----------
   Sekarang cukup link biasa ke beli-tiket.html (diatur di href).
   Bagian ini disiapkan kalau nanti mau nambah logika, misal cek stok
   atau simpan pilihan user sebelum pindah halaman. */
document.getElementById("btnBuy").addEventListener("click", () => {
  // contoh nanti: console.log("User menuju halaman beli tiket");
});
