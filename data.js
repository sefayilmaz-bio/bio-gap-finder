/**
 * FikirKöprüsü — Turkish-Friendly Cross-Disciplinary Literature Gap,
 * Success Probability Estimator & Action Plan Engine
 */

const GapData = (() => {
  const TR_TO_EN = [
    ["bitki eksozomu", "plant exosome"],
    ["bitki eksozomları", "plant exosome"],
    ["kan beyin bariyeri", "blood-brain barrier"],
    ["kan-beyin bariyeri", "blood-brain barrier"],
    ["beyin crispr", "CRISPR brain"],
    ["tardigrad", "tardigrade"],
    ["mısır poleni", "maize pollen"],
    ["mısır", "maize"],
    ["buğday", "wheat"],
    ["pirinç", "rice"],
    ["domates", "tomato"],
    ["patates", "potato"],
    ["zeytin", "olive"],
    ["polen", "pollen"],
    ["kuraklık", "drought"],
    ["kuraklık hafızası", "drought memory"],
    ["tuz stresi", "salt stress"],
    ["soğuk stresi", "cold stress"],
    ["bakteriyofaj", "bacteriophage"],
    ["faj enzimi", "phage depolymerase"],
    ["depolimeraz", "depolymerase"],
    ["biyofilm", "biofilm"],
    ["peptit", "peptide"],
    ["kloroplast", "chloroplast"],
    ["fotosentez", "photosynthesis"],
    ["yapay zeka", "machine learning"],
    ["makine öğrenmesi", "machine learning"],
    ["polinatör", "pollinator"],
    ["arı", "bee"],
    ["kanser", "cancer"],
    ["beyin", "brain"],
    ["enzim", "enzyme"],
    ["direnç", "resistance"],
    ["antimikrobiyal", "antimicrobial"],
    ["eksozom", "exosome"],
    ["epigenetik", "epigenetic"],
    ["bitki", "plant"]
  ];

  function normalizeQueryForApi(raw) {
    let q = String(raw || "").trim();
    if (!q) return "";
    // Normalize Turkish characters subtly only during dictionary lookup
    let lower = q.toLocaleLowerCase("tr-TR");
    for (const [tr, en] of TR_TO_EN) {
      if (lower.includes(tr)) {
        // Replace matched Turkish phrase with English term
        const escaped = tr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        lower = lower.replace(new RegExp(escaped, "gi"), en);
      }
    }
    return lower.trim();
  }

  const IDEAS = [
    {
      id: "pdeln-bbb-crispr",
      category: "Tıp & Gen Düzenleme",
      title: "Bitki Kaynaklı Eksozomlarla (PDELN) Kan–Beyin Bariyerini Aşan CRISPR-RNP Taşıyıcılığı",
      domainA: "Bitki Eksozomları (PDELN)",
      domainB: "Beyin CRISPR Gen Düzenleme",
      queryA: "plant exosome",
      queryB: "CRISPR blood-brain barrier",
      baselineA: 940,
      baselineB: 520,
      baselineCross: 1,
      noveltyScore: 95,
      feasibilityScore: 80,
      gapSummary:
        "Üzüm ve zencefil eksozomlarının kan–beyin bariyerini geçebildiği ayrı makalelerde gösterildi; diğer yanda beyne CRISPR-Cas9 taşımak sentetik yağ nanopartiküllerinin toksisitesi yüzünden tıkanmış durumda. İkisinin birleştiği neredeyse hiç yayın yok.",
      theoryLogic:
        "Bitki eksozomları memeli eksozomlarına göre çok ucuza ve yüksek miktarda üretilir; bağışıklık sistemini az uyarır. Doğal lipit zarının içine Cas9-sgRNA kompleksi yüklenip yüzeyine beyin hedefleyici RVG peptidi eklendiğinde, beyin damar bariyerini hasarsız geçip nöron içinde gen düzenlemesi yapabilir.",
      roadmap: [
        "Zencefil veya üzüm suyundan santrifüjle bitki eksozomlarını izole et ve boyutlarını (NTA) ölç.",
        "Cas9-sgRNA protein kompleksini elektroporasyon veya saponin yöntemiyle eksozomların içine yükle.",
        "Yüzeyi RVG peptidiyle işaretle ve yapay kan–beyin bariyeri hücre hattında (hCMEC/D3) geçiş + kesim testini yap.",
        "Başarılı olursa fare modelinde düşük doz burun spreyi veya damar yoluyla beyin hedeflemesini doğrula."
      ]
    },
    {
      id: "dsup-c4-pollen",
      category: "Bitki & Tarım",
      title: "Tardigrad Dsup Kromatin Kalkanı × Mısır / Sorgum Polenlerinde Sıcaklık & UV-B Koruması",
      domainA: "Tardigrad Dsup Proteini",
      domainB: "Mısır / Sorgum Poleni",
      queryA: "tardigrade Dsup",
      queryB: "maize pollen heat UV",
      baselineA: 145,
      baselineB: 890,
      baselineCross: 0,
      noveltyScore: 94,
      feasibilityScore: 82,
      gapSummary:
        "2024'te tütün poleninde tardigrad Dsup proteininin UV-B hasarını azalttığı, 2025'te ise kromatini oksidatif kırılmalardan koruduğu kanıtlandı. Buna rağmen küresel ısınmadan en çok zarar gören mısır ve sorgum (C₄ tahıl) polenlerinde hiç denenmedi.",
      theoryLogic:
        "Sıcak hava dalgalarında tahıllarda tane tutmamanın ana sebebi, polendeki DNA'yı parçalayan oksidatif stres (ROS) patlamasıdır. Dsup genini tüm bitkiye değil yalnızca polene özgü bir promotörle (Zm13) çalıştırmak, bitki verimini düşürmeden üreme hücresi DNA'sını zırh gibi korur.",
      roadmap: [
        "Dsup geninin kodonlarını mısır (Zea mays) kodon kullanım tablosuna göre optimize et (CodonOptix ile yapılabilir).",
        "Geni sadece polen dokusunda çalışan Zm13 promotörünün arkasına yerleştir.",
        "Sıcaklık + UV-B stresi altında polen canlılığını (FDA boyama) ve polen tüpü uzamasını kontrol bitkisiyle kıyasla.",
        "DNA çift zincir kırıklarını (γ-H2AX) ölçerek koruma yüzdesini makale verisi haline getir."
      ]
    },
    {
      id: "phage-depolymerase-qs",
      category: "Bitki & Tarım",
      title: "Bakteriyofaj Biyofilm Enzimi × Bitki Quorum-Sensing İnhibitör Peptit Kokteyli",
      domainA: "Faj EPS Depolimeraz",
      domainB: "Bitki Patojeni Quorum Sensing",
      queryA: "bacteriophage depolymerase biofilm",
      queryB: "quorum sensing plant pathogen",
      baselineA: 410,
      baselineB: 1850,
      baselineCross: 2,
      noveltyScore: 89,
      feasibilityScore: 86,
      gapSummary:
        "Tıpta faj + antibiyotik sinerjisi çok popüler ama tarımda domates/patates solgunluğu yapan Ralstonia ve Pseudomonas biyofilmlerine karşı fajın şeker-eritici enzimi ile bitki kaynaklı iletişim kesici (QS) peptitlerin birlikte kullanımı boş bırakılmış.",
      theoryLogic:
        "Bakteriler yapışkan bir biyofilm zırhı örerek ilaçları içeri sokmaz. Faj depolimeraz enzimi bu dış şeker zırhını eritip yolu açar; eş zamanlı verilen anti-QS peptidi ise bakterilerin 'yeniden zırh ör' haberleşmesini susturur. Bakteri öldürülmeyip silahsız bırakıldığı için direnç de gelişmez.",
      roadmap: [
        "Ralstonia veya Pseudomonas faj genomlarından depolimeraz enzim genini seçip E. coli'de üret.",
        "Bitkilerden türetilen kısa anti-QS peptit adaylarını 96 kuyucuklu plakada biyofilm azaltma testiyle tara.",
        "İkisini tek başına ve birlikte (kokteyl) uygulayarak sinerji skorunu (FICI) hesapla.",
        "Sera domates fidelerinde ksilem tıkanmasını ve solgunluk skorunu 14 gün boyunca takip et."
      ]
    },
    {
      id: "cpdna-edna-ml",
      category: "Biyoinformatik & Mikrobiyom",
      title: "Çiçek Kloroplast eDNA Barkodları × Yapay Zekâ ile Polinatör Çöküşü Erken Uyarısı",
      domainA: "Kloroplast eDNA (rbcL/trnL)",
      domainB: "Polinatör Ağı Makine Öğrenmesi",
      queryA: "eDNA rbcL pollinator",
      queryB: "pollinator network machine learning",
      baselineA: 210,
      baselineB: 340,
      baselineCross: 0,
      noveltyScore: 91,
      feasibilityScore: 88,
      gapSummary:
        "Arıların taşıdığı polenlerden eDNA dizilemesi yapılıyor ve ekolojik ağlar ayrı olarak modelleniyor; ancak bu eDNA zaman serilerini makine öğrenmesine verip tarımsal tozlaşma çöküşünü haftalar önceden haber veren açık bir erken uyarı modeli yok.",
      theoryLogic:
        "Böcekler çevresel stres altında ilk olarak nadir çiçek türlerinden vazgeçer. Çiçeklerden toplanan rbcL eDNA sinyallerindeki çeşitlilik daralması, tarlada gözle görülür verim kaybı başlamadan haftalar önce ağ kırılma sinyali olarak yapay zekâyla yakalanabilir. Üstelik ıslak laboratuvar gerektirmeden mevcut açık verilerle bile yapılabilir!",
      roadmap: [
        "NCBI SRA ve GBIF üzerinden açık polen eDNA metabarkodlama zaman serisi verilerini indir.",
        "Her zaman penceresi için bitki–polinatör etkileşim matrisinden ağ modülerliği ve tür çeşitliliği özelliklerini çıkar.",
        "Basit bir XGBoost / Random Forest sınıflandırıcısıyla polinasyon çöküşü riskini öngören modeli eğit.",
        "Çapraz doğrulama (AUC > 0.85) sonuçlarını açık kaynak kodla biyoinformatik dergisine sun."
      ]
    },
    {
      id: "plastid-cai-5utr",
      category: "Bitki & Tarım",
      title: "Kloroplast Kodon Uyumu × 5'-UTR Katlanma Enerjisiyle Bitkide İlaç Proteini Üretimi",
      domainA: "Kloroplast Kodon Optimizasyonu",
      domainB: "5'-UTR Termodinamiği",
      queryA: "chloroplast transformation codon",
      queryB: "5-UTR minimum free energy plastid",
      baselineA: 320,
      baselineB: 95,
      baselineCross: 3,
      noveltyScore: 87,
      feasibilityScore: 90,
      gapSummary:
        "Kloroplast genomuna (transplastomik bitki) aşı veya antikor geni koyarak çok ucuz ilaç üretilebiliyor; fakat gen tasarımında kodon uyumu (AT-zengin plastid) ile 5'-UTR bölgesinin firkete katlanma enerjisi (ΔG°) neredeyse hiç birlikte optimize edilmiyor.",
      theoryLogic:
        "Kloroplast ribozomları bakteri tipindedir (70S). Başlangıç kodonunun hemen önündeki 5'-UTR bölgesi kendi üzerine katlanırsa (ΔG° < -6 kcal/mol) ribozom bağlanamaz ve protein çıkmaz. Hem AT-zengin kloroplast kodonları seçilip hem de katlanma enerjisi gevşek bırakılırsa verim katlanır.",
      roadmap: [
        "Tütün veya marul kloroplastındaki en aktif genlerden (psbA, rbcL) plastid kodon tablosu oluştur.",
        "Üretilecek ilaç proteininin ilk 15 kodonunu 5'-UTR ile düğüm oluşturmayacak (ΔG° > -2 kcal/mol) şekilde tasarla.",
        "Biyoinformatik simülasyonla en iyi 3 kaseti seç (tamamen bilgisayar başında yapılabilir).",
        "Marul yaprağı kloroplast transformasyonunda ELISA ile gram yaprak başına protein verimini ölç."
      ]
    },
    {
      id: "g4-plant-drought-memory",
      category: "Biyoinformatik & Mikrobiyom",
      title: "G-Quadruplex (G4) DNA Düğümleri × Bitki Kuraklık Hafızası (Epigenetik Priming)",
      domainA: "G-Quadruplex DNA Yapısı",
      domainB: "Bitki Kuraklık Hafızası",
      queryA: "G-quadruplex Arabidopsis",
      queryB: "drought memory plant",
      baselineA: 180,
      baselineB: 620,
      baselineCross: 0,
      noveltyScore: 92,
      feasibilityScore: 86,
      gapSummary:
        "Bitkiler ilk kuraklıktan sonra ikincisini 'hatırlayıp' çok daha hızlı tepki verir. İnsanlarda DNA'daki G4 düğüm yapılarının epigenetik hafızayı yönettiği bulundu ama bitkilerin kuraklık hafızası genlerinde (RD29B, RAB18) G4 yapılarının rolü henüz araştırılmadı.",
      theoryLogic:
        "Kuraklık sırasında bitki hücresinde potasyum (K⁺) iyonu artar; potasyum iyonu ise fiziksel olarak G4 DNA düğümlerinin katlanmasını tetikleyen ana moleküldür! Yani kuraklık arttıkça G4 yapıları kilitlenip o genin 'hafızada hazır beklemesini' sağlıyor olabilir.",
      roadmap: [
        "Arabidopsis ve pirinçteki kuraklık hafızası genlerinin promotör bölgelerini G4Hunter algoritmasıyla tara.",
        "Kamuya açık ATAC-seq ve H3K4me3 ChIP-seq veri setlerinde G4 noktalarının stres sonrası açık kalıp kalmadığını kontrol et.",
        "İstatistiksel zenginleşme (enrichment) testini yap (yalnızca açık verilerle yayın çıkabilir!).",
        "Islak doğrulama için potasyum ortamında CD spektroskopisiyle G4 katlanmasını göster."
      ]
    }
  ];

  /**
   * Computes study verdict, transparent estimated success % (38-92%), and plain-Turkish 4-step plan
   */
  function estimateSuccessAndPlan(rawA, rawB, normA, normB, countA, countB, countCross, isOffline) {
    // Check if query strongly matches one of our 6 curated deep-dive ideas
    const combo = `${normA} ${normB}`.toLowerCase();
    const matchedIdea = IDEAS.find(idea => {
      const kwsA = idea.queryA.toLowerCase().split(/\s+/).filter(w => w.length > 3);
      const kwsB = idea.queryB.toLowerCase().split(/\s+/).filter(w => w.length > 3);
      const hitA = kwsA.some(w => combo.includes(w));
      const hitB = kwsB.some(w => combo.includes(w));
      return hitA && hitB;
    });

    // 1. Study Status
    let statusTitle, statusBadge, statusLevel;
    if (countCross === 0) {
      statusTitle = "Üstünde Çalışma Yapılmamış! (0 Kesişim Makalesi)";
      statusBadge = "Çalışılmamış · Büyük Fırsat";
      statusLevel = "untapped";
    } else if (countCross <= 10) {
      statusTitle = `Çok Az Çalışılmış (${countCross} Makale Bulundu)`;
      statusBadge = `Nadir Kesişim (${countCross} yayın)`;
      statusLevel = "rare";
    } else if (countCross <= 50) {
      statusTitle = `Kısmen Çalışılmış (${countCross} Makale)`;
      statusBadge = `Gelişen Alan (${countCross} yayın)`;
      statusLevel = "growing";
    } else {
      statusTitle = `Zaten Yoğun Çalışılmış (${countCross.toLocaleString("en-US")} Makale)`;
      statusBadge = "Yerleşik Alan";
      statusLevel = "crowded";
    }

    // 2. Transparent Success Probability Heuristic
    let successPct, successReason;
    if (matchedIdea) {
      successPct = Math.round(matchedIdea.noveltyScore * 0.45 + matchedIdea.feasibilityScore * 0.55);
      successReason = `Her iki alan da kendi içinde güçlü bilimsel temele sahip (${countA} ve ${countB} yayın), ancak kesişimleri neredeyse boş (${countCross} yayın). Mekanizmalar teorik olarak doğrudan birbirini tamamlıyor.`;
    } else {
      const matA = Math.min(1, Math.log10(countA + 1) / 3.3);
      const matB = Math.min(1, Math.log10(countB + 1) / 3.3);
      const foundation = (matA + matB) / 2; // 0..1: how proven both separate tools are
      let gapBonus = 0;
      if (countCross === 0 && countA >= 20 && countB >= 20) gapBonus = 0.24;
      else if (countCross <= 10 && countA >= 15 && countB >= 15) gapBonus = 0.20;
      else if (countCross <= 50) gapBonus = 0.12;
      else gapBonus = 0.04;

      const rawScore = 38 + foundation * 36 + gapBonus * 65;
      successPct = Math.round(Math.max(38, Math.min(91, rawScore)));

      if (countA < 5 || countB < 5) {
        successPct = Math.min(successPct, 54);
        successReason = `Konulardan biri tek başına bile çok az çalışılmış (${Math.min(countA, countB)} makale). Önce temel yöntemin sağlamlaştırılması gerektiği için risk orta-yüksek.`;
      } else if (countCross <= 10) {
        successReason = `İki yöntemin ayrı ayrı literatür temeli çok güçlü (${countA.toLocaleString("en-US")} ve ${countB.toLocaleString("en-US")} makale) ama ikisinin birleşimi neredeyse boş. Mevcut protokoller uyarlanarak yüksek başarı şansıyla yeni yayın çıkarılabilir.`;
      } else {
        successReason = `Her iki alan ve kesişimleri literatürde zaten iyi biliniyor (${countCross.toLocaleString("en-US")} makale). Başarı şansı yüksek ama özgünlük için çok spesifik bir alt problem seçmek gerekir.`;
      }
    }

    if (isOffline) {
      successReason += " (Not: Şu an çevrimdışı tahmini gösteriliyor; internete bağlı tarayıcıda canlı sayılar kullanılır.)";
    }

    // 3. Plain-Turkish Theory & Step-by-Step "Nasıl Yaparsın?" Plan
    let theoryLogic, steps;
    if (matchedIdea) {
      theoryLogic = matchedIdea.theoryLogic;
      steps = matchedIdea.roadmap;
    } else {
      const hasPlant = /plant|maize|wheat|rice|pollen|chloroplast|drought|arabidopsis|tomato|potato|olive|bitki|mısır|buğday|polen|kuraklık|kloroplast/i.test(combo);
      const hasML = /machine learning|deep learning|ai|network|prediction|yapay zeka|makine/i.test(combo);
      const hasGenetics = /crispr|gene|dna|rna|g4|quadruplex|codon|epigenetic|gen|kodon/i.test(combo);

      theoryLogic = `"${rawA}" alanındaki mekanizma veya aracı, "${rawB}" problemindeki temel darboğazı çözmek için doğrudan köprü olarak kullanmayı hedefliyoruz. Her iki taraf ayrı ayrı doğrulandığı için deneysel/hesaplamalı risk düşüktür; asıl yenilik iki alanın ilk kez tek bir deney tasarımında birleştirilmesindedir.`;

      if (hasML) {
        steps = [
          `Veri Topla: "${rawA}" ve "${rawB}" ile ilgili açık biyoloji veri tabanlarından (NCBI, GEO, Ensembl veya GBIF) ham verileri indir.`,
          `Özellik Çıkar: Ham dizilerden veya ölçümlerden biyolojik açıdan anlamlı sayısal öznitelikler (GC%, ifade skoru, yapısal motif vb.) hesapla.`,
          `Model Kur: Hafif ve açıklanabilir bir makine öğrenmesi modeli (Random Forest veya XGBoost) eğitip çapraz doğrulama (AUC / F1) başarısını ölç.`,
          `Doğrula: Modelin en önemli bulduğu biyolojik belirteçleri kontrol grubuyla kıyaslayıp açık kaynak kodla yayınla.`
        ];
      } else if (hasPlant && hasGenetics) {
        steps = [
          `Bilgisayar Tasarımı: "${rawA}" için hedef bitki türüne uygun gen/sekans tasarımını ve kodon/motif analizini bilgisayar başında (in-silico) hazırla.`,
          `Vektör & Aktarım: Tasarlanan kaseti uygun bitki promotörüne bağlayıp model bitki dokusuna (yaprak, kallus veya polen) aktar.`,
          `Stres / Performans Testi: "${rawB}" koşulunu laboratuvarda uygula ve kontrol bitkisiyle canlılık, büyüme veya moleküler belirteç farkını ölç.`,
          `İstatistiksel Kanıt: En az 3 biyolojik tekrarla farkın anlamlı (p < 0.05) olduğunu doğrulayıp makaleye dönüştür.`
        ];
      } else {
        steps = [
          `Alt Kesişimi Netleştir: "${rawA}" tarafındaki en sağlam tek bir molekülü/yöntemi seç ve "${rawB}" içindeki en net ölçülebilen hedefe odaklan.`,
          `Ön Hesaplama (In-silico): Islak laboratuvara girmeden önce açık veri setleri veya simülasyon araçlarıyla bu iki yapının uyumlu olduğunu doğrula.`,
          `Küçük Ölçekli Pilot Deney: Tek bir kontrol grubu ve tek bir birleşik uygulama grubuyla hızlı ön test yap (ör. 96 kuyucuklu plaka veya hücre/doku testi).`,
          `Ölçüm & Yayın: İki yöntemin tek başına veremediği ek sinerji kazancını grafikleştirerek özgün araştırma makalesi olarak yaz.`
        ];
      }
    }

    return {
      statusTitle,
      statusBadge,
      statusLevel,
      successPct,
      successReason,
      theoryLogic,
      steps
    };
  }

  async function fetchOpenAlex(query, signal) {
    const url = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=3&select=id,title,publication_year,doi,primary_location`;
    const resp = await fetch(url, { signal });
    if (!resp.ok) throw new Error(`OpenAlex HTTP ${resp.status}`);
    const json = await resp.json();
    const papers = (json.results || []).map(w => ({
      title: w.title || "Başlıksız Çalışma",
      year: w.publication_year || "",
      source: w.primary_location?.source?.display_name || "OpenAlex",
      url: w.doi || w.id || "#"
    }));
    return { count: json.meta?.count || 0, papers };
  }

  async function fetchEuropePMC(query, signal) {
    const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query)}&format=json&pageSize=3&resultType=lite`;
    const resp = await fetch(url, { signal });
    if (!resp.ok) throw new Error(`EPMC HTTP ${resp.status}`);
    const json = await resp.json();
    const papers = (json.resultList?.result || []).map(p => ({
      title: p.title || "Başlıksız Çalışma",
      year: p.pubYear || "",
      source: p.journalTitle || "Europe PMC",
      url: p.pmid ? `https://europepmc.org/article/MED/${p.pmid}` : `https://europepmc.org/search?query=${encodeURIComponent(p.title || "")}`
    }));
    return { count: json.hitCount || 0, papers };
  }

  async function analyzeTopicPair(rawA, rawB) {
    const normA = normalizeQueryForApi(rawA);
    const normB = normalizeQueryForApi(rawB);
    const crossQuery = `${normA} ${normB}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7500);

    try {
      // Try OpenAlex first (broadest, fastest, clean JSON)
      let resA, resB, resX, apiUsed = "OpenAlex";
      try {
        [resA, resB, resX] = await Promise.all([
          fetchOpenAlex(normA, controller.signal),
          fetchOpenAlex(normB, controller.signal),
          fetchOpenAlex(crossQuery, controller.signal)
        ]);
      } catch (_err) {
        apiUsed = "Europe PMC";
        [resA, resB, resX] = await Promise.all([
          fetchEuropePMC(`"${normA}"`, controller.signal),
          fetchEuropePMC(`"${normB}"`, controller.signal),
          fetchEuropePMC(`(${normA}) AND (${normB})`, controller.signal)
        ]);
      }
      clearTimeout(timer);

      const evalData = estimateSuccessAndPlan(rawA, rawB, normA, normB, resA.count, resB.count, resX.count, false);
      return {
        ok: true,
        isOffline: false,
        apiUsed,
        normA,
        normB,
        countA: resA.count,
        countB: resB.count,
        countCross: resX.count,
        papers: resX.papers,
        ...evalData
      };
    } catch (_err) {
      clearTimeout(timer);
      // Graceful offline / sandbox fallback using curated baselines or deterministic keyword heuristics
      const combo = `${normA} ${normB}`.toLowerCase();
      const matched = IDEAS.find(idea => {
        const kwsA = idea.queryA.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        const kwsB = idea.queryB.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        return kwsA.some(w => combo.includes(w)) && kwsB.some(w => combo.includes(w));
      });

      const cA = matched ? matched.baselineA : 310;
      const cB = matched ? matched.baselineB : 480;
      const cX = matched ? matched.baselineCross : 0;
      const evalData = estimateSuccessAndPlan(rawA, rawB, normA, normB, cA, cB, cX, true);

      return {
        ok: true,
        isOffline: true,
        apiUsed: "Çevrimdışı Tahmin",
        normA,
        normB,
        countA: cA,
        countB: cB,
        countCross: cX,
        papers: [],
        ...evalData
      };
    }
  }

  return {
    IDEAS,
    normalizeQueryForApi,
    analyzeTopicPair
  };
})();

if (typeof window !== "undefined") {
  window.GapData = GapData;
}
