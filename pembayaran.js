function simpanPembayaran() {
  let data = JSON.parse(localStorage.getItem("pembayaran")) || [];

  data.push({
    nama: nama.value,
    jumlah: jumlah.value,
    metode: metode.value,
    tanggal: new Date().toLocaleDateString()
  });

  localStorage.setItem("pembayaran", JSON.stringify(data));
  alert("Pembayaran berhasil disimpan");
}