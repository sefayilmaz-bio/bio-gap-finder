# FikirKöprüsü — Cross-Disciplinary Research Gap, Success Estimator & Action Plan Finder

**Live Demo:** [https://sefayilmaz-bio.github.io/bio-gap-finder/](https://sefayilmaz-bio.github.io/bio-gap-finder/)

**FikirKöprüsü** is a plain-language, clutter-free research ideation tool that answers three direct questions for any pair of biological or computational topics (in Turkish or English):

1. **Has it already been studied?** — Queries **OpenAlex** and **Europe PMC** live to report publication counts for Topic A, Topic B, and their intersection (`A ∩ B`).
2. **What is the estimated success probability (%)?** — Combines individual domain maturity ($\log_{10}$ publication baseline) with an intersection novelty bonus (`38% – 91%`) and explains the reasoning in one sentence.
3. **If unexplored, how do you execute it?** — Generates a clear mechanistic rationale (*Why it works*) and a concrete 4-step experimental/computational action plan (*How to build it*), alongside 6 curated underexplored cross-disciplinary hypotheses grounded in 2024–2026 literature.

---

## Running Locally

Open `index.html` directly in any browser or serve locally:

```bash
python -m http.server 8000
```

## License & Copyright

**All Rights Reserved — Copyright © 2026 Sefa Yılmaz (`@sefayilmaz-bio`).**

See the [LICENSE](./LICENSE) file for full terms. Viewing the public repository and interactive web interface for portfolio evaluation or personal study is permitted; copying, modifying, redistributing, or reusing any part of this software or its curated research hypotheses without prior written permission from Sefa Yılmaz is strictly prohibited.
