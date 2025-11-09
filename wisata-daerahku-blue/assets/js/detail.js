// Ambil data dari localStorage
document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("detailDestinasi"));

  if (!data) {
    document.body.innerHTML = "<h2 style='text-align:center;margin-top:50px;'>❌ Tidak ada data destinasi ditemukan.</h2>";
    return;
  }

  document.getElementById("detail-img").src = data.gambar;
  document.getElementById("detail-title").textContent = data.nama;
  document.getElementById("detail-desc").textContent = data.deskripsi;
  document.getElementById("detail-fasilitas").innerHTML = `<strong>Fasilitas:</strong> ${data.fasilitas}`;
});

const stars = document.querySelectorAll('.star');
const rateText = document.getElementById('rate-text');

stars.forEach(star => {
  star.addEventListener('click', () => {
    const rating = star.getAttribute('data-rate');
    stars.forEach(s => s.classList.remove('active'));
    for (let i = 0; i < rating; i++) stars[i].classList.add('active');
    rateText.textContent = `Kamu memberi rating ${rating} ⭐ untuk destinasi ini.`;
  });
});
// === Bagian Ulasan ===
document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("detailDestinasi"));
  if (!data) return;

  const form = document.getElementById("ulasan-form");
  const daftar = document.getElementById("daftar-ulasan");
  const storageKey = `ulasan_${data.nama}`;

  // Ambil ulasan tersimpan
  let ulasanList = JSON.parse(localStorage.getItem(storageKey)) || [];

  // Tampilkan ulang ulasan
  function renderUlasan() {
    daftar.innerHTML = "";
    if (ulasanList.length === 0) {
      daftar.innerHTML = "<p class='kosong'>Belum ada ulasan.</p>";
      return;
    }
    ulasanList.forEach((u, i) => {
      const div = document.createElement("div");
      div.className = "ulasan-item";
      div.innerHTML = `
        <strong>${u.nama}</strong>
        <p>${u.pesan}</p>
        <button class="hapus-ulasan" data-index="${i}">Hapus</button>
      `;
      daftar.appendChild(div);
    });
  }
  renderUlasan();

  // Tambah ulasan baru
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("ulasan-nama").value.trim();
    const pesan = document.getElementById("ulasan-pesan").value.trim();

    if (!nama || !pesan) return alert("Mohon isi semua kolom!");

    ulasanList.push({ nama, pesan });
    localStorage.setItem(storageKey, JSON.stringify(ulasanList));
    renderUlasan();

    form.reset();
    alert("Terima kasih atas ulasan Anda! 🌟");
  });

  // Hapus ulasan
  daftar.addEventListener("click", (e) => {
    if (e.target.classList.contains("hapus-ulasan")) {
      const index = e.target.dataset.index;
      if (confirm("Yakin ingin menghapus ulasan ini?")) {
        ulasanList.splice(index, 1);
        localStorage.setItem(storageKey, JSON.stringify(ulasanList));
        renderUlasan();
      }
    }
  });
});
