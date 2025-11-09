const form = document.getElementById('review-form');
const ulasanList = document.getElementById('ulasan-list');

form.addEventListener('submit', e => {
  e.preventDefault();

  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;
  const pesan = document.getElementById('pesan').value;

  // Validasi sederhana email
  if (!email.includes('@') || !email.includes('.')) {
    alert('Masukkan email yang valid.');
    return;
  }

  // Buat elemen ulasan
  const item = document.createElement('div');
  item.classList.add('review-item');
  item.innerHTML = `
    <strong>${nama}</strong> <span class="email">&lt;${email}&gt;</span>
    <p>${pesan}</p>
    <button class="hapus-btn">Hapus ❌</button>
  `;

  // Tambahkan ke atas daftar
  ulasanList.prepend(item);

  // Konfirmasi
  alert(`Terima kasih, ${nama}! Ulasan Anda telah dikirim.`);

  // Reset form
  form.reset();

  // Tombol hapus
  const hapusBtn = item.querySelector('.hapus-btn');
  hapusBtn.addEventListener('click', () => {
    const konfirmasi = confirm('Yakin ingin menghapus ulasan ini?');
    if (konfirmasi) {
      item.remove();
      alert('Ulasan berhasil dihapus.');
    }
  });
});
