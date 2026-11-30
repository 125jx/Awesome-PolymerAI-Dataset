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
  const searchIndex = new Map(datasets.map(d => [d.id, normalize([d.name, d.notes, d.journal, d.date, ...d.tags, categories.find(c => c.id === d.category).name, d.i18n?.['zh-CN']?.notes, categories.find(c => c.id === d.category).i18n?.['zh-CN']?.name].join(' '))]));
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

  function excerptSections(d) {
    const sentences = d.notes.split(/(?<=[。；])|(?<=[.!?;])\s+(?=[A-Z])/).map(x => x.trim()).filter(Boolean);
    const cautions = sentences.filter(s => /应区分|不能|不宜|不是|不将|应标|应核对|需核对|版本|重合|隐藏测试|不同资源|受.*影响|混合材料|标签来源|version|overlap|must not|should not|hidden test|mixed.material/i.test(s));
    const regular = sentences.filter(s => !cautions.includes(s));
    const opening = regular[0] || sentences[0] || t('暂未提供');
    const intro = opening.split('，')[0];
    const overview = intro.length >= 20 && /面向|是一个|数据库|数据集|平台|建立了/.test(intro) ? intro.replace(/[。；]$/, '') + '。' : opening;
    const clauses = regular.flatMap(s => s.split(/(?<=[，])/)).map(s => s.trim()).filter(Boolean);
    const tidy = s => s.replace(/[，；。]$/, '');
    const uniqueLines = values => [...new Set(values.map(tidy))].join('\n');
    const content = clauses.filter(s => /(?:\d|万|亿).*(?:种|条|组|项|张|篇|类|个|数据点|记录|结构|record|polymer|structure|spectr|material|image|propert)/i.test(s));
    const methods = clauses.filter(s => /基于|通过|采用|整合|利用|从.*文献|人工整理|人工核验|筛选.*文献|以.*为基础|由.*整理|based on|generated|curated|collected|integrates|simulation|DFT/i.test(s));
    const tasks = clauses.filter(s => /涵盖|包括|提供.*(?:性质|标签|结构|构象|光谱|信息)|额外记录|记录.*(?:结构|比例|条件)|优化目标|评估任务|下游任务|核心数据|计算\d*项性质|propert|prediction|task|label|spectr|benchmark/i.test(s));
    const applications = [];
    for (const s of regular) {
      const found = s.match(/(?:可用于|可研究|用于|支持|supports|applications include|can be used)[^。；]+[。；]?/gi);
      if (found) applications.push(...found);
    }
    // These are direct excerpts, not additional scientific claims.
    return [
      { id: 'overview', title: t('数据集概述'), kicker: 'OVERVIEW', content: overview },
      { id: 'content', title: t('数据内容与规模'), kicker: 'DATA & SCOPE', content: uniqueLines(content) || t('暂未提供') },
      { id: 'tasks', title: t('主要性质与研究任务'), kicker: 'PROPERTIES & TASKS', content: uniqueLines(tasks) || t('暂未提供') },
      { id: 'methods', title: t('数据来源与构建方式'), kicker: 'PROVENANCE & METHODS', content: uniqueLines(methods) || t('暂未提供') },
      { id: 'applications', title: t('适用研究场景'), kicker: 'RESEARCH APPLICATIONS', content: [...new Set(applications)].join('') || t('暂未提供') },
      { id: 'cautions', title: t('使用注意与版本说明'), kicker: 'NOTES & VERSIONS', content: cautions.join('') || t('暂未提供'), caution: cautions.length > 0 },
    ];
  }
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
      $('#detail-view').innerHTML = `<div class="detail-not-found page-width"><h1>${esc(t("未找到这个数据集"))}</h1><p>${esc(t("链接可能不完整，请返回目录继续浏览。"))}</p><a class="solid-button" href="${homeHash()}">${esc(t("返回数据集目录"))}</a></div>`;
      return;
    }
    const c = localCategory(categories.find(x => x.id === d.category));
    const sections = excerptSections(d);
    document.title = `${d.name} · Polymer Atlas`;
    $('#detail-view').innerHTML = `<div class="detail-page page-width">
      <nav class="breadcrumb" aria-label="${esc(t('当前位置'))}"><a href="${homeHash()}" data-back>${esc(t("数据集目录"))}</a><span class="separator">/</span><a href="#/?category=${c.id}">${esc(c.name)}</a><span class="separator">/</span><span>${esc(t("数据集详情"))}</span></nav>
      <header class="detail-top"><p class="detail-eyebrow">${esc(c.english.toUpperCase())} <span>·</span> ${esc(c.name)}</p><h1 tabindex="-1" id="detail-heading">${esc(d.name)}</h1><div class="detail-subtitle"><time datetime="${d.date.replace('.', '-')}">${esc(d.date)}</time><span>${esc(d.journal)}</span></div><div class="row-tags">${tagsHTML(d.tags)}</div>${d.translationPending ? `<p class="translation-pending">${esc(t('中文翻译待补充，当前显示英文原文。'))}</p>` : ''}</header>
      <div class="detail-layout"><article class="detail-article" aria-label="${esc(t('数据集介绍'))}">
      ${sections.map(s => `<section class="detail-section${s.caution ? ' caution' : ''}" id="section-${s.id}"><p class="section-kicker">${s.kicker}</p><h2>${s.title}</h2><p${s.content === t('暂未提供') ? ' class="unprovided"' : ''}>${esc(s.content)}</p></section>`).join('')}
      <details class="original-notes"><summary>${esc(t("查看资料原文"))}</summary><p>${esc(d.notes)}</p></details>
      <div class="detail-bottom"><a class="detail-back" href="${homeHash()}" data-back>${esc(t("返回数据集目录"))}</a><span>${esc(t("内容依据所提供资料整理"))}</span></div>
      </article><aside class="detail-aside"><div class="detail-aside-inner"><div class="resource-box"><p class="eyebrow">EXPLORE THE RESOURCE</p><h2>${esc(t("获取数据与资料"))}</h2>${[...d.resources, ...d.publications].map(resourceHTML).join('')}${d.resources.length ? '' : `<p class="unprovided">${esc(t("数据集地址暂未提供"))}</p>`}${d.resourceNote ? `<p class="resource-footnote">${esc(t('原始资料中的地址字段：'))}${esc(d.resourceNote)}</p>` : ''}<p class="resource-footnote">${esc(t("外部链接来自原始资料，将在新窗口打开。"))}</p></div>
      <dl class="detail-meta"><dt>${esc(t("研究分类"))}</dt><dd>${esc(c.name)}</dd><dt>${esc(t("这一分类回答的问题"))}</dt><dd>${esc(c.question)}</dd><dt>${esc(t("许可证"))}</dt><dd>${esc(t("暂未提供"))}</dd></dl>
      <nav class="contents-nav" aria-label="${esc(t('本页目录'))}"><p>${esc(t("本页内容"))}</p>${sections.map(s => `<button type="button" data-scroll="section-${s.id}">${s.title}</button>`).join('')}</nav>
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
