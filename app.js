/**
 * FikirKöprüsü — Simple 3-Answer UI Controller
 */
(() => {
  const { IDEAS, analyzeTopicPair } = window.GapData;

  const state = {
    category: "Tümü"
  };

  const el = {
    termAInput: document.getElementById("termAInput"),
    termBInput: document.getElementById("termBInput"),
    btnSearch: document.getElementById("btnSearch"),
    statusBadge: document.getElementById("statusBadge"),
    statusTitle: document.getElementById("statusTitle"),
    resCountA: document.getElementById("resCountA"),
    resCountB: document.getElementById("resCountB"),
    resCountCross: document.getElementById("resCountCross"),
    apiSourceNote: document.getElementById("apiSourceNote"),
    resSuccessPct: document.getElementById("resSuccessPct"),
    resSuccessBar: document.getElementById("resSuccessBar"),
    resSuccessReason: document.getElementById("resSuccessReason"),
    resTheory: document.getElementById("resTheory"),
    resStepsList: document.getElementById("resStepsList"),
    resPapers: document.getElementById("resPapers"),
    ideasStack: document.getElementById("ideasStack"),
    btnExportMD: document.getElementById("btnExportMD"),
    btnExportCSV: document.getElementById("btnExportCSV")
  };

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, ch => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]
    ));
  }

  async function runAnalysis() {
    const a = el.termAInput.value.trim();
    const b = el.termBInput.value.trim();
    if (!a || !b) {
      el.statusTitle.textContent = "Lütfen her iki konu kutusunu da doldurun.";
      return;
    }

    el.btnSearch.disabled = true;
    el.btnSearch.textContent = "Analiz Ediliyor...";
    el.statusTitle.textContent = "Literatür taranıyor ve başarı tahmini hesaplanıyor...";
    el.resPapers.innerHTML = "";

    const res = await analyzeTopicPair(a, b);
    el.btnSearch.disabled = false;
    el.btnSearch.textContent = "Analiz Et";

    // Answer 1: Studied or not?
    el.statusBadge.textContent = res.statusBadge;
    el.statusBadge.className = `status-pill status-${res.statusLevel}`;
    el.statusTitle.textContent = res.statusTitle;
    el.resCountA.textContent = res.countA.toLocaleString("en-US");
    el.resCountB.textContent = res.countB.toLocaleString("en-US");
    el.resCountCross.textContent = res.countCross.toLocaleString("en-US");
    el.apiSourceNote.textContent = res.isOffline
      ? `Kaynak: Çevrimdışı taban tahmin (Aranan terimler: "${res.normA}" × "${res.normB}")`
      : `Canlı kaynak: ${res.apiUsed} ("${res.normA}" × "${res.normB}")`;

    // Answer 2: Estimated success %
    el.resSuccessPct.textContent = `%${res.successPct}`;
    el.resSuccessBar.style.width = `${res.successPct}%`;
    el.resSuccessReason.textContent = res.successReason;

    // Answer 3: Theory & 4-Step Action Plan
    el.resTheory.textContent = res.theoryLogic;
    el.resStepsList.innerHTML = res.steps.map(st => `<li>${escapeHtml(st)}</li>`).join("");

    if (res.papers.length > 0) {
      el.resPapers.innerHTML = `<div style="font-size:0.79rem;font-weight:700;color:var(--muted);margin-top:6px;">Kesişimde Bulunan İlgili Yayınlar:</div>` +
        res.papers.map(p => `
          <a class="paper-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
            <strong>${escapeHtml(p.title)}</strong>
            <span class="paper-meta">${escapeHtml(p.source)} (${escapeHtml(p.year)})</span>
          </a>
        `).join("");
    }
  }

  function renderIdeas() {
    const list = state.category === "Tümü"
      ? IDEAS
      : IDEAS.filter(item => item.category === state.category);

    el.ideasStack.innerHTML = list.map(idea => {
      const estPct = Math.round(idea.noveltyScore * 0.45 + idea.feasibilityScore * 0.55);
      const statusTxt = idea.baselineCross === 0 ? "Çalışılmamış (0 kesişim)" : `Çok Nadir (${idea.baselineCross} kesişim)`;

      return `
        <article class="idea-card" data-id="${idea.id}">
          <div class="idea-top">
            <div class="domain-pair">
              <span class="tag-a">${escapeHtml(idea.domainA)}</span>
              <span>×</span>
              <span class="tag-b">${escapeHtml(idea.domainB)}</span>
            </div>
            <span class="cat-badge">Tahmini Başarı: %${estPct}</span>
          </div>

          <h3 class="idea-title">${escapeHtml(idea.title)}</h3>

          <div class="story-block">
            <h4>1. Çalışılmış mı? (${escapeHtml(statusTxt)})</h4>
            <p>${escapeHtml(idea.gapSummary)}</p>
          </div>

          <div class="story-block">
            <h4>2. Neden İşe Yarar? (Teorik Mantığı)</h4>
            <p>${escapeHtml(idea.theoryLogic)}</p>
          </div>

          <div class="story-block">
            <h4>3. Nasıl Yaparsın? (Adım Adım Plan)</h4>
            <ol class="roadmap-list">
              ${idea.roadmap.map(step => `<li>${escapeHtml(step)}</li>`).join("")}
            </ol>
          </div>

          <div class="idea-foot">
            <span class="inline-verify">${escapeHtml(idea.category)} · Özgünlük ${idea.noveltyScore}/100</span>
            <button type="button" class="btn btn-outline btn-sm btn-load-idea" data-id="${idea.id}">Yukarıda Test Et</button>
          </div>
        </article>
      `;
    }).join("");

    el.ideasStack.querySelectorAll(".btn-load-idea").forEach(btn => {
      btn.addEventListener("click", () => {
        const idea = IDEAS.find(x => x.id === btn.dataset.id);
        if (!idea) return;
        el.termAInput.value = idea.domainA;
        el.termBInput.value = idea.domainB;
        window.scrollTo({ top: 0, behavior: "smooth" });
        runAnalysis();
      });
    });
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  el.btnExportMD.addEventListener("click", () => {
    const md = [
      "# FikirKöprüsü — Keşfedilmemiş Çapraz Araştırma Önerileri (© 2026 Sefa Yılmaz)",
      "",
      ...IDEAS.map((i, idx) => {
        const est = Math.round(i.noveltyScore * 0.45 + i.feasibilityScore * 0.55);
        return [
          `## ${idx + 1}. ${i.title}`,
          `- **Alanlar:** ${i.domainA} × ${i.domainB} (${i.category})`,
          `- **Tahmini Başarı:** %${est} | **Kesişim:** ${i.baselineCross} makale`,
          `- **Çalışılmış mı / Ne Eksik?** ${i.gapSummary}`,
          `- **Teorik Mantık:** ${i.theoryLogic}`,
          `- **Nasıl Yaparsın?**\n  1. ${i.roadmap.join("\n  2. ")}`,
          ""
        ].join("\n");
      })
    ].join("\n");
    downloadFile(md, "fikirkoprusu_arastirma_onerileri.md", "text/markdown;charset=utf-8");
  });

  el.btnExportCSV.addEventListener("click", () => {
    const head = "ID,Category,Title,Domain_A,Domain_B,Est_Success_Pct,Baseline_Cross_Papers,Gap_Summary,Theory_Logic\n";
    const rows = IDEAS.map(i => {
      const est = Math.round(i.noveltyScore * 0.45 + i.feasibilityScore * 0.55);
      return [
        i.id, `"${i.category}"`, `"${i.title}"`, `"${i.domainA}"`, `"${i.domainB}"`,
        est, i.baselineCross, `"${i.gapSummary.replace(/"/g, "'")}"`, `"${i.theoryLogic.replace(/"/g, "'")}"`
      ].join(",");
    }).join("\n");
    downloadFile(head + rows, "fikirkoprusu_arastirma_onerileri.csv", "text/csv;charset=utf-8");
  });

  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      el.termAInput.value = chip.dataset.a;
      el.termBInput.value = chip.dataset.b;
      runAnalysis();
    });
  });

  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      state.category = pill.dataset.cat;
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p === pill));
      renderIdeas();
    });
  });

  el.btnSearch.addEventListener("click", runAnalysis);

  renderIdeas();
  runAnalysis();
})();
