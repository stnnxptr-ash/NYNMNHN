
Checklist, Streak & Pengingat

biar new year new me nya ga halah nyocot

Web sederhana berbasis HTML, CSS, dan JavaScript murni (*vanilla*) untuk memantau jadwal harian berbasis waktu solat sepanjang **Januari 2027**, lengkap dengan fitur checklist, streak harian, dan pengingat. Dirancang ringan dan responsif untuk dibuka di HP melalui **GitHub Pages**.

## ✨ Fitur Utama
- **Jadwal Otomatis 2 Fase (1–31 Jan 2027):**
  - **Fase 1 (1–12 Jan — Fokus UAS):** Otomatis membedakan *Hari Belajar* dan *Hari Ujian* (6, 7, 8, 11, 12 Jan), lengkap dengan fokus mata kuliah per sesi serta pengingat *dresscode* & link presensi Edlink.
  - **Fase 2 (13–31 Jan — Mode Mandala Chart):** Transisi 4 habit jangkar (13–17 Jan), mode penuh (18–31 Jan), jadwal khusus Sabtu (*Batching & Detoks*), dan Minggu (*Review & Reset*).
- **🔥 Streak Tracker:** Menghitung streak harian, rekor terbaik, dan total hari konsisten (minimal 70% checklist selesai dalam sehari).
- **⏱️ Live Status & Progress Bar:** Menampilkan jam *real-time* (WIB), blok jadwal yang sedang berjalan, *countdown* ke blok berikutnya, dan persentase progres harian.
- **🔔 Pengingat Ganda:**
  - Notifikasi browser + bunyi *chime* (saat tab dibuka).
  - Tombol **Export `.ics`** untuk impor jadwal satu hari penuh ke Kalender HP (dengan alarm 5 menit sebelumnya).
  - Tombol **`+Cal`** per blok untuk menambahkan langsung ke Google Calendar.
- **💾 Penyimpanan Lokal:** Semua centangan, catatan tambahan, dan tema (Dark/Light Mode) tersimpan otomatis di `localStorage` perangkat.

## 📁 Struktur Folder
```text
jadwal-januari-2027/
├── index.html   # Struktur halaman utama
├── style.css    # Tampilan, Dark/Light Mode, dan layout responsif HP
├── script.js    # Data jadwal Januari 2027, logika checklist, streak, & pengingat
└── README.md    # Dokumentasi proyek
```

## 🚀 Cara Deploy ke GitHub Pages
1. Buat *repository* baru di GitHub (contoh: `jadwal-januari-2027`) dengan visibilitas **Public**.
2. Upload semua isi folder ini (`index.html`, `style.css`, `script.js`, dan `README.md`) ke root *repository*.
3. Buka **Settings → Pages**.
4. Pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Buka link GitHub Pages di HP, lalu pilih **Add to Home Screen** agar bisa diakses layaknya aplikasi.

## 🛠️ Rencana Pengembangan (Bulan Berikutnya)
- Penyesuaian blok jadwal setelah KRS & jadwal kuliah Semester 4 keluar.
- Pemisahan data jadwal bulanan ke format JSON agar mudah menambah bulan Februari dan seterusnya.
