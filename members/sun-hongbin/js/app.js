/* Prof. Hongbin Sun — Personal Academic Homepage Logic */
(function () {
  const pubs = typeof PUBLICATIONS_DATA !== "undefined" && Array.isArray(PUBLICATIONS_DATA) ? PUBLICATIONS_DATA : [];
  const state = { lang: "zh", category: "all", year: "all", repOnly: true, query: "", visible: 20 };

  const I18N = {
    zh: {
      backGroup: "返回 NEUCOS 课题组主页 · 东北大学能源催化与化学储能研究平台",
      brandName: "孙宏滨",
      brandSub: "东北大学 · 理学院化学系（物理化学）",
      navAbout: "个人履历",
      navResearch: "研究方向",
      navProjects: "承担项目",
      navPubs: "学术论著",
      navContact: "招生与联系",
      heroBadge: "东北大学 理学院 化学系（物理化学）· NEUCOS 工程中心骨干",
      heroName: "孙宏滨",
      heroNameSub: "Hongbin Sun, Ph.D.",
      heroRole: "教授 · 博士生导师 · 博士后合作导师 · 清华大学化学系博士",
      heroSummary:
        "清华本硕博毕业，拥有新药研发工业界及美国中佛罗里达大学访问学者经历。深耕<strong>化学/电化学“按需制氢”与多相集成控制、本质安全水系储能电池、高电压电解液添加剂、重金属污染治理与固废资源化、稳定同位素（¹⁵N/D/¹³C）分离</strong>及<strong>重大科学仪器核心耗材国产化替代</strong>，致力于打通从基础反应机理到工程样机的全链条创新。",
      tag1: "按需制氢与氢能装备",
      tag2: "水系锌/质子电池",
      tag3: "锂电功能电解液",
      tag4: "同位素分离与科学仪器",
      ctaPubs: `浏览全部 ${pubs.length} 篇论文`,
      ctaContact: "发送邮件联系",
      cardName: "孙宏滨 教授",
      cardInst: "Northeastern University",
      cardSub: "Ph.D., Tsinghua University",
      statTotalLabel: "收录 SCI 论文",
      statGrantLabel: "国家重大仪器课题",
      statHLabel: "Google Scholar H-index",
      statPatLabel: "授权发明专利",
      stripLabel: "代表发表期刊",
      aboutTitle: "个人履历与学术简介",
      timelineHeading: "教育与工作经历",
      tl0Year: "2007 – 至今",
      tl0Title: "东北大学 理学院 化学系（物理化学）",
      tl0Desc: "副教授、教授、博士生导师（其中 2018–2019 美国中佛罗里达大学访问学者）",
      tl1Title: "保诺（北京）科技公司",
      tl1Desc: "高级有机合成研究员 · 从事创新药物研发工作",
      tl2Title: "清华大学 化学系",
      tl2Desc: "理学博士",
      tl3Title: "清华大学 化学系 · 化学专业",
      tl3Desc: "理学学士",
      bioP1:
        "研究领域横跨催化化学、电化学储能、氢能制备与利用、绿色精细化学品合成工艺、复合纳米材料、水处理与重金属资源化、稳定同位素化学、科学仪器制造与连续流微反应技术。累计培养硕博研究生百余名，毕业学子先后赴清华大学、中国农业大学、中科院、国家知识产权局及万华化学等高校院所与行业领军企业深造就职。",
      chartTitle: "近年年度发文趋势（2020–2027）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      researchTitle: "核心科研与工程化方向",
      researchDesc: "点击任意方向卡片，可筛选下方对应的 SCI 论文",
      res1Title: "水系储能电池与锂电功能电解液",
      res1Desc:
        "主攻本质安全水系锌离子电池（螺旋共轭有机正极、质子离子液体抑制枝晶）、超快充水系质子电池（单晶/稠环有机电极，软包面载量达 23 mg/cm²）以及高电压快充锂离子/锂金属电池内盐离子液体与三氮唑界面成膜添加剂。",
      res2Title: "按需制氢装备、铁基催化与科学仪器",
      res2Desc:
        "研制固态硼氢化钠全自动按需制氢工程样机（已联合航材院/金属所验收交付）与锌水自储能中继制氢体系；开展铁纳米氧化物选择性加氢、快速热化学反应过程分析仪工程化及测汞仪耐硫催化管国产化替代。",
      res3Title: "重金属资源化、同位素分离与连续流合成",
      res3Desc:
        "首创水体锑/汞超快吸附与废弃吸附剂直接转化为电池负极的闭环工艺；推进关键稳定同位素（¹⁵N/D/¹³C）多相电化学连续交换分离工程设计；发展绿色微反应器连续流精细化学品合成工艺。",
      projTitle: "近年来承担的主要科研与工程任务",
      p1Title: "快速热化学反应过程分析仪应用及工程化",
      p1Desc: "科技部国家重点研发计划重大科学仪器专项课题五负责人（2022YFF0705105 / ZX20230010），主导高精度反应控制与核心传感器关键部件研制。",
      p2Title: "铁纳米氧化物催化氢化 & 杂环 C–N 构建",
      p2Desc: "主持国家自然科学基金面上项目（21872020，65 万元）及青年科学基金项目，系统阐明非贵金属 Fe/Bi 催化剂选择性活化与构效机制。",
      p3Title: "¹⁵N 同位素分离 · 测汞仪催化管 · 连续流工艺",
      p3Desc: "主持《硝酸 ¹⁵N 生产装置的设计开发》、测汞仪耐硫催化管国产替代（25 万元）及辽宁省科技特派苯氧乙酸环保连续流工艺开发等产学研任务。",
      pubsTitle: "代表性与全部发表论文（同步自课题组全库）",
      pubsDesc: "与 NEUCOS 课题组 Zotero 数据库实时同源，支持按代表作、研究方向、年份与关键词检索",
      searchPlaceholder: "搜索论文标题、期刊名、作者或关键词...",
      allYears: "全部年份",
      onlyRep: "仅看精选代表作",
      catAll: "全部方向",
      catBattery: "水系电池与储能",
      catCatalysis: "催化与按需制氢",
      catEnv: "吸附与资源化",
      catSynth: "连续流与合成",
      loadMore: "加载更多论文",
      contactTitle: "招生招聘与合作联系",
      contactDesc:
        "热忱欢迎具备化学、化工、材料或自动化控制背景的本科生、硕士生报考博士/硕士研究生，诚邀博士后加盟及产业界围绕<strong>水系电池、按需制氢装备、同位素分离与科学仪器</strong>开展合作。",
      emailLabel: "官方邮箱",
      addrLabel: "通讯地址",
      addrVal: "辽宁省沈阳市和平区文化路三号巷 11 号<br/>东北大学理学院化学系 · 化学 B 馆，邮编 110819",
      blogLabel: "个人学术札记",
      footerCopy: "孙宏滨（Hongbin Sun）· 东北大学理学院化学系 / NEUCOS 团队",
      footerBack: "返回 NEUCOS 课题组主页",
      repBadge: "★ 代表作",
      btnAbstract: "查看摘要",
      btnAbstractHide: "收起摘要",
      btnCite: "复制引用",
      btnDoi: "DOI 原文",
      copiedCite: "已复制标准引用格式",
      resultText: (n, total) => `显示 ${n} / ${total} 篇论文`,
      unitPapers: "篇",
      catLabels: { battery: "水系电池与储能", catalysis: "催化与按需制氢", environment: "吸附与资源化", synthesis: "连续流与合成" },
    },
    en: {
      backGroup: "Back to NEUCOS Research Platform · Northeastern University",
      brandName: "Hongbin Sun",
      brandSub: "Dept. of Chemistry · Northeastern Univ.",
      navAbout: "Biography",
      navResearch: "Research",
      navProjects: "Projects",
      navPubs: "Publications",
      navContact: "Contact",
      heroBadge: "Department of Chemistry (Physical Chemistry), NEU · NEUCOS Consortium",
      heroName: "Hongbin Sun",
      heroNameSub: "孙宏滨 · Ph.D.",
      heroRole: "Professor · Ph.D. & Postdoc Advisor · Ph.D. (Tsinghua University)",
      heroSummary:
        "Trained at Tsinghua University (B.S. & Ph.D.) with industrial medicinal chemistry experience and a visiting professorship at UCF. Research spans <strong>on-demand hydrogen generation, intrinsically safe aqueous batteries, functional Li-ion electrolytes, heavy-metal resourcization, stable isotope separation (¹⁵N/D/¹³C)</strong>, and <strong>localization of critical analytical instrument components</strong>.",
      tag1: "On-Demand H₂ Systems",
      tag2: "Aqueous Zn/Proton Batteries",
      tag3: "Functional Electrolytes",
      tag4: "Isotopes & Instruments",
      ctaPubs: `Explore All ${pubs.length} Publications`,
      ctaContact: "Email Prof. Sun",
      cardName: "Prof. Hongbin Sun",
      cardInst: "Northeastern University",
      cardSub: "Ph.D., Tsinghua University",
      statTotalLabel: "SCI Publications",
      statGrantLabel: "National Instrument Grant",
      statHLabel: "Google Scholar H-index",
      statPatLabel: "Granted Patents",
      stripLabel: "Selected Venues",
      aboutTitle: "Biography & Academic Profile",
      timelineHeading: "Education & Appointments",
      tl0Year: "2007 – Present",
      tl0Title: "Department of Chemistry (Physical Chemistry), Northeastern University",
      tl0Desc: "Associate Professor, Professor & Ph.D. Advisor (2018–2019 Visiting Scholar, UCF, USA)",
      tl1Title: "BioDuro (Beijing) Co., Ltd.",
      tl1Desc: "Senior Organic Synthesis Researcher (New Drug Discovery)",
      tl2Title: "Department of Chemistry, Tsinghua University",
      tl2Desc: "Ph.D. in Chemistry",
      tl3Title: "Department of Chemistry, Tsinghua University",
      tl3Desc: "B.S. in Chemistry",
      bioP1:
        "Prof. Sun bridges fundamental catalysis and electrochemistry with engineering-scale prototypes. Over 100 graduate students have been mentored in the group, advancing to Tsinghua University, China Agricultural University, CAS, CNIPA, and leading energy/chemical enterprises.",
      chartTitle: "Recent Publication Trend (2020–2027)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      researchTitle: "Core Research & Engineering Thrusts",
      researchDesc: "Click any card to filter corresponding SCI publications below",
      res1Title: "Aqueous Batteries & Functional Li-Ion Electrolytes",
      res1Desc:
        "Developing intrinsically safe aqueous Zn-ion and ultra-fast proton batteries (single-crystal & conjugated organic cathodes) alongside inner-salt ionic liquid and triazole interfacial additives for high-voltage Li-ion/Li-metal batteries.",
      res2Title: "On-Demand Hydrogen Systems, Fe Catalysis & Instruments",
      res2Desc:
        "Engineering solid NaBH₄ on-demand H₂ generators and Zn-H₂O relay electrolysis, non-noble Fe nanocatalysts for selective hydrogenation, rapid thermochemical process analyzers, and sulfur-resistant catalytic tubes.",
      res3Title: "Heavy-Metal Resourcization, Isotopes & Flow Chemistry",
      res3Desc:
        "Closing the loop from aqueous Sb/Hg adsorption to battery anodes; scaling multiphase electrochemical isotope separation (¹⁵N/D/¹³C); and advancing continuous-flow microreactor synthesis.",
      projTitle: "Major Research & Engineering Grants",
      p1Title: "Rapid Thermochemical Reaction Process Analyzer Engineering",
      p1Desc: "PI of Task 5, National Key R&D Program Major Scientific Instruments (2022YFF0705105, RMB 4.89M).",
      p2Title: "Fe Nano-oxide Hydrogenation & Bi/Fe C–N Coupling",
      p2Desc: "PI of NSFC General Program (21872020) and NSFC Young Scientists Fund.",
      p3Title: "¹⁵N Isotope Enrichment · Mercury Analyzer Tube · Flow Synthesis",
      p3Desc: "Engineering design of ¹⁵N nitric acid enrichment, domestic mercury analyzer catalytic tubes, and green phenoxyacetic acid flow processes.",
      pubsTitle: "Publications (Synced with NEUCOS Library)",
      pubsDesc: "Synchronized directly with the NEUCOS Zotero publication database.",
      searchPlaceholder: "Search title, journal, authors, or keywords...",
      allYears: "All Years",
      onlyRep: "Representative Only",
      catAll: "All Areas",
      catBattery: "Batteries & Storage",
      catCatalysis: "Catalysis & Hydrogen",
      catEnv: "Adsorption & Resourcization",
      catSynth: "Flow & Synthesis",
      loadMore: "Load More",
      contactTitle: "Admissions & Collaboration",
      contactDesc:
        "Prospective Ph.D./M.S. students, postdocs, and industrial partners interested in <strong>aqueous batteries, on-demand H₂ systems, isotope separation, and scientific instruments</strong> are warmly welcome.",
      emailLabel: "Email",
      addrLabel: "Mailing Address",
      addrVal: "No. 11, Lane 3, Wenhua Road, Heping District, Shenyang 110819, China<br/>Dept. of Chemistry, College of Sciences, Northeastern University",
      blogLabel: "Academic Notes",
      footerCopy: "Hongbin Sun · Dept. of Chemistry, Northeastern University / NEUCOS",
      footerBack: "Back to NEUCOS Homepage",
      repBadge: "★ Top",
      btnAbstract: "Abstract",
      btnAbstractHide: "Hide Abstract",
      btnCite: "Copy Citation",
      btnDoi: "DOI",
      copiedCite: "Citation copied to clipboard",
      resultText: (n, total) => `Showing ${n} of ${total} publications`,
      unitPapers: "papers",
      catLabels: { battery: "Batteries & Storage", catalysis: "Catalysis & H₂", environment: "Adsorption & Waste", synthesis: "Flow & Synthesis" },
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
    repOnly: document.getElementById("repOnly"),
    catTabs: document.querySelectorAll(".cat-tab"),
    researchCards: document.querySelectorAll(".research-card"),
    pubList: document.getElementById("pubList"),
    loadMoreBtn: document.getElementById("loadMoreBtn"),
    resultCount: document.getElementById("resultCount"),
    toast: document.getElementById("toast"),
    statTotal: document.getElementById("statTotal"),
    countBattery: document.getElementById("countBattery"),
    countCatalysis: document.getElementById("countCatalysis"),
    countEnv: document.getElementById("countEnv"),
  };

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    setTimeout(() => el.toast.classList.remove("show"), 2200);
  }

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function populateMetrics() {
    el.statTotal.textContent = pubs.length;
    const u = I18N[state.lang].unitPapers;
    el.countBattery.textContent = `${pubs.filter((p) => p.category === "battery").length} ${u}`;
    el.countCatalysis.textContent = `${pubs.filter((p) => p.category === "catalysis").length} ${u}`;
    el.countEnv.textContent = `${pubs.filter((p) => p.category === "environment" || p.category === "synthesis").length} ${u}`;
  }

  function populateYearFilter() {
    const years = [...new Set(pubs.map((p) => p.year).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
    const cur = el.yearFilter.value;
    el.yearFilter.innerHTML = `<option value="all">${I18N[state.lang].allYears}</option>`;
    years.forEach((y) => {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = `${y} (${pubs.filter((p) => String(p.year) === String(y)).length})`;
      el.yearFilter.appendChild(opt);
    });
    el.yearFilter.value = cur || "all";
  }

  function renderCharts() {
    const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
    const counts = years.map((y) => ({ year: y, count: pubs.filter((p) => Number(p.year) === y).length }));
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
        state.repOnly = false;
        el.repOnly.checked = false;
        el.yearFilter.value = state.year;
        renderPublications();
        document.getElementById("publications").scrollIntoView({ behavior: "smooth" });
      });
    });

    const labels = I18N[state.lang].catLabels;
    const cats = ["battery", "catalysis", "environment", "synthesis"];
    el.categoryBars.innerHTML = cats
      .map((key) => {
        const n = pubs.filter((p) => p.category === key).length;
        const pct = pubs.length ? Math.round((n / pubs.length) * 100) : 0;
        return `<div class="cat-bar-item" data-bar-cat="${key}"><div class="cat-bar-meta"><span>${labels[key]}</span><strong>${n} (${pct}%)</strong></div><div class="cat-bar-bg"><div class="cat-bar-fill fill-${key}" style="width:${pct}%"></div></div></div>`;
      })
      .join("");
    el.categoryBars.querySelectorAll(".cat-bar-item").forEach((it) => {
      it.addEventListener("click", () => selectCategory(it.getAttribute("data-bar-cat"), true));
    });
  }

  function renderPublications() {
    const t = I18N[state.lang];
    const q = state.query.trim().toLowerCase();
    const filtered = pubs.filter((p) => {
      if (state.repOnly && !p.representative) return false;
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.year !== "all" && String(p.year) !== state.year) return false;
      if (q && !`${p.title} ${p.journal} ${p.author} ${p.year}`.toLowerCase().includes(q)) return false;
      return true;
    });

    el.resultCount.textContent = t.resultText(filtered.length, pubs.length);
    const slice = filtered.slice(0, state.visible);
    el.pubList.innerHTML = slice
      .map((p, idx) => {
        const aus = escapeHtml(p.author).replace(/(Sun,\s*Hong-?bin)/gi, '<span class="author-self">$1</span>');
        const meta = [p.volume ? `Vol. ${escapeHtml(p.volume)}` : "", p.pages ? `pp. ${escapeHtml(p.pages)}` : ""].filter(Boolean).join(", ");
        return `
          <article class="pub-item">
            <div class="pub-top-row">
              <span class="pub-index">#${String(idx + 1).padStart(2, "0")}</span>
              <span class="pub-year-pill">${p.year}</span>
              ${p.representative ? `<span class="pub-badge">${t.repBadge}</span>` : ""}
            </div>
            <h3 class="pub-title">${escapeHtml(p.title)}</h3>
            <div class="pub-authors">${aus}</div>
            <div class="pub-venue"><span class="pub-journal">${escapeHtml(p.journal)}</span>, ${p.year}${meta ? ", " + meta : ""}</div>
            <div class="pub-actions">
              ${p.doi ? `<a class="pub-btn pub-btn-doi" href="https://doi.org/${encodeURIComponent(p.doi)}" target="_blank" rel="noopener noreferrer">${t.btnDoi} ↗</a>` : ""}
              ${p.abstract ? `<button type="button" class="pub-btn btn-toggle-abs" data-id="${p.id}">${t.btnAbstract}</button>` : ""}
              <button type="button" class="pub-btn btn-copy-cite" data-id="${p.id}">${t.btnCite}</button>
            </div>
            ${p.abstract ? `<div class="pub-abstract hidden" id="abs-${p.id}">${escapeHtml(p.abstract)}</div>` : ""}
          </article>
        `;
      })
      .join("");

    el.loadMoreBtn.classList.toggle("hidden", filtered.length <= state.visible);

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
        if (p) navigator.clipboard?.writeText(`${p.author}. ${p.title}. ${p.journal}, ${p.year}. ${p.doi ? "https://doi.org/" + p.doi : ""}`).then(() => showToast(I18N[state.lang].copiedCite));
      });
    });
  }

  function selectCategory(cat, scroll) {
    state.category = cat;
    state.visible = 20;
    if (cat !== "all") {
      state.repOnly = false;
      el.repOnly.checked = false;
    }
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
  el.searchInput.addEventListener("input", (e) => { state.query = e.target.value; el.clearSearchBtn.classList.toggle("hidden", !state.query); state.visible = 20; renderPublications(); });
  el.clearSearchBtn.addEventListener("click", () => { state.query = ""; el.searchInput.value = ""; el.clearSearchBtn.classList.add("hidden"); renderPublications(); });
  el.yearFilter.addEventListener("change", (e) => { state.year = e.target.value; state.visible = 20; renderPublications(); });
  el.repOnly.addEventListener("change", (e) => { state.repOnly = e.target.checked; state.visible = 20; renderPublications(); });
  el.catTabs.forEach((tb) => tb.addEventListener("click", () => selectCategory(tb.getAttribute("data-cat"), false)));
  el.researchCards.forEach((c) => c.addEventListener("click", () => selectCategory(c.getAttribute("data-filter-cat"), true)));
  el.loadMoreBtn.addEventListener("click", () => { state.visible += 25; renderPublications(); });

  applyLanguage("zh");
})();
