# Panduan GitHub (minimal 3 commit bermakna)
```
git init
git add README.md index.html ; git commit -m "Initial project structure"
git add js/ css/ docs/microbit-makecode.js ; git commit -m "Add Bluetooth connection and controller logic"
git add . ; git commit -m "Improve UI and add error handling"
git branch -M main
git remote add origin https://github.com/USERNAME/robot-bt-controller.git
git push -u origin main
```
Tips: supaya riwayat terlihat berkembang, buat commit bertahap saat mengerjakan (struktur → logika Bluetooth → UI & error handling). Repository harus **Public**.

# Naskah Video (YouTube, publik, minimal 7 menit)
1. Perkenalan nama & proyek (30 dtk)
2. Fungsi website & alur Bluetooth (1 mnt)
3. Penjelasan HTML (1 mnt), CSS (1 mnt), JavaScript (2 mnt)
4. Penjelasan MakeCode di micro:bit (1 mnt)
5. Demo langsung: connect, semua tombol, Stop, putus koneksi, kirim saat belum terhubung (2 mnt)
6. Kendala & solusi, penutup (30 dtk)
