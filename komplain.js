function simpanKomplain() {
  let data = JSON.parse(localStorage.getItem("komplain")) || [];
  data.push({
    nama: nama.value,
    isi: isi.value,
    tanggal: new Date().toLocaleDateString()
  });
  localStorage.setItem("komplain", JSON.stringify(data));
  alert("Komplain terkirim");
}