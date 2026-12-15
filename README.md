# Dashboard Penjualan Kedai Kopi

## Judul dan Tujuan
**Dashboard Penjualan Kedai Kopi** adalah dashboard visualisasi data berbasis web yang menampilkan transaksi penjualan sebuah kedai kopi selama Maret 2024 – Maret 2025.

Tujuannya membantu pemilik kedai melihat dengan cepat tiga hal: bagaimana pendapatan berubah dari bulan ke bulan, menu mana yang paling menghasilkan pendapatan, dan pada waktu apa pelanggan paling banyak membeli.

Dibuat untuk tugas mandiri Web Visualization (pertemuan ke-14).

## Dataset
- **Nama:** Coffee Store Sales
- **Sumber:** [Kaggle](https://www.kaggle.com/datasets/reignrichard/coffee-store-sales), lisensi CC0 (Public Domain)
- **Deskripsi:** 3.636 transaksi sebuah kedai kopi di Cape Town, dari 1 Maret 2024 sampai 23 Maret 2025.
- **Kolom yang dipakai:** tanggal, jam, metode pembayaran, jumlah uang, nama kopi, waktu (pagi/siang/malam), dan hari.
- **Catatan:** kolom `card` (ID kartu anonim) tidak dipakai. Satuan uang mengikuti dataset asli.
- **File:** `data/coffee_sales.csv` (data mentah) dan `data.js` (data yang sama dalam format JavaScript agar dashboard bisa dibuka tanpa server).

## Visualisasi
| Chart | Menampilkan | Kegunaan |
|---|---|---|
| **Line Chart** | Total pendapatan per bulan | Melihat tren naik-turun pendapatan. Puncaknya Oktober 2024. |
| **Bar Chart** | Total pendapatan per menu kopi | Membandingkan menu. Latte dan Americano with Milk paling besar. |
| **Pie Chart** | Porsi jumlah transaksi pagi, siang, malam | Melihat komposisi waktu pembelian. Ketiganya hampir seimbang. |

Fitur tambahan:
- **Dropdown menu** untuk memfilter line chart, pie chart, dan kartu ringkasan per menu kopi. Bar chart menyorot menu yang dipilih.
- **Kartu ringkasan:** total pendapatan, jumlah transaksi, rata-rata per transaksi, dan bulan terbaik.
- **Responsif** untuk desktop dan smartphone.

## Teknologi
HTML, CSS, JavaScript, dan [Chart.js](https://www.chartjs.org/) 4.4.1 (via CDN). Deployment dengan GitHub dan Vercel.

## Struktur Proyek
```
index.html
style.css
script.js
data.js
data/coffee_sales.csv
```

## Menjalankan Lokal
Buka `index.html` di browser (butuh internet untuk memuat Chart.js dan font).

## Link
- **Repository GitHub:** https://github.com/amandawindhu/dashboard-kopi
- **Dashboard (Vercel):** https://dashboard-kopi.vercel.app/
