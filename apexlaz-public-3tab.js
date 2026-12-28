(function () {
  const sideNav = document.getElementById("apxSideNav");
  if (sideNav) document.getElementById("apxSideToggle").onclick = () => sideNav.classList.toggle("collapsed");

  window.switchModuleTab = function (tabId) {
    document.querySelectorAll(".apx-mod-tab").forEach(b => b.classList.toggle("active", b.dataset.mod === tabId));
    document.querySelectorAll(".apx-mod-pane").forEach(p => { p.style.display = (p.id === tabId) ? "block" : "none"; });
  };
  document.querySelectorAll(".apx-mod-tab").forEach(btn => btn.onclick = () => switchModuleTab(btn.dataset.mod));

  document.querySelectorAll("[data-nav]").forEach(a => a.onclick = () => {
    document.querySelectorAll("[data-nav]").forEach(n => n.classList.remove("active"));
    a.classList.add("active");
    if (a.dataset.modtab) switchModuleTab(a.dataset.modtab);
  });

  window.openModal = id => document.getElementById(id).classList.add("open");
  window.closeModal = id => document.getElementById(id).classList.remove("open");
  document.getElementById("apxOpenBookBtn").onclick = () => openModal("apxBookModal");
  document.getElementById("apxOpenSandboxBtn").onclick = () => openModal("apxSandboxModal");

  const recs = typeof RECORDS !== "undefined" ? RECORDS : [];
  const logs = typeof AUDIT_LOGS !== "undefined" ? AUDIT_LOGS : [];
  const vids = typeof VIDEO_CLIPS !== "undefined" ? VIDEO_CLIPS : [];
  const pkgs = typeof PACKAGES !== "undefined" ? PACKAGES : {};

  document.getElementById("apxPkgGrid").innerHTML = Object.entries(pkgs).map(([k, p]) => `
    <article class="apx-pkg-card">
      <div>
        <div class="apx-pkg-eye">${p.eye}</div>
        <h3 class="apx-pkg-title">${p.title}</h3>
        <p class="apx-pkg-sub">${p.sub}</p>
        <ul class="apx-pkg-list">${(p.bullets || []).map(b => `<li>${b}</li>`).join("")}</ul>
      </div>
      <div class="apx-pkg-foot">
        <div class="apx-pkg-dur">${p.dur}</div>
        <button type="button" class="apx-btn apx-btn-primary" onclick="document.getElementById('bkPackage').value='${k}';openModal('apxBookModal')">${p.cta}</button>
      </div>
    </article>`).join("");

  const bucket = r => (r.stage === "Stage 0" || r.stage === "Package A") ? "Package A" : (r.stage === "Package B" ? "Package B" : "Package C");
  document.getElementById("cntAll").textContent = recs.length;
  document.getElementById("cntPkgA").textContent = recs.filter(r => bucket(r) === "Package A").length;
  document.getElementById("cntPkgB").textContent = recs.filter(r => bucket(r) === "Package B").length;
  document.getElementById("cntPkgC").textContent = recs.filter(r => bucket(r) === "Package C").length;
  document.getElementById("cntModMdr").textContent = recs.length;
  document.getElementById("cntModAudit").textContent = logs.length;
  document.getElementById("cntModVid").textContent = vids.length;

  let curTab = "ALL";
  document.querySelectorAll(".apx-mdr-tab").forEach(btn => btn.onclick = () => {
    document.querySelectorAll(".apx-mdr-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    curTab = btn.dataset.pkg;
    renderMdr();
  });

  const discSel = document.getElementById("apxMdrDiscFilter");
  [...new Set(recs.map(r => r.disc))].sort().forEach(d => discSel.innerHTML += `<option value="${d}">${d}</option>`);

  function renderMdr() {
    const q = document.getElementById("apxMdrSearch").value.trim().toLowerCase();
    const d = discSel.value;
    const pool = curTab === "ALL" ? recs : recs.filter(r => bucket(r) === curTab);
    const list = pool.filter(r => (!q || r.id.toLowerCase().includes(q) || r.title.toLowerCase().includes(q) || r.hash.toLowerCase().includes(q)) && (!d || r.disc === d));
    const hiddenCnt = recs.length - list.length;
    document.getElementById("apxMdrCount").textContent = `Showing ${list.length} of ${recs.length} Controlled Sheets${hiddenCnt > 0 ? ` (${hiddenCnt} filtered out by tab/search)` : " (All Phases Visible)"}`;
    document.getElementById("apxMdrBody").innerHTML = list.map((r, i) => `
      <tr>
        <td class="mono" style="font-weight:600;color:var(--gold);white-space:nowrap;">${r.id}</td>
        <td><div style="font-weight:600;">${r.title}</div><div style="font-size:12px;color:var(--muted);margin-top:3px;">${r.note}</div></td>
        <td><span class="apx-tag">${r.disc}</span></td>
        <td class="mono" style="font-size:12px;">${r.stage}<br><span style="color:var(--muted);">${r.rev}</span></td>
        <td class="apx-hash" title="${r.hash}">${r.hash.slice(0, 16)}...</td>
        <td><button type="button" class="apx-btn" onclick="inspectRec(${i})">Verify QR</button></td>
      </tr>`).join("");
    window._mdrList = list;
  }

  window.inspectRec = i => {
    const r = (window._mdrList || recs)[i];
    if (!r) return;
    const qrPayload = JSON.stringify({ schema: "apx.dual-qr.v1", doc_id: r.id, revision: r.rev, lifecycle_stage: r.stage, sha256: r.hash, status: "CONTROLLED_CURRENT" }, null, 2);
    document.getElementById("apxProofTitle").textContent = r.id;
    document.getElementById("apxProofBody").innerHTML = `
      <div><strong>Document Title:</strong> ${r.title}</div>
      <div><strong>Discipline / Stage:</strong> ${r.disc} &bull; ${r.stage} (${r.rev})</div>
      <div><strong>Engineering QA Note:</strong> ${r.note}</div>
      <div class="apx-panel mono" style="font-size:11.5px;white-space:pre-wrap;word-break:break-all;"><strong>DUAL-PAYLOAD QR JSON (SIMULATED FIXTURE):</strong><br>${qrPayload}</div>`;
    openModal("apxProofModal");
  };

  document.getElementById("apxMdrSearch").oninput = renderMdr;
  discSel.onchange = renderMdr;
  renderMdr();

  document.getElementById("apxKpiGrid").innerHTML = [
    { label: "FIXTURE MDR RECORDS", val: `${recs.length} Sheets`, sub: "ISO 19650-2 Naming Enforced" },
    { label: "PORTAL SYNC EVENTS", val: `${logs.length} Logs`, sub: "Simulated Procore & City Portal" },
    { label: "BYTE VS. PIXEL DELTA", val: "0.00 KB / 0.42–1.18%", sub: "0 KB File Drift • Raster Diff Tracked" },
    { label: "FIELD VIDEO FIXTURES", val: `${vids.length} Clips`, sub: "Clip #1 Logged in Audit Table" }
  ].map(k => `<div class="apx-kpi-card"><div class="apx-kpi-label">${k.label}</div><div class="apx-kpi-val">${k.val}</div><div class="apx-kpi-sub">${k.sub}</div></div>`).join("");

  document.getElementById("apxAuditBody").innerHTML = logs.map(l => `
    <tr><td class="mono" style="font-size:12px;white-space:nowrap;">${l.ts}</td><td><span class="apx-tag">${l.portal}</span></td><td class="mono" style="font-size:12px;">${l.name}</td><td class="mono" style="font-size:12px;">${l.kb}</td><td style="font-size:12.5px;color:var(--ok);">${l.overlay}</td><td class="apx-hash" title="${l.hash}">${l.hash.slice(0, 16)}...</td></tr>`).join("");

  document.getElementById("apxVideoGrid").innerHTML = vids.map(v => `
    <div class="apx-vid-card"><div style="display:flex;justify-content:space-between;align-items:center;"><span class="apx-tag">${v.cat}</span><span class="mono" style="font-size:11px;color:var(--muted);">${v.date} &bull; ${v.qr}</span></div><div style="font-weight:700;font-size:14px;">${v.title}</div><div class="mono" style="font-size:11.5px;color:var(--gold);">${v.zone}</div><div style="font-size:12.5px;color:var(--muted);">${v.desc}</div><div class="apx-hash" title="${v.hash}">SHA-256: ${v.hash.slice(0, 24)}...</div></div>`).join("");

  document.getElementById("apxBookForm").onsubmit = e => {
    e.preventDefault();
    const entry = { ts: new Date().toISOString(), name: document.getElementById("bkName").value.trim(), email: document.getElementById("bkEmail").value.trim(), pkg: document.getElementById("bkPackage").value, portal: document.getElementById("bkPortal").value, notes: document.getElementById("bkNotes").value.trim() };
    const prev = JSON.parse(localStorage.getItem("apx_public_inquiries_v1") || "[]");
    prev.unshift(entry);
    localStorage.setItem("apx_public_inquiries_v1", JSON.stringify(prev));
    const st = document.getElementById("apxBookStatus");
    st.style.display = "block";
    st.textContent = `Simulated intake logged for ${entry.pkg} (saved to browser localStorage).`;
    e.target.reset();
  };

  document.getElementById("apxSandboxFile").onchange = async e => {
    const f = e.target.files?.[0];
    const box = document.getElementById("apxSandboxResult");
    if (!f) return;
    box.style.display = "block";
    box.textContent = "Computing live SHA-256 locally via WebCrypto...";
    const hex = [...new Uint8Array(await crypto.subtle.digest("SHA-256", await f.arrayBuffer()))].map(b => b.toString(16).padStart(2, "0")).join("");
    const m = recs.find(r => r.hash.toLowerCase() === hex) || logs.find(l => l.hash.toLowerCase() === hex);
    box.innerHTML = `<div><strong>LOCAL FILE:</strong> ${f.name} (${(f.size / 1024).toFixed(2)} KB)</div><div style="word-break:break-all;margin:6px 0;"><strong>COMPUTED SHA-256:</strong> ${hex}</div><div style="color:${m ? 'var(--ok)' : '#FBBF24'};">${m ? `VERIFIED MATCH IN FIXTURE LEDGER: ${m.id || m.name}` : 'NO MATCH IN FIXTURE LEDGER — Live WebCrypto hash computed locally.'}</div>`;
  };
})();