const data = JSON.parse(localStorage.getItem("pembayaran")) || [];

const totalBayar = data.map(d => d.jumlah);
const nama = data.map(d => d.nama);

new Chart(document.getElementById("chartPembayaran"), {
  type: "bar",
  data: {
    labels: nama,
    datasets: [{
      label: "Pembayaran IPL",
      data: totalBayar
    }]
  }
});