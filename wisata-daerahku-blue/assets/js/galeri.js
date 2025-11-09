document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  // Data foto galeri
  const photos = [
    { src: "assets/img/senggigi.jpg", nama: "Pantai Senggigi" },
    { src: "assets/img/budayalokal.jpg", nama: "Desa Sade" },
    { src: "assets/img/danaubiru.png", nama: "Danau Biru" },
    { src: "assets/img/rinjani.jpeg", nama: "Gunung Rinjani" },
    { src: "assets/img/anak.jpg", nama: "Danau Segara Anak" },
    { src: "assets/img/bukitmerse.jpg", nama: "Bukit Merese" },
    { src: "assets/img/gili.jpg", nama: "Gili Trawangan" },
    { src: "assets/img/hutanpinus.webp", nama: "Hutan Pinus" },
    { src: "assets/img/alam.jpg", nama: "alam" }
  ];

  // Menampilkan galeri
  photos.forEach(photo => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.nama}">
      <div class="overlay">${photo.nama}</div>
    `;
    item.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = photo.src;
    });
    gallery.appendChild(item);
  });

  // Tutup lightbox saat diklik
  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
});
