/* Dr. Yiming Wang — Academic Homepage Interactive Logic */
(function () {
  const pubs = Array.isArray(window.PUBLICATIONS_DATA) ? window.PUBLICATIONS_DATA : [];
  const state = { lang: "zh", category: "all", year: "all", leadOnly: false, query: "" };

  const I18N = {
    zh: {
      backGroup: "返回 NEUCOS 课题组主页 · 东北大学能源催化与化学储能研究平台",
      brandName: "王一鸣",
      brandSub: "清华大学 · 精密仪器系博士后",
      navAbout: "个人履历",
      navProjects: "科研项目",
      navPubs: "发表论文",
      navHonors: "技能与荣誉",
      navContact: "联系方式",
      heroBadge: "清华大学 精密仪器系（仪器科学与技术）· 博士后研究员",
      heroName: "王一鸣",
      heroNameSub: "Yiming Wang, Ph.D.",
      heroRole: "清华大学仪器科学与技术博士后 · 东北大学化学博士（2018 级 NEUCOS 硕博连读）",
      heroSummary:
        "横跨<strong>纳米催化材料研发与精密测试仪器工程化</strong>的复合型青年学者。具备从分子/催化剂设计、反应机理表征，到 STM32 嵌入式测控、热化学过程分析仪器开发及在线化学制氢工程样机集成的全链条科研与工程落地能力。",
      tag1: "在线化学制氢系统",
      tag2: "复杂环境在线监测与精密仪器",
      tag3: "MOFs 限域协同催化",
      tag4: "先进能源转换与芯片装备",
      ctaPubs: "浏览全部 37 篇论文",
      ctaContact: "发送清华邮箱联系",
      cardName: "王一鸣 博士",
      cardInst: "Tsinghua University",
      cardSub: "Instrument Science & Tech.",
      statTotalLabel: "收录 SCI 论文",
      statLeadLabel: "第一 / 通讯作者",
      statProjLabel: "国家/军工/工程项目",
      statPatLabel: "申请发明专利",
      stripLabel: "代表发表期刊",
      aboutTitle: "教育背景与学术概览",
      timelineHeading: "教育与科研履历",
      tl0Year: "2025.12 – 至今",
      tl0Title: "清华大学 精密仪器系 · 仪器科学与技术",
      tl0Desc: "博士后研究员（在线化学制氢系统研发与复杂环境在线监测）",
      tl1Title: "东北大学 理学院 · 化学专业",
      tl1Desc: "博士研究生（NEUCOS 课题组，导师：孙宏滨 教授）",
      tl2Title: "东北大学 理学院 · 化学工程专业",
      tl2Desc: "硕士研究生",
      bioP1:
        "目前以第一作者/通讯作者发表 SCI 论文 6 篇（在投 2 篇），申请发明专利 2 项，直接指导硕士发表高水平 SCI 论文 6 篇。曾任东北大学博士生党支部书记、学院科研助理，深度参与国家重点研发计划重大科学仪器专项、军工科研项目、国家自然科学基金及企业横向项目，兼具扎实的基础催化功底与工程系统集成经验。",
      chartTitle: "年度发表趋势（2019–2026）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      projSectionTitle: "承担与参与的重点科研与工程化项目",
      projSectionDesc: "贯通“催化剂设计—反应机理—精密测控—工程样机”的完整研发链条",
      p1Tag: "博士后主要在研",
      p1Title: "在线化学制氢系统研发与工程化",
      p1Desc: "面向低空飞行器、巡检机器人及分布式野外装备，开展催化产氢、在线监测、自动控制与系统集成，研制常压实时可控在线制氢工程样机并与氢燃料电池耦合，构建“即产即用”一体化氢能供给系统。",
      p2Tag: "清华大学博士后参与",
      p2Title: "高温动态复杂环境在线监测与精密仪器研究",
      p2Desc: "依托清华大学精密仪器系王超教授团队，开展复杂环境在线监测与精密仪器研制，面向芯片制造关键参数检测与航空发动机高温部件温度监测等前沿方向。",
      p3Tag: "国家重点研发计划 · 2022YFF0705105",
      p3Title: "快速热化学反应过程分析仪应用及工程化",
      p3Desc: "2022.11–2025.10｜课题联系人、主要参与人。负责分析仪应用开发与工程化验证，拓展无机非金属纳米材料合成与分解过程在线分析，已圆满完成各项任务指标并结题。",
      p4Tag: "军工类项目 · 两期结题",
      p4Title: "高含氢物质催化产氢及配套设备研发",
      p4Desc: "围绕连续可控产氢需求，完成高活性、高稳定性催化剂研发与在线制氢原理样机研制，实现低人工干预条件下长时间连续稳定产氢，奠定工程化应用基础。",
      p5Tag: "博士学位课题 & NSFC 21872020",
      p5Title: "MOFs 限域多位点协同催化 & 铁氧化物加氢",
      p5Desc: "构筑 Zr-MOFs 限域 Pd/Pt/Rh/Ru 贵金属与三明治核壳催化体系，阐明氢化、偶联与级联反应构效关系；主要参与国家自然科学基金面上项目（21872020）纳米铁氧化物选择性催化氢化研究。",
      p6Tag: "工艺研发 · 在研",
      p6Title: "CVD 法制备单壁碳纳米管工艺研发",
      p6Desc: "围绕催化剂体系、反应参数与生长过程开展单壁碳纳米管化学气相沉积（CVD）工艺优化，探索高性能碳纳米材料的可控制备与工程化应用。",
      pubsTitle: "代表性与全部发表论文",
      pubsDesc: "收录王一鸣博士第一作者、通讯作者及合作发表的 37 篇 SCI 论文，支持关键词检索、方向筛选、DOI 跳转与一键复制引用",
      searchPlaceholder: "搜索论文标题、期刊名、作者或关键词（如 NaBH4, Hydrogen, MOF, Pd, Battery）...",
      allYears: "全部年份",
      onlyLeadAuthor: "仅看第一 / 通讯作者 (6)",
      catAll: "全部方向 (37)",
      catHydrogen: "氢能制备与电催化",
      catCatalysis: "MOFs 限域与选择性催化",
      catEnergy: "储能电池与功能材料",
      noMatch: "未找到符合条件的论文，请尝试调整搜索关键词或筛选条件。",
      resetFilters: "重置全部筛选",
      honorsSectionTitle: "工程技能、团队管理与荣誉奖励",
      skillTitle: "仪器分析与嵌入式能力",
      sk1Title: "嵌入式与仪器工程开发",
      sk1Sub: "具备 STM32 嵌入式开发与自动控制经验，主导在线制氢样机与热化学分析仪集成调试",
      sk2Title: "大型表征与科研软件",
      sk2Sub: "精通 GC-MS、GC、HPLC、SEM 及热化学反应设备维护；熟练使用 Origin、ChemDraw、MestReNova",
      sk3Title: "实验室管理与科研指导",
      sk3Sub: "曾任博士生党支部书记与学院科研助理，直接指导硕士发表 SCI 论文 6 篇，申请专利 2 项",
      gradHonorTitle: "研究生阶段荣誉",
      gh1Title: "2025 年东北大学优秀学生党支部书记",
      gh1Sub: "2024 年东北大学理学院优秀共产党员",
      gh2Title: "2022 年东北大学优秀研究生称号",
      gh2Sub: "2022–2024 年连续三年获博士研究生一等助学金",
      gh3Title: "东北大学硕士研究生二等学业奖学金",
      gh3Sub: "2018–2019 年连续两年获评",
      ugHonorTitle: "科研指导与知识产权",
      uh1Title: "直接指导硕士发表 SCI 论文 6 篇",
      uh1Sub: "其中 3 篇以通讯作者发表于 <em>Nano Research</em>、<em>ACS AMI</em> (×2)",
      uh2Title: "国家发明专利申请 2 项 · 项目全周期经验",
      uh2Sub: "具备国家重点研发计划与军工项目申报、执行、财务管理及结题验收全流程经验",
      contactTitle: "科研合作与学术联系",
      contactDesc: "欢迎高校院所与产业界同仁围绕<strong>在线化学制氢装备、复杂环境精密监测仪器、MOFs/高熵纳米催化材料及芯片装备核心部件</strong>开展深入交流与产学研合作。",
      emailLabel: "电子邮箱",
      instLabel: "现任单位",
      instVal: "清华大学 精密仪器系（仪器科学与技术博士后）<br/>北京市海淀区清华园 1 号",
      groupLabel: "博士培养单位",
      groupVal: "东北大学理学院 · NEUCOS 课题组（孙宏滨教授团队）",
      footerCopy: "王一鸣（Yiming Wang）· 清华大学精密仪器系 / NEUCOS 课题组",
      footerBack: "返回 NEUCOS 课题组主页",
      firstBadge: "第一作者",
      corrBadge: "通讯作者",
      catLabelHydrogen: "氢能制备与电催化",
      catLabelCatalysis: "MOFs 限域催化",
      catLabelEnergy: "储能与功能材料",
      btnAbstract: "查看摘要",
      btnAbstractHide: "收起摘要",
      btnCite: "复制引用",
      btnBibtex: "BibTeX",
      btnDoi: "DOI 原文",
      copiedCite: "已复制标准引用格式",
      copiedBib: "已复制 BibTeX 格式",
      resultText: (n, total) => `显示 ${n} / ${total} 篇论文`,
    },
    en: {
      backGroup: "Back to NEUCOS Research Platform · Northeastern University",
      brandName: "Yiming Wang",
      brandSub: "Tsinghua Univ. · Postdoctoral Fellow",
      navAbout: "Education",
      navProjects: "Projects",
      navPubs: "Publications",
      navHonors: "Skills & Honors",
      navContact: "Contact",
      heroBadge: "Department of Precision Instrument, Tsinghua University · Postdoc",
      heroName: "Yiming Wang",
      heroNameSub: "王一鸣 · Ph.D.",
      heroRole: "Postdoctoral Fellow in Instrument Science & Tech. (Tsinghua) · Ph.D. in Chemistry (NEU)",
      heroSummary:
        "Bridging <strong>nanocatalysis &amp; precision instrumentation engineering</strong>. Experienced across catalyst synthesis, mechanistic characterization, STM32 embedded control, thermochemical process analyzers, and on-demand chemical hydrogen generation prototypes.",
      tag1: "On-Demand H₂ Systems",
      tag2: "Precision Instrumentation",
      tag3: "MOF-Confined Catalysis",
      tag4: "Energy & Chip Equipment",
      ctaPubs: "Explore All 37 Publications",
      ctaContact: "Email Tsinghua Address",
      cardName: "Dr. Yiming Wang",
      cardInst: "Tsinghua University",
      cardSub: "Instrument Science & Tech.",
      statTotalLabel: "SCI Publications",
      statLeadLabel: "1st / Corr. Author",
      statProjLabel: "Major R&D Projects",
      statPatLabel: "Patent Applications",
      stripLabel: "Selected Venues",
      aboutTitle: "Education & Publication Metrics",
      timelineHeading: "Education & Appointments",
      tl0Year: "2025.12 – Present",
      tl0Title: "Instrument Science & Tech., Tsinghua University",
      tl0Desc: "Postdoctoral Fellow (On-Demand H₂ Systems & Complex-Environment Monitoring)",
      tl1Title: "Chemistry, Northeastern University",
      tl1Desc: "Ph.D. (NEUCOS Group, Supervisor: Prof. Hong-bin Sun)",
      tl2Title: "Chemical Engineering, Northeastern University",
      tl2Desc: "M.S. Student",
      bioP1:
        "Authored 6 first/corresponding-author SCI papers (2 under review), filed 2 invention patents, and directly mentored M.S. students to publish 6 SCI papers. Key participant in China's National Key R&D Program (Major Scientific Instruments), defense hydrogen projects, and NSFC grants.",
      chartTitle: "Annual Publication Trend (2019–2026)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      projSectionTitle: "Key Research & Engineering Projects",
      projSectionDesc: "Full-stack R&D from nanocatalyst design and reaction mechanisms to embedded control and engineering prototypes",
      p1Tag: "Postdoc Lead Project",
      p1Title: "On-Demand Chemical Hydrogen Generation System & Engineering",
      p1Desc: "Developing ambient-pressure, real-time controllable catalytic H₂ generators coupled with fuel cells for UAVs, inspection robots, and off-grid field equipment.",
      p2Tag: "Tsinghua Postdoc",
      p2Title: "High-Temperature Complex-Environment Online Monitoring",
      p2Desc: "Collaborating with Prof. Chao Wang's group at Tsinghua DPI on precision monitoring for chip manufacturing parameters and aero-engine hot-section temperature sensing.",
      p3Tag: "National Key R&D · 2022YFF0705105",
      p3Title: "Rapid Thermochemical Reaction Process Analyzer Engineering",
      p3Desc: "2022.11–2025.10 | Project Liaison & Key Participant. Led application validation for inorganic nanomaterial synthesis/decomposition analysis (completed).",
      p4Tag: "Defense R&D · 2 Phases Completed",
      p4Title: "Catalytic H₂ Generation from High-Hydrogen-Content Media",
      p4Desc: "Developed robust high-activity catalysts and continuous low-intervention H₂ generation prototypes across two completed defense R&D phases.",
      p5Tag: "Ph.D. Thesis & NSFC 21872020",
      p5Title: "MOF-Confined Synergistic Catalysis & Iron Oxide Hydrogenation",
      p5Desc: "Engineered Zr-MOF confined Pd/Pt/Rh/Ru sandwich nanocatalysts for cascade hydrogenation/coupling; key participant in NSFC General Program (21872020).",
      p6Tag: "Process R&D · Ongoing",
      p6Title: "CVD Synthesis Process for Single-Walled Carbon Nanotubes",
      p6Desc: "Optimizing catalyst systems, reaction parameters, and growth kinetics for controllable CVD manufacturing of SWCNTs.",
      pubsTitle: "Complete Publication List",
      pubsDesc: "37 SCI publications (6 first/corresponding-author papers & Nature Commun. 2026) with real-time search, DOI links, and one-click citation copy.",
      searchPlaceholder: "Search title, journal, authors, or keywords (e.g., NaBH4, Hydrogen, MOF, Pd, Battery)...",
      allYears: "All Years",
      onlyLeadAuthor: "1st / Corr. Author (6)",
      catAll: "All Areas (37)",
      catHydrogen: "Hydrogen & Electrocatalysis",
      catCatalysis: "MOF-Confined Catalysis",
      catEnergy: "Batteries & Functional Mat.",
      noMatch: "No publications match your filter criteria.",
      resetFilters: "Reset All Filters",
      honorsSectionTitle: "Technical Skills, Leadership & Honors",
      skillTitle: "Instrumentation & Embedded Skills",
      sk1Title: "Embedded & Engineering Systems",
      sk1Sub: "STM32 embedded development, automatic control, and online H₂ prototype / process analyzer integration",
      sk2Title: "Analytical Instruments & Software",
      sk2Sub: "Proficient in GC-MS, GC, HPLC, SEM, thermochemical reactors, Origin, ChemDraw, and MestReNova",
      sk3Title: "Lab Management & Mentorship",
      sk3Sub: "Former Ph.D. Party Branch Secretary & Research Assistant; directly mentored M.S. students on 6 SCI papers",
      gradHonorTitle: "Graduate Honors",
      gh1Title: "2025 NEU Outstanding Student Party Branch Secretary",
      gh1Sub: "2024 Outstanding Communist Party Member, College of Sciences",
      gh2Title: "2022 NEU Outstanding Graduate Student",
      gh2Sub: "First-Class Doctoral Fellowship (2022–2024)",
      gh3Title: "NEU Second-Class Master's Scholarship",
      gh3Sub: "Two consecutive years (2018–2019)",
      ugHonorTitle: "Mentorship & Patents",
      uh1Title: "Directly Mentored M.S. Students on 6 SCI Papers",
      uh1Sub: "Including 3 corresponding-author papers in <em>Nano Research</em> and <em>ACS AMI</em> (×2)",
      uh2Title: "2 Patent Applications & Full-Cycle R&D Management",
      uh2Sub: "Hands-on experience in proposal writing, execution, budgeting, and final acceptance of national & defense grants",
      contactTitle: "Research Collaboration & Contact",
      contactDesc: "Open to academic and industrial collaborations on <strong>on-demand hydrogen systems, precision instrumentation, MOF/high-entropy nanocatalysts, and semiconductor equipment</strong>.",
      emailLabel: "Email",
      instLabel: "Current Affiliation",
      instVal: "Department of Precision Instrument, Tsinghua University<br/>Beijing 100084, China",
      groupLabel: "Ph.D. Group",
      groupVal: "NEUCOS Group (Prof. Hong-bin Sun), Northeastern University",
      footerCopy: "Yiming Wang · Tsinghua University / NEUCOS Group",
      footerBack: "Back to NEUCOS Homepage",
      firstBadge: "1st Author",
      corrBadge: "Corresponding",
      catLabelHydrogen: "Hydrogen & Electrocatalysis",
      catLabelCatalysis: "MOF-Confined Catalysis",
      catLabelEnergy: "Energy & Materials",
      btnAbstract: "Abstract",
      btnAbstractHide: "Hide Abstract",
      btnCite: "Copy Citation",
      btnBibtex: "BibTeX",
      btnDoi: "DOI",
      copiedCite: "Citation copied to clipboard",
      copiedBib: "BibTeX copied to clipboard",
      resultText: (n, total) => `Showing ${n} of ${total} publications`,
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
    leadAuthorOnly: document.getElementById("leadAuthorOnly"),
    catTabs: document.querySelectorAll(".cat-tab"),
    pubList: document.getElementById("pubList"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    toast: document.getElementById("toast"),
    statTotal: document.getElementById("statTotal"),
    statLead: document.getElementById("statLead"),
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2200);
  }

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function populateMetrics() {
    el.statTotal.textContent = pubs.length;
    el.statLead.textContent = pubs.filter((p) => p.role === "first" || p.role === "corresponding").length;
  }

  function populateYearFilter() {
    const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);
    const cur = el.yearFilter.value;
    el.yearFilter.innerHTML = `<option value="all">${I18N[state.lang].allYears}</option>`;
    years.forEach((y) => {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = `${y} (${pubs.filter((p) => p.year === y).length})`;
      el.yearFilter.appendChild(opt);
    });
    el.yearFilter.value = cur || "all";
  }

  function renderCharts() {
    const counts = [];
    for (let y = 2019; y <= 2026; y++) counts.push({ year: y, count: pubs.filter((p) => p.year === y).length });
    const maxC = Math.max(...counts.map((c) => c.count), 1);
    el.yearChart.innerHTML = counts
      .map((c) => {
        const pct = Math.max(Math.round((c.count / maxC) * 100), 8);
        return `<div class="bar-col" data-chart-year="${c.year}"><span class="bar-count">${c.count}</span><div class="bar-track" style="height:${pct}%"></div><span class="bar-year">${String(c.year).slice(2)}</span></div>`;
      })
      .join("");
    el.yearChart.querySelectorAll(".bar-col").forEach((col) => {
      col.addEventListener("click", () => {
        state.year = col.getAttribute("data-chart-year");
        el.yearFilter.value = state.year;
        renderPublications();
        document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
      });
    });

    const t = I18N[state.lang];
    const cats = [
      { key: "hydrogen", label: t.catLabelHydrogen, cls: "fill-hydrogen" },
      { key: "catalysis", label: t.catLabelCatalysis, cls: "fill-catalysis" },
      { key: "energy", label: t.catLabelEnergy, cls: "fill-energy" },
    ];
    el.categoryBars.innerHTML = cats
      .map((c) => {
        const n = pubs.filter((p) => p.category === c.key).length;
        const pct = pubs.length ? Math.round((n / pubs.length) * 100) : 0;
        return `<div class="cat-bar-item" data-bar-cat="${c.key}"><div class="cat-bar-meta"><span>${c.label}</span><strong>${n} (${pct}%)</strong></div><div class="cat-bar-bg"><div class="cat-bar-fill ${c.cls}" style="width:${pct}%"></div></div></div>`;
      })
      .join("");
    el.categoryBars.querySelectorAll(".cat-bar-item").forEach((it) => {
      it.addEventListener("click", () => selectCategory(it.getAttribute("data-bar-cat"), true));
    });
  }

  function formatAuthors(aus) {
    return aus
      .map((a) => {
        const safe = escapeHtml(a);
        const low = a.toLowerCase();
        return low.includes("yiming wang") || low.includes("wang, yiming") || low.includes("wang yiming")
          ? `<span class="author-self">${safe}</span>`
          : safe;
      })
      .join(", ");
  }

  function copyText(text, msg) {
    navigator.clipboard?.writeText(text).then(() => showToast(msg)).catch(() => showToast(msg));
  }

  function renderPublications() {
    const t = I18N[state.lang];
    const q = state.query.trim().toLowerCase();
    const filtered = pubs.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.year !== "all" && String(p.year) !== state.year) return false;
      if (state.leadOnly && p.role !== "first" && p.role !== "corresponding") return false;
      if (q && !`${p.title} ${p.journal} ${p.authors.join(" ")} ${p.abstract || ""} ${p.year}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.resultCount.textContent = t.resultText(filtered.length, pubs.length);
    if (!filtered.length) {
      el.pubList.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }
    el.emptyState.classList.add("hidden");

    const catMap = {
      hydrogen: { text: t.catLabelHydrogen, cls: "badge-cat-hydrogen" },
      catalysis: { text: t.catLabelCatalysis, cls: "badge-cat-catalysis" },
      energy: { text: t.catLabelEnergy, cls: "badge-cat-energy" },
    };

    el.pubList.innerHTML = filtered
      .map((p, idx) => {
        const ci = catMap[p.category] || catMap.hydrogen;
        const roleBadge =
          p.role === "first"
            ? `<span class="pub-badge badge-lead">★ ${t.firstBadge}</span>`
            : p.role === "corresponding"
            ? `<span class="pub-badge badge-lead">★ ${t.corrBadge}</span>`
            : "";
        const meta = [p.volume ? `Vol. ${escapeHtml(p.volume)}` : "", p.pages ? `pp. ${escapeHtml(p.pages)}` : ""].filter(Boolean).join(", ");
        return `
          <article class="pub-item" data-cat="${p.category}">
            <div class="pub-top-row">
              <span class="pub-index">#${String(idx + 1).padStart(2, "0")}</span>
              <span class="pub-year-pill">${p.year}</span>
              <span class="pub-badge ${ci.cls}">${ci.text}</span>
              ${roleBadge}
            </div>
            <h3 class="pub-title">${escapeHtml(p.title)}</h3>
            <div class="pub-authors">${formatAuthors(p.authors)}</div>
            <div class="pub-venue"><span class="pub-journal">${escapeHtml(p.journal)}</span>, ${p.year}${meta ? ", " + meta : ""}</div>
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
        const box = document.getElementById(`abs-${btn.getAttribute("data-id")}`);
        if (!box) return;
        btn.textContent = box.classList.toggle("hidden") ? I18N[state.lang].btnAbstract : I18N[state.lang].btnAbstractHide;
      });
    });
    el.pubList.querySelectorAll(".btn-copy-cite").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyText(`${p.authors.join(", ")}. ${p.title}. ${p.journal}, ${p.year}. ${p.doi ? "https://doi.org/" + p.doi : ""}`, I18N[state.lang].copiedCite);
      });
    });
    el.pubList.querySelectorAll(".btn-copy-bib").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyText(`@article{wangym${p.year}_${p.id},\n  title={${p.title}},\n  author={${p.authors.join(" and ")}},\n  journal={${p.journal}},\n  year={${p.year}}${p.doi ? `,\n  doi={${p.doi}}` : ""}\n}`, I18N[state.lang].copiedBib);
      });
    });
  }

  function selectCategory(cat, scroll) {
    state.category = cat;
    el.catTabs.forEach((tb) => tb.classList.toggle("active", tb.getAttribute("data-cat") === cat));
    renderPublications();
    if (scroll) document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((n) => {
      const k = n.getAttribute("data-i18n");
      if (dict[k] !== undefined) n.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
      const k = n.getAttribute("data-i18n-placeholder");
      if (dict[k] !== undefined) n.setAttribute("placeholder", dict[k]);
    });
    el.langToggle.querySelectorAll(".lang-pill").forEach((p) => p.classList.toggle("active", p.getAttribute("data-lang") === lang));
    populateMetrics();
    populateYearFilter();
    renderCharts();
    renderPublications();
  }

  el.langToggle.addEventListener("click", () => applyLanguage(state.lang === "zh" ? "en" : "zh"));
  el.mobileMenuBtn.addEventListener("click", () => el.mobileNav.classList.toggle("open"));
  el.mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => el.mobileNav.classList.remove("open")));
  el.searchInput.addEventListener("input", (e) => { state.query = e.target.value; el.clearSearchBtn.classList.toggle("hidden", !state.query); renderPublications(); });
  el.clearSearchBtn.addEventListener("click", () => { state.query = ""; el.searchInput.value = ""; el.clearSearchBtn.classList.add("hidden"); renderPublications(); });
  el.yearFilter.addEventListener("change", (e) => { state.year = e.target.value; renderPublications(); });
  el.leadAuthorOnly.addEventListener("change", (e) => { state.leadOnly = e.target.checked; renderPublications(); });
  el.catTabs.forEach((tb) => tb.addEventListener("click", () => selectCategory(tb.getAttribute("data-cat"), false)));
  el.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all"; state.year = "all"; state.leadOnly = false; state.query = "";
    el.searchInput.value = ""; el.clearSearchBtn.classList.add("hidden"); el.yearFilter.value = "all"; el.leadAuthorOnly.checked = false;
    el.catTabs.forEach((tb) => tb.classList.toggle("active", tb.getAttribute("data-cat") === "all"));
    renderPublications();
  });

  applyLanguage("zh");
})();
