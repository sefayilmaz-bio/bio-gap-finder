# FikirKöprüsü — Cross-Disciplinary Literature Gap & Hypothesis Explorer

**FikirKöprüsü** is a clean, distraction-free bioinformatics & life-science research ideation tool designed to discover unexplored intersections across plant biology, molecular genetics, nanomedicine, and computational genomics—combining a live **Europe PMC** cross-literature scanner with 6 deeply researched, high-potential hypotheses grounded in 2024–2026 publications.

---

## Features

- **Simple Editorial Interface**: Single-column card layout free of dense charts or complex parameter sidebars, built for clear reading and rapid hypothesis evaluation.
- **Live Europe PMC Cross-Search**: Queries the open Europe PMC REST API (`Term A`, `Term B`, and `Term A AND Term B`) to quantify how sparsely two biological concepts have been studied together, with clickable recent paper links and graceful offline fallback.
- **6 Curated Underexplored Cross-Disciplinary Hypotheses**:
  1. **Plant-Derived Exosomes (PDELNs) × BBB-Crossing CRISPR-RNP Delivery**
  2. **Tardigrade Dsup Chromatin Shield × $C_4$ Cereal Pollen Drought/UV-B Protection**
  3. **Bacteriophage EPS Depolymerases × Plant Quorum-Sensing Inhibitor Peptides**
  4. **Chloroplast eDNA Metabarcoding (`rbcL`/`trnL`) × ML Pollinator Network Collapse Prediction**
  5. **Plastid Codon Adaptation (CAI) × 5'-UTR Thermodynamic Folding for Plant Biopharming**
  6. **G-Quadruplex (G4) DNA Motifs × Plant Drought Epigenetic Memory (Priming)**
- **Per-Card Verification & Exports**: One-click inline Europe PMC verification per hypothesis plus `Markdown (.md)` and `CSV` exports.

---

## Running Locally

Open `index.html` directly in any browser or serve locally:

```bash
python -m http.server 8000
```

## License & Copyright

**All Rights Reserved — Copyright © 2026 Sefa Yılmaz (`@sefayilmaz-bio`).**

See the [LICENSE](./LICENSE) file for full terms. This repository is private and proprietary; copying, modifying, redistributing, or reusing any part of this software or research hypotheses without prior written permission from Sefa Yılmaz is strictly prohibited.
