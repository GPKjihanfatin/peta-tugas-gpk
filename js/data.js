/* =========================================================================
 * DATA APLIKASI PETA TUGAS GPK
 * Kecamatan Arcamanik & Mandalajati - Kota Bandung
 *
 * Sumber data:
 *  - Sekolah & PDBK : Google Sheets "Monitoring Akomodasi Kurikulum ULD 2026/2027"
 *                     (lembar MASTER_SEKOLAH_FIX, MASTER_PDBK, PROGSUS_GPK)
 *  - Kunjungan      : Google Sheets "Time Schedule GPK ULD 2026", lembar "Jihantu"
 *
 * PRIVASI: repositori ini publik. Murid hanya ditampilkan dengan Kode PDBK.
 * Nama murid, nama file laporan, dan catatan kasus TIDAK disalin ke sini.
 * ========================================================================= */

window.GPK_DATA = (function () {
  /* ---------------------------------------------------------------------
   * 1. SEKOLAH (MASTER_SEKOLAH_FIX)
   * [kode, nama, jenjang, status, kecamatan]
   * ------------------------------------------------------------------- */
  const sekolahRaw = [
    // ---- SD Negeri Arcamanik ----
    ["SD-ARC-01", "SDN 141 Lokajaya", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-02", "SDN 180 Prakarsa Nugraha", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-03", "SDN 181 Sukamiskin", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-04", "SDN 244 Guruminda", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-05", "SDN 198 Mekarjaya", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-06", "SDN 226 Arcamanik Endah", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-07", "SDN 004 Cisaranten Kulon", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-08", "SDN 057 Binaharapan", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-09", "SDN 101 Sukakarya", "SD", "Negeri", "Arcamanik"],
    ["SD-ARC-10", "SDN 140 Arcamanik", "SD", "Negeri", "Arcamanik"],
    // ---- SD Negeri Mandalajati ----
    ["SD-MND-01", "SDN 068 Sindanglaya", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-02", "SDN 175 Tanjakan", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-03", "SDN 046 Sindanglaya", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-04", "SDN 231 Sukaasih", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-05", "SDN 009 Cikadut", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-06", "SDN 055 Jatihandap", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-07", "SDN 084 Cikadut", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-08", "SDN 165 Jatihandap", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-09", "SDN 174 Pasir Impun", "SD", "Negeri", "Mandalajati"],
    ["SD-MND-10", "SDN 243 Cicabe", "SD", "Negeri", "Mandalajati"],
    // ---- SMP Negeri ----
    ["SMP-ARC-01", "SMPN 17", "SMP", "Negeri", "Arcamanik"],
    ["SMP-MND-01", "SMPN 59", "SMP", "Negeri", "Mandalajati"],
    ["SMP-MND-02", "SMPN 53", "SMP", "Negeri", "Mandalajati"],
    // ---- TK Swasta ----
    ["TK-ARC-01", "TK Nadak Putih", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-02", "TK Bintang Madani", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-03", "TK Bunda Asuh Nanda", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-04", "TK Eka Saputra", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-05", "TK Islam Cendekia Muda", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-06", "TK IT Permata Bunda", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-07", "TK Kasanda", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-08", "TK Kemala Bhayangkari 21", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-09", "TK Larissa", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-10", "TK Luqmanul Hakim Insan Madani", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-11", "TK Aisyiyah 22", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-12", "TK Al Biruni Griya Carak", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-13", "TK Al Fath Kawali", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-14", "TK Al-Hambra", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-15", "TK Al-Ihsan Islamic School", "TK", "Swasta", "Arcamanik"],
    ["TK-ARC-16", "TK Nusa Indah", "TK", "Swasta", "Arcamanik"],
    ["TK-MND-01", "TK Abatatsa Daarul Ulum", "TK", "Swasta", "Mandalajati"],
    ["TK-MND-02", "TK Al-Hadi", "TK", "Swasta", "Mandalajati"],
    ["TK-MND-03", "TK Al-Ikhlas", "TK", "Swasta", "Mandalajati"],
    ["TK-MND-04", "TK Baitul Maqdis", "TK", "Swasta", "Mandalajati"],
    ["TK-MND-05", "TK Deviana Giri Mande", "TK", "Swasta", "Mandalajati"],
    // ---- SD Swasta ----
    ["SD-ARC-11", "SD Muhammadiyah 7", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-12", "SD El Fitra", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-13", "SD Bintang Madani", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-14", "SD Cerdas Muthahhari", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-15", "SD Islam Cendekia Muda", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-16", "SD Islam Nurul Amanah", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-17", "SD Al-Ihsan Islamic School", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-18", "SD Islam Terpadu Amanah Ummah", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-19", "SD Islam Terpadu Luqmanul Hakim", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-20", "SD Mutiara Bunda", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-21", "SD Plus Al Ghifari", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-22", "SD Rabbani", "SD", "Swasta", "Arcamanik"],
    ["SD-ARC-23", "SD Rancakusumba", "SD", "Swasta", "Arcamanik"],
    ["SD-MND-11", "SD Abu Azis", "SD", "Swasta", "Mandalajati"],
    ["SD-MND-12", "SD Al-Irhaam Global Islamic School", "SD", "Swasta", "Mandalajati"],
    ["SD-MND-13", "SD Al-Quran", "SD", "Swasta", "Mandalajati"],
    ["SD-MND-14", "SD Tunas Unggul", "SD", "Swasta", "Mandalajati"],
    // ---- SMP Swasta ----
    ["SMP-ARC-02", "SMP PGRI 8", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-03", "SMP Mutiara Bunda", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-04", "SMP Plus Al Ghifari", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-05", "SMP Surya Kencana Bhakti", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-06", "SMP Tahfizhul Quran Amanah Ummah", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-07", "SMP Bahtera", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-08", "SMP Binaharapan", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-09", "SMP Bintang Madani", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-10", "SMP Islam Terpadu Luqmanul Hakim", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-11", "SMP Langlangbuana 2", "SMP", "Swasta", "Arcamanik"],
    ["SMP-ARC-12", "SMP Muhammadiyah 9", "SMP", "Swasta", "Arcamanik"],
    ["SMP-MND-03", "SMP Al Hadi Bandung", "SMP", "Swasta", "Mandalajati"],
  ];

  /* Deteksi dini (pendampingan MPLS, Juli 2026 - Time Schedule "Jihantu") */
  const deteksiDini = {
    "SD-MND-08": "2026-07-15", "SD-MND-02": "2026-07-15", "SMP-MND-01": "2026-07-15",
    "SD-MND-10": "2026-07-16", "SD-MND-09": "2026-07-16", "SMP-MND-02": "2026-07-16",
    "SD-MND-01": "2026-07-17", "SD-MND-03": "2026-07-17", "SMP-ARC-01": "2026-07-17",
    "SD-ARC-04": "2026-07-20", "SD-ARC-09": "2026-07-20", "SD-ARC-02": "2026-07-20", "SD-MND-06": "2026-07-20",
    "SD-ARC-07": "2026-07-21", "SD-ARC-03": "2026-07-21", "SD-ARC-01": "2026-07-21",
    "SD-ARC-10": "2026-07-22", "SD-ARC-08": "2026-07-22", "SD-MND-04": "2026-07-22",
    "SD-MND-05": "2026-07-23", "SD-MND-07": "2026-07-23", "SD-ARC-06": "2026-07-23", "SD-ARC-05": "2026-07-23",
  };

  /* Sekolah negeri yang sudah mendapat layanan IAF + PPI/RPP Modifikasi oleh GPK
   * (18 dari 23). Empat sekolah terakhir sudah dikunjungi untuk IAF tetapi
   * PDBK-nya belum tercatat di MASTER_PDBK. */
  const layananGPK = [
    "SD-ARC-01", "SD-ARC-02", "SD-ARC-03", "SD-ARC-05", "SD-ARC-08", "SD-ARC-09", "SMP-ARC-01",
    "SD-MND-02", "SD-MND-04", "SD-MND-05", "SD-MND-06", "SD-MND-09", "SD-MND-10", "SMP-MND-02",
    "SD-ARC-10", "SMP-MND-01", "SD-MND-03", "SD-MND-07",
  ];

  /* ---------------------------------------------------------------------
   * 2. KUNJUNGAN GPK SEP-DES 2026 (Time Schedule GPK ULD 2026 - "Jihantu")
   * [tanggal, [kode sekolah], kegiatan]
   * Lokasi di luar daftar sekolah (SMPN 13/43/49/58, SDN 052/172/268, PKBM,
   * kantor) tidak dimasukkan.
   * ------------------------------------------------------------------- */
  const kunjunganRaw = [
    ["2026-09-08", ["SMP-MND-02", "SMP-MND-01"], "IAF"],
    ["2026-09-09", ["SMP-ARC-01", "SD-ARC-10"], "IAF"],
    ["2026-09-11", ["SD-MND-09", "SD-MND-10"], "IAF"],
    ["2026-09-15", ["SD-ARC-03", "SD-ARC-09"], "IAF"],
    ["2026-09-16", ["SD-MND-10", "SMP-MND-01"], "IAF"],
    ["2026-09-17", ["SD-ARC-10"], "IAF"],
    ["2026-09-22", ["SMP-MND-02", "SD-MND-09"], "IAF & Penyampaian Hasil IAF"],
    ["2026-09-29", ["SD-ARC-03", "SD-ARC-09"], "IAF"],
    ["2026-09-30", ["SD-MND-05"], "IAF"],
    ["2026-10-01", ["SD-ARC-10"], "IAF"],
    ["2026-10-07", ["SD-MND-04", "SD-MND-06"], "IAF"],
    ["2026-10-08", ["SD-ARC-02", "SD-ARC-01"], "IAF"],
    ["2026-10-09", ["SD-ARC-08"], "Penyampaian Hasil IAF"],
    ["2026-10-13", ["SD-ARC-05"], "IAF"],
    ["2026-10-20", ["SD-MND-04"], "Penyampaian Hasil IAF & Penguatan Guru"],
    ["2026-10-21", ["SD-MND-10", "SD-MND-09", "SD-MND-05", "SD-ARC-02"], "IAF"],
    ["2026-10-23", ["SD-MND-02"], "IAF"],
    ["2026-10-28", ["SD-ARC-09"], "Penyampaian Hasil IAF"],
    ["2026-10-29", ["SD-MND-09"], "IAF"],
    ["2026-11-04", ["SMP-MND-01"], "Penguatan Guru (Layanan Pendidikan Inklusif)"],
    ["2026-11-05", ["SD-MND-10"], "Penyampaian Hasil IAF"],
    ["2026-11-06", ["SD-MND-09"], "Penyampaian Hasil IAF"],
    ["2026-11-09", ["SMP-MND-01"], "Penyampaian Hasil IAF"],
    ["2026-11-10", ["SD-MND-05", "SD-MND-10"], "Penyampaian Hasil IAF"],
    ["2026-11-11", ["SMP-ARC-01"], "Penyampaian Hasil IAF"],
    ["2026-11-17", ["SD-ARC-05"], "Penyampaian Hasil IAF"],
    ["2026-11-30", ["SMP-ARC-01"], "Konsultasi Kasus"],
    ["2026-12-01", ["SD-MND-09"], "Penyampaian Hasil IAF"],
    ["2026-12-02", ["SD-MND-02"], "Penyampaian Hasil IAF"],
    ["2026-12-03", ["SD-ARC-08"], "IAF"],
    ["2026-12-04", ["SD-ARC-08", "SD-MND-09"], "IAF & Pendampingan Observasi Mahasiswa UPI"],
    ["2026-12-08", ["SD-MND-07", "SMP-ARC-01"], "IAF & IAF Homevisit"],
    ["2026-12-09", ["SMP-MND-01", "SD-ARC-09"], "IAF"],
    ["2026-12-10", ["SD-MND-04"], "IAF"],
    ["2026-12-11", ["SD-MND-09"], "IAF & Pendampingan Mahasiswa UPI"],
    ["2026-12-15", ["SD-MND-03", "SD-ARC-09"], "IAF & Penyampaian Hasil"],
    ["2026-12-16", ["SD-ARC-08", "SD-MND-06"], "Penyampaian & Pengiriman Hasil IAF"],
    ["2026-12-17", ["SD-MND-07"], "Penyampaian & Pengiriman Hasil IAF"],
    ["2026-12-18", ["SD-MND-04", "SD-MND-03"], "Penyampaian & Pengiriman Hasil IAF"],
  ];

  const bulanLalu = [
    { key: "2026-09", label: "Sep 2026" },
    { key: "2026-10", label: "Okt 2026" },
    { key: "2026-11", label: "Nov 2026" },
    { key: "2026-12", label: "Des 2026" },
  ];
  const bulanRencana = [
    { key: "2027-02", label: "Feb 2027" },
    { key: "2027-03", label: "Mar 2027" },
    { key: "2027-04", label: "Apr 2027" },
    { key: "2027-05", label: "Mei 2027" },
  ];

  const sekolah = sekolahRaw.map(([id, nama, jenjang, status, kecamatan]) => {
    const kunjungan = {};
    bulanLalu.forEach((b) => (kunjungan[b.key] = []));
    kunjunganRaw.forEach(([tgl, kode, kegiatan]) => {
      if (kode.includes(id)) kunjungan[tgl.slice(0, 7)].push({ tgl, kegiatan });
    });
    return {
      id, nama, jenjang, status, kecamatan,
      deteksiDini: deteksiDini[id] || "",
      dilayaniGPK: layananGPK.includes(id),
      kunjungan,
    };
  });

  /* ---------------------------------------------------------------------
   * 3. MURID PDBK (MASTER_PDBK) - hanya kode, tanpa nama
   * [kodePDBK, kelas, dasarPenetapan, jenisLayanan, buktiDukung, tanggalAsesmen]
   * jenisLayanan: "PPI" | "RPP Modifikasi"
   * Catatan: kode SD-MND-05-M040 dan SD-MND-06-M040 tercatat ganda di sheet.
   * ------------------------------------------------------------------- */
  const G = "Rekomendasi GPK", P = "Psikolog", PPI = "PPI", RPP = "RPP Modifikasi";
  const PR = "Psikotes (proses)", HP = "Hasil pemeriksaan psikolog", DK = "Dokter", NO = "-";
  const muridRaw = [
    ["SD-ARC-01-M001", 4, G, PPI, PR, "2026-10-08"],
    ["SD-ARC-01-M002", 4, G, PPI, PR, "2026-10-08"],
    ["SD-ARC-01-M003", 4, G, PPI, PR, "2026-10-08"],
    ["SD-ARC-02-M004", 3, G, PPI, NO, "2026-10-21"],
    ["SD-ARC-02-M005", 3, G, PPI, NO, "2026-10-21"],
    ["SD-ARC-02-M006", 4, G, PPI, NO, "2026-10-21"],
    ["SD-ARC-03-M007", 4, G, PPI, NO, "2026-09-15"],
    ["SD-ARC-03-M008", 5, P, PPI, PR, "2026-09-15"],
    ["SD-ARC-03-M009", 6, P, PPI, HP, "2026-09-15"],
    ["SD-ARC-03-M010", 4, G, PPI, PR, "2026-09-15"],
    ["SD-ARC-05-M011", 4, G, PPI, NO, "2026-10-13"],
    ["SD-ARC-08-M012", 2, G, PPI, NO, "2026-10-09"],
    ["SD-ARC-09-M013", 3, P, PPI, NO, "2026-09-29"],
    ["SD-ARC-09-M014", 3, P, PPI, NO, "2026-09-29"],
    ["SD-ARC-09-M015", 3, P, PPI, NO, "2026-09-29"],
    ["SD-ARC-09-M016", 1, P, RPP, NO, "2026-09-15"],
    ["SD-ARC-09-M017", 1, P, RPP, NO, "2026-09-15"],
    ["SMP-ARC-01-M018", 9, G, RPP, NO, "2026-09-09"],
    ["SMP-ARC-01-M019", 7, G, PPI, NO, "2026-09-09"],
    ["SMP-ARC-01-M020", 8, G, PPI, NO, "2026-09-09"],
    ["SMP-ARC-01-M021", 8, P, PPI, PR, "2026-09-09"],
    ["SMP-ARC-01-M022", 8, P, PPI, PR, "2026-09-09"],
    ["SMP-ARC-01-M023", 7, G, PPI, NO, "2026-09-24"],
    ["SMP-ARC-01-M024", 8, G, PPI, NO, "2026-09-09"],
    ["SMP-ARC-01-M025", 7, G, PPI, NO, "2026-09-24"],
    ["SMP-ARC-01-M026", 7, P, PPI, PR, "2026-09-24"],
    ["SD-MND-02-M027", 3, G, RPP, NO, "2026-10-23"],
    ["SD-MND-02-M028", 6, G, PPI, NO, "2026-10-23"],
    ["SD-MND-02-M029", 6, G, PPI, NO, "2026-10-23"],
    ["SD-MND-02-M030", 5, G, RPP, NO, "2026-10-23"],
    ["SD-MND-02-M031", 3, G, PPI, NO, "2026-10-23"],
    ["SD-MND-04-M032", 5, G, PPI, NO, "2026-10-07"],
    ["SD-MND-04-M033", 4, G, RPP, NO, "2026-10-07"],
    ["SD-MND-04-M034", 1, G, RPP, NO, "2026-10-07"],
    ["SD-MND-04-M035", 1, P, RPP, PR, "2026-10-07"],
    ["SD-MND-05-M036", 4, G, PPI, NO, "2026-09-30"],
    ["SD-MND-05-M037", 4, G, RPP, NO, "2026-09-30"],
    ["SD-MND-05-M038", 6, G, PPI, NO, "2026-10-21"],
    ["SD-MND-05-M039", 5, G, PPI, NO, "2026-10-21"],
    ["SD-MND-05-M040", 4, G, PPI, NO, "2026-09-30"],
    ["SD-MND-06-M040", 6, P, PPI, HP, "2026-10-07"],
    ["SD-MND-06-M041", 3, G, RPP, NO, "2026-10-07"],
    ["SD-MND-06-M042", 6, G, PPI, NO, "2026-10-07"],
    ["SD-MND-06-M043", 6, G, PPI, NO, "2026-10-07"],
    ["SD-MND-06-M044", 3, G, PPI, NO, "2026-10-07"],
    ["SD-MND-09-M045", 6, G, PPI, PR, "2026-10-29"],
    ["SD-MND-09-M046", 6, G, PPI, PR, "2026-10-29"],
    ["SD-MND-09-M047", 2, G, PPI, NO, "2026-09-11"],
    ["SD-MND-09-M048", 4, G, PPI, PR, "2026-09-11"],
    ["SD-MND-09-M049", 6, G, PPI, PR, "2026-10-21"],
    ["SD-MND-09-M050", 6, G, PPI, PR, "2026-10-29"],
    ["SD-MND-09-M051", 3, G, PPI, DK, "2026-09-11"],
    ["SD-MND-09-M052", 1, G, PPI, NO, "2026-09-11"],
    ["SD-MND-09-M053", 2, G, PPI, DK, "2026-10-29"],
    ["SD-MND-10-M054", 3, G, PPI, NO, "2026-09-11"],
    ["SD-MND-10-M055", 3, G, PPI, NO, "2026-10-21"],
    ["SD-MND-10-M056", 2, G, RPP, NO, "2026-09-16"],
    ["SMP-MND-02-M057", 9, G, PPI, NO, "2026-09-08"],
    ["SMP-MND-02-M058", 8, G, PPI, NO, "2026-09-08"],
    ["SMP-MND-02-M059", 8, P, PPI, HP, "2026-09-08"],
    ["SMP-MND-02-M060", 9, G, PPI, NO, "2026-09-08"],
    ["SMP-MND-02-M061", 9, G, PPI, NO, "2026-09-08"],
  ];

  const faseKelas = (k) => (k <= 2 ? "A" : k <= 4 ? "B" : k <= 6 ? "C" : "D");

  /* Ringkasan PPI dari lembar PROGSUS_GPK (periode 2025/2026 Sem. Genap) */
  const progsus = {
    "SD-MND-09-M047": [
      { tgl: "2026-02-02", tujuan: "Menjelaskan nama-nama bagian tubuh", awal: "3 (Bantuan Verbal)", akhir: "4 (Mandiri)" },
      { tgl: "2026-02-24", tujuan: "Latihan perabaan (berjalan di berbagai permukaan)", awal: "3 (Bantuan Verbal)", akhir: "4 (Mandiri)" },
      { tgl: "2026-02-26", tujuan: "Latihan perabaan (tekstur, ukuran, bentuk)", awal: "2 (Bantuan Fisik)", akhir: "3 (Bantuan Verbal)" },
      { tgl: "2026-03-03", tujuan: "Konsep dasar orientasi dan mobilitas", awal: "1 (Verbal + Fisik)", akhir: "2 (Bantuan Fisik)" },
      { tgl: "2026-03-05", tujuan: "Menetapkan posisi diri dengan indera yang masih berfungsi", awal: "2 (Bantuan Fisik)", akhir: "3 (Bantuan Verbal)" },
      { tgl: "2026-03-12", tujuan: "Kesiapan belajar membaca & menulis Braille", awal: "1 (Verbal + Fisik)", akhir: "2 (Bantuan Fisik)" },
    ],
  };

  const murid = muridRaw.map(([kode, kelas, dasar, layanan, bukti, tglAsesmen], i) => ({
    uid: `${kode}#${i}`,
    kode, kelas, fase: faseKelas(kelas), dasar, layanan, bukti, tglAsesmen,
    idSekolah: kode.replace(/-M\d+$/, ""),
    progsus: progsus[kode] || null,
  }));

  /* ---------------------------------------------------------------------
   * 4. MODUL KOMBEL - 3 fase alur layanan monitoring adaptasi kurikulum
   *    per bulan Februari - Mei 2027
   * ------------------------------------------------------------------- */
  const fase = [
    { key: "pre", nama: "Pre-Learning", warna: "pre",
      desk: "GPK membagikan materi pemantik kepada guru sebelum pertemuan kombel (mandiri/daring)." },
    { key: "collab", nama: "Collaborative Learning", warna: "collab",
      desk: "Pertemuan kombel di sekolah: diskusi kasus PDBK, praktik bersama, pendampingan GPK." },
    { key: "post", nama: "Post-Learning", warna: "post",
      desk: "Guru menyusun & menerapkan produk kombel di kelas, GPK melakukan monitoring & umpan balik." },
  ];

  const modulKombel = [
    {
      bulan: "2027-02", label: "Februari 2027",
      modul: "Modul 1 · Mengenal Keragaman Murid & Profil PDBK",
      pre: {
        materi: "Konsep pendidikan inklusif & ragam hambatan belajar",
        preview: "Video pemantik (10 mnt) + bacaan singkat tentang Permendikbudristek 48/2023 dan karakteristik PDBK.",
      },
      collab: {
        kegiatan: "Bedah hasil deteksi dini & profil IAF murid di kelas masing-masing",
        preview: "Guru dikelompokkan per jenjang, membaca profil murid, memetakan kekuatan & kebutuhan.",
      },
      post: {
        produk: "Peta Kebutuhan Belajar Kelas",
        preview: "Tabel pemetaan murid (kekuatan, kebutuhan, gaya belajar) yang diunggah ke folder kombel.",
      },
    },
    {
      bulan: "2027-03", label: "Maret 2027",
      modul: "Modul 2 · Merancang Adaptasi Kurikulum",
      pre: {
        materi: "Model adaptasi kurikulum: eskalasi, duplikasi, modifikasi, substitusi, omisi",
        preview: "Infografis 5 model adaptasi + contoh penurunan CP/TP untuk PDBK.",
      },
      collab: {
        kegiatan: "Workshop menurunkan CP → TP → ATP adaptif",
        preview: "Praktik memodifikasi satu tujuan pembelajaran sesuai profil murid, dikritisi bersama GPK.",
      },
      post: {
        produk: "Draf Program Pembelajaran Individual (PPI)",
        preview: "Dokumen PPI per murid: identitas, profil, tujuan jangka pendek, strategi, indikator.",
      },
    },
    {
      bulan: "2027-04", label: "April 2027",
      modul: "Modul 3 · Strategi Pembelajaran & Akomodasi di Kelas",
      pre: {
        materi: "Pembelajaran berdiferensiasi & akomodasi (konten, proses, produk, lingkungan)",
        preview: "Lembar bacaan + daftar periksa akomodasi sederhana per jenis hambatan.",
      },
      collab: {
        kegiatan: "Lesson study / simulasi pembelajaran inklusif",
        preview: "Satu guru model mengajar, guru lain mengobservasi respon PDBK; refleksi bersama GPK.",
      },
      post: {
        produk: "Modul Ajar Adaptif + Media Pembelajaran",
        preview: "Modul ajar yang memuat akomodasi PDBK dan satu media/LKPD adaptif hasil kombel.",
      },
    },
    {
      bulan: "2027-05", label: "Mei 2027",
      modul: "Modul 4 · Asesmen Adaptif & Pelaporan Perkembangan",
      pre: {
        materi: "Asesmen formatif/sumatif yang adaptif & rapor naratif PDBK",
        preview: "Contoh instrumen asesmen adaptif dan format deskripsi capaian PDBK.",
      },
      collab: {
        kegiatan: "Telaah instrumen asesmen & penyusunan rapor naratif",
        preview: "Guru menyesuaikan soal/rubrik untuk PDBK, menyusun deskripsi perkembangan bersama GPK.",
      },
      post: {
        produk: "Instrumen Asesmen Adaptif + Laporan Perkembangan PDBK",
        preview: "Rubrik/soal adaptif dan laporan naratif semester yang siap dibagikan ke orang tua.",
      },
    },
  ];

  /* ---------------------------------------------------------------------
   * 5. INFORMASI
   * ------------------------------------------------------------------- */
  const materiPraLearning = modulKombel.map((m) => ({
    judul: m.pre.materi, modul: m.modul, bulan: m.label, ringkasan: m.pre.preview,
    link: "", // isi dengan tautan Google Drive materi
  }));

  const literasiULD = [
    { judul: "Permendikbudristek No. 48 Tahun 2023", jenis: "Regulasi",
      ket: "Akomodasi yang layak untuk peserta didik penyandang disabilitas.", link: "" },
    { judul: "Panduan Pelaksanaan Pendidikan Inklusif (Kemendikbudristek)", jenis: "Panduan",
      ket: "Acuan penyelenggaraan satuan pendidikan inklusif.", link: "" },
    { judul: "Panduan Pengembangan PPI", jenis: "Panduan",
      ket: "Langkah menyusun Program Pembelajaran Individual.", link: "" },
    { judul: "Modul Identifikasi & Asesmen Fungsional (IAF)", jenis: "Modul",
      ket: "Instrumen & prosedur asesmen fungsional PDBK.", link: "" },
    { judul: "Profil & Layanan ULD Kota Bandung", jenis: "Profil ULD",
      ket: "Informasi Unit Layanan Disabilitas, alur rujukan, dan kontak.", link: "" },
    { judul: "Kumpulan Media Ajar Adaptif", jenis: "Media",
      ket: "Contoh LKPD, media visual, dan alat bantu belajar PDBK.", link: "" },
  ];

  /* Checklist deteksi dini.
   * drive : versi unduh (PDF di Google Drive ULD, dikerjakan manual)
   * form  : versi digital (Google Form, hasil realtime) */
  const checklist = [
    { jenjang: "TK / PAUD", fase: "Fase Fondasi", warna: "pre",
      drive: "https://drive.google.com/file/d/1jrkWcr1_eJqfY9daqAlOYp47msh0Hyqt/view?usp=sharing",
      form: "https://bit.ly/ScreeningFasePondasi_ULD",
      preview: ["Perkembangan motorik kasar & halus", "Bahasa & komunikasi", "Interaksi sosial-emosional",
        "Perhatian & perilaku", "Kemandirian (bina diri)"] },
    { jenjang: "SD", fase: "Fase A, B dan C", warna: "collab",
      drive: "https://drive.google.com/file/d/16Yi2u07TTg_w-rQmbmG01M57X5NgCD_R/view?usp=sharing",
      form: "https://bit.ly/ScreeningFaseSD_ULD",
      preview: ["Kemampuan membaca & menulis", "Kemampuan berhitung", "Perhatian & konsentrasi",
        "Perilaku & emosi", "Penglihatan, pendengaran & motorik"] },
    { jenjang: "SMP", fase: "Fase D", warna: "post",
      drive: "https://drive.google.com/file/d/1oUQ9aSwQrDP-RezCWBDeV_LMliBmm1QP/view?usp=sharing",
      form: "https://bit.ly/ScreeningFaseD_ULD",
      preview: ["Literasi & numerasi fungsional", "Fungsi eksekutif (organisasi, memori kerja)",
        "Sosial-emosional & perilaku", "Komunikasi", "Sensori & motorik"] },
  ];

  return { sekolah, bulanLalu, bulanRencana, murid, fase, modulKombel, materiPraLearning, literasiULD, checklist };
})();
