// ==== Daftar Destinasi ====
const destinasi = [];
// ==== Tampilkan Daftar ====
const list = document.getElementById("dest-list");
list.innerHTML = destinasi.map(d =>
  `<div class="card">
    <img src="${d.gambar}" alt="${d.nama}">
    <h4>${d.nama}</h4>
    <button class="btn-detail" data-nama="${d.nama}">Lihat Detail</button>
  </div>`
).join("");

// ==== Fitur Modal Detail ====
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

document.querySelectorAll(".btn-detail").forEach(btn => {
  btn.addEventListener("click", e => {
    const nama = e.target.dataset.nama;
    const item = destinasi.find(d => d.nama === nama);
    modalTitle.innerText = item.nama;
    modalDesc.innerText = item.deskripsi;
    modal.classList.remove("hidden");
  });
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

// ==== Fitur Cuaca Acak ====
const cuacaList = ["Cerah ☀️", "Berawan ⛅", "Hujan 🌧️", "Cerah Berangin 💨"];
const suhu = Math.floor(Math.random() * 10) + 25;
const cuaca = cuacaList[Math.floor(Math.random() * cuacaList.length)];
document.getElementById("weather-info").innerText = `Cuaca di Lombok hari ini: ${cuaca}, Suhu: ${suhu}°C`;

// ==== Kalkulator Estimasi Biaya ====
document.getElementById("hitung").addEventListener("click", () => {
  const jarak = parseFloat(document.getElementById("jarak").value);
  const transport = document.getElementById("transport").value;
  if (isNaN(jarak) || jarak <= 0) {
    document.getElementById("hasil").innerText = "Masukkan jarak yang benar!";
    return;
  }

  let tarifPerKm;
  if (transport === "motor") tarifPerKm = 1500;
  else if (transport === "mobil") tarifPerKm = 4000;
  else tarifPerKm = 2500;

  const total = jarak * tarifPerKm;
  document.getElementById("hasil").innerText = `Estimasi biaya perjalanan: Rp ${total.toLocaleString("id-ID")}`;
});

// === Data destinasi wisata ===
const destinasiList = [
  {
    nama: "Pantai Senggigi",
    gambar: "assets/img/senggigi.jpg",
    deskripsi: "Keindahan pantai Lombok dengan pasir putih dan ombak lembut yang menenangkan.",
    fasilitas: "🏨 Penginapan | 🍴 Restoran | 🚗 Parkir | 🏄 Aktivitas Air"
  },
  {
    nama: "Gunung Rinjani",
    gambar: "assets/img/rinjani.jpeg",
    deskripsi: "Gunung tertinggi di Nusa Tenggara Barat dengan panorama luar biasa dan danau Segara Anak.",
    fasilitas: "🎒 Pendakian | ⛺ Camping | 🚙 Transportasi | 🍜 Warung"
  },
  {
    nama: "Desa Sade",
    gambar: "assets/img/budayalokal.jpg",
    deskripsi: "Desa adat suku Sasak yang mempertahankan tradisi dan budaya Lombok.",
    fasilitas: "🏡 Rumah Adat | 🎭 Pertunjukan Budaya | 🛍️ Kerajinan Tangan"
  },
  {
    nama: "Gili Trawangan",
    gambar: "assets/img/gili.jpg",
    deskripsi: "Pulau kecil dengan pantai eksotis, cocok untuk snorkeling dan diving.",
    fasilitas: "🤿 Snorkeling | 🚤 Diving | 🏖️ Pantai | 🍹 Bar Pantai"
  },
  {
    nama: "Danau Biru",
    gambar: "assets/img/danaubiru.png",
    deskripsi: "Danau alami dengan air berwarna biru jernih yang menakjubkan.",
    fasilitas: "🚣 Perahu | 🌳 Area Piknik | 📸 Spot Foto"
  },
  {
    nama: "Air Terjun Tiu Kelep",
    gambar: "assets/img/kelep.jpg",
    deskripsi: "Air terjun spektakuler di kaki Gunung Rinjani dengan pemandangan alam yang asri.",
    fasilitas: "🥾 Trekking | 🌿 Alam | 📷 Fotografi"
  },
  {
    nama: "Pantai Pink",
    gambar: "assets/img/pantaipink.webp",
    deskripsi: "Pantai unik dengan pasir berwarna pink yang memukau.",
    fasilitas: "🏖️ Pantai | 🤿 Snorkeling | 🚤 Perahu"
  },
  {
    nama: "Hutan Pinus",
    gambar: "assets/img/hutanpinus.webp",
    deskripsi: "Hutan pinus yang sejuk dan asri, cocok untuk bersantai dan berfoto.",
    fasilitas: "🌲 Trekking | 📸 Spot Foto | 🧺 Piknik"
  }
];

// === Tampilkan daftar destinasi di halaman ===
const destContainer = document.getElementById("dest-list");

destinasiList.forEach((dest) => {
  const card = document.createElement("div");
  card.className = "dest-card";
  card.innerHTML = `
    <img src="${dest.gambar}" alt="${dest.nama}">
    <h3>${dest.nama}</h3>
    <p>${dest.deskripsi}</p>
    <button class="btn-detail">Lihat Detail</button>
  `;
  card.querySelector(".btn-detail").addEventListener("click", () => {
    // Simpan data destinasi ke localStorage
    localStorage.setItem("detailDestinasi", JSON.stringify(dest));
    // Pindah ke halaman detail
    window.location.href = "detail.html";
  });
  destContainer.appendChild(card);
});