/* ==========================================================================
   Prof. Zhongmin Feng — Academic Homepage Interactive Logic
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
      brandName: "冯钟敏",
      brandSub: "东北大学 · 理学院化学系",
      navAbout: "个人简介",
      navResearch: "研究方向",
      navPubs: "发表论文",
      navProjects: "项目与教学",
      navContact: "招生与联系",
      heroBadge: "东北大学 理学院 化学系 · 无机化学学科",
      heroName: "冯钟敏",
      heroNameSub: "Zhongmin Feng, Ph.D.",
      heroRole: "副教授 · 硕士生导师 · 博士",
      heroSummary:
        "长期深耕<strong>环境分析化学与环境功能材料</strong>交叉研究，聚焦水体污染物原位薄膜扩散梯度（DGT）被动采样与 SERS 超灵敏传感、新型多孔吸附与光催化/类芬顿水处理材料，以及先进水系与碱金属离子电化学储能电极材料设计。",
      tag1: "DGT 原位监测",
      tag2: "SERS 痕量传感",
      tag3: "环境功能吸附与催化",
      tag4: "电化学储能材料",
      ctaPubs: "浏览全部 49 篇论文",
      ctaContact: "招生与学术合作",
      cardName: "冯钟敏",
      cardInst: "Northeastern University",
      statTotalLabel: "SCI 收录论文",
      statFirstLabel: "第一作者论文",
      statSpanLabel: "文献收录跨度",
      statTopLabel: "高水平期刊论文",
      stripLabel: "代表发表期刊",
      aboutTitle: "个人简介与学术概览",
      bioHeading: "学术背景",
      bioP1:
        "冯钟敏，女，博士，现任<strong>东北大学理学院化学系</strong>（无机化学学科）<strong>副教授、硕士生导师</strong>。长期致力于环境分析化学、新型环境功能材料与新能源电极材料的基础与应用基础研究，与孙挺教授科研团队保持长期深入合作。",
      bioP2:
        "围绕水环境中痕量新型污染物与营养盐的原位精准监测、高效吸附净化及先进电化学储能体系中的关键界面科学问题，先后主持或参与国家自然科学基金、中国博士后科学基金、辽宁省博士启动基金、中央高校基本科研业务费及公安部重点实验室开放课题等多项科研项目。截至 2026 年，已在 <em>Advanced Functional Materials</em>、<em>Advanced Science</em>、<em>Water Research</em>、<em>Analytical Chemistry</em>、<em>Energy Storage Materials</em>、<em>Chemical Engineering Journal</em>、<em>Small</em>、<em>Science of the Total Environment</em> 等国际知名学术期刊发表 SCI 检索论文 49 篇（其中第一作者 11 篇）。",
      bioP3:
        "在人才培养与教学建设方面，主讲《大学化学》等本科生核心基础课程，作为核心成员深度参与国家级一流本科课程《大学化学》及无机化学智慧课程平台与知识图谱建设，在《大学化学》等核心教研期刊发表多篇教学改革论文。",
      chartTitle: "年度发表趋势（2015–2026）",
      chartHint: "点击年份柱条筛选论文",
      distTitle: "研究方向文献分布",
      researchTitle: "主要研究方向",
      researchDesc: "点击任意方向卡片，可直接定位并筛选该方向的全部 SCI 论文",
      res1Title: "水环境原位监测与 DGT/SERS 传感",
      res1Desc:
        "构筑基于沸石、分子印迹聚合物（MIP）、多孔生物炭及普鲁士蓝类似物的高选择性薄膜扩散梯度（DGT）被动采样器件，系统揭示季节性生物膜污染（Biofouling）对扩散传质的影响机制；结合 SERS 基底（MoS₂/Ag、WS₂/Ag、Ti₃C₂/Ag）实现水体与食品中抗生素、内分泌干扰物（17β-雌二醇）、TBBPA、铵盐及磷酸盐的超灵敏原位检测。",
      res2Title: "环境功能吸附与高级氧化水处理材料",
      res2Desc:
        "开发农林生物质（大蒜皮、洋葱皮、榛子壳等）衍生的多级孔与 B/N/S 杂原子自掺杂磁性生物炭、金属有机树脂（MORs）及选择性杂化离子交换剂，高效去除水体中 PPCPs、抗生素、TBBPA 及低浓度氨氮；设计溴功能化双金属 MOFs 类芬顿催化剂及 Janus / PVDF 自清洁光催化分离膜，实现工业废水连续流高效净化。",
      res3Title: "先进电化学储能与电极界面工程",
      res3Desc:
        "面向钾离子电池、水系锌/镁/铝/钙/铵离子电池及质子存储体系，开展构型熵调控高熵合金（HEA）、刚柔协同自适性共价有机框架（COFs）、多金属氧酸盐簇有机框架、层状钒/钛氧化物有机-无机杂化与高载量聚苯胺界面氢键网络调控研究，显著提升电极容量、倍率性能与超长循环寿命。",
      pubsTitle: "代表性与全部发表论文",
      pubsDesc: "数据完整同步自 Web of Science 文献记录（共 49 篇），支持关键词检索、方向过滤、摘要展开与一键复制引用",
      searchPlaceholder: "搜索论文标题、期刊名、作者或摘要关键词（如 DGT, Biochar, MOF, Potassium）...",
      allYears: "全部年份",
      onlyFirstAuthor: "仅看第一作者 (11)",
      catAll: "全部方向 (49)",
      catSensing: "DGT 与环境传感 (14)",
      catRemediation: "环境吸附与催化 (17)",
      catEnergy: "电化学储能 (18)",
      noMatch: "未找到符合条件的论文，请尝试调整搜索关键词或筛选条件。",
      resetFilters: "重置全部筛选",
      projSectionTitle: "科研项目、学术荣誉与教育教学",
      grantsTitle: "科研项目",
      grant1Title: "国家自然科学基金项目",
      grant1Sub: "青年科学基金等国家级基础研究课题（主持/参与）",
      grant2Title: "中国博士后科学基金",
      grant2Sub: "面向环境分析与新型功能材料方向资助课题",
      grant3Title: "辽宁省博士启动基金",
      grant3Sub: "省部级科研启动项目",
      grant4Title: "中央高校基本科研业务费",
      grant4Sub: "东北大学自主创新与学科交叉研究专项",
      grant5Title: "公安部重点实验室开放课题",
      grant5Sub: "金属界面腐蚀特性与表面痕迹分析交叉研究",
      honorsTitle: "科研奖励与课程荣誉",
      honor1Title: "辽宁省自然科学奖（主要完成人参与）",
      honor1Sub: "围绕“水环境中重金属形态采集和分析的应用基础研究”等方向取得重要创新成果",
      honor2Title: "国家级一流本科课程",
      honor2Sub: "作为核心团队成员参与《大学化学》国家级一流本科课程建设与运行",
      honor3Title: "智慧课程与数字化教改实践",
      honor3Sub: "深度参与无机化学/大学化学智慧课程平台搭建与知识图谱建设",
      teachingTitle: "主讲课程与教学研究",
      teach1Title: "《大学化学》本科生核心基础课",
      teach1Sub: "东北大学理学院化学系长期承担之公共与专业基础课程",
      teach2Title: "教研论文与教学改革",
      teach2Sub: "在《大学化学》等化学教育核心期刊发表《无机化学智慧课程平台的搭建与教学应用探索》等教改论文",
      teach3Title: "研究生指导（硕士生导师）",
      teach3Sub: "无机化学、环境分析化学与材料化工方向硕士研究生培养与本科生创新训练指导",
      contactTitle: "研究生招生与学术联系",
      contactDesc:
        "课题组长期欢迎对<strong>环境分析化学、DGT/SERS 传感技术、多孔功能吸附/催化材料、新能源电池材料</strong>感兴趣的化学、材料、环境及相关专业本科生报考硕士研究生，亦诚挚欢迎国内外同行开展科研交流与项目合作。",
      addrLabel: "通讯地址",
      addrVal: "辽宁省沈阳市和平区文化路三号巷 11 号<br/>东北大学理学院化学系（325 信箱），邮编 110004",
      deptEmailLabel: "学院公开邮箱",
      personalEmailLabel: "个人学术主页 / 邮箱",
      personalEmailNote: "请访问东北大学理学院官网师资名录获取最新个人办公邮箱",
      footerCopy: "冯钟敏（Zhongmin Feng）· 东北大学理学院化学系",
      footerNote: "文献清单整理自 Web of Science (RIS) 与公开学术资料",
      // Dynamic labels
      firstAuthorBadge: "第一作者",
      catLabelSensing: "DGT 与传感",
      catLabelRemediation: "吸附与催化",
      catLabelEnergy: "电化学储能",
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
      brandName: "Zhongmin Feng",
      brandSub: "Dept. of Chemistry · Northeastern University",
      navAbout: "About",
      navResearch: "Research",
      navPubs: "Publications",
      navProjects: "Grants & Teaching",
      navContact: "Contact",
      heroBadge: "Department of Chemistry, College of Sciences · Northeastern University",
      heroName: "Zhongmin Feng",
      heroNameSub: "冯钟敏 · Ph.D.",
      heroRole: "Associate Professor · Master's Supervisor",
      heroSummary:
        "Dedicated to interdisciplinary research in <strong>Environmental Analytical Chemistry &amp; Functional Materials</strong>, focusing on in-situ Diffusive Gradients in Thin Films (DGT) passive sampling, ultrasensitive SERS sensing, porous biochars &amp; catalytic water remediation, and advanced electrode materials for electrochemical energy storage.",
      tag1: "In-situ DGT Monitoring",
      tag2: "Ultrasensitive SERS",
      tag3: "Adsorption & Catalysis",
      tag4: "Energy Storage Materials",
      ctaPubs: "Explore All 49 Publications",
      ctaContact: "Join Us & Collaborate",
      cardName: "Dr. Zhongmin Feng",
      cardInst: "Northeastern University, China",
      statTotalLabel: "SCI Publications",
      statFirstLabel: "First-Author Papers",
      statSpanLabel: "Publication Span",
      statTopLabel: "High-Impact Journals",
      stripLabel: "Selected Venues",
      aboutTitle: "Biography & Research Metrics",
      bioHeading: "Academic Profile",
      bioP1:
        "Dr. Zhongmin Feng is an <strong>Associate Professor and Master's Supervisor</strong> in the Department of Chemistry (Inorganic Chemistry), College of Sciences, <strong>Northeastern University (NEU)</strong>, China. She collaborates closely with Prof. Ting Sun's research group on environmental analytical chemistry, functional materials, and sustainable energy storage.",
      bioP2:
        "Her research addresses critical interfacial challenges in trace aquatic pollutant monitoring, wastewater purification, and aqueous/alkali-ion batteries. She has led and participated in multiple national and provincial grants, including the National Natural Science Foundation of China (NSFC), China Postdoctoral Science Foundation, Liaoning Doctoral Start-up Fund, and Fundamental Research Funds for the Central Universities. Through 2026, she has authored 49 SCI-indexed papers (11 as first author) in leading journals such as <em>Advanced Functional Materials</em>, <em>Advanced Science</em>, <em>Water Research</em>, <em>Analytical Chemistry</em>, <em>Energy Storage Materials</em>, <em>Chemical Engineering Journal</em>, and <em>Small</em>.",
      bioP3:
        "In education, she teaches core undergraduate courses including <em>College Chemistry</em> and is a key contributor to NEU's National First-Class Undergraduate Course and smart digital chemistry curriculum platform, with multiple pedagogical papers published in <em>University Chemistry</em>.",
      chartTitle: "Annual Publication Trend (2015–2026)",
      chartHint: "Click any bar to filter by year",
      distTitle: "Distribution by Research Area",
      researchTitle: "Research Interests",
      researchDesc: "Click any research area card to filter corresponding SCI publications below",
      res1Title: "In-situ Water Monitoring & DGT/SERS Sensing",
      res1Desc:
        "Developing selective DGT passive samplers using zeolites, molecularly imprinted polymers (MIPs), porous biochars, and Prussian blue analogues; elucidating seasonal biofouling effects on mass transport; and designing recyclable SERS substrates (MoS₂/Ag, WS₂/Ag, Ti₃C₂/Ag) for trace detection of antibiotics, 17β-estradiol, TBBPA, ammonium, and phosphate.",
      res2Title: "Environmental Adsorption & Advanced Oxidation",
      res2Desc:
        "Engineering biomass-derived hierarchical porous & heteroatom self-doped magnetic biochars, metal-organic resins (MORs), and selective hybrid ion exchangers for rapid removal of PPCPs, antibiotics, and ammonia nitrogen; fabricating Br-functionalized Fe/Cu-MOF Fenton-like catalysts and self-cleaning Janus/PVDF photocatalytic membranes.",
      res3Title: "Electrochemical Energy Storage & Interface Engineering",
      res3Desc:
        "Designing high-entropy alloy (HEA) anodes, self-adaptive rigid-flexible COFs, polyoxomolybdate-cluster frameworks, organic-inorganic hybridized layered vanadium/titanium oxides, and high-loading polyaniline electrodes for potassium-ion, aqueous Zn/Mg/Al/Ca/NH₄-ion batteries, and proton storage.",
      pubsTitle: "Complete Publication List",
      pubsDesc: "Synchronized from Web of Science (49 SCI records) with real-time search, topic filtering, expandable abstracts, and one-click citation copy.",
      searchPlaceholder: "Search title, journal, authors, or abstract keywords (e.g., DGT, Biochar, MOF, Potassium)...",
      allYears: "All Years",
      onlyFirstAuthor: "First Author Only (11)",
      catAll: "All Areas (49)",
      catSensing: "DGT & Sensing (14)",
      catRemediation: "Adsorption & Catalysis (17)",
      catEnergy: "Energy Storage (18)",
      noMatch: "No publications match your current filter criteria.",
      resetFilters: "Reset All Filters",
      projSectionTitle: "Grants, Honors & Teaching",
      grantsTitle: "Research Grants",
      grant1Title: "National Natural Science Foundation of China (NSFC)",
      grant1Sub: "Young Scientists Fund & national basic research grants (PI / Co-PI)",
      grant2Title: "China Postdoctoral Science Foundation",
      grant2Sub: "Funded research on environmental monitoring & functional materials",
      grant3Title: "Liaoning Provincial Doctoral Start-up Fund",
      grant3Sub: "Provincial scientific research start-up grant",
      grant4Title: "Fundamental Research Funds for the Central Universities",
      grant4Sub: "Northeastern University interdisciplinary innovation projects",
      grant5Title: "Open Fund of Key Lab of Ministry of Public Security",
      grant5Sub: "Interdisciplinary study on metal interface corrosion & surface traces",
      honorsTitle: "Awards & Recognition",
      honor1Title: "Liaoning Natural Science Award (Key Contributor)",
      honor1Sub: "Recognized for applied fundamental research on heavy metal speciation sampling & analysis in aquatic environments",
      honor2Title: "National First-Class Undergraduate Course",
      honor2Sub: "Core team member of NEU's national first-class course in College Chemistry",
      honor3Title: "Smart Curriculum & Digital Pedagogy",
      honor3Sub: "Contributor to smart inorganic chemistry teaching platforms and knowledge graphs",
      teachingTitle: "Teaching & Mentorship",
      teach1Title: "College Chemistry (Undergraduate Core Course)",
      teach1Sub: "Core foundational chemistry curriculum at College of Sciences, NEU",
      teach2Title: "Pedagogical Research Publications",
      teach2Sub: "Published teaching innovation studies on smart inorganic chemistry platforms in University Chemistry",
      teach3Title: "Graduate Mentorship (Master's Supervisor)",
      teach3Sub: "Supervising M.S. candidates in Inorganic Chemistry, Environmental Analysis, and Materials Engineering",
      contactTitle: "Prospective Students & Contact",
      contactDesc:
        "Motivated undergraduate and prospective M.S. students from Chemistry, Materials Science, and Environmental Engineering who are interested in <strong>DGT/SERS sensing, functional adsorbents/catalysts, or battery materials</strong> are warmly welcome to get in touch.",
      addrLabel: "Mailing Address",
      addrVal: "No. 11, Lane 3, Wenhua Road, Heping District, Shenyang 110004, China<br/>Dept. of Chemistry, College of Sciences, Northeastern University (P.O. Box 325)",
      deptEmailLabel: "Department Office Email",
      personalEmailLabel: "Faculty Directory / Personal Email",
      personalEmailNote: "Please refer to the NEU College of Sciences faculty directory for the latest personal email",
      footerCopy: "Zhongmin Feng · Dept. of Chemistry, Northeastern University",
      footerNote: "Compiled from Web of Science (RIS) records and public academic profiles",
      firstAuthorBadge: "1st Author",
      catLabelSensing: "DGT & Sensing",
      catLabelRemediation: "Adsorption & Catalysis",
      catLabelEnergy: "Energy Storage",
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

  // DOM References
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
    countSensing: document.getElementById("countSensing"),
    countRemediation: document.getElementById("countRemediation"),
    countEnergy: document.getElementById("countEnergy"),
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
    el.countSensing.textContent = `${pubs.filter((p) => p.category === "sensing").length} ${unit}`;
    el.countRemediation.textContent = `${pubs.filter((p) => p.category === "remediation").length} ${unit}`;
    el.countEnergy.textContent = `${pubs.filter((p) => p.category === "energy").length} ${unit}`;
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
    const minY = 2015;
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
      { key: "sensing", label: t.catLabelSensing, cls: "fill-sensing" },
      { key: "remediation", label: t.catLabelRemediation, cls: "fill-remediation" },
      { key: "energy", label: t.catLabelEnergy, cls: "fill-energy" },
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
        if (a.toLowerCase().startsWith("feng, zm")) {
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
    const firstLast = (p.authors[0] || "feng").split(",")[0].toLowerCase().replace(/[^a-z]/g, "");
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
      sensing: { text: t.catLabelSensing, cls: "badge-cat-sensing" },
      remediation: { text: t.catLabelRemediation, cls: "badge-cat-remediation" },
      energy: { text: t.catLabelEnergy, cls: "badge-cat-energy" },
    };

    el.pubList.innerHTML = filtered
      .map((p, idx) => {
        const catInfo = catLabels[p.category] || catLabels.remediation;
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

    // Bind item actions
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

  // Event Listeners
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

  // Init
  applyLanguage("zh");
})();
