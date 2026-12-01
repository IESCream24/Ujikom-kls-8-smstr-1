# Analisis, Perancangan & Pengujian

## 1. Analisis (C4)
**Fitur (≥5):** koneksi/pairing Bluetooth; indikator status; 5 tombol kontrol; tombol Stop cepat; tampilan perintah terakhir; log & penanganan error; UI responsif.

**Alur komunikasi:** Pengguna menekan tombol → JavaScript memanggil Web Bluetooth API → browser mengirim data lewat GATT (UART RX characteristic) → micro:bit menerima huruf perintah → menggerakkan motor.

**Perintah:** F, B, L, R, S (lihat README).

**Risiko koneksi putus saat robot bergerak:** robot terus berjalan tanpa kendali → menabrak/rusak/membahayakan. Mitigasi: event `gattserverdisconnected` menampilkan peringatan, tombol arah dinonaktifkan, dan program micro:bit menghentikan motor otomatis (fail-safe) saat terputus.

**Pertanyaan HOTS:** Indikator status penting agar pengguna tahu apakah perintah benar-benar sampai. Bila perintah tetap bisa dikirim saat belum terhubung, pengguna mengira robot menerima perintah padahal tidak: robot tidak merespons, pengguna bingung, muncul error JavaScript, dan saat koneksi tiba-tiba pulih, robot bisa bergerak tak terduga. Karena itu tombol dinonaktifkan dan perintah ditolak dengan pesan jelas.

## 2. Solusi masalah studi kasus
| Masalah | Solusi |
|---|---|
| Tidak tahu status koneksi | Indikator warna + teks |
| Perintah berulang | Abaikan `e.repeat`, kunci `busy`, jeda 200 ms |
| Tidak tahu perintah terakhir | Kotak "Perintah terakhir" + log |
| Tidak ada stop cepat | Tombol Stop besar merah, spasi, selalu aktif |
| Tampilan kurang nyaman | Tombol besar, responsif, kontras tinggi |

## 3. Pengujian (isi kolom hasil setelah mencoba sendiri)
| No | Skenario | Hasil yang diharapkan | Hasil nyata |
|---|---|---|---|
| 1 | Hubungkan Bluetooth | Status hijau, tombol aktif | |
| 2 | Maju & mundur | Terkirim F / B, robot bergerak | |
| 3 | Kiri & kanan | Terkirim L / R | |
| 4 | Tombol Stop | Terkirim S, robot berhenti | |
| 5 | Putus saat bergerak | Muncul peringatan, robot berhenti, tombol nonaktif | |
| 6 | Kirim saat belum terhubung | Perintah ditolak + pesan error | |
