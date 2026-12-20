# Peta Tugas GPK

Aplikasi web statis **Peta Tugas GPK (Guru Pendidikan Khusus)** untuk Kecamatan Arcamanik dan Mandalajati, Kota Bandung.
Tanpa framework dan tanpa proses build: cukup buka `index.html` di peramban.

## Tiga bagian utama

1. **Layanan PDBK**
   - Ringkasan: 18 dari 23 sekolah negeri yang dilayani GPK, jumlah murid yang selesai deteksi dini, IAF, dan PPI.
   - Tabel sebaran per sekolah negeri.
   - Data murid PDBK (anonim, pakai kode) dengan status deteksi dini, IAF (profil murid), dan rencana Adaptasi Kurikulum/PPI.
     Klik **Profil** untuk melihat profil IAF (kekuatan, kebutuhan, gaya belajar, rekomendasi) dan fokus adaptasi.
2. **Pendampingan Guru**
   - Alur 3 fase layanan monitoring adaptasi kurikulum lewat kombel: *Pre-Learning → Collaborative Learning → Post-Learning*.
   - Daftar sekolah negeri & swasta di 2 kecamatan, dengan jadwal kunjungan GPK yang sudah berjalan (Sep–Des 2026)
     dan kolom rencana kunjungan Feb–Mei 2027 yang **masih kosong** (bisa diisi langsung).
   - Tombol **Timeline** per sekolah: timeline per bulan Feb–Mei 2027. Tiap bulan punya 3 kolom fase berisi preview materi
     pre-learning, kegiatan kombel, dan produk kombel sesuai modul, plus centang "Terlaksana" dan catatan.
3. **Informasi**
   - Checklist deteksi dini TK/SD/SMP dalam 2 versi: Google Drive (diunduh, dikerjakan manual) dan Google Form (digital, hasil realtime):
     - TK/PAUD (Fase Fondasi): `bit.ly/ScreeningFasePondasi_ULD`
     - SD: `bit.ly/ScreeningFaseSD_ULD`
     - SMP (Fase D): `bit.ly/ScreeningFaseD_ULD`
   - Materi pra-learning pendampingan guru.
   - Sumber literasi ULD.

## Struktur file

```
index.html      halaman utama
css/style.css   tampilan
js/data.js      SEMUA DATA (sekolah, kunjungan, murid, modul kombel, tautan) -> edit di sini
js/app.js       logika tampilan & navigasi
```

## Mengubah data

- **Nama sekolah dan data murid di `js/data.js` adalah data contoh.** Ganti dengan data resmi (Dapodik) dan hasil asesmen GPK.
- Tanggal kunjungan Sep–Des 2026 ada di array `sekolahRaw`.
- Modul kombel tiap bulan (materi pre-learning, kegiatan, produk) ada di `modulKombel`.
- Tautan materi/literasi masih kosong (`link: ""`, tampil "Tautan menyusul"); isi dengan tautan Google Drive.
- Di `checklist`, `drive` dan `form` sementara memakai tautan bit.ly yang sama. Bila ada tautan Drive terpisah, ganti nilai `drive`.

## Penyimpanan isian

Rencana kunjungan Feb–Mei 2027 serta progres/catatan timeline disimpan di **localStorage** peramban.
Gunakan **Unduh isian (JSON)** / **Muat isian** di halaman Pendampingan Guru untuk mencadangkan atau memindahkan isian ke perangkat lain.
