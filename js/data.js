/* =========================================================================
 * DATA APLIKASI PETA TUGAS GPK
 * Kecamatan Arcamanik & Mandalajati - Kota Bandung
 *
 * Semua data di file ini bisa diedit langsung. Nama sekolah dan data murid
 * di bawah ini adalah DATA CONTOH: ganti dengan data resmi (Dapodik) dan
 * data asesmen GPK yang sebenarnya. Identitas murid sengaja disamarkan
 * dengan kode (mis. ARC-01) untuk menjaga kerahasiaan data PDBK.
 * ========================================================================= */

window.GPK_DATA = (function () {
  /* ---------------------------------------------------------------------
   * 1. SEKOLAH
   * Format baris:
   * [id, nama, kecamatan, jenjang, status, dilayaniGPK, kunjungan Sep-Des 2026]
   * kunjungan: tanggal kunjungan (YYYY-MM-DD) bulan Sep, Okt, Nov, Des 2026.
   * Isi "" bila tidak ada kunjungan pada bulan tersebut.
   * ------------------------------------------------------------------- */
  const sekolahRaw = [
    // ---- NEGERI - Kecamatan Arcamanik ----
    ["sdn-ck1", "SDN Cisaranten Kulon 1", "Arcamanik", "SD", "Negeri", true, ["2026-09-02", "2026-10-07", "2026-11-04", "2026-12-02"]],
    ["sdn-ck2", "SDN Cisaranten Kulon 2", "Arcamanik", "SD", "Negeri", true, ["2026-09-03", "2026-10-08", "2026-11-05", "2026-12-03"]],
    ["sdn-ck3", "SDN Cisaranten Kulon 3", "Arcamanik", "SD", "Negeri", true, ["2026-09-09", "2026-10-14", "2026-11-11", "2026-12-09"]],
    ["sdn-cbh1", "SDN Cisaranten Bina Harapan 1", "Arcamanik", "SD", "Negeri", true, ["2026-09-10", "2026-10-15", "2026-11-12", "2026-12-10"]],
    ["sdn-cbh2", "SDN Cisaranten Bina Harapan 2", "Arcamanik", "SD", "Negeri", true, ["2026-09-16", "2026-10-21", "2026-11-18", ""]],
    ["sdn-ce1", "SDN Cisaranten Endah 1", "Arcamanik", "SD", "Negeri", true, ["2026-09-17", "2026-10-22", "2026-11-19", "2026-12-11"]],
    ["sdn-ce2", "SDN Cisaranten Endah 2", "Arcamanik", "SD", "Negeri", false, ["", "", "", ""]],
    ["sdn-skm1", "SDN Sukamiskin 1", "Arcamanik", "SD", "Negeri", true, ["2026-09-23", "2026-10-28", "2026-11-25", "2026-12-16"]],
    ["sdn-skm2", "SDN Sukamiskin 2", "Arcamanik", "SD", "Negeri", true, ["2026-09-24", "2026-10-29", "2026-11-26", "2026-12-17"]],
    ["sdn-skm3", "SDN Sukamiskin 3", "Arcamanik", "SD", "Negeri", false, ["", "", "", ""]],
    ["smpn-arc1", "SMPN Arcamanik 1", "Arcamanik", "SMP", "Negeri", true, ["2026-09-04", "2026-10-09", "2026-11-06", "2026-12-04"]],
    ["smpn-arc2", "SMPN Arcamanik 2", "Arcamanik", "SMP", "Negeri", true, ["2026-09-11", "2026-10-16", "2026-11-13", ""]],
    // ---- NEGERI - Kecamatan Mandalajati ----
    ["sdn-jth1", "SDN Jatihandap 1", "Mandalajati", "SD", "Negeri", true, ["2026-09-07", "2026-10-05", "2026-11-02", "2026-12-07"]],
    ["sdn-jth2", "SDN Jatihandap 2", "Mandalajati", "SD", "Negeri", true, ["2026-09-08", "2026-10-06", "2026-11-03", "2026-12-08"]],
    ["sdn-kp1", "SDN Karang Pamulang 1", "Mandalajati", "SD", "Negeri", true, ["2026-09-14", "2026-10-12", "2026-11-09", "2026-12-14"]],
    ["sdn-kp2", "SDN Karang Pamulang 2", "Mandalajati", "SD", "Negeri", false, ["", "", "", ""]],
    ["sdn-sj1", "SDN Sindang Jaya 1", "Mandalajati", "SD", "Negeri", true, ["2026-09-15", "2026-10-13", "2026-11-10", "2026-12-15"]],
    ["sdn-sj2", "SDN Sindang Jaya 2", "Mandalajati", "SD", "Negeri", false, ["", "", "", ""]],
    ["sdn-pi1", "SDN Pasir Impun 1", "Mandalajati", "SD", "Negeri", true, ["2026-09-21", "2026-10-19", "2026-11-16", ""]],
    ["sdn-pi2", "SDN Pasir Impun 2", "Mandalajati", "SD", "Negeri", true, ["2026-09-22", "2026-10-20", "2026-11-17", "2026-12-18"]],
    ["sdn-pi3", "SDN Pasir Impun 3", "Mandalajati", "SD", "Negeri", false, ["", "", "", ""]],
    ["smpn-mdj1", "SMPN Mandalajati 1", "Mandalajati", "SMP", "Negeri", true, ["2026-09-25", "2026-10-23", "2026-11-20", "2026-12-04"]],
    ["smpn-mdj2", "SMPN Mandalajati 2", "Mandalajati", "SMP", "Negeri", true, ["2026-09-28", "2026-10-26", "2026-11-23", ""]],
    // ---- SWASTA - Kecamatan Arcamanik ----
    ["tk-arc1", "TK Swasta Arcamanik A", "Arcamanik", "TK", "Swasta", false, ["2026-09-18", "", "2026-11-27", ""]],
    ["sd-arc-s1", "SD Swasta Arcamanik A", "Arcamanik", "SD", "Swasta", false, ["2026-09-29", "2026-10-30", "", "2026-12-01"]],
    ["sd-arc-s2", "SD Swasta Arcamanik B", "Arcamanik", "SD", "Swasta", false, ["", "2026-10-27", "", ""]],
    ["sd-arc-s3", "SD Swasta Arcamanik C", "Arcamanik", "SD", "Swasta", false, ["2026-09-30", "", "2026-11-24", ""]],
    ["smp-arc-s1", "SMP Swasta Arcamanik A", "Arcamanik", "SMP", "Swasta", false, ["", "2026-10-02", "", "2026-12-11"]],
    ["smp-arc-s2", "SMP Swasta Arcamanik B", "Arcamanik", "SMP", "Swasta", false, ["", "", "", ""]],
    // ---- SWASTA - Kecamatan Mandalajati ----
    ["tk-mdj1", "TK Swasta Mandalajati A", "Mandalajati", "TK", "Swasta", false, ["2026-09-01", "", "2026-11-30", ""]],
    ["sd-mdj-s1", "SD Swasta Mandalajati A", "Mandalajati", "SD", "Swasta", false, ["2026-09-24", "2026-10-30", "", "2026-12-14"]],
    ["sd-mdj-s2", "SD Swasta Mandalajati B", "Mandalajati", "SD", "Swasta", false, ["", "2026-10-01", "2026-11-26", ""]],
    ["sd-mdj-s3", "SD Swasta Mandalajati C", "Mandalajati", "SD", "Swasta", false, ["", "", "", ""]],
    ["smp-mdj-s1", "SMP Swasta Mandalajati A", "Mandalajati", "SMP", "Swasta", false, ["2026-09-29", "", "2026-11-25", ""]],
    ["smp-mdj-s2", "SMP Swasta Mandalajati B", "Mandalajati", "SMP", "Swasta", false, ["", "2026-10-23", "", ""]],
  ];

  const sekolah = sekolahRaw.map(([id, nama, kecamatan, jenjang, status, dilayaniGPK, kunjungan]) => ({
    id, nama, kecamatan, jenjang, status, dilayaniGPK, kunjungan,
  }));

  /* Bulan jadwal kunjungan */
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

  /* ---------------------------------------------------------------------
   * 2. PROFIL IAF (template per jenis hambatan) - dipakai untuk profil murid
   * ------------------------------------------------------------------- */
  const profilIAF = {
    "Hambatan Belajar Spesifik (Disleksia)": {
      kekuatan: "Pemahaman lisan baik, kosakata lisan kaya, kreatif dalam menggambar.",
      kebutuhan: "Kesulitan decoding kata, membaca lambat, sering tertukar huruf b/d.",
      gaya: "Visual-kinestetik",
      rekomendasi: "Teks berhuruf besar & spasi lebar, audio book, waktu tambahan saat asesmen.",
    },
    "Hambatan Belajar Spesifik (Diskalkulia)": {
      kekuatan: "Kemampuan verbal dan sosial baik, rajin mengikuti instruksi.",
      kebutuhan: "Kesulitan konsep bilangan, nilai tempat, dan operasi hitung bersusun.",
      gaya: "Konkret-manipulatif",
      rekomendasi: "Media konkret (blok dienes, garis bilangan), soal bertahap, kalkulator untuk soal cerita.",
    },
    "ADHD": {
      kekuatan: "Energik, antusias, cepat menangkap informasi visual menarik.",
      kebutuhan: "Rentang perhatian pendek, sulit duduk lama, impulsif saat diskusi.",
      gaya: "Kinestetik",
      rekomendasi: "Tugas dipecah kecil, jeda gerak tiap 10–15 menit, tempat duduk dekat guru, token ekonomi.",
    },
    "Autisme": {
      kekuatan: "Daya ingat visual kuat, minat khusus mendalam, teliti pada rutinitas.",
      kebutuhan: "Komunikasi sosial, transisi kegiatan, sensitivitas sensori (suara bising).",
      gaya: "Visual-terstruktur",
      rekomendasi: "Jadwal visual, social story, peringatan sebelum transisi, area tenang di kelas.",
    },
    "Hambatan Intelektual Ringan": {
      kekuatan: "Mau berusaha, senang kegiatan praktik dan bernyanyi.",
      kebutuhan: "Pemahaman konsep abstrak, memori kerja, kemandirian menyelesaikan tugas.",
      gaya: "Konkret-pengulangan",
      rekomendasi: "Modifikasi tujuan pembelajaran (CP disederhanakan), pembelajaran fungsional, pengulangan.",
    },
    "Lambat Belajar (Slow Learner)": {
      kekuatan: "Patuh, kooperatif, baik dalam keterampilan praktis.",
      kebutuhan: "Butuh waktu lebih lama memahami materi, nilai di bawah KKTP di beberapa mapel.",
      gaya: "Visual-konkret",
      rekomendasi: "Remedial terjadwal, peta konsep, tutor sebaya, penyederhanaan soal.",
    },
    "Hambatan Penglihatan (Low Vision)": {
      kekuatan: "Pendengaran dan daya ingat auditori baik, aktif bertanya.",
      kebutuhan: "Akses bacaan cetak kecil dan tulisan di papan tulis.",
      gaya: "Auditori",
      rekomendasi: "Huruf diperbesar (min. 18pt), duduk paling depan, kaca pembesar, materi digital.",
    },
    "Hambatan Pendengaran": {
      kekuatan: "Pengamatan visual tajam, rapi, mandiri dalam tugas tertulis.",
      kebutuhan: "Menangkap instruksi lisan dan diskusi kelompok.",
      gaya: "Visual",
      rekomendasi: "Guru berbicara menghadap murid, instruksi tertulis, isyarat/BISINDO dasar, teks pada video.",
    },
    "Hambatan Emosi & Perilaku": {
      kekuatan: "Berbakat di olahraga, mampu memimpin bila diberi peran.",
      kebutuhan: "Regulasi emosi, mudah frustrasi, konflik dengan teman.",
      gaya: "Kinestetik",
      rekomendasi: "Kesepakatan perilaku, pojok tenang, penguatan positif, koordinasi dengan orang tua/BK.",
    },
  };

  /* ---------------------------------------------------------------------
   * 3. MURID PDBK (data contoh, anonim)
   * [kode, idSekolah, kelas, fase, hambatan, deteksiDini, iaf, ppi]
   * status: "Selesai" | "Proses" | "Belum"
   * ------------------------------------------------------------------- */
  const muridRaw = [
    ["ARC-01", "sdn-ck1", "1", "A", "Hambatan Belajar Spesifik (Disleksia)", "Selesai", "Selesai", "Selesai"],
    ["ARC-02", "sdn-ck1", "3", "B", "ADHD", "Selesai", "Selesai", "Proses"],
    ["ARC-03", "sdn-ck2", "2", "A", "Autisme", "Selesai", "Selesai", "Selesai"],
    ["ARC-04", "sdn-ck2", "4", "B", "Lambat Belajar (Slow Learner)", "Selesai", "Proses", "Belum"],
    ["ARC-05", "sdn-ck3", "5", "C", "Hambatan Belajar Spesifik (Diskalkulia)", "Selesai", "Selesai", "Proses"],
    ["ARC-06", "sdn-cbh1", "1", "A", "Hambatan Intelektual Ringan", "Selesai", "Selesai", "Selesai"],
    ["ARC-07", "sdn-cbh1", "6", "C", "Hambatan Penglihatan (Low Vision)", "Selesai", "Selesai", "Selesai"],
    ["ARC-08", "sdn-cbh2", "3", "B", "Hambatan Emosi & Perilaku", "Selesai", "Proses", "Belum"],
    ["ARC-09", "sdn-ce1", "2", "A", "ADHD", "Selesai", "Selesai", "Proses"],
    ["ARC-10", "sdn-ce1", "4", "B", "Hambatan Belajar Spesifik (Disleksia)", "Selesai", "Selesai", "Selesai"],
    ["ARC-11", "sdn-skm1", "5", "C", "Lambat Belajar (Slow Learner)", "Selesai", "Selesai", "Proses"],
    ["ARC-12", "sdn-skm2", "1", "A", "Autisme", "Selesai", "Proses", "Belum"],
    ["ARC-13", "sdn-skm2", "3", "B", "Hambatan Pendengaran", "Selesai", "Selesai", "Selesai"],
    ["ARC-14", "smpn-arc1", "7", "D", "Hambatan Belajar Spesifik (Diskalkulia)", "Selesai", "Selesai", "Selesai"],
    ["ARC-15", "smpn-arc1", "8", "D", "Autisme", "Selesai", "Selesai", "Proses"],
    ["ARC-16", "smpn-arc2", "7", "D", "Lambat Belajar (Slow Learner)", "Selesai", "Proses", "Belum"],
    ["MDJ-01", "sdn-jth1", "2", "A", "Hambatan Intelektual Ringan", "Selesai", "Selesai", "Selesai"],
    ["MDJ-02", "sdn-jth1", "5", "C", "ADHD", "Selesai", "Selesai", "Proses"],
    ["MDJ-03", "sdn-jth2", "3", "B", "Hambatan Belajar Spesifik (Disleksia)", "Selesai", "Selesai", "Selesai"],
    ["MDJ-04", "sdn-kp1", "1", "A", "Autisme", "Selesai", "Selesai", "Proses"],
    ["MDJ-05", "sdn-kp1", "4", "B", "Hambatan Emosi & Perilaku", "Selesai", "Proses", "Belum"],
    ["MDJ-06", "sdn-sj1", "6", "C", "Lambat Belajar (Slow Learner)", "Selesai", "Selesai", "Selesai"],
    ["MDJ-07", "sdn-pi1", "2", "A", "Hambatan Pendengaran", "Selesai", "Selesai", "Proses"],
    ["MDJ-08", "sdn-pi2", "3", "B", "Hambatan Belajar Spesifik (Diskalkulia)", "Selesai", "Selesai", "Selesai"],
    ["MDJ-09", "sdn-pi2", "5", "C", "Hambatan Intelektual Ringan", "Selesai", "Proses", "Belum"],
    ["MDJ-10", "smpn-mdj1", "8", "D", "Hambatan Penglihatan (Low Vision)", "Selesai", "Selesai", "Selesai"],
    ["MDJ-11", "smpn-mdj1", "9", "D", "ADHD", "Selesai", "Selesai", "Proses"],
    ["MDJ-12", "smpn-mdj2", "7", "D", "Hambatan Belajar Spesifik (Disleksia)", "Selesai", "Proses", "Belum"],
  ];

  const ppiFokus = {
    "Hambatan Intelektual Ringan": "Modifikasi (tujuan & materi disederhanakan)",
    "Lambat Belajar (Slow Learner)": "Substitusi & akomodasi waktu",
    "Autisme": "Akomodasi lingkungan & strategi visual",
    "ADHD": "Akomodasi strategi & manajemen kelas",
    "Hambatan Emosi & Perilaku": "Akomodasi perilaku & program BK",
    "Hambatan Penglihatan (Low Vision)": "Akomodasi media (cetak besar/digital)",
    "Hambatan Pendengaran": "Akomodasi komunikasi (visual/isyarat)",
    "Hambatan Belajar Spesifik (Disleksia)": "Akomodasi literasi & asesmen lisan",
    "Hambatan Belajar Spesifik (Diskalkulia)": "Akomodasi numerasi & media konkret",
  };

  const murid = muridRaw.map(([kode, idSekolah, kelas, fase, hambatan, deteksi, iaf, ppi]) => ({
    kode, idSekolah, kelas, fase, hambatan, deteksi, iaf, ppi,
    profil: profilIAF[hambatan],
    fokusPPI: ppiFokus[hambatan],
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
   * form  : versi digital (Google Form, hasil realtime)
   * drive : versi unduh (Google Drive, dikerjakan manual) — tautan bit.ly
   *         yang sama dipakai sementara; ganti bila ada tautan Drive terpisah. */
  const checklist = [
    { jenjang: "TK / PAUD", fase: "Fase Fondasi", warna: "pre",
      form: "https://bit.ly/ScreeningFasePondasi_ULD", drive: "https://bit.ly/ScreeningFasePondasi_ULD",
      preview: ["Perkembangan motorik kasar & halus", "Bahasa & komunikasi", "Interaksi sosial-emosional",
        "Perhatian & perilaku", "Kemandirian (bina diri)"] },
    { jenjang: "SD", fase: "Fase A–C", warna: "collab",
      form: "https://bit.ly/ScreeningFaseSD_ULD", drive: "https://bit.ly/ScreeningFaseSD_ULD",
      preview: ["Kemampuan membaca & menulis", "Kemampuan berhitung", "Perhatian & konsentrasi",
        "Perilaku & emosi", "Penglihatan, pendengaran & motorik"] },
    { jenjang: "SMP", fase: "Fase D", warna: "post",
      form: "https://bit.ly/ScreeningFaseD_ULD", drive: "https://bit.ly/ScreeningFaseD_ULD",
      preview: ["Literasi & numerasi fungsional", "Fungsi eksekutif (organisasi, memori kerja)",
        "Sosial-emosional & perilaku", "Komunikasi", "Sensori & motorik"] },
  ];

  return { sekolah, bulanLalu, bulanRencana, murid, fase, modulKombel, materiPraLearning, literasiULD, checklist };
})();
