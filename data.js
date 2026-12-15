/**
 * FikirKöprüsü — Curated Cross-Disciplinary Literature Gaps (2024-2026) & Live Europe PMC Client
 */

const GapData = (() => {
  const IDEAS = [
    {
      id: "pdeln-bbb-crispr",
      category: "Tıp & Gen Düzenleme",
      title: "Bitki Kaynaklı Eksozomlarla (PDELN) Kan–Beyin Bariyerini Aşan CRISPR-RNP Taşıyıcılığı",
      domainA: "Bitki Nanobiyolojisi (PDELN)",
      domainB: "Nöro-Gen Düzenleme (CRISPR)",
      queryA: '"plant exosome" OR "plant-derived exosome"',
      queryB: '"CRISPR" AND "blood-brain barrier"',
      noveltyScore: 95,
      feasibilityScore: 78,
      gapSummary:
        "2024–2025 yayınları üzüm, zencefil ve greyfurt kaynaklı bitki eksozomlarının kan–beyin bariyerini (BBB) geçebildiğini gösteriyor; diğer tarafta ise CRISPR-Cas9 ribonükleoproteinlerinin (RNP) beyne taşınması hâlâ sentetik LNP'lerin yüksek toksisitesiyle sınırlı. Ancak bitki eksozomlarının içine doğrudan CRISPR-RNP yüklenip beyin hedefli yüzey peptitleriyle (RVG) taşınması literatürde neredeyse hiç çalışılmamış durumda.",
      theoryLogic:
        "Bitki eksozomları memeli hücre kültürlerine kıyasla çok yüksek verimle ve düşük immünojenisiteyle elde edilir. Doğal bitki glikosfingolipit zarı, endozomal kaçışı iyileştirebilecek amfifilik özellik taşır; yüzeyine RVG peptidi konjuge edildiğinde nikotinik asetilkolin reseptörü üzerinden nöronlara spesifik CRISPR-RNP teslimatı teorik olarak mümkün hale gelir.",
      roadmap: [
        "1. Zencefil veya üzüm PDELN keseciklerini diferansiyel ultrasantrifüj + SEC ile izole et (NTA ve TEM karakterizasyonu).",
        "2. Cas9-sgRNA RNP kompleksini elektroporasyon / saponin permeabilizasyonu ile yükle ve kapsülleme verimini ölç.",
        "3. İn-vitro insan beyin mikrovasküler endotel (hCMEC/D3) BBB modelinde geçiş ve GFP/hedef gen kesim verimini test et."
      ]
    },
    {
      id: "dsup-c4-pollen",
      category: "Bitki & Tarım",
      title: "Tardigrad Dsup Kromatin Kalkanının C₄ Tahıl (Mısır / Sorgum) Polenlerinde UV-B + Kuraklık Koruması",
      domainA: "Ekstremofil Biyolojisi (Dsup)",
      domainB: "C₄ Tahıl Üreme Fizyolojisi",
      queryA: '"Dsup" AND "tardigrade"',
      queryB: '"Zea mays" OR "Sorghum" AND "pollen"',
      noveltyScore: 93,
      feasibilityScore: 82,
      gapSummary:
        "2024'te tütün polenlerinde tardigrad Damage Suppressor (Dsup) proteininin UV-B stresini azalttığı gösterildi; 2025 Nature Communications çalışması ise Dsup'un kromatine çok değerlikli bağlanarak oksidatif DNA kırıklarını engellediğini kanıtladı. Buna rağmen iklim değişikliğinden en çok etkilenen mısır ve sorgum gibi C₄ tahılların polenlerinde Dsup ekspresyonu hiç denenmedi.",
      theoryLogic:
        "Sıcaklık ve kuraklık stresi tahıllarda polen tüpü gelişimini ve tane bağlamayı doğrudan çökerten ROS (reaktif oksijen) patlamasına yol açar. Polene özgü (pollen-specific) bir promotör altında Dsup ifade edildiğinde, tüm bitkinin büyüme hızını yavaşlatmadan yalnızca üreme hücresi kromatini oksidatif ve UV-B kırıklarına karşı korunur.",
      roadmap: [
        "1. Mısır (Zea mays) kodon kullanımına göre optimize edilmiş Dsup genini polen-spesifik Zm13 promotörünün arkasına klonla.",
        "2. Kuraklık + yüksek sıcaklık + UV-B kombine stresinde polen canlılığı (FDA boyama) ve polen tüpü uzunluğunu ölç.",
        "3. γ-H2AX odak sayımı ve qPCR ile DNA çift zincir kırıklarının azalma oranını kontrol hatlarıyla karşılaştır."
      ]
    },
    {
      id: "phage-depolymerase-qs",
      category: "Bitki & Tarım",
      title: "Bakteriyofaj EPS Depolimerazları × Bitki Quorum-Sensing İnhibitör Peptit Sinerjisi",
      domainA: "Faj Enzimleri (Depolimeraz)",
      domainB: "Bitki Patojeni Quorum Sensing",
      queryA: '"depolymerase" AND "bacteriophage"',
      queryB: '"quorum sensing" AND "plant pathogen"',
      noveltyScore: 89,
      feasibilityScore: 86,
      gapSummary:
        "2024–2025 literatüründe klinik çoklu ilaç dirençli bakterilerde faj-antibiyotik sinerjisi yoğun çalışılıyor. Tarımda ise domates ve patateste solgunluk yapan Ralstonia solanacearum veya Pseudomonas syringae biyofilmlerine karşı faj EPS depolimerazları ile bitki kaynaklı quorum-sensing (QS) bozucu peptitlerin kombinasyonu hâlâ boş bir alan.",
      theoryLogic:
        "Biyofilm içindeki EPS matriksi antibiyotik ve peptitlerin bakteriye ulaşmasını fiziksel olarak engeller. Faj depolimeraz enzimi bu şeker zırhını parçalayarak yolu açar; eş zamanlı verilen QS inhibitör peptidi ise bakterilerin yeniden biyofilm kurma sinyalini kapatır. Böylece bakteriyi öldürme baskısı azaltılarak direnç gelişimi de yavaşlatılır.",
      roadmap: [
        "1. Ralstonia veya Xanthomonas faj genomlarından putative EPS depolimeraz domainlerini in-silico tara ve rekombinant üret.",
        "2. Kalanchoe / Arabidopsis kaynaklı anti-QS kısa peptit adaylarını kristal viyole biyofilm testiyle tarayıp seç.",
        "3. İkili kokteylin sinerji indeksini (FICI) ve yaprak/ksilem kolonizasyonunu azaltma oranını ölç."
      ]
    },
    {
      id: "cpdna-edna-ml",
      category: "Biyoinformatik & Mikrobiyom",
      title: "Çiçek Üzerindeki Kloroplast eDNA Barkodlaması × Makine Öğrenmesiyle Polinatör Ağ Çöküşü Erken Uyarısı",
      domainA: "Kloroplast eDNA (rbcL / trnL)",
      domainB: "Ekolojik Ağ ML Modellemesi",
      queryA: '"eDNA" AND ("rbcL" OR "trnL")',
      queryB: '"pollinator network" AND "machine learning"',
      noveltyScore: 91,
      feasibilityScore: 88,
      gapSummary:
        "Arı ve böceklerin üzerindeki polenlerin rbcL/ITS2 eDNA metabarkodlaması yapılıyor ve ekolojik ağlar teorik olarak modelleniyor; ancak anlık eDNA polen bolluğu verilerini zaman serisi makine öğrenmesiyle birleştirerek tarımsal polinasyon çöküşünü haftalar öncesinden tahmin eden bir sistem henüz yok.",
      theoryLogic:
        "Bir ekosistemdeki generalist (çok bitkili) ve specialist (tek bitkili) polinatörler stres altında önce nadir bitki türleriyle temasını keser. Çiçek/arı örneklerinden alınan rbcL/trnL eDNA oranlarındaki bu kayma, görsel sayımdan çok daha önce ağ modülerliği ve nestedness düşüşü olarak graf sinir ağları veya gradient boosting ile yakalanabilir.",
      roadmap: [
        "1. Açık veri tabanlarından (NCBI SRA) polen eDNA metabarkodlama zaman serisi verilerini indir ve OTU tablosu çıkar.",
        "2. Bitki-polinatör etkileşim matrislerinden nestedness (NODF) ve modülerlik özniteliklerini hesapla.",
        "3. İklim/pestisit stresi altındaki ağ kırılma eşiğini öngören hafif bir XGBoost/LASSO erken uyarı modeli eğit."
      ]
    },
    {
      id: "plastid-cai-5utr",
      category: "Bitki & Tarım",
      title: "Kloroplast Kodon Adaptasyonu (CAI) × 5'-UTR Katlanma Enerjisiyle Bitkide İlaç Proteini Verim Tasarımı",
      domainA: "Plastid Kodon Biyoinformatiği",
      domainB: "5'-UTR Termodinamik Tasarımı",
      queryA: '"chloroplast transformation" AND "codon"',
      queryB: '"5\'-UTR" AND "minimum free energy" AND "plastid"',
      noveltyScore: 87,
      feasibilityScore: 90,
      gapSummary:
        "Kloroplast transformasyonu (transplastomik bitkiler) çekirdek transformasyonuna göre 10–100 kat daha yüksek rekombinant protein üretebiliyor; ancak tasarımda genellikle sadece tek bir güçlü promotör (psbA) kopyalanıyor. Kloroplastın AT-zengin (~%62–70 AT) tRNA havuzuyla uyumlu kodon seçimi ve ribozom bağlanma bölgesinin ΔG° katlanma enerjisi birlikte optimize edilmiyor.",
      theoryLogic:
        "Kloroplast ribozomları 70S prokaryotik tiptedir ve başlangıç kodonu etrafındaki -25 ile +15 nükleotidlik bölgenin kararlı bir firkete (hairpin, ΔG° < -6 kcal/mol) oluşturması translasyon başlangıcını bloke eder. Aynı anda Shine-Dalgarno benzeri 5'-UTR gevşekliği ve plastid-spesifik CAI maksimize edilirse protein verimi katlanabilir.",
      roadmap: [
        "1. Tobacco/lettuce kloroplast genomundaki (psbA, rbcL) yüksek ifadeli genlerden plastid CAI tablosu çıkar.",
        "2. Hedef antijen/enzim CDS'sinin ilk 15 kodonu için 5'-UTR ile ikincil yapı oluşturmayan (ΔG° > -2 kcal/mol) varyantlar üret.",
        "3. İn-silico adayları transplastomik tütün/marul ekspresyon kasetlerinde ELISA verimiyle kıyasla."
      ]
    },
    {
      id: "g4-plant-drought-memory",
      category: "Biyoinformatik & Mikrobiyom",
      title: "G-Quadruplex (G4) DNA Motiflerinin Bitki Kuraklık Epigenetik Hafızasındaki (Priming) Rolü",
      domainA: "Yapısal DNA (G-Quadruplex)",
      domainB: "Bitki Kuraklık Hafızası",
      queryA: '"G-quadruplex" AND "Arabidopsis"',
      queryB: '"drought memory" OR "transcriptional memory" AND "plant"',
      noveltyScore: 92,
      feasibilityScore: 85,
      gapSummary:
        "Bitkiler ilk kuraklıktan sonra ikinci kuraklığa daha hızlı yanıt verir (stres hafızası / priming). İnsan genomunda G-Quadruplex (G4) yapılarının epigenetik kromatin erişilebilirliğini ve H3K4me3 işaretlerini yönlendirdiği gösterildi; ancak bitkilerde kuraklık hafızası genlerinin (ör. RD29B, RAB18) promotörlerindeki G4 motiflerinin bu hafızayı nasıl kilitleyip açtığı araştırılmadı.",
      theoryLogic:
        "Kuraklık sırasında artan K⁺ iyon konsantrasyonu ve hücre içi ozmotik değişim, tam olarak G-Quadruplex yapılarını termodinamik olarak stabilize eden fizyolojik tetikleyicilerdir. Promotördeki G4 katlanması, kuraklık bittikten sonra bile RNAP II duraklamasını (poised state) koruyarak ikinci streste hızlı transkripsiyon hafızası sağlayabilir.",
      roadmap: [
        "1. Arabidopsis ve pirinç kuraklık hafızası genlerinin ±1 kb promotör bölgelerinde G4Hunter skoruyla G4 haritası çıkar.",
        "2. Kamuya açık ChIP-seq (H3K4me3) ve ATAC-seq verilerini kuraklık-primed vs. naive bitkilerde G4 koordinatlarıyla kesiştir.",
        "3. K⁺ bağımlı dairesel dikroizm (CD) spektroskopisi veya G4 stabilize edici ligandla (PDS) hafıza yanıtını test et."
      ]
    }
  ];

  async function fetchEpmcCount(query, signal) {
    const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query)}&format=json&pageSize=3&resultType=lite`;
    const resp = await fetch(url, { signal });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    return {
      hitCount: json.hitCount || 0,
      results: (json.resultList && json.resultList.result) ? json.resultList.result : []
    };
  }

  /**
   * Live cross-search on Europe PMC API (free, CORS-enabled, no API key)
   */
  async function queryEuropePMC(termA, termB) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const qCross = `(${termA}) AND (${termB})`;
      const [resA, resB, resCross] = await Promise.all([
        fetchEpmcCount(termA, controller.signal),
        fetchEpmcCount(termB, controller.signal),
        fetchEpmcCount(qCross, controller.signal)
      ]);
      clearTimeout(timer);

      const cA = resA.hitCount;
      const cB = resB.hitCount;
      const cX = resCross.hitCount;

      let verdict = "";
      let isGap = true;
      if (cX === 0 && (cA > 0 || cB > 0)) {
        verdict = "Büyük Literatür Boşluğu! Her iki alan ayrı ayrı çalışılmış ancak Europe PMC'de ikisinin doğrudan kesiştiği yayın bulunamadı (0 makale).";
      } else if (cX <= 5) {
        verdict = `Çok Nadir Kesişim (${cX} makale): Bu iki kavram neredeyse hiç birleştirilmemiş. Özgün çalışma potansiyeli çok yüksek!`;
      } else if (cX <= 25) {
        verdict = `Gelişmekte Olan Niş Alan (${cX} makale): İlk öncü çalışmalar var ama hâlâ ciddi boşluklar mevcut.`;
      } else {
        isGap = false;
        verdict = `Aktif Çalışılan Alan (${cX} makale): Literatürde yerleşik bir kesişim mevcut; alt nişlere odaklanmak gerekir.`;
      }

      return {
        ok: true,
        countA: cA,
        countB: cB,
        countCross: cX,
        verdict,
        isGap,
        papers: resCross.results.slice(0, 3)
      };
    } catch (err) {
      clearTimeout(timer);
      return { ok: false, error: err.message || "Bağlantı hatası" };
    }
  }

  return {
    IDEAS,
    queryEuropePMC
  };
})();

if (typeof window !== "undefined") {
  window.GapData = GapData;
}
