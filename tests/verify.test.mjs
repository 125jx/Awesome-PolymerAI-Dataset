import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { verifyReadme, verifyWebsiteData } from '../tools/verify.mjs';

import { websitePayload, readDetails } from '../tools/build_website.mjs';
import { resourceURLs } from '../tools/readme_catalog.mjs';

const cases = [];
function test(name, run) { cases.push({ name, run }); }

function row(date = '2026.11', name = 'Example', address = 'https://example.org/data') {
  return `| ${date} | Journal | [${name}](https://example.org/${name}) | ${address} | 数据集说明 |`;
}
function catalog(categories = [{ slug: '01-example', name: '示例类别', rows: [row()] }]) {
  const count = categories.reduce((sum, c) => sum + c.rows.length, 0);
  return `# Intro\n\n共 **${categories.length}** 个类别、**${count}** 条资源记录。\n\n## 目录\n\n` +
    categories.map(c => `- [${c.name}](#category-${c.slug})`).join('\n') + '\n\n' +
    categories.map(c => `<a id="category-${c.slug}"></a>\n\n## ${c.name}\n\n类别简介。\n\n| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |\n| --- | --- | --- | --- | --- |\n${c.rows.join('\n')}\n`).join('\n');
}

test('supports arbitrary category and entry counts, additions, removals and renames', () => {
  const original = [{ slug: '01-example', name: '示例类别', rows: [row()] }];
  assert.deepEqual(verifyReadme(catalog(original)), { categories: 1, datasets: 1 });
  original[0].rows.push(row('2025.01', 'Older'));
  const updated = [...original, { slug: 'new-category', name: '新增类别', rows: [row('2024.03', 'New')] }];
  assert.deepEqual(verifyReadme(catalog(updated)), { categories: 2, datasets: 3 });
  updated[1].name = '改名类别';
  assert.deepEqual(verifyReadme(catalog(updated.slice(1))), { categories: 1, datasets: 1 });
});

test('supports introductory prose changes, CRLF and same-month entries', () => {
  const text = catalog([{ slug: 'example', name: '示例', rows: [row(), row('2026.11', 'SameMonth')] }]);
  assert.equal(verifyReadme(text.replace('# Intro', '# Different title\n\nNew introductory text.').replaceAll('\n', '\r\n')).datasets, 2);
});

test('rejects unsorted entries, invalid months and stale totals', () => {
  assert.throws(() => verifyReadme(catalog([{ slug: 'example', name: '示例', rows: [row('2025.01'), row('2026.11', 'New')] }])), /排序/);
  assert.throws(() => verifyReadme(catalog().replace('2026.11', '2026.13')), /日期/);
  assert.throws(() => verifyReadme(catalog().replace('**1** 条资源', '**99** 条资源')), /条目统计/);
  assert.throws(() => verifyReadme(catalog().replace('**1** 个类别', '**9** 个类别')), /类别统计/);
});

test('rejects missing fields, broken TOC, missing introduction and duplicate entries', () => {
  assert.throws(() => verifyReadme(catalog().replace('数据集说明', '')), /五个非空/);
  assert.throws(() => verifyReadme(catalog().replace('- [示例类别](#category-01-example)', '- wrong link')), /目录缺少/);
  assert.throws(() => verifyReadme(catalog().replace('类别简介。', '')), /类别介绍/);
  assert.throws(() => verifyReadme(catalog([{ slug: 'example', name: '示例', rows: [row(), row()] }])), /重复标题/);
});

test('supports missing dataset URLs with an explanation but rejects malformed links', () => {
  assert.equal(verifyReadme(catalog([{ slug: 'example', name: '示例', rows: [row('2026.11', 'Example', '暂未提供：需申请访问')] }])).datasets, 1);
  assert.throws(() => verifyReadme(catalog().replace('https://example.org/data', 'ftp://example.org/data')), /数据集地址/);
  assert.throws(() => verifyReadme(catalog().replace('[Example](https://example.org/Example)', 'Example')), /标题缺少/);
});

test('website validates dynamic counts and missing resources but rejects orphan categories', () => {
  const data = { categories: [{ id: 3, name: '示例类别' }], datasets: [{ id: 'new-id', category: 3, date: '2024.01', name: '示例资源', notes: '说明', resources: [] }] };
  verifyWebsiteData(data);
  data.datasets[0].category = 99;
  assert.throws(() => verifyWebsiteData(data), /不存在的类别/);
});


test('website exports source columns, paper links, multiple data links and readable text', () => {
  const text = catalog().replace('数据集说明', '**规模**：10 条，任务 A &#124; B').replace('https://example.org/data', '[Download](https://example.org/a)<br>https://example.org/b');
  const payload = websitePayload(text);
  assert.equal(payload.datasets[0].notes, '规模：10 条，任务 A | B');
  assert.deepEqual(payload.datasets[0].resources.map(r => r.url), ['https://example.org/a', 'https://example.org/b']);
  assert.equal(payload.datasets[0].publications[0].url, 'https://example.org/Example');
  assert.equal(payload.datasets[0].record[4], '**规模**：10 条，任务 A &#124; B');
});


test('frontend renders generated categories, search and detail with publication links', async () => {
  const data = websitePayload(catalog([
    { slug: '01-example', name: '示例类别', rows: [row()] },
    { slug: 'new-category', name: '新增类别', rows: [row('2025.01', 'Second')] },
  ]));
  const elements = new Map();
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector, { innerHTML: '', textContent: '', value: '', hidden: false, events: {},
      addEventListener(name, handler) { this.events[name] = handler; }, focus() {}, setAttribute() {},
    });
    return elements.get(selector);
  };
  const events = {};
  const location = { hash: '#/', href: 'https://example.org/project/#/' };
  const document = { querySelector: element, querySelectorAll: () => [], addEventListener() {} };
  const sandbox = { document, location, URL, URLSearchParams, history: { replaceState() {} },
    requestAnimationFrame(callback) { callback(); },
    window: { POLYMER_DATA: data, scrollY: 0, scrollTo() {}, addEventListener(name, handler) { events[name] = handler; } },
  };
  vm.runInNewContext(await readFile(new URL('../dist/app.js', import.meta.url), 'utf8'), sandbox);
  assert.match(element('#category-nav').innerHTML, /新增类别/);
  assert.match(element('#dataset-list').innerHTML, /Second/);
  element('#dataset-search').events.input({ target: { value: 'Second' } });
  assert.match(element('#dataset-list').innerHTML, /Second/);
  assert.doesNotMatch(element('#dataset-list').innerHTML, />Example</);
  location.hash = '#/dataset/' + data.datasets[1].id;
  events.hashchange();
  assert.match(element('#detail-view').innerHTML, /新增类别/);
  assert.match(element('#detail-view').innerHTML, /https:\/\/example.org\/Second/);
});


test('language toggle translates content, preserves filters and detail URLs, and remembers the choice', async () => {
  const chinese = catalog().replaceAll('示例类别', '中文类别').replace('数据集说明', '独特中文说明');
  const english = catalog().replaceAll('示例类别', 'English category').replace('数据集说明', 'An English dataset description.');
  const data = websitePayload(english, chinese);
  const elements = new Map();
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector, { innerHTML: '', textContent: '', value: '', hidden: false, events: {},
      addEventListener(name, handler) { this.events[name] = handler; }, focus() {}, setAttribute() {},
    });
    return elements.get(selector);
  };
  const label = { dataset: { i18n: '关于图谱' }, textContent: '' };
  const attributes = {};
  const storage = {};
  const events = {};
  const location = { hash: '#/', href: 'https://example.org/project/#/' };
  const document = { querySelector: element, querySelectorAll: selector => selector === '[data-i18n]' ? [label] : [], addEventListener() {},
    documentElement: { setAttribute(name, value) { attributes[name] = value; } },
  };
  const sandbox = { document, location, URL, URLSearchParams, history: { replaceState() {} }, requestAnimationFrame(callback) { callback(); },
    window: { POLYMER_DATA: data, scrollY: 120, scrollTo() {}, addEventListener(name, handler) { events[name] = handler; },
      localStorage: { getItem(key) { return storage[key]; }, setItem(key, value) { storage[key] = value; } },
    },
  };
  vm.runInNewContext(await readFile(new URL('../dist/app.js', import.meta.url), 'utf8'), sandbox);
  assert.equal(attributes.lang, 'en');
  assert.equal(label.textContent, 'About');
  assert.match(element('#dataset-list').innerHTML, /An English dataset description/);
  element('#category-nav').events.click({ target: { closest() { return { dataset: { category: String(data.categories[0].id) } }; } } });
  const input = element('#dataset-search');
  input.value = '独特中文说明';
  input.events.input({ target: input });
  assert.match(element('#dataset-list').innerHTML, /Example/);
  element('#language-toggle').events.click();
  assert.equal(attributes.lang, 'zh-CN');
  assert.equal(label.textContent, '关于图谱');
  assert.equal(input.value, '独特中文说明');
  assert.match(element('#catalog-title').innerHTML, /中文类别/);
  assert.match(element('#dataset-list').innerHTML, /独特中文说明/);
  assert.equal(storage['polymer-language'], 'zh-CN');
  location.hash = '#/dataset/' + data.datasets[0].id;
  events.hashchange();
  assert.match(element('#detail-view').innerHTML, /独特中文说明/);
  element('#language-toggle').events.click();
  assert.equal(location.hash, '#/dataset/' + data.datasets[0].id);
  assert.equal(attributes.lang, 'en');
  assert.match(element('#detail-view').innerHTML, /An English dataset description/);
  assert.doesNotMatch(element('#detail-view').innerHTML, /独特中文说明/);
  assert.equal(storage['polymer-language'], 'en');
  assert.match(element('#directory-link').href, /category=1/);
});


test('research briefs require bilingual sourced content and invalidate changed catalog notes', async () => {
  const example = Object.values(await readDetails())[0];
  const details = { 'https://example.org/Example': { ...example, sourceNotes: '数据集说明' } };
  const data = websitePayload(catalog(), null, details);
  assert.equal(data.datasets[0].detail.en.paper.method, example.en.paper.method);
  assert.equal(data.datasets[0].detail['zh-CN'].paper.method, example['zh-CN'].paper.method);
  assert.throws(() => websitePayload(catalog().replace('数据集说明', 'Changed'), null, details), /复核/);
  const unsafe = JSON.parse(JSON.stringify(details));
  unsafe['https://example.org/Example'].en.sources[0].url = 'javascript:alert(1)';
  assert.throws(() => websitePayload(catalog(), null, unsafe), /来源链接无效/);
  const missing = JSON.parse(JSON.stringify(details));
  delete missing['https://example.org/Example']['zh-CN'];
  assert.throws(() => websitePayload(catalog(), null, missing), /zh-CN/);
  const noRepresentation = JSON.parse(JSON.stringify(details));
  delete noRepresentation['https://example.org/Example'].en.dataset.representation;
  assert.throws(() => websitePayload(catalog(), null, noRepresentation), /representation/);
  const noUseCases = JSON.parse(JSON.stringify(details));
  noUseCases['https://example.org/Example']['zh-CN'].dataset.applications = [];
  assert.throws(() => websitePayload(catalog(), null, noUseCases), /applications/);
});

test('all detail pages render in both languages; briefs, fallback, escaping and navigation work', async () => {
  const data = JSON.parse(await readFile(new URL('../dist/datasets.json', import.meta.url), 'utf8'));
  const elements = new Map();
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector, { innerHTML: '', value: '', events: {},
      addEventListener(name, handler) { this.events[name] = handler; }, focus() {}, setAttribute() {},
    });
    return elements.get(selector);
  };
  const events = {};
  let scrolled = false;
  const location = { hash: '#/', href: 'https://example.org/#/' };
  const document = { querySelector: element, getElementById: id => element('#' + id), querySelectorAll: () => [], addEventListener(name, handler) { events[name] = handler; } };
  const sandbox = { document, location, URL, URLSearchParams, matchMedia: () => ({ matches: true }), history: { replaceState() {} }, requestAnimationFrame(callback) { callback(); },
    window: { POLYMER_DATA: data, scrollY: 0, scrollTo() {}, addEventListener(name, handler) { events[name] = handler; } } };
  vm.runInNewContext(await readFile(new URL('../dist/app.js', import.meta.url), 'utf8'), sandbox);
  const detailed = data.datasets.find(d => d.detail);
  for (const locale of ['en', 'zh-CN']) {
    if (locale === 'zh-CN') element('#language-toggle').events.click();
    for (const d of data.datasets) {
      location.hash = '#/dataset/' + d.id;
      events.hashchange();
      const html = element('#detail-view').innerHTML;
      for (const anchor of ['paper', 'dataset', 'access']) assert.ok(html.includes(`id="section-${anchor}"`), `${d.name}: missing ${anchor}`);
      assert.doesNotMatch(html, /class="unprovided"/);
      for (const resource of d.resources) assert.ok(html.includes(resource.url.replaceAll('&', '&amp;')));
      if (d.detail) {
        assert.ok(html.includes(d.detail[locale].paper.experiments));
        assert.match(html, /class="paper-grid"/);
        assert.match(html, /id="section-applications"/);
        assert.match(html, /id="section-sources"/);
        if (d.detail[locale].dataset.fieldType === 'conceptual') {
          assert.ok(html.includes(locale === 'en' ? 'not literal column names' : '不等同于原始文件的逐字列名'));
        }
        assert.ok(html.includes(locale === 'en' ? 'suggested uses' : '使用建议'));
        if (d.detail[locale].evidence) assert.match(html, /class="detail-evidence"/);
      } else assert.match(html, /class="detail-pending"/);
    }
  }
  detailed.detail['zh-CN'].paper.background = '<script>alert(1)</script>';
  location.hash = '#/dataset/' + detailed.id;
  events.hashchange();
  assert.match(element('#detail-view').innerHTML, /&lt;script&gt;/);
  assert.doesNotMatch(element('#detail-view').innerHTML, /<script>/);
  element('#section-access').scrollIntoView = () => { scrolled = true; };
  events.click({ target: { closest(selector) { return selector === '.skip-link' ? null : { matches: value => value === '[data-scroll]', dataset: { scroll: 'section-access' } }; } } });
  assert.equal(scrolled, true);
});

test('linked badges retain actual dataset targets and exclude all badge image URLs', () => {
  const github = '[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github)](https://github.com/owner/data)';
  const huggingface = '[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface)](https://huggingface.co/datasets/owner/data)';
  const address = github + '<br>' + huggingface + '<br>[Zenodo](https://zenodo.org/records/123)';
  const expected = ['https://github.com/owner/data', 'https://huggingface.co/datasets/owner/data', 'https://zenodo.org/records/123'];
  assert.deepEqual(resourceURLs(address), expected);
  const text = catalog([{ slug: 'example', name: 'Example', rows: [row('2026.11', 'Example', address)] }]);
  assert.deepEqual(websitePayload(text).datasets[0].resources.map(resource => resource.url), expected);
  assert.equal(verifyReadme(text).datasets, 1);
});


for (const { name, run } of cases) {
  await run();
  console.log(`PASS: ${name}`);
}
console.log(`PASS: all ${cases.length} verifier regression tests.`);
