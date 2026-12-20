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

## Sumber data

Semua data ada di `js/data.js`, disalin dari:

- **Google Sheets "Monitoring Akomodasi Kurikulum ULD 2026/2027"**
  - `MASTER_SEKOLAH_FIX`: 73 sekolah (23 negeri, 50 swasta) di Arcamanik & Mandalajati.
  - `MASTER_PDBK`: 62 PDBK di 14 sekolah (kelas, dasar penetapan, jenis layanan PPI / RPP Modifikasi, tanggal asesmen).
  - `PROGSUS_GPK`: ringkasan tujuan & skor PPI.
- **Google Sheets "Time Schedule GPK ULD 2026", lembar "Jihantu"**
  - Tanggal deteksi dini saat MPLS (Juli 2026) di 23 sekolah negeri.
  - Kunjungan GPK Sep–Des 2026 beserta kegiatannya.
- **Checklist deteksi dini**: versi Google Drive (PDF ULD) dan versi Google Form (bit.ly).

**Privasi:** murid hanya ditampilkan dengan **Kode PDBK**. Nama murid, nama file laporan,
dan catatan kasus dari sheet sengaja tidak disalin.

18 dari 23 sekolah negeri dihitung sebagai "dilayani GPK": 14 sekolah yang PDBK-nya tercatat di `MASTER_PDBK`
ditambah 4 sekolah yang sudah dikunjungi untuk IAF tetapi PDBK-nya belum tercatat
(SDN 140 Arcamanik, SMPN 59, SDN 046 Sindanglaya, SDN 084 Cikadut). Ubah daftar `layananGPK` bila perlu.

Bila sheet diperbarui, salin perubahan ke `js/data.js` (array `sekolahRaw`, `deteksiDini`, `kunjunganRaw`, `muridRaw`).
Tautan materi pra-learning dan literasi ULD masih kosong (`link: ""`, tampil "Tautan menyusul").

## Penyimpanan isian

Rencana kunjungan Feb–Mei 2027 serta progres/catatan timeline disimpan di **localStorage** peramban.
Gunakan **Unduh isian (JSON)** / **Muat isian** di halaman Pendampingan Guru untuk mencadangkan atau memindahkan isian ke perangkat lain.
