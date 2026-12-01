# RoboPad – Website Bluetooth Controller

Website (login + dashboard) pengendali robot via Bluetooth (Web Bluetooth API) memakai HTML, CSS, JavaScript. Robot: micro:bit (MakeCode) dengan Nordic UART Service.

## Fitur
- Halaman login (akun demo: admin / robot123) dan dashboard
- Connect / Disconnect Bluetooth + indikator status (merah/kuning/hijau)
- Tombol Maju, Mundur, Kiri, Kanan, Stop (+ keyboard panah/WASD, spasi = Stop)
- Tampilan perintah terakhir & log aktivitas
- Anti perintah berulang, mode tahan (lepas = Stop)
- Penanganan error & respons saat koneksi terputus
- Tombol arah nonaktif selama belum terhubung

## Protokol perintah
| Tombol | Kode |
|---|---|
| Maju | F |
| Mundur | B |
| Kiri | L |
| Kanan | R |
| Stop | S |

Setiap kode dikirim diakhiri newline (`\n`).

## Cara menjalankan
1. Upload `docs/microbit-makecode.js` ke micro:bit lewat MakeCode.
2. Jalankan di localhost, mis. `python -m http.server 8000`, lalu buka `http://localhost:8000/login.html` di **Chrome/Edge** (Web Bluetooth tidak ada di Firefox/Safari).
3. Klik Connect Bluetooth, pilih micro:bit, lalu kendalikan robot.

## Struktur
```
index.html  login.html  dashboard.html  css/style.css  js/auth.js  js/app.js  docs/
```
