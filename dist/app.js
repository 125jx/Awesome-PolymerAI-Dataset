'use strict';
(() => {
  const { categories, datasets } = window.POLYMER_DATA;
  const $ = (selector) => document.querySelector(selector);
  const messages = {
  "Polymer Atlas · 聚合物数据集导航": "Polymer Atlas · Polymer Dataset Directory",
  "跳至正文": "Skip to content",
  "数据集目录": "Dataset directory",
  "关于图谱": "About",
  "搜索资源": "Search resources",
  "从数据出发，": "Start with data.",
  "发现聚合物的": "Discover polymer ",
  "可能。": "possibilities.",
  "连接聚合物科学与 AI 的数据资源图谱。": "Connecting polymer science and AI through data.",
  "从结构与性质，到合成与应用，为下一个研究问题找到起点。": "From structure and properties to synthesis and applications, find a starting point for your next research question.",
  "探索数据集": "Explore datasets",
  "示意 / 聚合物链": "POLYMER CHAIN / SCHEMATIC",
  "数据资源": "Data resources",
  "研究方向": "Research areas",
  "文献年份跨度": "Publication years",
  "好的研究，从找到合适的数据开始。": "Good research begins with the right data.",
  "研究分类": "Research categories",
  "以科研问题为线索，": "Start with your research question.",
  "寻找适合你的数据资源。": "Find the data you need.",
  "全部数据集": "All datasets",
  "聚合物科学 / AI4Chem": "POLYMER SCIENCE / AI4Chem",
  "从基础性质到科研智能，探索聚合物研究的数据基础。": "Explore the data behind polymer properties and AI-assisted research.",
  "搜索数据集名称、简介或标签": "Search dataset names, descriptions, or tags",
  "排序方式": "Sort order",
  "分类内时间：由新到旧": "Newest within category",
  "时间：由新到旧": "Newest first",
  "时间：由旧到新": "Oldest first",
  "暂时没有匹配的数据集": "No matching datasets",
  "试试其他关键词，或查看全部研究分类。": "Try other keywords or browse all categories.",
  "重置搜索与分类": "Reset search and categories",
  "每一份数据，都是一次探索的起点": "Every dataset is a starting point for discovery",
  "聚合物数据资源图谱 · 基于《数据集收集与分类》整理": "Polymer data resources · Curated from the repository catalog",
  "内容与来源说明": "Content and sources",
  "为研究寻找数据，": "Find data for research.",
  "让发现有迹可循。": "Keep discovery traceable.",
  "Polymer Atlas 将仓库维护的聚合物数据集资源整理为可浏览、可检索的聚合物科学数据资源目录，共收录": "Polymer Atlas is a searchable directory of polymer data resources curated in this repository. It contains ",
  "个条目、": " entries across ",
  "个研究分类。": " research categories.",
  "条目中的日期、期刊、规模和描述均来自仓库类别文件；分类标签由描述中的关键词整理。资源目录也包含数据库、模拟平台、模型配套数据与评估框架，条目数不等于独立数据集的去重数量。": "Dates, venues, sizes, and descriptions come from the category files. The collection includes databases, simulation platforms, model-associated data, and evaluation frameworks; entry counts are not deduplicated dataset counts.",
  "同名资源、不同版本、实验与计算标签的区别保留在详情中。尚未提供的信息明确标记，外部资源以原资料中的地址为准。": "Details retain distinctions between similarly named resources, versions, and experimental or computed labels. Missing information is marked explicitly, and external links follow the curated sources.",
  "下载目录数据 JSON": "Download catalog JSON",
  "继续浏览": "Continue browsing",
  "请启用 JavaScript 以浏览数据集目录。也可以直接查看": "Enable JavaScript to browse the directory, or view the ",
  "完整数据 JSON": "complete JSON catalog",
  "Polymer Atlas 首页": "Polymer Atlas home",
  "主导航": "Main navigation",
  "搜索数据集": "Search datasets",
  "数据集分类": "Dataset categories",
  "数据集导航": "Dataset navigation",
  "搜索名称、性质或关键词…": "Search names, properties, or keywords…",
  "清空搜索": "Clear search",
  "关闭说明": "Close about dialog",
  "资源地址": "Dataset link",
  "数据集概述": "Dataset overview",
  "数据内容与规模": "Data and scope",
  "主要性质与研究任务": "Properties and tasks",
  "数据来源与构建方式": "Provenance and methods",
  "适用研究场景": "Research applications",
  "使用注意与版本说明": "Notes and versions",
  "暂未提供": "Not provided",
  "未找到数据集 · Polymer Atlas": "Dataset not found · Polymer Atlas",
  "未找到这个数据集": "Dataset not found",
  "链接可能不完整，请返回目录继续浏览。": "The link may be incomplete. Return to the directory to continue browsing.",
  "返回数据集目录": "Back to dataset directory",
  "当前位置": "Current location",
  "数据集详情": "Dataset details",
  "数据集介绍": "Dataset description",
  "查看资料原文": "View complete description",
  "内容依据所提供资料整理": "Content follows the curated sources",
  "获取数据与资料": "Access data and publications",
  "数据集地址暂未提供": "Dataset URL not available",
  "原始资料中的地址字段：": "Source address field: ",
  "外部链接来自原始资料，将在新窗口打开。": "External source links open in a new tab.",
  "这一分类回答的问题": "Research question",
  "许可证": "License",
  "本页目录": "On this page",
  "本页内容": "On this page",
  "数据集 / 仓库": "Dataset / repository",
  "论文 / 资源说明": "Paper / resource description",
  "显示全部 {count} 个数据集": "Showing all {count} entries",
  "显示该分类 {count} 个数据集": "Showing {count} entries in this category",
  "找到 {count} 个匹配结果 · 当前分类共 {scope} 个": "{count} matches · {scope} entries in this category",
  "{count} 个研究入口": "{count} research resources",
  "在新窗口打开 {name} 的资源地址": "Open the dataset link for {name} in a new tab",
  "中文翻译待补充，当前显示英文原文。": "Chinese translation pending; displaying the English source."
};
  let language = 'en';
  try { if (window.localStorage?.getItem('polymer-language') === 'zh-CN') language = 'zh-CN'; } catch {}
  function t(key, values = {}) {
    let value = language === 'zh-CN' ? key : (messages[key] || key);
    for (const [name, replacement] of Object.entries(values)) value = value.replaceAll('{' + name + '}', replacement);
    return value;
  }
  function localCategory(value) { return value ? { ...value, ...(language === 'zh-CN' ? value.i18n?.['zh-CN'] : {}) } : value; }
  function localDataset(value) { return value ? { ...value, ...(language === 'zh-CN' ? value.i18n?.['zh-CN'] : {}) } : value; }
  function applyLanguage() {
    document.documentElement?.setAttribute('lang', language);
    document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
    for (const attribute of ['placeholder', 'aria-label']) {
      document.querySelectorAll('[data-i18n-' + attribute + ']').forEach(element => {
        element.setAttribute(attribute, t(element.getAttribute('data-i18n-' + attribute)));
      });
    }
    $('#entry-count').textContent = t('{count} 个研究入口', { count: datasets.length });
    const button = $('#language-toggle');
    button.textContent = language === 'en' ? '中文' : 'English';
    button.setAttribute('aria-label', language === 'en' ? 'Switch to Chinese' : '切换为英文');
    button.setAttribute('aria-pressed', String(language === 'zh-CN'));
  }
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const normalize = value => String(value).normalize('NFKC').toLocaleLowerCase().trim();
  const icons = [
    '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="13" y="3" width="6" height="6" rx="1"/><rect x="3" y="13" width="6" height="6" rx="1"/><rect x="13" y="13" width="6" height="6" rx="1"/>',
    '<path d="M3 17V5h14v12H3Zm4-8h6m-6 4h6M7 1v4m6-4v4m8 4h-4m4 6h-4"/>',
    '<path d="m11 2 8 5v9l-8 5-8-5V7l8-5Zm0 9 8-4m-8 4L3 7m8 4v10"/>',
    '<circle cx="11" cy="11" r="8"/><path d="m4 8 7-4 7 4v7l-7 4-7-4V8Z"/>',
    '<path d="M4 13c3-10 11-10 14 0M4 9c3 10 11 10 14 0M11 2v18"/><circle cx="11" cy="11" r="2"/>',
    '<path d="m11 2 2.5 6.5L20 11l-6.5 2.5L11 20l-2.5-6.5L2 11l6.5-2.5L11 2Z"/>',
    '<path d="M8 2v6L3 17c-.8 2 0 3 2 3h12c2 0 2.8-1 2-3l-5-9V2M6 2h10M6 14h10"/>',
    '<path d="M18 3C7 2 1 9 6 15c5 6 13 0 12-12ZM5 20 16 6"/>',
    '<path d="M3 17V6m5 11V3m5 14V9m5 8V5M2 20h18"/>',
    '<rect x="3" y="4" width="16" height="15" rx="2"/><path d="m7 11 3 3 5-6"/>',
  ];
  const icon = n => `<svg class="category-icon" viewBox="0 0 22 22" aria-hidden="true">${icons[n] || icons[0]}</svg>`;
  const externalIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 3h5v5M17 3l-8 8M9 4H4v12h12v-5"/></svg>';
  const chevron = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>';
  const searchIndex = new Map(datasets.map(d => [d.id, normalize([d.name, d.notes, d.journal, d.date, ...d.tags, categories.find(c => c.id === d.category).name, d.i18n?.['zh-CN']?.notes, categories.find(c => c.id === d.category).i18n?.['zh-CN']?.name, JSON.stringify(d.detail || {})].join(' '))]));
  let state = { category: 0, query: '', sort: 'source' };
  let homeScroll = 0;
  let cameFromHome = false;
  let currentDetail = null;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function homeHash() {
    const params = new URLSearchParams();
    if (state.category) params.set('category', state.category);
    if (state.query) params.set('q', state.query);
    if (state.sort !== 'source') params.set('sort', state.sort);
    const query = params.toString();
    return '#/' + (query ? '?' + query : '');
  }
  function rememberHome() {
    homeScroll = window.scrollY;
    history.replaceState({ catalogScroll: homeScroll }, '', location.href);
    cameFromHome = true;
  }
  function saveFilters() {
    history.replaceState({ catalogScroll: window.scrollY }, '', homeHash());
    $('#directory-link').href = homeHash();
  }
  function tagsHTML(tags) {
    return tags.map(tag => `<span class="tag">${esc(tag)}</span>`).join('');
  }
  function renderCategories() {
    const entries = [{ id: 0, name: t('全部数据集') }, ...categories.map(localCategory)];
    $('#category-nav').innerHTML = entries.map((c, i) => {
      const count = c.id ? datasets.filter(d => d.category === c.id).length : datasets.length;
      return `<button class="category-button${state.category === c.id ? ' active' : ''}" type="button" data-category="${c.id}" aria-pressed="${state.category === c.id}">${icon(i)}<span class="category-name">${esc(c.name)}</span><span class="category-count">${count}</span></button>`;
    }).join('');
  }
  function renderResults() {
    const category = localCategory(categories.find(c => c.id === state.category));
    const terms = normalize(state.query).split(/\s+/).filter(Boolean);
    const result = datasets.map(localDataset).filter(d => (!state.category || d.category === state.category) && terms.every(term => searchIndex.get(d.id).includes(term)));
    if (state.sort !== 'source') result.sort((a, b) => (state.sort === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)) || a.sourceOrder - b.sourceOrder);
    $('#catalog-title').innerHTML = `${esc(category?.name || t('全部数据集'))}<span id="title-count">${result.length}</span>`;
    $('#catalog-kicker').textContent = category?.english.toUpperCase() || 'THE COLLECTION';
    $('#category-question').textContent = category?.question || t('从基础性质到科研智能，探索聚合物研究的数据基础。');
    const scopeCount = state.category ? datasets.filter(d => d.category === state.category).length : datasets.length;
    $('#results-count').textContent = terms.length ? t('找到 {count} 个匹配结果 · 当前分类共 {scope} 个', { count: result.length, scope: scopeCount }) : t(state.category ? '显示该分类 {count} 个数据集' : '显示全部 {count} 个数据集', { count: result.length });
    $('#clear-search').hidden = !state.query;
    $('#empty-state').hidden = result.length !== 0;
    $('#list-end').hidden = result.length === 0;
    $('#dataset-list').innerHTML = result.map(d => `<article class="dataset-row">
      <div class="row-main"><h3 class="row-heading"><a href="#/dataset/${esc(d.id)}" data-detail="${esc(d.id)}">${esc(d.name)}</a></h3><p class="row-summary">${esc(d.notes)}</p>${d.translationPending ? `<p class="translation-pending">${esc(t('中文翻译待补充，当前显示英文原文。'))}</p>` : ''}<div class="row-tags">${tagsHTML(d.tags.slice(0, 3))}</div></div>
      <div class="row-meta"><time datetime="${d.date.replace('.', '-')}">${esc(d.date)}</time><span class="journal">${esc(d.journal)}</span>${d.resources.length ? `<a class="row-source" href="${esc(d.resources[0].url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('在新窗口打开 {name} 的资源地址', { name: d.name }))}">${esc(t('资源地址'))} ${externalIcon}</a>` : ''}</div>
      <span class="detail-indicator" aria-hidden="true">${chevron}</span>
    </article>`).join('');
  }

  const ui = (zh, en) => language === 'zh-CN' ? zh : en;
  function resourceHTML(resource) {
    const url = new URL(resource.url);
    return `<a class="resource-link" href="${esc(resource.url)}" target="_blank" rel="noopener noreferrer">${externalIcon}<span>${esc(t(resource.label === 'Dataset / repository' ? '数据集 / 仓库' : resource.label === 'Paper / resource description' ? '论文 / 资源说明' : resource.label))}<small>${esc(url.hostname.replace(/^www\./, ''))}</small></span></a>`;
  }
  function renderDetail(id) {
    const d = localDataset(datasets.find(x => x.id === id));
    currentDetail = id;
    $('#home-view').hidden = true;
    $('#detail-view').hidden = false;
    $('#directory-link').href = homeHash();
    if (!d) {
      document.title = t('未找到数据集 · Polymer Atlas');
      $('#detail-view').innerHTML = `<div class="detail-not-found page-width"><h1>${esc(t('未找到这个数据集'))}</h1><p>${esc(t('链接可能不完整，请返回目录继续浏览。'))}</p><a class="solid-button" href="${homeHash()}">${esc(t('返回数据集目录'))}</a></div>`;
      return;
    }
    const c = localCategory(categories.find(x => x.id === d.category));
    const profile = d.detail?.[language];
    const info = profile?.dataset || {};
    const text = (zh, en) => esc(ui(zh, en));
    const list = values => `<ul class="detail-list">${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`;
    const paperParts = [
      ['background', ui('研究背景', 'Background'), 'BACKGROUND'],
      ['problem', ui('核心问题', 'Research question'), 'QUESTION'],
      ['method', ui('研究方法', 'Method'), 'METHOD'],
      ['experiments', ui('实验与发现', 'Experiments & findings'), 'EVALUATION'],
    ];
    const availableParts = paperParts.filter(([key]) => profile?.paper?.[key]);
    const missingParts = paperParts.filter(([key]) => !profile?.paper?.[key]);
    const clauses = d.notes.split(/[；;]\s*/).map(value => value.trim()).filter(Boolean);
    const scope = info.scale || (clauses.length > 1 ? clauses[0] : d.notes);
    const tasks = info.tasks || (clauses.length > 1 ? clauses.slice(1) : []);
    const metrics = profile?.metrics || [{ value: scope, label: ui('目录记录的规模与范围', 'Scope reported in the catalog') }, { value: d.date, label: ui('文献 / 资源日期', 'Publication / resource date') }];
    const facts = [
      [ui('数据量与统计口径', 'Size & counting unit'), scope],
      [ui('样本单位', 'Sample unit'), info.unit],
      [ui('结构与输入表示', 'Representation'), info.representation],
      [ui('文件与配套资源', 'Files & artifacts'), info.format],
      [ui('标签类型', 'Label sources'), info.labels],
      [ui('数据来源与构建', 'Data provenance'), info.provenance],
    ].filter(([, value]) => value);
    const sections = [
      ['paper', ui('文章介绍', 'The paper')], ['dataset', ui('数据集介绍', 'The dataset')],
      ...(tasks.length ? [['tasks', ui('主要研究任务', 'Research tasks')]] : []),
      ...(info.applications?.length ? [['applications', ui('适用研究场景', 'Research applications')]] : []),
      ['access', ui('访问与使用', 'Access & use')],
      ...(profile?.sources?.length ? [['sources', ui('参考来源', 'Sources')]] : []),
    ];
    document.title = `${d.name} · Polymer Atlas`;
    $('#detail-view').innerHTML = `<div class="detail-page page-width">
      <nav class="breadcrumb" aria-label="${esc(t('当前位置'))}"><a href="${homeHash()}" data-back>${esc(t('数据集目录'))}</a><span class="separator">/</span><a href="#/?category=${c.id}">${esc(c.name)}</a><span class="separator">/</span><span>${esc(d.name)}</span></nav>
      <header class="detail-top">
        <p class="detail-eyebrow">${esc(c.english.toUpperCase())}<span>·</span>${esc(c.name)}</p>
        <h1 tabindex="-1" id="detail-heading">${esc(d.name)}</h1>
        <p class="detail-lead">${esc(profile?.summary || c.question)}</p>
        <div class="detail-subtitle"><time datetime="${d.date.replace('.', '-')}">${esc(d.date)}</time><span>${esc(d.journal)}</span><span class="detail-edition">${text(profile ? '专题解读' : '目录简版', profile ? 'Research brief' : 'Catalog brief')}</span></div>
        <div class="detail-metrics${profile ? '' : ' catalog-metrics'}" style="--metric-columns:${Math.min(metrics.length, 3)}">${metrics.map(metric => `<div class="detail-metric${!profile || String(metric.value).length > 24 ? ' compact' : ''}"><strong>${esc(metric.value)}</strong><span>${esc(metric.label)}</span></div>`).join('')}</div>
        ${profile?.evidence ? `<p class="detail-evidence">${esc(profile.evidence)}</p>` : ''}
        ${d.translationPending ? `<p class="translation-pending">${esc(t('中文翻译待补充，当前显示英文原文。'))}</p>` : ''}
      </header>
      <nav class="detail-jump" aria-label="${esc(t('本页目录'))}">${sections.map(([key, title]) => `<button type="button" data-scroll="section-${key}">${esc(title)}</button>`).join('')}</nav>
      <div class="detail-layout"><article class="detail-article" aria-label="${esc(t('数据集介绍'))}">
        <section class="detail-section paper-section" id="section-paper">
          <div class="section-heading"><div><p class="section-kicker">THE PAPER</p><h2>${text('文章介绍', 'The paper')}</h2></div><span>${text('背景 · 问题 · 方法 · 实验', 'Context · Question · Method · Evaluation')}</span></div>
          ${availableParts.length ? `<div class="paper-grid">${availableParts.map(([key, title, kicker]) => `<section class="paper-card"><p class="section-kicker">${kicker}</p><h3>${esc(title)}</h3><p>${esc(profile.paper[key])}</p></section>`).join('')}</div>` : ''}
          ${missingParts.length ? `<div class="detail-pending"><h3>${text('论文解读待补充', 'Paper brief pending')}</h3><p>${text('当前目录仅含资源摘要，尚未核实以下论文内容：', 'The catalog contains a resource summary; these paper details have not yet been verified: ')}${esc(missingParts.map(([, title]) => title).join(' / '))}${text('。', '.')}</p>${d.publications.map(resourceHTML).join('')}</div>` : ''}
          ${profile?.workflow?.length ? `<div class="method-flow" aria-label="${text('研究流程', 'Research workflow')}">${profile.workflow.map(step => `<span>${esc(step)}</span>`).join('')}</div>` : ''}
        </section>
        <section class="detail-section" id="section-dataset">
          <div class="section-heading"><div><p class="section-kicker">THE DATASET</p><h2>${text('数据集介绍', 'The dataset')}</h2></div></div>
          <dl class="dataset-facts">${facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
          ${info.properties?.length ? `<div class="property-tags">${info.properties.map(value => `<span>${esc(value)}</span>`).join('')}</div>` : ''}
          ${info.fields?.length ? `<div class="data-dictionary"><h3>${text('数据内容速览', 'Data contents at a glance')}</h3>${info.fieldType === 'conceptual' ? `<p class="detail-annotation">${text('下表概括资源包含的研究信息，不等同于原始文件的逐字列名；实际读取请以数据字典为准。', 'These are conceptual information groups, not literal column names. Use the source data dictionary when loading files.')}</p>` : ''}<div class="dictionary-scroll"><table><thead><tr><th scope="col">${info.fieldType === 'conceptual' ? text('信息类别', 'Information group') : text('字段 / 标识', 'Field / identifier')}</th><th scope="col">${text('含义', 'Meaning')}</th></tr></thead><tbody>${info.fields.map(field => `<tr><th scope="row">${esc(field.name)}</th><td>${esc(field.description)}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
          ${!profile ? `<p class="detail-annotation">${text('以上为目录原文摘要；未补写未经来源核实的样本单位、文件格式与字段。', 'Scope is excerpted from the catalog. Sample units, file formats and fields await source verification.')}</p>` : ''}
        </section>
        ${tasks.length ? `<section class="detail-section" id="section-tasks"><p class="section-kicker">RESEARCH TASKS</p><h2>${text('主要研究任务', 'Research tasks')}</h2>${list(tasks)}</section>` : ''}
        ${info.applications?.length ? `<section class="detail-section" id="section-applications"><p class="section-kicker">PUT THE DATA TO WORK</p><h2>${text('适用研究场景', 'Research applications')}</h2><p class="detail-annotation">${text('以下为基于数据内容的使用建议，不代表原论文已逐项验证。', 'These are suggested uses inferred from the data, not claims that every application was validated in the paper.')}</p><div class="application-grid">${info.applications.map(value => `<div>${esc(value)}</div>`).join('')}</div></section>` : ''}
        ${!profile ? `<p class="detail-annotation">${text('适用场景与使用限制将在查阅论文及数据说明后补充。', 'Applications and limitations will be added after reviewing the paper and data documentation.')}</p>` : ''}
        <section class="detail-section access-section" id="section-access"><p class="section-kicker">ACCESS & USE</p><h2>${text('访问与使用', 'Access & use')}</h2>
          <p class="access-state">${esc(info.access || ui('访问条件尚未核验', 'Access conditions not yet verified'))}</p>
          ${info.accessDescription ? `<p>${esc(info.accessDescription)}</p>` : ''}
          <div class="inline-resources">${d.resources.map(resourceHTML).join('') || `<p>${esc(d.resourceNote || t('数据集地址暂未提供'))}</p>`}</div>
          <p class="license-note"><strong>${esc(t('许可证'))}</strong> ${esc(info.license || ui('目录未记录授权条款，请以数据发布方说明为准。', 'License terms are not recorded in the catalog; consult the data publisher.'))}</p>
          ${info.limitations?.length ? `<div class="usage-notes"><h3>${text('使用前需要了解', 'Before using the data')}</h3>${list(info.limitations)}</div>` : ''}
        </section>
        ${profile?.sources?.length ? `<section class="detail-section" id="section-sources"><p class="section-kicker">SOURCES</p><h2>${text('参考来源', 'Sources')}</h2><div class="source-list">${profile.sources.map(resourceHTML).join('')}</div><p class="detail-annotation">${text('文章内容依据论文与作者文档整理；场景建议与数据使用注意供选型参考。', 'The brief follows the paper and author documentation; applications and usage notes support dataset selection.')}${profile.reviewedAt ? ` ${text('内容整理日期：', 'Content review date: ')}${esc(profile.reviewedAt)}` : ''}</p></section>` : ''}
        <details class="original-notes"><summary>${esc(t('查看资料原文'))}</summary><p>${esc(d.notes)}</p></details>
        <div class="detail-bottom"><a class="detail-back" href="${homeHash()}" data-back>${esc(t('返回数据集目录'))}</a><span>${esc(t('内容依据所提供资料整理'))}</span></div>
      </article><aside class="detail-aside"><div class="detail-aside-inner">
        <div class="resource-box"><p class="eyebrow">EXPLORE THE RESOURCE</p><h2>${esc(t('获取数据与资料'))}</h2><button class="detail-access-button" type="button" data-scroll="section-access">${text('查看数据与访问说明', 'Data & access information')}</button>${[...d.resources, ...d.publications].map(resourceHTML).join('')}<p class="resource-footnote">${esc(t('外部链接来自原始资料，将在新窗口打开。'))}</p></div>
        <dl class="detail-meta"><dt>${esc(t('研究分类'))}</dt><dd>${esc(c.name)}</dd><dt>${esc(t('这一分类回答的问题'))}</dt><dd>${esc(c.question)}</dd></dl>
        <nav class="contents-nav" aria-label="${esc(t('本页目录'))}"><p>${esc(t('本页内容'))}</p>${sections.map(([key, title]) => `<button type="button" data-scroll="section-${key}">${esc(title)}</button>`).join('')}</nav>
      </div></aside></div></div>`;
    $('#detail-heading').focus({ preventScroll: true });
  }
  function route() {
    const hash = location.hash.slice(1) || '/';
    const [path, query = ''] = hash.split('?');
    if (path.startsWith('/dataset/')) {
      renderDetail(path.slice('/dataset/'.length));
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      const returning = Boolean(currentDetail);
      currentDetail = null;
      const params = new URLSearchParams(query);
      const requestedCategory = Number(params.get('category') || 0);
      state = {
        category: categories.some(c => c.id === requestedCategory) ? requestedCategory : 0,
        query: params.get('q') || '',
        sort: ['newest', 'oldest'].includes(params.get('sort')) ? params.get('sort') : 'source',
      };
      $('#home-view').hidden = false;
      $('#detail-view').hidden = true;
      $('#detail-view').innerHTML = '';
      $('#dataset-search').value = state.query;
      $('#sort-order').value = state.sort;
      $('#directory-link').href = homeHash();
      document.title = t('Polymer Atlas · 聚合物数据集导航');
      renderCategories();
      renderResults();
      requestAnimationFrame(() => window.scrollTo({ top: returning ? (history.state?.catalogScroll ?? homeScroll) : 0, behavior: 'instant' }));
    }
  }
  $('#category-nav').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = Number(button.dataset.category);
    // Preserve the button node for keyboard users while changing its selected state.
    document.querySelectorAll('[data-category]').forEach(b => {
      const selected = Number(b.dataset.category) === state.category;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-pressed', String(selected));
    });
    renderResults();
    saveFilters();
  });
  $('#dataset-search').addEventListener('input', event => {
    state.query = event.target.value;
    renderResults();
    saveFilters();
  });
  $('#sort-order').addEventListener('change', event => {
    state.sort = event.target.value;
    renderResults();
    saveFilters();
  });
  $('#clear-search').addEventListener('click', () => {
    state.query = '';
    $('#dataset-search').value = '';
    renderResults();
    saveFilters();
    $('#dataset-search').focus();
  });
  $('#reset-filters').addEventListener('click', () => {
    state.category = 0;
    state.query = '';
    $('#dataset-search').value = '';
    renderCategories();
    renderResults();
    saveFilters();
    $('#dataset-search').focus();
  });
  document.addEventListener('click', event => {
    if (event.target.closest('.skip-link')) {
      event.preventDefault();
      $('#main').setAttribute('tabindex', '-1');
      $('#main').focus({ preventScroll: true });
      $('#main').scrollIntoView();
      return;
    }
    const target = event.target.closest('[data-detail], [data-back], [data-scroll], .hero-link');
    if (!target) return;
    if (target.matches('[data-detail]')) {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) rememberHome();
    } else if (target.matches('[data-back]')) {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0 && cameFromHome) {
        event.preventDefault();
        cameFromHome = false;
        history.back();
      }
    } else if (target.matches('[data-scroll]')) {
      document.getElementById(target.dataset.scroll)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else {
      event.preventDefault();
      $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  });
  const dialog = $('#about-dialog');
  ['#about-button', '#footer-about'].forEach(id => $(id).addEventListener('click', () => dialog.showModal()));
  ['#close-about', '#close-about-bottom'].forEach(id => $(id).addEventListener('click', () => dialog.close()));
  $('#download-data').addEventListener('click', event => {
    event.preventDefault();
    const url = URL.createObjectURL(new Blob([JSON.stringify(window.POLYMER_DATA, null, 2)], { type: 'application/json;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'polymer-atlas-datasets.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  function focusSearch() {
    if (currentDetail) {
      location.hash = homeHash();
      setTimeout(() => { $('#dataset-search').focus(); $('#catalog').scrollIntoView(); }, 50);
    } else {
      $('#dataset-search').focus({ preventScroll: true });
      $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }
  $('#search-shortcut').addEventListener('click', focusSearch);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !dialog.open && !event.target.matches('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      focusSearch();
    }
  });
  $('#language-toggle').addEventListener('click', () => {
    const scroll = window.scrollY;
    language = language === 'en' ? 'zh-CN' : 'en';
    try { window.localStorage?.setItem('polymer-language', language); } catch {}
    applyLanguage();
    renderCategories();
    renderResults();
    if (currentDetail) renderDetail(currentDetail);
    else document.title = t('Polymer Atlas · 聚合物数据集导航');
    $('#language-toggle').focus({ preventScroll: true });
    window.scrollTo({ top: scroll, behavior: 'instant' });
  });
  window.addEventListener('hashchange', route);
  applyLanguage();
  route();
})();
