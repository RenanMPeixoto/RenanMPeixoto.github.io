(function () {
  // Capture original PT content directly from the DOM so PT always stays in sync with HTML
  const textEls = document.querySelectorAll('[data-i18n]');
  const htmlEls = document.querySelectorAll('[data-i18n-html]');
  const langButtons = document.querySelectorAll('[data-set-lang]');
  const STORAGE_KEY = 'renan-portfolio-lang';

  const ptDict = {
    page_title: document.title,
  };
  textEls.forEach((el) => {
    ptDict[el.dataset.i18n] = el.textContent;
  });
  htmlEls.forEach((el) => {
    ptDict[el.dataset.i18nHtml] = el.innerHTML;
  });

  const enDict = {
    page_title: 'Renan Muniz Peixoto — Data, BI & Business Analytics Portfolio',
    brand_role: 'Data • BI • Business — Rio de Janeiro, Brazil',
    nav_projects: 'Projects',
    nav_stack: 'Stack',
    nav_experience: 'Experience',
    nav_contact: 'Contact',

    hero_eyebrow: 'Data Analyst • BI Analyst • Business Analyst',
    hero_title: 'Turning operational data into clear business decisions',
    hero_lead:
      'Over <strong>8 years of experience</strong> in Operations, CX, and performance metrics (KPI, NPS, CSAT, SLA) at companies such as <strong>Stone Pagamentos</strong> and <strong>Sebrae</strong> — combining business acumen and storytelling with <strong>Power BI, SQL (BigQuery), and Python</strong>.',
    hero_cta: 'Explore featured projects',

    impact_title: 'Proven impact in operations & business',
    impact_1:
      '<strong>Order picking time</strong> (40 → 10 min) through inventory restructuring and logistics controls at Wine It.',
    impact_2:
      '<strong>Contributed to reducing multichannel ticket volume</strong> via end-to-end bottleneck diagnostics in CX Ops at Stone.',
    impact_3:
      '<strong>Micro-entrepreneur (MEI) enrollment</strong> in training programs at Sebrae through funnel and data redesign.',

    projects_eyebrow: 'Selected Portfolio',
    projects_title: 'Data, BI & Business Projects',
    projects_subtitle:
      'End-to-end case studies: business problem, data quality, dimensional modeling, visualization, and actionable recommendations.',

    case1_status: 'CASE #1 • PUBLISHED',
    case1_meta: 'BigQuery • Python • Rio Public Data',
    case1_title: 'Tree Pruning in Rio: Did Faster Response Times Mean Fewer Fallen Trees?',
    case1_summary:
      'Investigation using real 1746 municipal service data (Data.Rio via BigQuery) on preventive tree pruning and the July 2026 windstorm. Applying strict data quality controls against survivorship bias, the study <strong>found no evidence that</strong> faster SLA and lower backlog alone reduced fallen trees — while explicitly noting the limitation of absolute counts without normalization by area, tree density, or local wind intensity.',
    case1_kpi1_num: '237 days',
    case1_kpi1_label: 'Median SLA in Zona Sul (AP 2) — worst bottleneck',
    case1_kpi2_label: 'Median vs Mean (skewed by outliers up to 743d)',
    case1_kpi3_label: 'Fallen trees in Zona Oeste despite a 6-day SLA',
    tag_quality: 'Data Quality',
    tag_hypothesis: 'Hypothesis Testing',
    tag_storytelling: 'Data Storytelling',
    case1_btn_summary: 'Read executive summary & charts',
    case1_btn_code: 'View code on GitHub ↗',

    chart_title: 'Visual Evidence — SLA Bottleneck in Zona Sul (AP 2)',
    chart_caption: 'Source: Data.Rio (1746) via BigQuery • Chart built in Python',
    chart_click_hint: 'Click to open the executive summary and both full study charts ↗',
    chart_insight:
      '<strong>Recommended Actions:</strong> prioritize pruning by tree criticality (rather than raw SLA speed), integrate weather alerts along high-wind corridors, and coordinate a joint committee (Comlurb, Civil Defense, CET-Rio, and Light) to bring Zona Sul SLA below 60 days.',

    case2_status: 'CASE #2 • IN PROGRESS',
    case2_title: 'Brazilian E-Commerce & Operations (Olist): Delivery Delays, Freight, NPS & Repeat Purchases',
    case2_desc:
      'End-to-end BI project with ~100k real Brazilian e-commerce orders connecting logistics efficiency and freight costs to customer satisfaction (NPS/star ratings), true repeat purchases, and revenue impact. Data quality audit and Star Schema SQL layer completed; Power BI dashboard in progress.',
    case2_d1: 'Data quality audit and Star Schema dimensional modeling in local SQL (DuckDB)',
    case2_d2: 'DAX measures (delay rate, star rating drop by delay tier, average ticket, and true repeat rate)',
    case2_d3: 'Executive Power BI dashboard connecting operations, CX satisfaction, and revenue',
    case2_btn_code: 'View SQL pipeline on GitHub ↗',

    skills_eyebrow: 'Stack & Specialties',
    skills_title: 'Tools & Analytical Mindset',
    skill_g1_title: 'Data & Analytics Engineering',
    skill_g1_1:
      '<strong>SQL:</strong> BigQuery, DuckDB, and relational databases (CTEs, Window Functions, joins, and data quality)',
    skill_g1_2:
      '<strong>Python:</strong> Pandas, NumPy, Matplotlib, Seaborn, Regex, and API/JSON integration',
    skill_g1_3:
      '<strong>Spreadsheets:</strong> Advanced Excel (Forecast, Solver, Pivot Tables) and Google Sheets',
    skill_g2_title: 'BI & Executive Storytelling',
    skill_g2_1:
      '<strong>Power BI:</strong> Power Query (M), Dimensional Modeling (Star Schema), DAX, and Power BI Service',
    skill_g2_2:
      '<strong>Executive Dashboards:</strong> Decision-driven UX for leadership and business teams',
    skill_g2_3:
      '<strong>Communication:</strong> Prior experience as editor and journalist applied to clear presentations for technical and executive audiences',
    skill_g3_title: 'Business, Statistics & Operations',
    skill_g3_1:
      '<strong>Applied Statistics:</strong> Hypothesis formulation and testing, correlation vs. causation, root-cause analysis',
    skill_g3_2:
      '<strong>Metrics:</strong> KPI, NPS, CSAT, SLA, profitability, costs, and logistics efficiency',
    skill_g3_3: '<strong>Ecosystem:</strong> Salesforce CRM, Git/GitHub, and data quality governance',

    exp_eyebrow: 'Experience & Education',
    exp_title: 'Professional Background',
    exp_subtitle:
      'Hands-on experience in operations, customer experience, commercial relationships, and editorial leadership — understanding business pain points before opening SQL or Power BI.',

    exp1_period: 'May 2025 – Jul 2026',
    exp1_role: 'Administrative Analyst',
    exp1_b1:
      '<strong>-75% in order picking time</strong> (40 → 10 min) by restructuring physical inventory and logistics controls in Excel and Google Sheets.',
    exp1_b2:
      'Consolidated logistics, back-office, and delivery data into recurring management reports supporting purchasing decisions.',
    exp1_b3:
      'Documented workflows and business rules, increasing operational traceability.',

    exp2_period: 'Oct 2024 – Feb 2025',
    exp2_role: 'Investment Advisor',
    exp2_b1:
      'Managed commercial pipeline and client history in <strong>Salesforce CRM</strong> to support sales planning.',
    exp2_b2:
      'Delivered data-driven advisory services mapping risk profiles, portfolios, and financial goals.',

    exp3_period: 'Jul 2019 – May 2024',
    exp3_role: 'Relationship Analyst (CX Ops)',
    exp3_b1:
      'Extracted and processed <strong>Salesforce CRM</strong> datasets to build <strong>KPI, NPS, CSAT, and SLA</strong> dashboards.',
    exp3_b2:
      'Conducted end-to-end multichannel ticket analyses that contributed to a <strong>25% reduction in support volume</strong>.',
    exp3_b3:
      'Acted as internal consultant for franchisees, translating operational metrics into prioritized action plans for leadership.',

    exp4_period: 'Apr 2017 – Apr 2019',
    exp4_role: 'Relationship Analyst',
    exp4_b1:
      'Designed relationship and outreach workflows, driving <strong>+18% growth in MEI entrepreneur enrollment</strong> in training programs.',
    exp4_b2:
      'Standardized and maintained data quality across customer contact and lead databases.',

    exp5_period: 'Apr 2011 – Mar 2015',
    exp5_role: 'Reporter & Editor',
    exp5_b1:
      'Progressed from intern and reporter to <strong>Editor of DOC Magazine</strong>, leading editorial planning, reporters, and production workflows covering healthcare markets, management, and medical careers.',
    exp5_b2:
      'Coordinated books and custom publications for the pharmaceutical industry (<em>Universo Farmácia</em>, <em>Carreira Médica Medley</em>, and <em>Sou Atendimento</em>), translating technical subjects into clear communication.',

    edu1_title: 'Specialization in Data Analytics (Análise de Dados Impressionadora)',
    edu1_meta: 'Hashtag Treinamentos (210h+ • Excel, Power BI, SQL, Python) • Dec 2026',
    edu2_title: 'Data Analyst Program',
    edu2_meta: 'Tera • Completed Mar 2026',
    edu3_title: 'B.A. in Social Communication — Journalism',
    edu3_meta: 'FACHA • Graduated 2012',

    contact_title: 'Let’s talk about data and business?',
    contact_desc:
      'Available for <strong>Data Analyst, BI Analyst, and Business Analyst</strong> roles (remote or hybrid in Rio de Janeiro, Brazil).',
    footer_host: 'Portfolio hosted on GitHub Pages',

    modal_tag: 'CASE #1 • EXECUTIVE SUMMARY',
    modal_title: 'Tree Pruning in Rio: Did Faster Response Times Mean Fewer Fallen Trees?',
    modal_s1_title: '1. Business Problem',
    modal_s1_body:
      'Investigate 1746 municipal tree-pruning tickets (City of Rio de Janeiro) to map pre-summer regional SLA disparities and evaluate a practical management question: <strong>did regions with faster response times and lower preventive backlogs record fewer fallen trees during the July 29, 2026 extreme windstorm?</strong>',
    modal_s2_title: '2. Data Quality & Methodology',
    modal_s2_1:
      '<strong>BigQuery SQL Extraction:</strong> joined <code>adm_central_atendimento_1746.chamado</code> with <code>dados_mestres.bairro</code> (Data.Rio).',
    modal_s2_2:
      '<strong>Survivorship bias prevention:</strong> created boolean flag <code>resolvido</code> to separate pending backlog from closed tickets.',
    modal_s2_3:
      '<strong>Territorial cleaning:</strong> documented removal of 31 records (&lt;0.8%) without geolocation and fixed mapping for Grande Tijuca and Grandes Complexos, recovering <strong>377 tickets for AP 3</strong>.',
    modal_s2_4:
      '<strong>Robust statistics:</strong> adopted the <strong>median (21 days)</strong> instead of the arithmetic mean (101 days), heavily skewed by outliers up to 743 days.',
    modal_s3_title: '3. Key Findings & Limitations',
    modal_s3_1:
      '<strong>Critical bottleneck in Zona Sul (AP 2):</strong> worst citywide median SLA (<strong>237 days</strong>), vs. 22 days in Zona Norte (1,918 tickets) and 6 days in Zona Oeste.',
    modal_s3_2:
      '<strong>No evidence of protection from SLA speed alone:</strong> the study found no evidence that faster SLA (6 days) and lower backlog prevented falls — Zona Oeste (AP 5) recorded the highest absolute volume of incidents (<strong>&gt;340 fallen trees</strong>).',
    modal_s3_3:
      '<strong>Methodological limitation:</strong> comparisons rely on absolute counts; factors such as larger territorial area, tree canopy density, and localized wind gust intensity in Zona Oeste were not available for normalization in the public dataset.',
    modal_charts_title: '4. Visual Evidence (Study Charts)',
    modal_fig1_cap: 'Figure 1 — Median preventive pruning SLA disparity across Planning Areas (AP).',
    modal_fig2_cap: 'Figure 2 — Pre-event preventive backlog vs. absolute fallen tree counts during the July 2026 storm.',
    modal_s4_title: '5. Actionable Recommendations',
    modal_s4_1:
      'Replace raw operational speed (SLA) targets with a <strong>Tree Canopy Criticality Index</strong>.',
    modal_s4_2:
      'Integrate BigQuery ticket data with weather alerts for preventive dispatch along high-wind corridors.',
    modal_s4_3:
      'Enforce a 30-day backlog cap on arterial roads during autumn/winter.',
    modal_s4_4:
      'Establish a joint routine across Comlurb, Civil Defense, CET-Rio, and Light targeting <60-day SLA in Zona Sul.',
    modal_cta: 'Open full repository on GitHub ↗',
  };

  function applyLang(lang) {
    const dict = lang === 'en' ? enDict : ptDict;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = dict.page_title;

    textEls.forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    htmlEls.forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  let savedLang = 'pt';
  try {
    savedLang = localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
  } catch (_) {
    savedLang = 'pt';
  }
  applyLang(savedLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  // Case Study Modal controls
  const modal = document.getElementById('case-modal-resiliencia');
  const openBtns = document.querySelectorAll('[data-open-case="resiliencia"]');
  const closeBtn = document.getElementById('modal-close-btn');

  function openModal(e) {
    if (e && e.target.closest('a')) e.preventDefault();
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openBtns.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();
