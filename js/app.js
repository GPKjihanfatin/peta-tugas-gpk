/* Peta Tugas GPK - logika tampilan (tanpa framework, tanpa build). */
(function () {
  const D = window.GPK_DATA;
  const app = document.getElementById("app");
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");
  const STORE_KEY = "peta-tugas-gpk:v1";

  /* ---------------- state (localStorage) ---------------- */
  const state = load();
  function load() {
    try { return Object.assign({ visits: {}, progress: {} }, JSON.parse(localStorage.getItem(STORE_KEY)) || {}); }
    catch (e) { return { visits: {}, progress: {} }; }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  function getProg(sid, bulan) {
    state.progress[sid] = state.progress[sid] || {};
    state.progress[sid][bulan] = state.progress[sid][bulan] || { pre: false, collab: false, post: false, catatan: {} };
    return state.progress[sid][bulan];
  }
  function progCount(sid) {
    const p = state.progress[sid] || {};
    let n = 0;
    D.modulKombel.forEach((m) => { const x = p[m.bulan]; if (x) D.fase.forEach((f) => { if (x[f.key]) n++; }); });
    return n;
  }
  const totalSteps = D.modulKombel.length * D.fase.length;

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  };
  const sekolahById = Object.fromEntries(D.sekolah.map((s) => [s.id, s]));
  const statusBadge = (s) => `<span class="badge ${s === "Selesai" ? "b-ok" : s === "Proses" ? "b-warn" : "b-no"}">${esc(s)}</span>`;
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  function openModal(html) { modalBody.innerHTML = html; modal.hidden = false; modal.querySelector(".modal-close").focus(); }
  function closeModal() { modal.hidden = true; }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* =====================================================================
   * 1. LAYANAN PDBK
   * =================================================================== */
  function viewPDBK() {
    const negeri = D.sekolah.filter((s) => s.status === "Negeri");
    const dilayani = negeri.filter((s) => s.dilayaniGPK);
    const m = D.murid;
    const c = (k) => m.filter((x) => x[k] === "Selesai").length;

    app.innerHTML = `
      <section class="section">
        <h2>Layanan PDBK</h2>
        <p class="lead">Data murid berkebutuhan khusus (PDBK) yang telah mendapat layanan GPK: deteksi dini,
        Identifikasi &amp; Asesmen Fungsional (IAF) berupa profil murid, dan rencana program Adaptasi Kurikulum / PPI
        di <b>${dilayani.length} dari ${negeri.length}</b> sekolah negeri Kec. Arcamanik &amp; Mandalajati.</p>
        <div class="grid g4">
          ${stat(`${dilayani.length}/${negeri.length}`, "Sekolah negeri dilayani GPK", pct(dilayani.length, negeri.length))}
          ${stat(c("deteksi"), "Murid selesai deteksi dini", pct(c("deteksi"), m.length))}
          ${stat(c("iaf"), "Profil murid (IAF) selesai", pct(c("iaf"), m.length))}
          ${stat(c("ppi"), "Rencana Adaptasi Kurikulum/PPI selesai", pct(c("ppi"), m.length))}
        </div>
      </section>

      <section class="section">
        <h3>Sebaran per sekolah</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>#</th><th>Sekolah</th><th>Kecamatan</th><th>Jenjang</th><th class="center">Jumlah PDBK</th>
          <th class="center">Deteksi Dini</th><th class="center">IAF</th><th class="center">PPI</th><th>Layanan GPK</th></tr></thead>
          <tbody>${negeri.map((s, i) => {
            const ms = m.filter((x) => x.idSekolah === s.id);
            const k = (key) => ms.filter((x) => x[key] === "Selesai").length;
            return `<tr>
              <td>${i + 1}</td><td>${esc(s.nama)}</td><td>${esc(s.kecamatan)}</td><td>${esc(s.jenjang)}</td>
              <td class="center">${ms.length || '<span class="dash">–</span>'}</td>
              <td class="center">${ms.length ? `${k("deteksi")}/${ms.length}` : '<span class="dash">–</span>'}</td>
              <td class="center">${ms.length ? `${k("iaf")}/${ms.length}` : '<span class="dash">–</span>'}</td>
              <td class="center">${ms.length ? `${k("ppi")}/${ms.length}` : '<span class="dash">–</span>'}</td>
              <td>${s.dilayaniGPK ? '<span class="badge b-gpk">Dilayani</span>' : '<span class="badge b-no">Belum</span>'}</td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>
      </section>

      <section class="section">
        <h3>Data murid PDBK</h3>
        <div class="toolbar">
          <input id="q" type="search" placeholder="Cari kode, sekolah, atau hambatan…" />
          <select id="fKec"><option value="">Semua kecamatan</option><option>Arcamanik</option><option>Mandalajati</option></select>
          <select id="fSek"><option value="">Semua sekolah</option>${dilayani.map((s) => `<option value="${s.id}">${esc(s.nama)}</option>`).join("")}</select>
          <select id="fPpi"><option value="">Semua status PPI</option><option>Selesai</option><option>Proses</option><option>Belum</option></select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Kode</th><th>Sekolah</th><th>Kelas / Fase</th><th>Hambatan (hasil asesmen)</th>
          <th class="center">Deteksi Dini</th><th class="center">IAF (Profil)</th><th class="center">Adaptasi Kurikulum / PPI</th><th></th></tr></thead>
          <tbody id="muridBody"></tbody>
        </table></div>
      </section>`;

    const q = app.querySelector("#q"), fKec = app.querySelector("#fKec"), fSek = app.querySelector("#fSek"), fPpi = app.querySelector("#fPpi");
    const body = app.querySelector("#muridBody");
    function render() {
      const t = q.value.toLowerCase();
      const rows = m.filter((x) => {
        const s = sekolahById[x.idSekolah];
        return (!fKec.value || s.kecamatan === fKec.value) && (!fSek.value || s.id === fSek.value) && (!fPpi.value || x.ppi === fPpi.value) &&
          (!t || [x.kode, s.nama, x.hambatan].join(" ").toLowerCase().includes(t));
      });
      body.innerHTML = rows.length ? rows.map((x) => {
        const s = sekolahById[x.idSekolah];
        return `<tr>
          <td><b>${esc(x.kode)}</b></td><td>${esc(s.nama)}<br><small style="color:var(--muted)">${esc(s.kecamatan)}</small></td>
          <td>Kelas ${esc(x.kelas)} · Fase ${esc(x.fase)}</td><td>${esc(x.hambatan)}</td>
          <td class="center">${statusBadge(x.deteksi)}</td><td class="center">${statusBadge(x.iaf)}</td><td class="center">${statusBadge(x.ppi)}</td>
          <td><button class="btn sm ghost" data-profil="${esc(x.kode)}">Profil</button></td></tr>`;
      }).join("") : `<tr><td colspan="8" class="empty">Tidak ada data yang cocok.</td></tr>`;
    }
    [q, fKec, fSek, fPpi].forEach((el) => el.addEventListener("input", render));
    body.addEventListener("click", (e) => {
      const b = e.target.closest("[data-profil]"); if (b) showProfil(b.dataset.profil);
    });
    render();
  }

  function stat(num, lbl, p) {
    return `<div class="card stat"><div class="num">${num}</div><div class="lbl">${esc(lbl)}</div><div class="bar"><span style="width:${p}%"></span></div></div>`;
  }

  function showProfil(kode) {
    const x = D.murid.find((m) => m.kode === kode); const s = sekolahById[x.idSekolah]; const p = x.profil || {};
    openModal(`
      <h2 id="modal-title">Profil Murid · ${esc(x.kode)}</h2>
      <p class="lead">${esc(s.nama)} · Kelas ${esc(x.kelas)} (Fase ${esc(x.fase)})</p>
      <h3>1. Deteksi Dini ${statusBadge(x.deteksi)}</h3>
      <p style="margin-top:0">Skrining menggunakan checklist deteksi dini jenjang ${esc(s.jenjang)} oleh guru kelas &amp; GPK.</p>
      <h3>2. Identifikasi &amp; Asesmen Fungsional (IAF) ${statusBadge(x.iaf)}</h3>
      <dl class="kv">
        <dt>Hambatan</dt><dd>${esc(x.hambatan)}</dd>
        <dt>Kekuatan</dt><dd>${esc(p.kekuatan)}</dd>
        <dt>Kebutuhan</dt><dd>${esc(p.kebutuhan)}</dd>
        <dt>Gaya belajar</dt><dd>${esc(p.gaya)}</dd>
        <dt>Rekomendasi</dt><dd>${esc(p.rekomendasi)}</dd>
      </dl>
      <h3>3. Rencana Adaptasi Kurikulum / PPI ${statusBadge(x.ppi)}</h3>
      <dl class="kv"><dt>Fokus adaptasi</dt><dd>${esc(x.fokusPPI)}</dd>
      <dt>Penyusun</dt><dd>GPK bersama guru kelas/mapel &amp; orang tua</dd></dl>`);
  }

  /* =====================================================================
   * 2. PENDAMPINGAN GURU
   * =================================================================== */
  function viewPendampingan() {
    const all = D.sekolah;
    const avg = (key) => {
      let done = 0;
      all.forEach((s) => D.modulKombel.forEach((m) => { const p = state.progress[s.id]?.[m.bulan]; if (p && p[key]) done++; }));
      return pct(done, all.length * D.modulKombel.length);
    };

    app.innerHTML = `
      <section class="section">
        <h2>Pendampingan Guru</h2>
        <p class="lead">Alur layanan monitoring adaptasi kurikulum melalui Komunitas Belajar (Kombel) tiap sekolah.</p>
        <div class="flow">
          ${D.fase.map((f, i) => `<div class="step ${f.warna}"><div class="no">${i + 1}</div><h3>${esc(f.nama)}</h3><p>${esc(f.desk)}</p>
            <div class="bar"><span style="width:${avg(f.key)}%;background:var(--${f.warna})"></span></div>
            <small style="color:var(--muted)">${avg(f.key)}% terlaksana (Feb–Mei 2027, semua sekolah)</small></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h3>Daftar sekolah &amp; jadwal kunjungan GPK</h3>
        <div class="legend">
          <span><span class="date-chip">Sep–Des 2026</span> kunjungan yang sudah berjalan</span>
          <span><span class="badge b-warn">Feb–Mei 2027</span> rencana kunjungan (isi tanggal, tersimpan otomatis)</span>
        </div>
        <div class="toolbar">
          <input id="q" type="search" placeholder="Cari nama sekolah…" />
          <select id="fKec"><option value="">Semua kecamatan</option><option>Arcamanik</option><option>Mandalajati</option></select>
          <select id="fSt"><option value="">Negeri &amp; Swasta</option><option>Negeri</option><option>Swasta</option></select>
          <select id="fJ"><option value="">Semua jenjang</option><option>TK</option><option>SD</option><option>SMP</option></select>
          <button class="btn ghost" id="exportBtn" title="Unduh isian jadwal & progres">Unduh isian (JSON)</button>
          <label class="btn ghost" title="Muat isian dari file JSON">Muat isian<input type="file" id="importFile" accept="application/json" hidden></label>
        </div>
        <div class="table-wrap"><table>
          <thead>
            <tr><th rowspan="2">#</th><th rowspan="2">Sekolah</th><th rowspan="2">Kec.</th><th rowspan="2">Status</th>
              <th colspan="4" class="center grp-past">Kunjungan berjalan (2026)</th>
              <th colspan="4" class="center grp-plan">Rencana kunjungan (2027)</th>
              <th rowspan="2" class="center">Progres Kombel</th><th rowspan="2"></th></tr>
            <tr>${D.bulanLalu.map((b) => `<th class="grp-past">${b.label}</th>`).join("")}${D.bulanRencana.map((b) => `<th class="grp-plan">${b.label}</th>`).join("")}</tr>
          </thead>
          <tbody id="sekBody"></tbody>
        </table></div>
      </section>`;

    const q = app.querySelector("#q"), fKec = app.querySelector("#fKec"), fSt = app.querySelector("#fSt"), fJ = app.querySelector("#fJ");
    const body = app.querySelector("#sekBody");
    function render() {
      const t = q.value.toLowerCase();
      const rows = all.filter((s) => (!fKec.value || s.kecamatan === fKec.value) && (!fSt.value || s.status === fSt.value) &&
        (!fJ.value || s.jenjang === fJ.value) && (!t || s.nama.toLowerCase().includes(t)));
      body.innerHTML = rows.length ? rows.map((s, i) => {
        const n = progCount(s.id);
        return `<tr>
          <td>${i + 1}</td>
          <td><b>${esc(s.nama)}</b> ${s.dilayaniGPK ? '<span class="badge b-gpk" title="Sekolah dengan layanan PDBK oleh GPK">GPK</span>' : ""}<br>
            <small style="color:var(--muted)">${esc(s.jenjang)}</small></td>
          <td>${esc(s.kecamatan)}</td>
          <td><span class="badge ${s.status === "Negeri" ? "b-neg" : "b-sw"}">${esc(s.status)}</span></td>
          ${s.kunjungan.map((d) => `<td>${d ? `<span class="date-chip">${fmtDate(d)}</span>` : '<span class="dash">–</span>'}</td>`).join("")}
          ${D.bulanRencana.map((b) => {
            const v = state.visits[s.id]?.[b.key] || "";
            return `<td><input type="date" class="visit-input ${v ? "filled" : ""}" data-sid="${s.id}" data-bulan="${b.key}"
              min="${b.key}-01" max="${b.key}-31" value="${esc(v)}" aria-label="Rencana kunjungan ${esc(s.nama)} ${b.label}"></td>`;
          }).join("")}
          <td class="center"><div style="min-width:90px"><b>${n}/${totalSteps}</b><div class="bar"><span style="width:${pct(n, totalSteps)}%"></span></div></div></td>
          <td><a class="btn sm" href="#/pendampingan/${s.id}">Timeline</a></td>
        </tr>`;
      }).join("") : `<tr><td colspan="14" class="empty">Tidak ada sekolah yang cocok.</td></tr>`;
    }
    [q, fKec, fSt, fJ].forEach((el) => el.addEventListener("input", render));
    body.addEventListener("change", (e) => {
      const inp = e.target.closest(".visit-input"); if (!inp) return;
      state.visits[inp.dataset.sid] = state.visits[inp.dataset.sid] || {};
      if (inp.value) state.visits[inp.dataset.sid][inp.dataset.bulan] = inp.value;
      else delete state.visits[inp.dataset.sid][inp.dataset.bulan];
      inp.classList.toggle("filled", !!inp.value);
      save();
    });
    app.querySelector("#exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "isian-peta-tugas-gpk.json"; a.click();
      URL.revokeObjectURL(a.href);
    });
    app.querySelector("#importFile").addEventListener("change", async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        state.visits = data.visits || {}; state.progress = data.progress || {}; save(); viewPendampingan();
      } catch (err) { alert("File tidak valid."); }
    });
    render();
  }

  /* ---------- Detail sekolah: timeline monitoring Feb-Mei 2027 ---------- */
  function viewSekolah(id) {
    const s = sekolahById[id];
    if (!s) { location.hash = "#/pendampingan"; return; }
    const n = progCount(s.id);
    const pdbk = D.murid.filter((m) => m.idSekolah === s.id);

    app.innerHTML = `
      <a class="btn ghost back" href="#/pendampingan">&larr; Kembali ke daftar sekolah</a>
      <div class="school-head">
        <div>
          <h2>${esc(s.nama)}</h2>
          <p class="lead" style="margin:0">Kec. ${esc(s.kecamatan)} · ${esc(s.jenjang)} ${esc(s.status)}
            ${s.dilayaniGPK ? ` · <span class="badge b-gpk">Layanan PDBK GPK</span> · ${pdbk.length} murid PDBK` : ""}</p>
          <div class="mini-visits">
            ${D.bulanLalu.map((b, i) => `<span class="date-chip">${b.label}: ${s.kunjungan[i] ? fmtDate(s.kunjungan[i]) : "–"}</span>`).join("")}
            ${D.bulanRencana.map((b) => { const v = state.visits[s.id]?.[b.key]; return `<span class="badge ${v ? "b-warn" : "b-no"}">${b.label}: ${v ? fmtDate(v) : "belum dijadwalkan"}</span>`; }).join("")}
          </div>
        </div>
        <div class="card stat" style="min-width:220px"><div class="num">${pct(n, totalSteps)}%</div>
          <div class="lbl">Progres alur monitoring (${n}/${totalSteps} tahap)</div><div class="bar"><span style="width:${pct(n, totalSteps)}%"></span></div></div>
      </div>

      <h3>Timeline monitoring adaptasi kurikulum · Februari–Mei 2027</h3>
      <p class="lead">Tiap bulan memuat 3 fase alur layanan kombel. Centang tahap yang sudah terlaksana dan tambahkan catatan.</p>
      <div class="timeline">
        ${D.modulKombel.map((m) => {
          const p = getProg(s.id, m.bulan);
          const done = D.fase.every((f) => p[f.key]);
          const visit = state.visits[s.id]?.[m.bulan];
          const col = (f, judulLbl, main, prev) => `
            <div class="phase ${f.warna}">
              <div class="ph-title">${esc(f.nama)}</div>
              <div class="ph-tag">${judulLbl}</div>
              <div class="ph-main">${esc(main)}</div>
              <div class="ph-prev">${esc(prev)}</div>
              <label class="chk"><input type="checkbox" data-bulan="${m.bulan}" data-fase="${f.key}" ${p[f.key] ? "checked" : ""}> Terlaksana</label>
              <textarea placeholder="Catatan / tautan bukti…" data-bulan="${m.bulan}" data-note="${f.key}">${esc(p.catatan?.[f.key] || "")}</textarea>
            </div>`;
          return `<div class="tl-item ${done ? "done" : ""}">
            <div class="tl-head"><div><h3>${esc(m.label)}</h3><div class="mod">${esc(m.modul)}</div></div>
              <span class="badge ${visit ? "b-warn" : "b-no"}">Kunjungan: ${visit ? fmtDate(visit) : "belum dijadwalkan"}</span></div>
            <div class="phase-cols">
              ${col(D.fase[0], "Preview materi pre-learning", m.pre.materi, m.pre.preview)}
              ${col(D.fase[1], "Kegiatan kombel", m.collab.kegiatan, m.collab.preview)}
              ${col(D.fase[2], "Produk kombel (sesuai modul)", m.post.produk, m.post.preview)}
            </div></div>`;
        }).join("")}
      </div>`;

    app.querySelector(".timeline").addEventListener("change", (e) => {
      const el = e.target;
      if (el.matches("input[type=checkbox]")) {
        getProg(s.id, el.dataset.bulan)[el.dataset.fase] = el.checked; save(); viewSekolah(id);
      } else if (el.matches("textarea")) {
        const p = getProg(s.id, el.dataset.bulan); p.catatan = p.catatan || {}; p.catatan[el.dataset.note] = el.value; save();
      }
    });
  }

  /* =====================================================================
   * 3. INFORMASI
   * =================================================================== */
  function viewInformasi() {
    const linkBtn = (href, label, cls = "") => href
      ? `<a class="btn sm ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`
      : `<span class="soon">Tautan menyusul</span>`;

    app.innerHTML = `
      <section class="section">
        <h2>Informasi</h2>
        <p class="lead">Materi pra-learning pendampingan guru, sumber literasi ULD, dan checklist deteksi dini.</p>
      </section>

      <section class="section">
        <h3>Checklist deteksi dini TK / SD / SMP</h3>
        <p class="lead">Tersedia 2 versi: <b>Google Drive</b> (diunduh, dikerjakan manual) dan <b>Google Form</b> (dikerjakan digital, hasil realtime).</p>
        <div class="grid g3">
          ${D.checklist.map((c) => `
            <div class="card ck ${c.warna}">
              <h3>${esc(c.jenjang)}</h3><span class="badge b-no">${esc(c.fase)}</span>
              <ul>${c.preview.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
              <div class="versions">
                <div class="ver"><div><b>Versi Google Drive</b><small>Diunduh &amp; dikerjakan manual</small></div>${linkBtn(c.drive, "Unduh", "ghost")}</div>
                <div class="ver"><div><b>Versi Google Form</b><small>Dikerjakan digital · hasil realtime</small></div>${linkBtn(c.form, "Isi Form")}</div>
              </div>
              <small style="color:var(--muted);display:block;margin-top:8px">${esc(c.form.replace(/^https?:\/\//, ""))}</small>
            </div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h3>Materi pra-learning pendampingan guru</h3>
        <div class="grid g2">
          ${D.materiPraLearning.map((r) => `
            <div class="card res"><div class="meta">${esc(r.bulan)} · ${esc(r.modul)}</div>
              <b>${esc(r.judul)}</b><p>${esc(r.ringkasan)}</p><div class="actions">${linkBtn(r.link, "Buka materi")}</div></div>`).join("")}
        </div>
      </section>

      <section class="section">
        <h3>Sumber literasi ULD (Unit Layanan Disabilitas)</h3>
        <div class="grid g3">
          ${D.literasiULD.map((r) => `
            <div class="card res"><div class="meta">${esc(r.jenis)}</div><b>${esc(r.judul)}</b><p>${esc(r.ket)}</p>
              <div class="actions">${linkBtn(r.link, "Buka")}</div></div>`).join("")}
        </div>
      </section>`;
  }

  /* ---------------- router ---------------- */
  function route() {
    closeModal();
    const [, tab = "pdbk", sub] = (location.hash || "#/pdbk").split("/");
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    if (tab === "pendampingan" && sub) viewSekolah(sub);
    else if (tab === "pendampingan") viewPendampingan();
    else if (tab === "informasi") viewInformasi();
    else viewPDBK();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
