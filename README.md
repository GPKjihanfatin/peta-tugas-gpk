# Peta Tugas GPK

Halaman web sederhana untuk memetakan tugas Guru Pembimbing Khusus (GPK) di Unit Layanan Disabilitas (ULD) Dinas Pendidikan Kota Bandung. Halaman ini menjadi Dokumen 3 (School Mentoring Dashboard) dari program Pendampingan GPK Semester 2, Februari–Mei 2027.

**Situs:** https://gpkjihanfatin.github.io/peta-tugas-gpk/

Halaman ini hanya untuk pemetaan dan dokumentasi layanan, bukan alat diagnosis. Tidak ada nama murid di dalamnya, hanya jumlah.

## Isi halaman

1. **Layanan PDBK**: jumlah murid per sekolah pada tiga tahap layanan, yaitu terdeteksi dini, teridentifikasi dan diasesmen, serta akomodasi/PPI. Dilengkapi jumlah dokumen PPI dan RPP modifikasi, supaya terlihat sekolah mana yang banyak melayani PDBK. Data dapat diunduh sebagai CSV.
2. **Pendampingan Guru**: peta kunjungan per sekolah. Sep–Des 2026 memuat kunjungan yang sudah berjalan. Feb–Mei 2027 adalah rencana dan sengaja dikosongkan. Klik sebuah sekolah untuk melihat rincian modul bulanannya (Februari IAF/identifikasi, Maret akomodasi kurikulum, April validasi soal, Mei e-Rapor dan monev SP3I).
3. **Informasi**: tombol unduh Checklist Deteksi Dini (Fase Pondasi, SD, Fase D) dalam bentuk formulir dan berkas Google Drive.

## Sumber data

- **Daftar sekolah** (74 satuan pendidikan: 23 SDN/SMPN, serta SD, SMP, dan TK swasta): tab `MASTER_SEKOLAH_FIX` pada spreadsheet *Monitoring Akomodasi Kurikulum ULD 2026/2027*. Sekolah swasta dan TK hanya untuk pemetaan data, tanpa kunjungan lapangan.
- **Kunjungan Sep–Des 2026**: tab `Jihantu` pada spreadsheet *Time Schedule GPK ULD 2026*. Setiap sel bulan memakai status tertinggi pada bulan itu (hadir, lalu IAF, lalu penyampaian hasil). Lima SDN yang tidak tercatat dikunjungi ditandai "Tidak".

## Cara memperbarui data

Halaman ini hanya untuk dilihat, tanpa fitur edit. Pendataan dilakukan di Google Sheets sumber utama (*Monitoring Akomodasi Kurikulum ULD 2026/2027*), dan data murid berprofil serta PPI/adaptasi kurikulum ada di Google Drive *LAYANAN GPK 2026/2027*. Untuk memperbarui halaman, ubah konstanta `SEKOLAH_AWAL` (angka per sekolah), `TIDAK_TERKUNJUNGI`, dan `JADWAL_LALU` di `index.html`. Hanya angka agregat yang boleh dimasukkan, tanpa nama atau inisial murid.
