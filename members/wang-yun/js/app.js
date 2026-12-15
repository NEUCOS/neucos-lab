/* ==========================================================================
   Prof. Yun Wang — Academic Homepage Interactive Logic
   ========================================================================== */

(function () {
  const pubs = Array.isArray(window.PUBLICATIONS_DATA) ? window.PUBLICATIONS_DATA : [];

  const state = {
    lang: "zh",
    category: "all",
    year: "all",
    firstAuthorOnly: false,
    query: "",
  };

  const I18N = {
    zh: {
      brandName: "王赟",
      brandSub: "沈阳大学 · 副教授",
      navAbout: "个人简介",
      navResearch: "研究方向",
      navPubs: "发表论文",
      navTeaching: "科研与教学",
      navContact: "招生与联系",
      heroBadge: "沈阳大学 · 副教授 · 理学博士",
      heroName: "王赟",
      heroNameSub: "Yun Wang, Ph.D.",
      heroRole: "副教授 · 硕士生导师 · 理学博士（吉林大学）",
      heroSummary:
        "现任<strong>沈阳大学副教授</strong>，本科与博士毕业于吉林大学化学学院（无机合成与制备化学国家重点实验室），曾任教于东北大学理学院化学系。长期聚焦<strong>电化学储能材料与高熵/界面调控、多级孔环境功能材料与纳米纤维/陶瓷海绵构筑</strong>，以及<strong>薄膜扩散梯度技术（DGT）与 SERS 原位环境监测</strong>交叉研究。",
      tag1: "电化学储能材料",
      tag2: "环境功能与多级孔材料",
      tag3: "静电纺丝纳米纤维",
      tag4: "DGT / SERS 原位监测",
      ctaPubs: "浏览全部 39 篇论文",
      ctaContact: "发送邮件联系",
      cardName: "王赟",
      cardInst: "Shenyang University",
      statTotalLabel: "收录 SCI 论文",
      statTopLabel: "高水平期刊论文",
      statSpanLabel: "文献收录跨度",
      statFirstLabel: "第一作者论文",
      stripLabel: "代表发表期刊",
      aboutTitle: "个人履历与学术概览",
      timelineHeading: "教育与工作经历",
      tl0Year: "现任",
      tl0Title: "沈阳大学",
      tl0Desc: "副教授、硕士生导师（化学/材料与环境交叉研究方向）",
      tl1Year: "2017.03 起",
      tl1Title: "东北大学 理学院 化学系",
      tl1Desc: "讲师（与孙挺教授团队长期保持紧密科研合作至今）",
      tl2Title: "吉林大学 化学学院（无机合成与制备化学国家重点实验室）",
      tl2Desc: "理学博士 · 导师：徐雁 教授",
      tl3Title: "吉林大学 化学学院",
      tl3Desc: "理学学士",
      bioHeading: "学术简介",
      bioP1:
        "王赟博士现任职于<strong>沈阳大学（副教授）</strong>，曾任教于东北大学理学院化学系，长期致力于无机纳米结构可控合成、高熵/多级孔功能材料构建及其在新能源储能与环境污染控制监测中的应用研究。2017–2026 年间，与东北大学孙挺教授、冯钟敏副教授等团队紧密合作，在 <em>Energy Storage Materials</em>、<em>Water Research</em>、<em>Small</em>、<em>ACS Sensors</em>、<em>Chemical Engineering Journal</em>、<em>Journal of Energy Chemistry</em>、<em>Applied Surface Science</em>、<em>Science of the Total Environment</em> 等国际权威期刊发表 SCI 论文 39 篇。",
      chartTitle: "年度发表趋势（2017–2026）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      researchTitle: "主要研究方向",
      researchDesc: "点击任意方向卡片，可直接定位并筛选该方向的全部 SCI 论文",
      res1Title: "先进电化学储能与电极界面调控",
      res1Desc:
        "围绕水系锌/镁/铝/钙/铵离子电池、钾/钠离子电池与质子存储体系，开展亲锌-疏水 PAN/TPU 隔膜界面调控、层状钒/钛氧化物杂化与离子预插层、高载量聚苯胺氢键网络、刚柔协同自适性 COFs、扩层 MoS₂ 纳米笼及普鲁士蓝类似物纳米线电极设计与储能机理研究。",
      res2Title: "环境功能材料、纳米纤维与光催化膜",
      res2Desc:
        "利用静电纺丝自组装构建超轻可压缩多级孔无机陶瓷海绵、管中纤（fibre-in-tube）与 Janus 异质结自清洁光催化纳米纤维膜；开发生物质（榛子壳、大蒜皮等）衍生二维磁性微孔及 B/N/S 自掺杂多级孔生物炭，用于抗生素、芳香污染物及重金属的高效吸附与光-芬顿催化降解。",
      res3Title: "薄膜扩散梯度技术（DGT）与环境传感",
      res3Desc:
        "面向水体痕量抗生素（四环素、磺胺二甲嘧啶、氯喹）、TBBPA、重金属（Cu/Pb）及营养盐（氨氮/正磷酸盐）的原位监测需求，开发基于碳纳米点、分子印迹聚合物、多级孔生物炭及 SERS 响应基底（Au@g-C₃N₄）的可循环 DGT-SERS 联用传感与湿度传感新器件。",
      pubsTitle: "代表性与全部发表论文",
      pubsDesc: "整理自 Web of Science 文献记录（已精准清洗 5 篇重名记录，收录 2017–2026 年 39 篇 SCI 论文），支持检索、筛选、摘要展开与一键复制引用",
      searchPlaceholder: "搜索论文标题、期刊名、作者或摘要关键词（如 DGT, Biochar, Battery, TiO2, Fiber）...",
      allYears: "全部年份",
      onlyFirstAuthor: "仅看第一作者 (4)",
      catAll: "全部方向 (39)",
      catEnergy: "电化学储能 (17)",
      catMaterials: "环境功能材料 (13)",
      catSensing: "DGT 与传感 (9)",
      noMatch: "未找到符合条件的论文，请尝试调整搜索关键词或筛选条件。",
      resetFilters: "重置全部筛选",
      teachSectionTitle: "科研课题、学术服务与教学培养",
      coursesTitle: "科研课题与学术服务",
      course1Title: "高熵过渡金属硝普盐的结构调控与储能机理研究",
      course1Sub: "重点实验室开放课题（沈阳大学阶段主持开展，聚焦高熵电极材料结构调控与储能机理）",
      course2Title: "重点实验室项目评审与验收专家",
      course2Sub: "受邀担任中国刑事警察学院“痕迹检验鉴定技术公安部重点实验室”开放课题验收专家等学术服务工作",
      mentorTitle: "课程教学与学生培养",
      mentor1Title: "《大学化学》《无机化学》与课程思政建设",
      mentor1Sub: "具备丰富的高校化学基础课教学与校级课程思政示范课程建设经验",
      mentor2Title: "研究生与本科生科研指导",
      mentor2Sub: "指导研究生开展多级结构金属掺杂钛酸盐纤维、DGT 结合相材料及新能源电极材料研究",
      collabTitle: "跨校科研协作网络",
      collab1Title: "东北大学理学院化学系（孙挺教授团队）",
      collab1Sub: "长期保持深度科研合作，围绕储能电池、环境功能材料与 DGT/SERS 传感持续产出高水平成果",
      collab2Title: "吉林大学无机合成与制备化学国家重点实验室",
      collab2Sub: "与博士母校徐雁教授团队在静电纺丝纳米纤维与多级孔无机材料方向保持学术合作",
      contactTitle: "研究生招生与学术联系",
      contactDesc:
        "热忱欢迎化学、材料科学、环境工程及相关专业本科生报考硕士研究生或加入课题组开展科研训练！同时诚邀国内外同行围绕<strong>电化学储能、多级孔纳米纤维/生物炭材料、DGT/SERS 原位监测</strong>开展学术交流与合作。",
      emailLabel: "电子邮箱",
      addrLabel: "通讯地址",
      addrVal: "辽宁省沈阳市大东区望花南街 21 号<br/>沈阳大学，邮编 110044",
      deptLabel: "所属单位",
      deptVal: "沈阳大学（具体二级学院与办公室可按需补充）",
      footerCopy: "王赟（Yun Wang）· 沈阳大学",
      footerNote: "文献清单整理自 Web of Science (RIS) 与公开学术资料",
      firstAuthorBadge: "第一作者",
      catLabelEnergy: "电化学储能",
      catLabelMaterials: "环境功能材料",
      catLabelSensing: "DGT 与传感",
      btnAbstract: "查看摘要",
      btnAbstractHide: "收起摘要",
      btnCite: "复制引用",
      btnBibtex: "BibTeX",
      btnDoi: "DOI 原文",
      copiedCite: "已复制标准引用格式到剪贴板",
      copiedBib: "已复制 BibTeX 到剪贴板",
      resultText: (n, total) => `显示 ${n} / ${total} 篇论文`,
      unitPapers: "篇",
    },
    en: {
      brandName: "Yun Wang",
      brandSub: "Shenyang University · Assoc. Prof.",
      navAbout: "About",
      navResearch: "Research",
      navPubs: "Publications",
      navTeaching: "Projects & Teaching",
      navContact: "Contact",
      heroBadge: "Shenyang University · Associate Professor · Ph.D.",
      heroName: "Yun Wang",
      heroNameSub: "王赟 · Ph.D.",
      heroRole: "Associate Professor · Master's Supervisor · Ph.D. (Jilin Univ.)",
      heroSummary:
        "Dr. Yun Wang is currently an <strong>Associate Professor at Shenyang University</strong>. He earned both his B.S. and Ph.D. from Jilin University (State Key Lab of Inorganic Synthesis and Preparative Chemistry) and previously served as a faculty member at Northeastern University. His research focuses on <strong>electrochemical energy storage &amp; high-entropy/interface engineering, hierarchical porous nanofibers</strong>, and <strong>in-situ DGT/SERS environmental sensing</strong>.",
      tag1: "Energy Storage Materials",
      tag2: "Hierarchical Porous Materials",
      tag3: "Electrospun Nanofibers",
      tag4: "DGT / SERS Monitoring",
      ctaPubs: "Explore All 39 Publications",
      ctaContact: "Email Dr. Wang",
      cardName: "Dr. Yun Wang",
      cardInst: "Shenyang University, China",
      statTotalLabel: "SCI Publications",
      statTopLabel: "High-Impact Journals",
      statSpanLabel: "Publication Span",
      statFirstLabel: "First-Author Papers",
      stripLabel: "Selected Venues",
      aboutTitle: "Biography, Timeline & Metrics",
      timelineHeading: "Education & Appointments",
      tl0Year: "Present",
      tl0Title: "Shenyang University",
      tl0Desc: "Associate Professor & Master's Supervisor",
      tl1Year: "From 2017.03",
      tl1Title: "Department of Chemistry, College of Sciences, Northeastern University",
      tl1Desc: "Lecturer (Ongoing close collaboration with Prof. Ting Sun's Group)",
      tl2Title: "State Key Lab of Inorganic Synthesis & Preparative Chemistry, Jilin University",
      tl2Desc: "Ph.D. in Chemistry · Supervisor: Prof. Yan Xu",
      tl3Title: "College of Chemistry, Jilin University",
      tl3Desc: "B.S. in Chemistry",
      bioHeading: "Academic Profile",
      bioP1:
        "Dr. Yun Wang is an Associate Professor at <strong>Shenyang University</strong> (previously faculty at Northeastern University), specializing in the controlled synthesis of inorganic nanostructures, high-entropy &amp; hierarchical porous materials, and interfacial engineering for energy storage and water remediation. From 2017 to 2026, he has co-authored 39 verified SCI-indexed papers in leading journals including <em>Energy Storage Materials</em>, <em>Water Research</em>, <em>Small</em>, <em>ACS Sensors</em>, <em>Chemical Engineering Journal</em>, and <em>Journal of Energy Chemistry</em>.",
      chartTitle: "Annual Publication Trend (2017–2026)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      researchTitle: "Research Interests",
      researchDesc: "Click any research area card to filter corresponding SCI publications below",
      res1Title: "Electrochemical Energy Storage & Interface Engineering",
      res1Desc:
        "Designing zincophilic-hydrophobic PAN/TPU interface layers, inorganic-organic hybridized layered vanadium/titanium oxides, high-loading polyaniline H-bond networks, self-adaptive COFs, expanded-interlayer MoS₂ nanocages, and Prussian blue analogue nanowires for aqueous Zn/Mg/Al/Ca/NH₄-ion and K/Na-ion batteries.",
      res2Title: "Environmental Functional Materials & Photocatalytic Membranes",
      res2Desc:
        "Fabricating ultralight compressible hierarchical inorganic sponges, fibre-in-tube nanostructures, and Janus heterojunction self-cleaning nanofiber membranes via electrospinning; engineering biomass-derived 2D magnetic microporous and B/N/S self-doped biochars for antibiotic adsorption and photo-Fenton catalysis.",
      res3Title: "DGT Passive Sampling & Environmental Sensing",
      res3Desc:
        "Developing selective DGT samplers and recyclable SERS-DGT devices (Au@g-C₃N₄, carbon nanodots, MIPs, porous biochars) for on-site, trace-level monitoring of antibiotics (tetracyclines, sulfamethazine, chloroquine), TBBPA, heavy metals (Cu/Pb), and nutrients in natural waters.",
      pubsTitle: "Complete Publication List",
      pubsDesc: "Curated from Web of Science records (39 verified SCI papers, 2017–2026) with real-time search, topic filtering, expandable abstracts, and citation copy.",
      searchPlaceholder: "Search title, journal, authors, or abstract keywords (e.g., DGT, Biochar, Battery, TiO2, Fiber)...",
      allYears: "All Years",
      onlyFirstAuthor: "First Author Only (4)",
      catAll: "All Areas (39)",
      catEnergy: "Energy Storage (17)",
      catMaterials: "Functional Materials (13)",
      catSensing: "DGT & Sensing (9)",
      noMatch: "No publications match your current filter criteria.",
      resetFilters: "Reset All Filters",
      teachSectionTitle: "Projects, Academic Service & Teaching",
      coursesTitle: "Grants & Academic Service",
      course1Title: "Structure Regulation & Energy Storage Mechanism of High-Entropy Transition Metal Nitroprussides",
      course1Sub: "Open Research Project led at Shenyang University focusing on high-entropy electrode materials",
      course2Title: "Expert Reviewer for Key Laboratory Projects",
      course2Sub: "Invited review & acceptance panel expert for the Key Lab of Trace Examination Technology (Ministry of Public Security, CIPUC)",
      mentorTitle: "Teaching & Mentorship",
      mentor1Title: "College Chemistry & Inorganic Chemistry",
      mentor1Sub: "Experienced in core undergraduate chemistry instruction and model curriculum development",
      mentor2Title: "Graduate & Undergraduate Supervision",
      mentor2Sub: "Mentoring students on hierarchical metal-doped titanate fibers, DGT binding phases, and battery materials",
      collabTitle: "Inter-university Collaboration",
      collab1Title: "Prof. Ting Sun's Group (Northeastern University)",
      collab1Sub: "Long-standing research collaboration on energy storage, functional adsorbents, and DGT/SERS sensing",
      collab2Title: "Prof. Yan Xu's Group (Jilin University)",
      collab2Sub: "Ongoing collaboration with State Key Lab of Inorganic Synthesis & Preparative Chemistry",
      contactTitle: "Prospective Students & Contact",
      contactDesc:
        "Motivated students from Chemistry, Materials Science, and Environmental Engineering interested in <strong>energy storage, hierarchical nanofibers/biochars, or DGT/SERS sensing</strong> are warmly invited to apply or reach out for academic collaboration.",
      emailLabel: "Email",
      addrLabel: "Mailing Address",
      addrVal: "No. 21 Wanghua South Street, Dadong District, Shenyang 110044, China<br/>Shenyang University",
      deptLabel: "Affiliation",
      deptVal: "Shenyang University (Department & Office Room to be updated)",
      footerCopy: "Yun Wang · Shenyang University",
      footerNote: "Compiled from Web of Science (RIS) records and public academic profiles",
      firstAuthorBadge: "1st Author",
      catLabelEnergy: "Energy Storage",
      catLabelMaterials: "Functional Materials",
      catLabelSensing: "DGT & Sensing",
      btnAbstract: "Abstract",
      btnAbstractHide: "Hide Abstract",
      btnCite: "Copy Citation",
      btnBibtex: "BibTeX",
      btnDoi: "DOI",
      copiedCite: "Formatted citation copied to clipboard",
      copiedBib: "BibTeX entry copied to clipboard",
      resultText: (n, total) => `Showing ${n} of ${total} publications`,
      unitPapers: "papers",
    },
  };

  const el = {
    langToggle: document.getElementById("langToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    yearChart: document.getElementById("yearChart"),
    categoryBars: document.getElementById("categoryBars"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    yearFilter: document.getElementById("yearFilter"),
    firstAuthorOnly: document.getElementById("firstAuthorOnly"),
    catTabs: document.querySelectorAll(".cat-tab"),
    researchCards: document.querySelectorAll(".research-card"),
    pubList: document.getElementById("pubList"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    toast: document.getElementById("toast"),
    statTotal: document.getElementById("statTotal"),
    statFirst: document.getElementById("statFirst"),
    statTop: document.getElementById("statTop"),
    countEnergy: document.getElementById("countEnergy"),
    countMaterials: document.getElementById("countMaterials"),
    countSensing: document.getElementById("countSensing"),
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function populateMetrics() {
    const firstCount = pubs.filter((p) => p.isFirstAuthor).length;
    const topCount = pubs.filter((p) => p.isFeatured).length;
    el.statTotal.textContent = pubs.length;
    el.statFirst.textContent = firstCount;
    el.statTop.textContent = topCount;

    const unit = I18N[state.lang].unitPapers;
    el.countEnergy.textContent = `${pubs.filter((p) => p.category === "energy").length} ${unit}`;
    el.countMaterials.textContent = `${pubs.filter((p) => p.category === "materials").length} ${unit}`;
    el.countSensing.textContent = `${pubs.filter((p) => p.category === "sensing").length} ${unit}`;
  }

  function populateYearFilter() {
    const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);
    const currentVal = el.yearFilter.value;
    el.yearFilter.innerHTML = `<option value="all">${I18N[state.lang].allYears}</option>`;
    years.forEach((y) => {
      const count = pubs.filter((p) => p.year === y).length;
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = `${y} (${count})`;
      el.yearFilter.appendChild(opt);
    });
    el.yearFilter.value = currentVal || "all";
  }

  function renderCharts() {
    const minY = 2017;
    const maxY = 2026;
    const counts = [];
    for (let y = minY; y <= maxY; y++) {
      counts.push({ year: y, count: pubs.filter((p) => p.year === y).length });
    }
    const maxCount = Math.max(...counts.map((c) => c.count), 1);

    el.yearChart.innerHTML = counts
      .map((c) => {
        const pct = Math.max(Math.round((c.count / maxCount) * 100), 8);
        return `
          <div class="bar-col" data-chart-year="${c.year}" title="${c.year}: ${c.count}">
            <span class="bar-count">${c.count}</span>
            <div class="bar-track" style="height: ${pct}%;"></div>
            <span class="bar-year">${String(c.year).slice(2)}</span>
          </div>
        `;
      })
      .join("");

    el.yearChart.querySelectorAll(".bar-col").forEach((col) => {
      col.addEventListener("click", () => {
        const y = col.getAttribute("data-chart-year");
        state.year = y;
        el.yearFilter.value = y;
        renderPublications();
        document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
      });
    });

    const t = I18N[state.lang];
    const cats = [
      { key: "energy", label: t.catLabelEnergy, cls: "fill-energy" },
      { key: "materials", label: t.catLabelMaterials, cls: "fill-materials" },
      { key: "sensing", label: t.catLabelSensing, cls: "fill-sensing" },
    ];
    el.categoryBars.innerHTML = cats
      .map((c) => {
        const n = pubs.filter((p) => p.category === c.key).length;
        const pct = pubs.length ? Math.round((n / pubs.length) * 100) : 0;
        return `
          <div class="cat-bar-item" data-bar-cat="${c.key}">
            <div class="cat-bar-meta">
              <span>${c.label}</span>
              <strong>${n} (${pct}%)</strong>
            </div>
            <div class="cat-bar-bg">
              <div class="cat-bar-fill ${c.cls}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    el.categoryBars.querySelectorAll(".cat-bar-item").forEach((item) => {
      item.addEventListener("click", () => {
        selectCategory(item.getAttribute("data-bar-cat"), true);
      });
    });
  }

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        const safe = escapeHtml(a);
        if (a.toLowerCase() === "wang, y" || a.toLowerCase() === "wang, yun") {
          return `<span class="author-self">${safe}</span>`;
        }
        return safe;
      })
      .join(", ");
  }

  function formatCitationText(p) {
    const authors = p.authors.join(", ");
    let volStr = p.volume ? `, ${p.volume}` : "";
    if (p.issue) volStr += `(${p.issue})`;
    if (p.pages) volStr += `: ${p.pages}`;
    const doiStr = p.doi ? ` https://doi.org/${p.doi}` : "";
    return `${authors}. ${p.title}. ${p.journal}, ${p.year}${volStr}.${doiStr}`;
  }

  function formatBibtex(p) {
    const firstLast = (p.authors[0] || "wang").split(",")[0].toLowerCase().replace(/[^a-z]/g, "");
    const key = `${firstLast}${p.year}_${p.id}`;
    return [
      `@article{${key},`,
      `  title = {${p.title}},`,
      `  author = {${p.authors.join(" and ")}},`,
      `  journal = {${p.journal}},`,
      `  year = {${p.year}},`,
      p.volume ? `  volume = {${p.volume}},` : null,
      p.issue ? `  number = {${p.issue}},` : null,
      p.pages ? `  pages = {${p.pages}},` : null,
      p.doi ? `  doi = {${p.doi}},` : null,
      `}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function copyToClipboard(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(message);
    }
  }

  function getFilteredPubs() {
    const q = state.query.trim().toLowerCase();
    return pubs.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.year !== "all" && String(p.year) !== state.year) return false;
      if (state.firstAuthorOnly && !p.isFirstAuthor) return false;
      if (q) {
        const hay = `${p.title} ${p.journal} ${p.authors.join(" ")} ${p.abstract} ${p.year} ${p.doi}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderPublications() {
    const t = I18N[state.lang];
    const filtered = getFilteredPubs();
    el.resultCount.textContent = t.resultText(filtered.length, pubs.length);

    if (filtered.length === 0) {
      el.pubList.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }
    el.emptyState.classList.add("hidden");

    const catLabels = {
      energy: { text: t.catLabelEnergy, cls: "badge-cat-energy" },
      materials: { text: t.catLabelMaterials, cls: "badge-cat-materials" },
      sensing: { text: t.catLabelSensing, cls: "badge-cat-sensing" },
    };

    el.pubList.innerHTML = filtered
      .map((p, idx) => {
        const catInfo = catLabels[p.category] || catLabels.materials;
        const volParts = [];
        if (p.volume) volParts.push(`Vol. ${escapeHtml(p.volume)}`);
        if (p.issue) volParts.push(`No. ${escapeHtml(p.issue)}`);
        if (p.pages) volParts.push(`pp. ${escapeHtml(p.pages)}`);
        const metaStr = volParts.length ? `, ${volParts.join(", ")}` : "";

        return `
          <article class="pub-item" data-cat="${p.category}" data-pub-id="${p.id}">
            <div class="pub-top-row">
              <span class="pub-index">#${String(idx + 1).padStart(2, "0")}</span>
              <span class="pub-year-pill">${p.year}</span>
              <span class="pub-badge ${catInfo.cls}">${catInfo.text}</span>
              ${p.isFirstAuthor ? `<span class="pub-badge badge-first">★ ${t.firstAuthorBadge}</span>` : ""}
            </div>
            <h3 class="pub-title">${escapeHtml(p.title)}</h3>
            <div class="pub-authors">${formatAuthors(p.authors)}</div>
            <div class="pub-venue">
              <span class="pub-journal">${escapeHtml(p.journal)}</span>, ${p.year}${metaStr}
            </div>
            <div class="pub-actions">
              ${p.doi ? `<a class="pub-btn pub-btn-doi" href="https://doi.org/${encodeURIComponent(p.doi)}" target="_blank" rel="noopener noreferrer">${t.btnDoi} ↗</a>` : ""}
              ${p.abstract ? `<button type="button" class="pub-btn btn-toggle-abs" data-id="${p.id}">${t.btnAbstract}</button>` : ""}
              <button type="button" class="pub-btn btn-copy-cite" data-id="${p.id}">${t.btnCite}</button>
              <button type="button" class="pub-btn btn-copy-bib" data-id="${p.id}">${t.btnBibtex}</button>
            </div>
            ${p.abstract ? `<div class="pub-abstract hidden" id="abs-${p.id}">${escapeHtml(p.abstract)}</div>` : ""}
          </article>
        `;
      })
      .join("");

    el.pubList.querySelectorAll(".btn-toggle-abs").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const box = document.getElementById(`abs-${id}`);
        if (!box) return;
        const isHidden = box.classList.toggle("hidden");
        btn.textContent = isHidden ? I18N[state.lang].btnAbstract : I18N[state.lang].btnAbstractHide;
      });
    });

    el.pubList.querySelectorAll(".btn-copy-cite").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyToClipboard(formatCitationText(p), I18N[state.lang].copiedCite);
      });
    });

    el.pubList.querySelectorAll(".btn-copy-bib").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyToClipboard(formatBibtex(p), I18N[state.lang].copiedBib);
      });
    });
  }

  function selectCategory(cat, scrollToPubs = false) {
    state.category = cat;
    el.catTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-cat") === cat);
    });
    renderPublications();
    if (scrollToPubs) {
      document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        node.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        node.setAttribute("placeholder", dict[key]);
      }
    });

    el.langToggle.querySelectorAll(".lang-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-lang") === lang);
    });

    populateMetrics();
    populateYearFilter();
    renderCharts();
    renderPublications();
  }

  el.langToggle.addEventListener("click", () => {
    applyLanguage(state.lang === "zh" ? "en" : "zh");
  });

  el.mobileMenuBtn.addEventListener("click", () => {
    el.mobileNav.classList.toggle("open");
  });

  el.mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => el.mobileNav.classList.remove("open"));
  });

  el.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    el.clearSearchBtn.classList.toggle("hidden", !state.query);
    renderPublications();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    renderPublications();
  });

  el.yearFilter.addEventListener("change", (e) => {
    state.year = e.target.value;
    renderPublications();
  });

  el.firstAuthorOnly.addEventListener("change", (e) => {
    state.firstAuthorOnly = e.target.checked;
    renderPublications();
  });

  el.catTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectCategory(tab.getAttribute("data-cat"), false);
    });
  });

  el.researchCards.forEach((card) => {
    const go = () => selectCategory(card.getAttribute("data-filter-cat"), true);
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });

  el.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.year = "all";
    state.firstAuthorOnly = false;
    state.query = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    el.yearFilter.value = "all";
    el.firstAuthorOnly.checked = false;
    el.catTabs.forEach((tab) => tab.classList.toggle("active", tab.getAttribute("data-cat") === "all"));
    renderPublications();
  });

  applyLanguage("zh");
})();
