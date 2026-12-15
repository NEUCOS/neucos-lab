/* Assoc. Prof. Peng Zhang — Academic Homepage Interactive Logic */
(function () {
  const pubs = Array.isArray(window.PUBLICATIONS_DATA) ? window.PUBLICATIONS_DATA : [];
  const state = { lang: "zh", category: "all", year: "all", role: "all", query: "" };

  const I18N = {
    zh: {
      backGroup: "返回 NEUCOS 课题组主页 · 东北大学能源催化与化学储能研究平台",
      brandName: "张鹏",
      brandSub: "东北大学 · 理学院化学系",
      navAbout: "个人履历",
      navResearch: "研究方向",
      navPubs: "发表论文",
      navProjects: "项目与荣誉",
      navContact: "招生与联系",
      heroBadge: "东北大学 理学院 化学系（物理化学）· NEUCOS 水系储能工程骨干",
      heroName: "张鹏",
      heroNameSub: "Peng Zhang, Ph.D.",
      heroRole: "副教授 · 硕士生导师 · 中科院兰州化学物理研究所博士",
      heroSummary:
        "长期深耕<strong>能源界面电化学</strong>与化学转换反应固液界面动态过程研究，聚焦基于转换反应的新型高比能电池（锂-氧、锂-硫、锂金属与水系锌电池）电极/电解液界面调控、有机氧化还原介质（Redox Mediator）分子设计，以及基于模型电极与纳米限域的原位谱学表征。",
      tag1: "能源界面电化学",
      tag2: "转换反应高比能电池",
      tag3: "有机小分子电化学与介质",
      tag4: "模型电极原位谱学",
      ctaPubs: "浏览全部 49 篇论文",
      ctaContact: "招生与学术合作",
      cardName: "张鹏 副教授",
      cardInst: "Northeastern University",
      cardSub: "Physical Chemistry · Room A109",
      statTotalLabel: "SCI 收录论文",
      statLeadLabel: "一作 (9) / 通讯 (18)",
      statCitesLabel: "WOS 总引用次数",
      statIfLabel: "一作最高 IF (CSR)",
      stripLabel: "代表发表期刊",
      aboutTitle: "个人履历与学术影响力",
      timelineHeading: "教育与工作经历",
      tl0Year: "2021.07 – 至今",
      tl0Title: "东北大学 理学院 化学系（物理化学）",
      tl0Desc: "副教授、硕士生导师 · NEUCOS 水系储能工程研究中心骨干",
      tl1Title: "河南大学 · 武汉大学 · 南方科技大学",
      tl1Desc: "科研工作及博士后研究（深度开展金属-空气电池与原位电镜/谱学界面研究）",
      tl2Year: "至 2016.07",
      tl2Title: "中国科学院兰州化学物理研究所",
      tl2Desc: "理学博士",
      bioP1:
        "截至 2026 年，共发表 SCI 论文 49 篇（其中第一/共同第一作者 9 篇、通讯作者 18 篇），WOS 累计引用超 <strong>3,332 次</strong>（含 ESI 高被引论文 1 篇），成果发表于 <em>Chemical Society Reviews</em>（IF=48.3）、<em>Nature Communications</em>、<em>JACS</em>（×2）、<em>Angewandte Chemie</em>（×3）、<em>Advanced Energy Materials</em>、<em>Advanced Functional Materials</em>（×3）、<em>Energy Storage Materials</em>（×3）、<em>Chemical Science</em> 等国际顶刊。",
      chartTitle: "年度发表趋势（2012–2026）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      researchTitle: "主要研究方向",
      researchDesc: "点击任意方向卡片，可直接定位并筛选下方对应方向的 SCI 论文",
      res1Title: "新型高比能电池与水系/金属负极界面",
      res1Desc:
        "围绕锂金属、水系锌离子、锂-硫及 Li/CFₓ 转换型电池体系，通过分子偶极调控、阴-阳离子配位双电层重构、三功能磷酸酯添加剂与人工复合界面层，阐明枝晶失效机制与弛豫时间分布（DRT）反应路径（<em>Nature Commun.</em>, <em>AFM</em>, <em>Chem. Sci.</em>, <em>CEJ</em>）。",
      res2Title: "金属-空气电池界面反应与有机氧化还原介质",
      res2Desc:
        "系统研究非水系 Li-O₂ / Na-CO₂ 电池中 O₂•⁻ 中间体捕获、非晶 LiO₂ 原子结构、Li₂O₂/Li₂CO₃/LiOH 界面氧化分解机制，以及多功能有机氧化还原介质（Redox Mediators）与隔膜协同调控策略（<em>Chem. Soc. Rev.</em>, <em>JACS</em> ×2, <em>Angew. Chem.</em> ×2）。",
      res3Title: "电催化剂原子序构设计与模型电极原位谱学",
      res3Desc:
        "开展原子有序 Pt-Fe 局域成键调控、高熵材料、金属（氧）氢氧化物 OER 动力学加速及同位素标记原位谱学/电镜界面诊断，揭示小分子催化反应在纳米限域界面的真实演化机理（<em>CEJ</em>, <em>Energy Storage Mater.</em>, <em>J. Energy Chem.</em>）。",
      pubsTitle: "代表性与全部发表论文",
      pubsDesc: "收录全部 49 篇 SCI 论文（含 9 篇第一/共一作者、18 篇通讯作者，累计引用 3,332+ 次），支持角色/方向/年份/关键词检索与引用复制",
      searchPlaceholder: "搜索论文标题、期刊名（如 JACS, Nature, Angewandte）、作者或关键词...",
      allYears: "全部年份",
      roleAll: "全部作者角色 (49)",
      roleLead: "一作及通讯作者 (27)",
      roleFirst: "仅第一/共一作者 (9)",
      roleCorr: "仅通讯作者 (18)",
      catAll: "全部方向 (49)",
      catBattery: "高比能与水系电池 (25)",
      catMetalAir: "金属-空气与介质 (17)",
      catCatalysis: "电催化与谱学 (7)",
      noMatch: "未找到符合条件的论文，请尝试调整搜索关键词或筛选条件。",
      resetFilters: "重置全部筛选",
      projSectionTitle: "科研项目与荣誉奖励",
      grant1Head: "国家级与省部级项目",
      g1Title: "国家自然科学基金青年项目",
      g1Sub: "项目主持（2019–2021）· 能源电化学界面基础研究",
      g2Title: "辽宁省自然科学基金面上项目",
      g2Sub: "项目主持 · 高比能储能电池界面调控研究",
      grant2Head: "重点实验室与高校专项",
      g3Title: "能源催化国家重点实验室开放基金",
      g3Sub: "项目主持 · 电催化与原位表界面研究",
      g4Title: "中央高校基本科研业务费项目",
      g4Sub: "项目主持 · 东北大学交叉创新专项资助",
      honorHead: "科研奖励与学术认可",
      h1Title: "甘肃省高校科技进步奖一等奖",
      h1Sub: "2014 年（中科院兰州化物所阶段科研成果）",
      h2Title: "ESI 高被引论文作者",
      h2Sub: "第一作者发表于 <em>Chemical Society Reviews</em>（IF=48.3，引用 332+ 次）",
      contactTitle: "研究生招生与学术联系",
      contactDesc:
        "课题组长期欢迎化学、物理化学、材料科学与能源电化学相关专业本科生报考硕士研究生或参与本科生科研训练！同时诚邀国内外同行围绕<strong>高比能电池界面、水系储能、有机氧化还原介质及原位谱学表征</strong>开展合作研究。",
      emailLabel: "电子邮箱",
      officeLabel: "办公地点",
      officeVal: "东北大学 南湖校区 化学馆 A109",
      addrLabel: "通讯地址",
      addrVal: "辽宁省沈阳市和平区文化路三号巷 11 号<br/>东北大学理学院化学系，邮编 110004",
      footerCopy: "张鹏（Peng Zhang）· 东北大学理学院化学系 / NEUCOS 团队",
      footerBack: "返回 NEUCOS 课题组主页",
      firstBadge: "第一作者",
      corrBadge: "通讯作者",
      esiBadge: "ESI 高被引",
      catLabelBattery: "高比能与水系电池",
      catLabelMetalAir: "金属-空气与介质",
      catLabelCatalysis: "电催化与谱学",
      btnCite: "复制引用",
      btnBibtex: "BibTeX",
      copiedCite: "已复制标准引用格式",
      copiedBib: "已复制 BibTeX 格式",
      citeLabel: (n) => `WOS 引用 ${n}`,
      resultText: (n, total) => `显示 ${n} / ${total} 篇论文`,
      unitPapers: "篇",
    },
    en: {
      backGroup: "Back to NEUCOS Research Platform · Northeastern University",
      brandName: "Peng Zhang",
      brandSub: "Dept. of Chemistry · Northeastern Univ.",
      navAbout: "Biography",
      navResearch: "Research",
      navPubs: "Publications",
      navProjects: "Grants & Honors",
      navContact: "Contact",
      heroBadge: "Dept. of Chemistry (Physical Chemistry), NEU · NEUCOS Energy Storage Lead",
      heroName: "Peng Zhang",
      heroNameSub: "张鹏 · Ph.D.",
      heroRole: "Associate Professor · Master's Supervisor · Ph.D. (LICP, CAS)",
      heroSummary:
        "Specializing in <strong>Interfacial Electrochemistry for Energy Storage</strong>, focusing on conversion-type high-energy-density batteries (Li-O₂, Li-S, Li-metal, and aqueous Zn-ion), organic redox mediator design, and in-situ spectroscopic diagnostics on model electrodes.",
      tag1: "Interfacial Electrochemistry",
      tag2: "Conversion-Type Batteries",
      tag3: "Organic Redox Mediators",
      tag4: "In-situ Spectroscopy",
      ctaPubs: "Explore All 49 Publications",
      ctaContact: "Join Us & Collaborate",
      cardName: "Assoc. Prof. Peng Zhang",
      cardInst: "Northeastern University",
      cardSub: "Physical Chemistry · Room A109",
      statTotalLabel: "SCI Publications",
      statLeadLabel: "1st (9) / Corr. (18)",
      statCitesLabel: "WOS Total Citations",
      statIfLabel: "Top 1st-Author IF (CSR)",
      stripLabel: "Selected Venues",
      aboutTitle: "Biography & Academic Impact",
      timelineHeading: "Education & Appointments",
      tl0Year: "2021.07 – Present",
      tl0Title: "Department of Chemistry (Physical Chemistry), Northeastern University",
      tl0Desc: "Associate Professor & Master's Supervisor · Core Member of NEUCOS",
      tl1Title: "Henan Univ. · Wuhan Univ. · SUSTech",
      tl1Desc: "Research & Postdoctoral Fellow (Metal-air batteries & in-situ TEM/spectroscopy)",
      tl2Year: "Ph.D. 2016.07",
      tl2Title: "Lanzhou Institute of Chemical Physics (LICP), Chinese Academy of Sciences",
      tl2Desc: "Ph.D. in Chemistry",
      bioP1:
        "Through 2026, Dr. Peng Zhang has published 49 SCI papers (9 first/co-first author, 18 corresponding author) with over <strong>3,332 WOS citations</strong> (including an ESI Highly Cited Paper), appearing in <em>Chemical Society Reviews</em> (IF=48.3), <em>Nature Communications</em>, <em>JACS</em> (×2), <em>Angew. Chem. Int. Ed.</em> (×3), <em>Adv. Energy Mater.</em>, <em>Adv. Funct. Mater.</em> (×3), <em>Energy Storage Materials</em> (×3), and <em>Chemical Science</em>.",
      chartTitle: "Annual Publication Trend (2012–2026)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      researchTitle: "Research Interests",
      researchDesc: "Click any card to filter corresponding SCI publications below",
      res1Title: "High-Energy-Density & Aqueous/Metal Anode Interfaces",
      res1Desc:
        "Regulating Li-metal, aqueous Zn-ion, Li-S, and Li/CFₓ interfaces via molecular dipole modulation, anion-cation electric double layer engineering, trifunctional phosphate additives, and DRT pathway diagnostics (<em>Nature Commun.</em>, <em>AFM</em>, <em>Chem. Sci.</em>).",
      res2Title: "Metal-Air Battery Interfaces & Organic Redox Mediators",
      res2Desc:
        "Elucidating O₂•⁻ intermediate capture, amorphous LiO₂ atomic structure, Li₂O₂/Li₂CO₃/LiOH oxidation mechanisms, and multifunctional redox mediator-separator synergy (<em>Chem. Soc. Rev.</em>, <em>JACS</em> ×2, <em>Angew. Chem.</em> ×2).",
      res3Title: "Electrocatalyst Atomic Ordering & Model-Electrode Spectroscopy",
      res3Desc:
        "Designing atomically ordered Pt-Fe bonds, high-entropy catalysts, OER-accelerated metallic (oxy)hydroxides, and isotope-labeled in-situ spectroscopic probes (<em>CEJ</em>, <em>Energy Storage Mater.</em>, <em>J. Energy Chem.</em>).",
      pubsTitle: "Complete Publication List",
      pubsDesc: "49 SCI publications (9 first/co-first, 18 corresponding; 3,332+ WOS citations) with role, topic, year, and keyword filters.",
      searchPlaceholder: "Search title, journal (e.g., JACS, Nature, Angewandte), authors, or keywords...",
      allYears: "All Years",
      roleAll: "All Author Roles (49)",
      roleLead: "1st & Corresponding (27)",
      roleFirst: "First / Co-1st Only (9)",
      roleCorr: "Corresponding Only (18)",
      catAll: "All Areas (49)",
      catBattery: "High-Energy & Aqueous (25)",
      catMetalAir: "Metal-Air & Mediators (17)",
      catCatalysis: "Catalysis & Spectroscopy (7)",
      noMatch: "No publications match your filter criteria.",
      resetFilters: "Reset All Filters",
      projSectionTitle: "Research Grants & Honors",
      grant1Head: "National & Provincial Grants",
      g1Title: "NSFC Young Scientists Fund",
      g1Sub: "Principal Investigator (2019–2021) · Energy Electrochemical Interfaces",
      g2Title: "Liaoning Provincial Natural Science Foundation",
      g2Sub: "Principal Investigator · High-Energy Battery Interface Engineering",
      grant2Head: "Key Lab & University Grants",
      g3Title: "Open Fund of State Key Lab of Catalysis",
      g3Sub: "Principal Investigator · Electrocatalysis & In-situ Interfaces",
      g4Title: "Fundamental Research Funds for Central Universities",
      g4Sub: "Principal Investigator · Northeastern University",
      honorHead: "Awards & Recognition",
      h1Title: "First Prize, Gansu University Science & Tech. Progress Award",
      h1Sub: "2014 (Research achieved at LICP, CAS)",
      h2Title: "ESI Highly Cited Paper Author",
      h2Sub: "First-author review in <em>Chemical Society Reviews</em> (IF=48.3, 332+ citations)",
      contactTitle: "Prospective Students & Contact",
      contactDesc:
        "Motivated students in Chemistry, Physical Chemistry, and Materials Science are warmly welcome to join our group! Open to collaborations on <strong>high-energy batteries, aqueous storage, organic redox mediators, and in-situ spectroscopy</strong>.",
      emailLabel: "Email",
      officeLabel: "Office",
      officeVal: "Room A109, Chemistry Building, Nanhu Campus, NEU",
      addrLabel: "Mailing Address",
      addrVal: "No. 11, Lane 3, Wenhua Road, Heping District, Shenyang 110004, China<br/>Dept. of Chemistry, College of Sciences, Northeastern University",
      footerCopy: "Peng Zhang · Dept. of Chemistry, Northeastern University / NEUCOS",
      footerBack: "Back to NEUCOS Homepage",
      firstBadge: "1st Author",
      corrBadge: "Corresponding",
      esiBadge: "ESI Highly Cited",
      catLabelBattery: "High-Energy & Aqueous",
      catLabelMetalAir: "Metal-Air & Mediators",
      catLabelCatalysis: "Catalysis & Spectroscopy",
      btnCite: "Copy Citation",
      btnBibtex: "BibTeX",
      copiedCite: "Citation copied to clipboard",
      copiedBib: "BibTeX copied to clipboard",
      citeLabel: (n) => `WOS Cites: ${n}`,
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
    roleFilter: document.getElementById("roleFilter"),
    catTabs: document.querySelectorAll(".cat-tab"),
    researchCards: document.querySelectorAll(".research-card"),
    pubList: document.getElementById("pubList"),
    resultCount: document.getElementById("resultCount"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    toast: document.getElementById("toast"),
    statTotal: document.getElementById("statTotal"),
    statLead: document.getElementById("statLead"),
    statCites: document.getElementById("statCites"),
    countBattery: document.getElementById("countBattery"),
    countMetalAir: document.getElementById("countMetalAir"),
    countCatalysis: document.getElementById("countCatalysis"),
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
    const totalC = pubs.reduce((acc, p) => acc + (p.citations || 0), 0);
    el.statCites.textContent = `${totalC.toLocaleString()}+`;
    const u = I18N[state.lang].unitPapers;
    el.countBattery.textContent = `${pubs.filter((p) => p.category === "battery").length} ${u}`;
    el.countMetalAir.textContent = `${pubs.filter((p) => p.category === "metal_air").length} ${u}`;
    el.countCatalysis.textContent = `${pubs.filter((p) => p.category === "catalysis").length} ${u}`;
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
    const years = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026];
    const counts = years.map((y) => ({ year: y, count: pubs.filter((p) => p.year === y).length }));
    const maxC = Math.max(...counts.map((c) => c.count), 1);
    el.yearChart.innerHTML = counts
      .map((c) => {
        const pct = Math.max(Math.round((c.count / maxC) * 100), 8);
        return `<div class="bar-col" data-chart-year="${c.year}" title="${c.year}: ${c.count}"><span class="bar-count">${c.count}</span><div class="bar-track" style="height:${pct}%"></div><span class="bar-year">${String(c.year).slice(2)}</span></div>`;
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
      { key: "battery", label: t.catLabelBattery, cls: "fill-battery" },
      { key: "metal_air", label: t.catLabelMetalAir, cls: "fill-metal_air" },
      { key: "catalysis", label: t.catLabelCatalysis, cls: "fill-catalysis" },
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
        return low.includes("peng zhang") || low.includes("zhang, peng") || low.includes("zhang peng")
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
      if (state.role === "lead" && p.role !== "first" && p.role !== "corresponding") return false;
      if (state.role === "first" && p.role !== "first") return false;
      if (state.role === "corresponding" && p.role !== "corresponding") return false;
      if (q && !`${p.title} ${p.journal} ${p.authors.join(" ")} ${p.year} ${p.affiliation || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.resultCount.textContent = t.resultText(filtered.length, pubs.length);
    if (!filtered.length) {
      el.pubList.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }
    el.emptyState.classList.add("hidden");

    el.pubList.innerHTML = filtered
      .map((p, idx) => {
        const roleBadge =
          p.role === "first"
            ? `<span class="pub-badge badge-first">★ ${t.firstBadge}${p.roleNote && p.roleNote.includes("共一") ? " (共一)" : ""}</span>`
            : p.role === "corresponding"
            ? `<span class="pub-badge badge-corr">★ ${t.corrBadge}</span>`
            : "";
        const esiBadge = p.isEsi ? `<span class="pub-badge badge-esi">🔥 ${t.esiBadge}</span>` : "";
        const ifBadge = p.impactFactor ? `<span class="pub-badge badge-meta">IF ${escapeHtml(p.impactFactor)}</span>` : "";
        const citeBadge = p.citations > 0 ? `<span class="pub-badge badge-meta">${t.citeLabel(p.citations)}</span>` : "";
        const volStr = p.volumePages ? `, ${escapeHtml(p.volumePages)}` : `, ${p.year}`;
        return `
          <article class="pub-item" data-cat="${p.category}">
            <div class="pub-top-row">
              <span class="pub-index">#${String(idx + 1).padStart(2, "0")}</span>
              <span class="pub-year-pill">${p.year}</span>
              ${roleBadge}${esiBadge}${ifBadge}${citeBadge}
            </div>
            <h3 class="pub-title">${escapeHtml(p.title)}</h3>
            <div class="pub-authors">${formatAuthors(p.authors)}</div>
            <div class="pub-venue"><span class="pub-journal">${escapeHtml(p.journal)}</span>${volStr}</div>
            <div class="pub-actions">
              <button type="button" class="pub-btn btn-copy-cite" data-id="${p.id}">${t.btnCite}</button>
              <button type="button" class="pub-btn btn-copy-bib" data-id="${p.id}">${t.btnBibtex}</button>
            </div>
          </article>
        `;
      })
      .join("");

    el.pubList.querySelectorAll(".btn-copy-cite").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyText(`${p.authors.join(", ")}. ${p.title}. ${p.journal}, ${p.volumePages || p.year}.`, I18N[state.lang].copiedCite);
      });
    });
    el.pubList.querySelectorAll(".btn-copy-bib").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = pubs.find((x) => String(x.id) === btn.getAttribute("data-id"));
        if (p) copyText(`@article{zhang${p.year}_${p.id},\n  title={${p.title}},\n  author={${p.authors.join(" and ")}},\n  journal={${p.journal}},\n  year={${p.year}}\n}`, I18N[state.lang].copiedBib);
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
  el.roleFilter.addEventListener("change", (e) => { state.role = e.target.value; renderPublications(); });
  el.catTabs.forEach((tb) => tb.addEventListener("click", () => selectCategory(tb.getAttribute("data-cat"), false)));
  el.researchCards.forEach((c) => c.addEventListener("click", () => selectCategory(c.getAttribute("data-filter-cat"), true)));
  el.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all"; state.year = "all"; state.role = "all"; state.query = "";
    el.searchInput.value = ""; el.clearSearchBtn.classList.add("hidden"); el.yearFilter.value = "all"; el.roleFilter.value = "all";
    el.catTabs.forEach((tb) => tb.classList.toggle("active", tb.getAttribute("data-cat") === "all"));
    renderPublications();
  });

  applyLanguage("zh");
})();
