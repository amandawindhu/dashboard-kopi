# Dashboard Penjualan Kedai Kopi

Dashboard visualisasi data berbasis web untuk transaksi sebuah kedai kopi (Maret 2024 – Maret 2025).
Dibuat untuk tugas mandiri Web Visualization (pertemuan ke-14).

## Fitur
- Dropdown **menu kopi** yang memperbarui line chart, pie chart, sorotan bar chart, dan kartu ringkasan.
- **Line Chart**: pendapatan per bulan.
- **Bar Chart**: pendapatan per menu kopi.
- **Pie Chart**: porsi transaksi pagi, siang, dan malam.
- **Kartu ringkasan**: total pendapatan, jumlah transaksi, rata-rata per transaksi, bulan terbaik.
- Responsif untuk desktop dan smartphone.

## Teknologi
HTML, CSS, JavaScript, [Chart.js](https://www.chartjs.org/) 4.4.1 (via CDN).

## Dataset
[Coffee Store Sales](https://www.kaggle.com/datasets/reignrichard/coffee-store-sales) dari Kaggle (lisensi CC0).
3.636 transaksi dengan kolom tanggal, jam, metode pembayaran, jumlah uang, nama kopi, dan waktu.
Satuan uang mengikuti dataset asli. Kolom `card` (ID kartu anonim) tidak dipakai.

- `data/coffee_sales.csv`: data mentah yang dipakai.
- `data.js`: data yang sama dalam format JavaScript agar dashboard bisa dibuka tanpa server.

## Struktur
```
index.html
style.css
script.js
data.js
data/coffee_sales.csv
```

## Menjalankan lokal
Buka `index.html` di browser (butuh internet untuk memuat Chart.js dan font).

## Deployment
Di-deploy ke Vercel sebagai static site dari repository GitHub ini.

- Repository: https://github.com/amandawindhu/dashboard-kopi
- Dashboard: https://dashboard-kopi.vercel.app/
