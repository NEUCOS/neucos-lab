/* Dr. Yao Wang — Academic Homepage Interactive Logic */
(function () {
  const pubs = Array.isArray(window.PUBLICATIONS_DATA) ? window.PUBLICATIONS_DATA : [];
  const state = { lang: "zh", category: "all", year: "all", firstAuthorOnly: false, query: "" };

  const I18N = {
    zh: {
      backGroup: "返回 NEUCOS 课题组主页 · 东北大学能源催化与化学储能研究平台",
      brandName: "王瑶",
      brandSub: "清华大学 · 精密仪器系博士后",
      navAbout: "个人履历",
      navResearch: "研究工作",
      navPubs: "发表论文",
      navHonors: "项目与荣誉",
      navContact: "联系方式",
      heroBadge: "清华大学 精密仪器系 · 博士后研究员",
      heroName: "王瑶",
      heroNameSub: "Yao Wang, Ph.D.",
      heroRole: "清华大学精密仪器系博士后 · 东北大学材料化学博士（2018 级 NEUCOS 硕博连读）",
      heroSummary:
        "聚焦<strong>有机储能器件与水系有机电池</strong>前沿方向，博士期间为东北大学 NEUCOS 课题组开辟水系有机电池新方向，围绕含醌/吡嗪活性位点共轭有机电极材料的分子结构设计与单壁碳纳米管诱导组装开展系统研究；同时探索重金属锑吸附与废弃吸附剂向锂/钠离子电池负极材料的高值资源化闭环利用。",
      tag1: "水系质子电池",
      tag2: "水系锌-有机电池",
      tag3: "有机电极分子设计",
      tag4: "重金属吸附与固废资源化",
      ctaPubs: "浏览全部 29 篇论文",
      ctaContact: "发送邮件联系",
      cardName: "王瑶 博士",
      cardInst: "Tsinghua University",
      cardSub: "Dept. of Precision Instrument",
      statTotalLabel: "收录 SCI 论文",
      statFirstLabel: "一作 / 共同一作",
      statIfLabel: "一作最高 IF (AFM)",
      statPatLabel: "申请发明专利",
      stripLabel: "代表发表期刊",
      aboutTitle: "教育背景与学术概览",
      timelineHeading: "教育与科研履历",
      tl0Year: "2025.07 – 至今",
      tl0Title: "清华大学 精密仪器系",
      tl0Desc: "博士后研究员",
      tl1Title: "东北大学 理学院 · 材料化学专业",
      tl1Desc: "博士研究生（NEUCOS 课题组，导师：孙宏滨 教授）",
      tl2Title: "东北大学 理学院 · 化学工程专业",
      tl2Desc: "硕士研究生",
      bioP1:
        "攻读博士学位期间以第一作者及共同第一作者在 <em>Advanced Functional Materials</em>（IF=19）、<em>Small Methods</em>（IF=9.1）、<em>ACS Sustainable Chemistry &amp; Engineering</em>（IF=7.3）、<em>Journal of Environmental Sciences</em>（IF=6.3）发表 SCI 一区论文 4 篇，直接/间接指导参与发表 <em>Angewandte Chemie International Edition</em>、<em>Small</em> 等 SCI 论文 20 余篇，申请发明专利 2 项。",
      chartTitle: "年度发表趋势（2020–2026）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      researchTitle: "核心研究工作与创新突破",
      researchDesc: "点击任意方向卡片，可直接定位并筛选下方对应方向的 SCI 论文",
      res1Title: "水系有机电池与质子电池创新研究",
      res1Desc:
        "围绕含醌/吡嗪活性位点的共轭有机电极材料，攻克溶解损失与导电性差两大瓶颈：提出醌/吡嗪交替共轭策略构建六酮稠环 TAHQ（<em>Small Methods</em>），揭示 HN→Zn 配位与酮-烯醇互变协同机制；设计双咪唑二聚萘醌 PND 与单壁碳纳米管诱导组装复合电极 PND@SWCNT（<em>Adv. Funct. Mater.</em>），构建高效质子传输通道，实现超高倍率与长循环稳定。",
      res2Title: "水中锑吸附与废弃吸附剂资源化闭环",
      res2Desc:
        "开发蟹壳衍生生物炭及生物质基复合吸附剂实现水体重金属锑的高容量去除，并首创将吸附锑后的废弃吸附剂直接原位转化为高性能锂/钠离子电池负极材料（<em>J. Environ. Sci.</em>, <em>ACS Sustain. Chem. Eng.</em>），打通“废水深度净化—含锑固废高值资源化”绿色闭环路径。",
      res3Title: "钠/锂离子电池碳基与 MOF 衍生负极",
      res3Desc:
        "探索大宗化学品低温碳化制备低比表面积硬碳负极，以及 Fe/Ni 修饰 ZIF-8 前驱体衍生富 sp²-C 氮掺杂碳、单分散 2 nm Sb₂S₃ 嵌入卟啉基 MOF 介孔碳网络，显著提升钠离子与锂离子电池的首次库伦效率、倍率与循环稳定性。",
      pubsTitle: "代表性与全部发表论文",
      pubsDesc: "收录王瑶博士第一作者/共同一作及合作发表的 29 篇 SCI 论文，支持关键词检索、方向筛选、DOI 跳转与一键复制引用",
      searchPlaceholder: "搜索论文标题、期刊名、作者或关键词（如 Proton, Zinc, Quinone, Antimony）...",
      allYears: "全部年份",
      onlyFirstAuthor: "仅看一作 / 共一 (4)",
      catAll: "全部方向 (29)",
      catOrganic: "水系有机/质子电池",
      catAntimony: "锑吸附与资源化",
      catBattery: "钠/锂电碳基负极",
      noMatch: "未找到符合条件的论文，请尝试调整搜索关键词或筛选条件。",
      resetFilters: "重置全部筛选",
      honorsSectionTitle: "科研项目、专利与荣誉奖励",
      projTitle: "科研项目与专利",
      proj1Title: "国家自然科学基金面上项目（21872020）",
      proj1Sub: "《铁纳米氧化物应用于选择性催化氢化及氢转移反应的研究》（2019.01–2022.12，主要参与人）",
      proj2Title: "国家发明专利申请 2 项",
      proj2Sub: "面向水系有机电极材料构筑与重金属资源化转化技术",
      gradHonorTitle: "研究生阶段荣誉",
      gh1Title: "东北大学博士研究生一等助学金",
      gh1Sub: "2021–2023 年连续三年获评",
      gh2Title: "东北大学硕士研究生二等学业奖学金",
      gh2Sub: "2018–2019 年连续两年获评",
      ugHonorTitle: "学术贡献与团队协作",
      uh1Title: "开辟课题组水系有机电池新方向",
      uh1Sub: "围绕醌/吡嗪交替共轭与碳纳米管复合电极，引领水系锌/质子电池系列顶刊突破",
      uh2Title: "科研指导与高水平合作产出",
      uh2Sub: "直接/间接指导参与发表 <em>Angew. Chem.</em>、<em>Small</em> 等 SCI 论文 20 余篇",
      contactTitle: "学术交流与合作联系",
      contactDesc: "欢迎国内外同行围绕<strong>有机储能器件、水系质子/锌离子电池分子设计、碳纳米管复合电极及固废资源化</strong>等方向开展学术交流与合作研究。",
      emailLabel: "电子邮箱",
      instLabel: "现任单位",
      instVal: "清华大学 精密仪器系（博士后研究员）<br/>北京市海淀区清华园 1 号",
      groupLabel: "博士培养单位",
      groupVal: "东北大学理学院 · NEUCOS 课题组（孙宏滨教授团队）",
      footerCopy: "王瑶（Yao Wang）· 清华大学精密仪器系 / NEUCOS 课题组",
      footerBack: "返回 NEUCOS 课题组主页",
      firstBadge: "第一作者",
      cofirstBadge: "共同一作",
      catLabelOrganic: "水系有机/质子电池",
      catLabelAntimony: "锑吸附与资源化",
      catLabelBattery: "钠/锂电碳基负极",
      btnAbstract: "查看摘要",
      btnAbstractHide: "收起摘要",
      btnCite: "复制引用",
      btnBibtex: "BibTeX",
      btnDoi: "DOI 原文",
      copiedCite: "已复制标准引用格式",
      copiedBib: "已复制 BibTeX 格式",
      resultText: (n, total) => `显示 ${n} / ${total} 篇论文`,
      unitPapers: "篇",
    },
    en: {
      backGroup: "Back to NEUCOS Research Platform · Northeastern University",
      brandName: "Yao Wang",
      brandSub: "Tsinghua Univ. · Postdoctoral Fellow",
      navAbout: "Education",
      navResearch: "Research",
      navPubs: "Publications",
      navHonors: "Honors",
      navContact: "Contact",
      heroBadge: "Department of Precision Instrument, Tsinghua University · Postdoc",
      heroName: "Yao Wang",
      heroNameSub: "王瑶 · Ph.D.",
      heroRole: "Postdoctoral Fellow, Tsinghua University · Ph.D. in Materials Chemistry (NEU)",
      heroSummary:
        "Focusing on <strong>organic energy storage devices and aqueous organic batteries</strong>. During her Ph.D. in the NEUCOS group at Northeastern University, she pioneered aqueous organic/proton battery cathodes based on quinone-pyrazine conjugated molecules and SWCNT-integrated architectures, and developed closed-loop antimony adsorption and waste-to-anode resourcization.",
      tag1: "Aqueous Proton Batteries",
      tag2: "Aqueous Zinc-Organic Batteries",
      tag3: "Organic Electrode Design",
      tag4: "Antimony Resourcization",
      ctaPubs: "Explore All 29 Publications",
      ctaContact: "Email Dr. Wang",
      cardName: "Dr. Yao Wang",
      cardInst: "Tsinghua University",
      cardSub: "Dept. of Precision Instrument",
      statTotalLabel: "SCI Publications",
      statFirstLabel: "1st / Co-1st Author",
      statIfLabel: "Top 1st-Author IF",
      statPatLabel: "Patent Applications",
      stripLabel: "Selected Venues",
      aboutTitle: "Education & Publication Metrics",
      timelineHeading: "Education & Appointments",
      tl0Year: "2025.07 – Present",
      tl0Title: "Department of Precision Instrument, Tsinghua University",
      tl0Desc: "Postdoctoral Research Fellow",
      tl1Title: "Materials Chemistry, Northeastern University",
      tl1Desc: "Ph.D. (NEUCOS Group, Supervisor: Prof. Hong-bin Sun)",
      tl2Title: "Chemical Engineering, Northeastern University",
      tl2Desc: "M.S. Student",
      bioP1:
        "Published 4 first/co-first author Q1 SCI papers in <em>Advanced Functional Materials</em> (IF=19), <em>Small Methods</em> (IF=9.1), <em>ACS Sustainable Chemistry &amp; Engineering</em> (IF=7.3), and <em>Journal of Environmental Sciences</em> (IF=6.3), co-authored 20+ SCI papers (including <em>Angew. Chem. Int. Ed.</em> and <em>Small</em>), and filed 2 Chinese invention patents.",
      chartTitle: "Annual Publication Trend (2020–2026)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      researchTitle: "Core Research Highlights",
      researchDesc: "Click any card to filter corresponding SCI publications below",
      res1Title: "Aqueous Organic & Proton Batteries",
      res1Desc:
        "Tackling dissolution and low conductivity in organic electrodes via quinone-pyrazine alternating conjugation (TAHQ, <em>Small Methods</em>) and dimeric naphthoquinone-imidazole assembled on SWCNTs (PND@SWCNT, <em>Adv. Funct. Mater.</em>) for ultra-fast proton transport and long-term cycling.",
      res2Title: "Antimony Adsorption & Waste-to-Anode Resourcization",
      res2Desc:
        "Converting antimony-loaded crab-shell biochar and biomass composites directly into high-capacity Li/Na-ion battery anodes (<em>J. Environ. Sci.</em>, <em>ACS Sustain. Chem. Eng.</em>), establishing a green wastewater-to-energy closed loop.",
      res3Title: "Carbon & MOF-Derived Anodes for Na/Li-Ion Batteries",
      res3Desc:
        "Developing low-temperature carbonized low-surface-area hard carbons, Fe/Ni-ZIF-8 derived N-doped carbons, and monodispersed 2 nm Sb₂S₃@MOF-derived mesoporous carbon networks.",
      pubsTitle: "Complete Publication List",
      pubsDesc: "29 SCI publications (including 4 first/co-first author papers & Nature Commun. 2026) with real-time search, DOI links, and one-click citation copy.",
      searchPlaceholder: "Search title, journal, authors, or keywords (e.g., Proton, Zinc, Quinone, Antimony)...",
      allYears: "All Years",
      onlyFirstAuthor: "1st / Co-1st Author (4)",
      catAll: "All Areas (29)",
      catOrganic: "Aqueous Organic/Proton",
      catAntimony: "Antimony Resourcization",
      catBattery: "Na/Li-Ion Anodes",
      noMatch: "No publications match your filter criteria.",
      resetFilters: "Reset All Filters",
      honorsSectionTitle: "Projects, Patents & Honors",
      projTitle: "Grants & Patents",
      proj1Title: "NSFC General Program (No. 21872020)",
      proj1Sub: "Iron Nano-oxides for Selective Catalytic Hydrogenation & Hydrogen Transfer (2019–2022, Participant)",
      proj2Title: "2 Invention Patent Applications",
      proj2Sub: "Organic aqueous battery electrodes & heavy-metal solid-waste resourcization",
      gradHonorTitle: "Graduate Honors",
      gh1Title: "NEU First-Class Doctoral Fellowship",
      gh1Sub: "Three consecutive years (2021–2023)",
      gh2Title: "NEU Second-Class Master's Scholarship",
      gh2Sub: "Two consecutive years (2018–2019)",
      ugHonorTitle: "Research Impact & Collaboration",
      uh1Title: "Pioneered Aqueous Organic Battery Thrust in NEUCOS",
      uh1Sub: "Established quinone-pyrazine and SWCNT-composite electrode strategies for aqueous zinc/proton batteries",
      uh2Title: "Mentorship & Collaborative Publications",
      uh2Sub: "Directly/indirectly mentored and co-authored 20+ SCI papers including <em>Angew. Chem.</em> and <em>Small</em>",
      contactTitle: "Academic Contact",
      contactDesc: "Open to academic exchanges and collaborations on <strong>organic energy storage devices, aqueous proton/zinc-ion batteries, and functional electrode materials</strong>.",
      emailLabel: "Email",
      instLabel: "Current Affiliation",
      instVal: "Department of Precision Instrument, Tsinghua University<br/>Beijing 100084, China",
      groupLabel: "Ph.D. Group",
      groupVal: "NEUCOS Group (Prof. Hong-bin Sun), Northeastern University",
      footerCopy: "Yao Wang · Tsinghua University / NEUCOS Group",
      footerBack: "Back to NEUCOS Homepage",
      firstBadge: "1st Author",
      cofirstBadge: "Co-1st Author",
      catLabelOrganic: "Organic/Proton Battery",
      catLabelAntimony: "Antimony Resourcization",
      catLabelBattery: "Na/Li-Ion Anodes",
      btnAbstract: "Abstract",
      btnAbstractHide: "Hide Abstract",
      btnCite: "Copy Citation",
      btnBibtex: "BibTeX",
      btnDoi: "DOI",
      copiedCite: "Citation copied to clipboard",
      copiedBib: "BibTeX copied to clipboard",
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
    countOrganic: document.getElementById("countOrganic"),
    countAntimony: document.getElementById("countAntimony"),
    countBattery: document.getElementById("countBattery"),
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
    el.statFirst.textContent = pubs.filter((p) => p.role === "first" || p.role === "cofirst").length;
    const u = I18N[state.lang].unitPapers;
    el.countOrganic.textContent = `${pubs.filter((p) => p.category === "organic").length} ${u}`;
    el.countAntimony.textContent = `${pubs.filter((p) => p.category === "antimony").length} ${u}`;
    el.countBattery.textContent = `${pubs.filter((p) => p.category === "battery").length} ${u}`;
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
    for (let y = 2020; y <= 2026; y++) counts.push({ year: y, count: pubs.filter((p) => p.year === y).length });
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
      { key: "organic", label: t.catLabelOrganic, cls: "fill-organic" },
      { key: "antimony", label: t.catLabelAntimony, cls: "fill-antimony" },
      { key: "battery", label: t.catLabelBattery, cls: "fill-battery" },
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
        return low.includes("yao wang") || low.includes("wang, yao") || low.includes("wang yao")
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
      if (state.firstAuthorOnly && p.role !== "first" && p.role !== "cofirst") return false;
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
      organic: { text: t.catLabelOrganic, cls: "badge-cat-organic" },
      antimony: { text: t.catLabelAntimony, cls: "badge-cat-antimony" },
      battery: { text: t.catLabelBattery, cls: "badge-cat-battery" },
    };

    el.pubList.innerHTML = filtered
      .map((p, idx) => {
        const ci = catMap[p.category] || catMap.organic;
        const roleBadge =
          p.role === "first"
            ? `<span class="pub-badge badge-first">★ ${t.firstBadge}</span>`
            : p.role === "cofirst"
            ? `<span class="pub-badge badge-first">★ ${t.cofirstBadge}</span>`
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
        if (p) copyText(`@article{wang${p.year}_${p.id},\n  title={${p.title}},\n  author={${p.authors.join(" and ")}},\n  journal={${p.journal}},\n  year={${p.year}}${p.doi ? `,\n  doi={${p.doi}}` : ""}\n}`, I18N[state.lang].copiedBib);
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
  el.firstAuthorOnly.addEventListener("change", (e) => { state.firstAuthorOnly = e.target.checked; renderPublications(); });
  el.catTabs.forEach((tb) => tb.addEventListener("click", () => selectCategory(tb.getAttribute("data-cat"), false)));
  el.researchCards.forEach((c) => c.addEventListener("click", () => selectCategory(c.getAttribute("data-filter-cat"), true)));
  el.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all"; state.year = "all"; state.firstAuthorOnly = false; state.query = "";
    el.searchInput.value = ""; el.clearSearchBtn.classList.add("hidden"); el.yearFilter.value = "all"; el.firstAuthorOnly.checked = false;
    el.catTabs.forEach((tb) => tb.classList.toggle("active", tb.getAttribute("data-cat") === "all"));
    renderPublications();
  });

  applyLanguage("zh");
})();
