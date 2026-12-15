/**
 * FikirKöprüsü — Simple UI Controller
 */
(() => {
  const { IDEAS, queryEuropePMC } = window.GapData;

  const state = {
    category: "Tümü",
    liveCache: {}
  };

  const el = {
    termAInput: document.getElementById("termAInput"),
    termBInput: document.getElementById("termBInput"),
    btnSearch: document.getElementById("btnSearch"),
    resCountA: document.getElementById("resCountA"),
    resCountB: document.getElementById("resCountB"),
    resCountCross: document.getElementById("resCountCross"),
    resVerdict: document.getElementById("resVerdict"),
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

  async function runLiveSearch() {
    const a = el.termAInput.value.trim();
    const b = el.termBInput.value.trim();
    if (!a || !b) {
      el.resVerdict.textContent = "Lütfen hem Kavram A hem de Kavram B alanını doldurun.";
      el.resVerdict.className = "verdict warn";
      return;
    }

    el.btnSearch.disabled = true;
    el.btnSearch.textContent = "Taranıyor...";
    el.resVerdict.textContent = "Europe PMC canlı literatürü sorgulanıyor...";
    el.resVerdict.className = "verdict";
    el.resPapers.innerHTML = "";

    const res = await queryEuropePMC(a, b);
    el.btnSearch.disabled = false;
    el.btnSearch.textContent = "Literatürde Tara";

    if (!res.ok) {
      el.resCountA.textContent = "—";
      el.resCountB.textContent = "—";
      el.resCountCross.textContent = "—";
      el.resVerdict.textContent = "Çevrimdışı veya ağ erişimi kısıtlı: Canlı Europe PMC sorgusu yapılamadı. Aşağıdaki hazır 6 bilimsel fikir kartını inceleyebilirsiniz.";
      el.resVerdict.className = "verdict warn";
      return;
    }

    el.resCountA.textContent = res.countA.toLocaleString("en-US");
    el.resCountB.textContent = res.countB.toLocaleString("en-US");
    el.resCountCross.textContent = res.countCross.toLocaleString("en-US");
    el.resVerdict.textContent = res.verdict;
    el.resVerdict.className = res.isGap ? "verdict" : "verdict warn";

    if (res.papers.length > 0) {
      el.resPapers.innerHTML = res.papers.map(p => {
        const link = p.pmid
          ? `https://europepmc.org/article/MED/${p.pmid}`
          : `https://europepmc.org/search?query=${encodeURIComponent(p.title || "")}`;
        return `
          <a class="paper-link" href="${link}" target="_blank" rel="noopener noreferrer">
            <strong>${escapeHtml(p.title || "Başlıksız Makale")}</strong>
            <span class="paper-meta">${escapeHtml(p.authorString || "")} · ${escapeHtml(p.journalTitle || "")} (${escapeHtml(p.pubYear || "")})</span>
          </a>
        `;
      }).join("");
    }
  }

  function renderIdeas() {
    const list = state.category === "Tümü"
      ? IDEAS
      : IDEAS.filter(item => item.category === state.category);

    el.ideasStack.innerHTML = list.map(idea => {
      const cached = state.liveCache[idea.id];
      const verifyText = cached
        ? `Europe PMC: A=${cached.countA}, B=${cached.countB}, Kesişim=${cached.countCross} makale`
        : "Canlı sayı için doğrulayın";

      return `
        <article class="idea-card" data-id="${idea.id}">
          <div class="idea-top">
            <div class="domain-pair">
              <span class="tag-a">${escapeHtml(idea.domainA)}</span>
              <span>×</span>
              <span class="tag-b">${escapeHtml(idea.domainB)}</span>
            </div>
            <span class="cat-badge">${escapeHtml(idea.category)}</span>
          </div>

          <h3 class="idea-title">${escapeHtml(idea.title)}</h3>

          <div class="score-row">
            <div class="score-bar-wrap">
              <div class="score-bar-head"><span>Özgünlük / Literatür Boşluğu</span><span>${idea.noveltyScore}/100</span></div>
              <div class="bar-bg"><div class="bar-fill-green" style="width:${idea.noveltyScore}%"></div></div>
            </div>
            <div class="score-bar-wrap">
              <div class="score-bar-head"><span>Deneysel / Hesaplamalı Uygulanabilirlik</span><span>${idea.feasibilityScore}/100</span></div>
              <div class="bar-bg"><div class="bar-fill-blue" style="width:${idea.feasibilityScore}%"></div></div>
            </div>
          </div>

          <div class="story-block">
            <h4>1. Literatürde Ne Eksik?</h4>
            <p>${escapeHtml(idea.gapSummary)}</p>
          </div>

          <div class="story-block">
            <h4>2. Teorik Mantığı (Neden Başarılı Olur?)</h4>
            <p>${escapeHtml(idea.theoryLogic)}</p>
          </div>

          <div class="story-block">
            <h4>3. Nasıl Başlanır? (3 Adımlı Yol Haritası)</h4>
            <ul class="roadmap-list">
              ${idea.roadmap.map(step => `<li>${escapeHtml(step)}</li>`).join("")}
            </ul>
          </div>

          <div class="idea-foot">
            <span class="inline-verify" id="verify_${idea.id}">${escapeHtml(verifyText)}</span>
            <button type="button" class="btn btn-outline btn-sm btn-verify" data-id="${idea.id}">Canlı Europe PMC'de Doğrula</button>
          </div>
        </article>
      `;
    }).join("");

    // Bind per-card live verification buttons
    el.ideasStack.querySelectorAll(".btn-verify").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        const idea = IDEAS.find(x => x.id === id);
        if (!idea) return;

        btn.disabled = true;
        btn.textContent = "Doğrulanıyor...";
        const res = await queryEuropePMC(idea.queryA, idea.queryB);
        btn.disabled = false;
        btn.textContent = "Canlı Europe PMC'de Doğrula";

        const span = document.getElementById(`verify_${id}`);
        if (res.ok) {
          state.liveCache[id] = res;
          if (span) span.textContent = `Europe PMC: A=${res.countA}, B=${res.countB}, Kesişim=${res.countCross} makale`;
        } else if (span) {
          span.textContent = "Canlı doğrulama çevrimdışı modda atlandı.";
        }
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

  // Export Markdown
  el.btnExportMD.addEventListener("click", () => {
    const md = [
      "# FikirKöprüsü — Keşfedilmemiş Çapraz Araştırma Önerileri (© 2026 Sefa Yılmaz)",
      "",
      ...IDEAS.map((i, idx) => [
        `## ${idx + 1}. ${i.title}`,
        `- **Alanlar:** ${i.domainA} × ${i.domainB} (${i.category})`,
        `- **Özgünlük:** ${i.noveltyScore}/100 | **Uygulanabilirlik:** ${i.feasibilityScore}/100`,
        `- **Literatür Boşluğu:** ${i.gapSummary}`,
        `- **Teorik Mantık:** ${i.theoryLogic}`,
        `- **Yol Haritası:**\n  - ${i.roadmap.join("\n  - ")}`,
        ""
      ].join("\n"))
    ].join("\n");
    downloadFile(md, "fikirkoprusu_arastirma_onerileri.md", "text/markdown;charset=utf-8");
  });

  // Export CSV
  el.btnExportCSV.addEventListener("click", () => {
    const head = "ID,Category,Title,Domain_A,Domain_B,Novelty_Score,Feasibility_Score,Gap_Summary,Theory_Logic\n";
    const rows = IDEAS.map(i => [
      i.id, `"${i.category}"`, `"${i.title}"`, `"${i.domainA}"`, `"${i.domainB}"`,
      i.noveltyScore, i.feasibilityScore, `"${i.gapSummary.replace(/"/g, "'")}"`, `"${i.theoryLogic.replace(/"/g, "'")}"`
    ].join(",")).join("\n");
    downloadFile(head + rows, "fikirkoprusu_arastirma_onerileri.csv", "text/csv;charset=utf-8");
  });

  // Quick chips
  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      el.termAInput.value = chip.dataset.a;
      el.termBInput.value = chip.dataset.b;
      runLiveSearch();
    });
  });

  // Category filter pills
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      state.category = pill.dataset.cat;
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p === pill));
      renderIdeas();
    });
  });

  el.btnSearch.addEventListener("click", runLiveSearch);

  // Initial render
  renderIdeas();
  runLiveSearch();
})();
