// DATA: [tanggal, kopi, waktu, pembayaran, jumlah] (dari data.js)
const namaBulan = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const waktuUrut = ["Morning","Afternoon","Night"];
const waktuLabel = { Morning: "Pagi", Afternoon: "Siang", Night: "Malam" };

const rows = DATA.map(([tgl, kopi, waktu, bayar, uang]) => ({
  bulan: tgl.slice(0, 7), kopi, waktu, bayar, uang
}));
const semuaBulan = [...new Set(rows.map(r => r.bulan))].sort();
const labelBulan = b => namaBulan[+b.slice(5) - 1] + " " + b.slice(2, 4);
const semuaKopi = [...new Set(rows.map(r => r.kopi))];

const angka = n => Math.round(n).toLocaleString("id-ID");
const sum = a => a.reduce((s, r) => s + r.uang, 0);
const palet = ["#2b2320","#2a7f78","#d9982b","#8a5a3c","#6fa8a2","#b9a58f","#c0583f","#7a8c99"];

Chart.defaults.font.family = '"Source Sans 3", system-ui, sans-serif';
Chart.defaults.color = "#6a625d";
Chart.defaults.animation = false;

const select = document.getElementById("kopi");
select.add(new Option("Semua menu", "ALL"));
semuaKopi.sort().forEach(k => select.add(new Option(k, k)));

// Bar: pendapatan per menu (urut terbesar), tidak berubah oleh filter
const perKopi = semuaKopi
  .map(k => ({ k, total: sum(rows.filter(r => r.kopi === k)) }))
  .sort((a, b) => b.total - a.total);

const lineChart = new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: { labels: semuaBulan.map(labelBulan), datasets: [{
    label: "Pendapatan", data: [], borderColor: "#2a7f78",
    backgroundColor: "rgba(42,127,120,.14)", fill: true, tension: .3,
    pointRadius: 4, pointBackgroundColor: "#2a7f78"
  }]},
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false },
      tooltip: { callbacks: { label: c => "Pendapatan: " + angka(c.parsed.y) } } },
    scales: { y: { beginAtZero: true, ticks: { callback: v => angka(v) } } }
  }
});

const barChart = new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: { labels: perKopi.map(p => p.k), datasets: [{
    label: "Pendapatan", data: perKopi.map(p => p.total),
    backgroundColor: [], borderRadius: 4 }]},
  options: {
    indexAxis: "y", responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false },
      tooltip: { callbacks: { label: c => "Pendapatan: " + angka(c.parsed.x) } } },
    scales: { x: { ticks: { callback: v => angka(v) } } }
  }
});

const pieChart = new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: { labels: waktuUrut.map(w => waktuLabel[w]), datasets: [{
    data: [], backgroundColor: ["#d9982b","#2a7f78","#2b2320"],
    borderColor: "#fff", borderWidth: 2 }]},
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: "bottom" },
      tooltip: { callbacks: { label: c => `${c.label}: ${c.parsed} transaksi` } } }
  }
});

function update() {
  const pilih = select.value;
  const data = pilih === "ALL" ? rows : rows.filter(r => r.kopi === pilih);
  const nama = pilih === "ALL" ? "semua menu" : pilih;

  // Line: pendapatan per bulan
  const perBulan = semuaBulan.map(b => sum(data.filter(r => r.bulan === b)));
  lineChart.data.datasets[0].data = perBulan;
  lineChart.update();
  document.getElementById("line-title").textContent = "Pendapatan per bulan: " + nama;

  // Bar: sorot menu terpilih
  barChart.data.datasets[0].backgroundColor = perKopi.map(p =>
    pilih === "ALL" || p.k === pilih ? "#8a5a3c" : "#d8cfc7");
  barChart.update();

  // Pie: jumlah transaksi per waktu
  pieChart.data.datasets[0].data = waktuUrut.map(w => data.filter(r => r.waktu === w).length);
  pieChart.update();
  document.getElementById("pie-title").textContent = "Porsi transaksi per waktu: " + nama;

  // Kartu ringkasan
  const total = sum(data);
  const iBest = perBulan.indexOf(Math.max(...perBulan));
  document.getElementById("stat-total").textContent = angka(total);
  document.getElementById("stat-count").textContent = angka(data.length);
  document.getElementById("stat-avg").textContent = angka(total / data.length);
  document.getElementById("stat-best").textContent = labelBulan(semuaBulan[iBest]);
}
select.addEventListener("change", update);
update();