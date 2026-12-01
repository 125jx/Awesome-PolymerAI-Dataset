import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { readmeCatalog, resourceURLs } from './readme_catalog.mjs';
import { packageHTML } from './package.mjs';

const root = new URL('../', import.meta.url);
const hash = value => createHash('sha256').update(value).digest('hex').slice(0, 12);
const linkPattern = () => /\[([^\]\n]+)\]\((https?:\/\/(?:\\.|[^()\s]|\([^()\s]*\))+)\)/g;
export function plainText(value) {
  return value.replace(linkPattern(), '$1').replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '').replace(/\\([\W_])/g, '$1').replace(/\*\*|__/g, '')
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (_, n) => String.fromCodePoint(n[0].toLowerCase() === 'x' ? parseInt(n.slice(1), 16) : Number(n)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[entity]));
}
const urls = resourceURLs;

export async function readDetails(base = root) {
  try { return JSON.parse(await readFile(new URL('data/details.json', base), 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return {}; throw error; }
}

export function websitePayload(markdown, chineseMarkdown = null, details = {}) {
  const catalog = readmeCatalog(markdown);
  const categories = catalog.map(c => ({
    id: /^\d+-/.test(c.slug) ? Number(c.slug.split('-')[0]) : parseInt(hash(c.slug), 16),
    slug: c.slug, name: c.name, question: plainText(c.description), english: c.slug.replace(/^\d+-/, '').replaceAll('-', ' '),
  }));
  assert.equal(new Set(categories.map(c => c.id)).size, categories.length, '类别 ID 冲突，请调整新类别文件名');
  const datasets = [];
  for (const [index, category] of catalog.entries()) {
    for (const record of category.rows) {
      const [date, journal, title, address, notes] = record;
      const publications = urls(title).map(url => ({ url, label: '论文 / 资源说明' }));
      const resources = urls(address).map(url => ({ url, label: '数据集 / 仓库' }));
      const name = plainText(title);
      datasets.push({
        id: `ds-${hash(category.slug + '\0' + publications[0].url)}`,
        category: categories[index].id, date, journal: plainText(journal), name,
        notes: plainText(notes), tags: [category.name], resources, publications,
        resourceNote: resources.length ? '' : plainText(address), sourceOrder: datasets.length,
        // Preserve the exact five source columns for complete, reversible exports.
        record,
      });
    }
  }
  assert.equal(new Set(datasets.map(d => d.id)).size, datasets.length, '同一类别内论文链接重复，请合并版本信息');
  if (chineseMarkdown) {
    const translated = readmeCatalog(chineseMarkdown);
    assert.equal(translated.length, catalog.length, 'Chinese README category count is out of sync');
    for (const [index, category] of catalog.entries()) {
      const localized = translated[index];
      assert.equal(localized.slug, category.slug, 'Chinese README category order is out of sync');
      assert.equal(localized.rows.length, category.rows.length, 'Chinese README entry count is out of sync');
      categories[index].i18n = { 'zh-CN': { name: localized.name, question: plainText(localized.description) } };
      const entries = datasets.filter(d => d.category === categories[index].id);
      for (const [rowIndex, record] of localized.rows.entries()) {
        const entry = entries[rowIndex];
        assert.deepEqual(record.slice(0, 3), entry.record.slice(0, 3), 'Chinese README dates, venues or titles are out of sync');
        assert.deepEqual(urls(record[3]), entry.resources.map(r => r.url), 'Chinese README dataset links are out of sync');
        const pending = record[4].startsWith('中文翻译待补充；以下为英文原文：');
        entry.i18n = { 'zh-CN': { name: plainText(record[2]), notes: pending ? entry.notes : plainText(record[4]),
          resourceNote: entry.resources.length ? '' : plainText(record[3]), tags: [localized.name], translationPending: pending } };
      }
    }
  }
  for (const entry of datasets) {
    const profile = details[entry.publications[0].url];
    if (!profile) continue;
    assert.equal(profile.sourceNotes, entry.notes, `${entry.name}: 目录描述已变更，请复核 data/details.json`);
    for (const locale of ['en', 'zh-CN']) {
      const content = profile[locale];
      assert.ok(content?.summary && content.paper && content.dataset, `${entry.name}: 缺少 ${locale} 详情`);
      for (const key of ['background', 'problem', 'method', 'experiments']) {
        assert.ok(typeof content.paper[key] === 'string' && content.paper[key].trim(), `${entry.name}: 缺少论文 ${key}`);
      }
      for (const key of ['tasks', 'applications', 'limitations']) {
        assert.ok(Array.isArray(content.dataset[key]) && content.dataset[key].length && content.dataset[key].every(x => typeof x === 'string' && x.trim()), `${entry.name}: ${key} 必须为非空文本数组`);
      }
      for (const key of ['scale', 'unit', 'representation', 'format', 'labels', 'access', 'accessDescription']) {
        assert.ok(typeof content.dataset[key] === 'string' && content.dataset[key].trim(), `${entry.name}: 缺少数据说明 ${key}`);
      }
      assert.ok(content.dataset.fields?.length && content.dataset.fields.every(field => field.name?.trim() && field.description?.trim()), `${entry.name}: 缺少数据内容说明`);
      assert.ok(content.sources?.length, `${entry.name}: 详情必须提供来源`);
      for (const source of content.sources) {
        assert.ok(['https:', 'http:'].includes(new URL(source.url).protocol), `${entry.name}: 来源链接无效`);
      }
    }
    entry.detail = { en: profile.en, 'zh-CN': profile['zh-CN'] };
  }
  return { categories, datasets };
}
export function renderIndex(html, data) {
  const count = data.datasets.length;
  const years = data.datasets.map(d => Number(d.date.slice(0, 4)));
  const values = {
    'entry-count': `${count} research resources`, 'total-stat': count, 'category-stat': data.categories.length,
    'year-stat': `${Math.min(...years)}–${Math.max(...years)}`, 'title-count': count,
    'results-count': `Showing all ${count} entries`, 'about-entry-count': count, 'about-category-count': data.categories.length,
  };
  for (const [id, value] of Object.entries(values)) {
    const pattern = new RegExp(`(<[^>]+\\bid="${id}"[^>]*>)[^<]*(<\\/[^>]+>)`, 'g');
    assert.equal([...html.matchAll(pattern)].length, 1, `网页缺少或重复统计标记：${id}`);
    html = html.replace(pattern, (_, open, close) => `${open}${value}${close}`);
  }
  return html.replace(/(<meta name="description" content=")[^"]*(">)/, (_, open, close) => `${open}Polymer science and AI data resources: ${count} entries across ${data.categories.length} research categories.${close}`);
}
async function main() {
  const check = process.argv.includes('--check');
  assert.ok(process.argv.slice(2).every(arg => arg === '--check'), '用法：node tools/build_website.mjs [--check]');
  const data = websitePayload(await readFile(new URL('README.md', root), 'utf8'), await readFile(new URL('README.zh-CN.md', root), 'utf8'), await readDetails());
  const json = JSON.stringify(data, null, 2);
  const outputs = {
    'dist/datasets.json': json + '\n',
    'dist/data.js': 'window.POLYMER_DATA = ' + json + ';\n',
    'dist/index.html': renderIndex(await readFile(new URL('dist/index.html', root), 'utf8'), data),
  };
  for (const [path, content] of Object.entries(outputs)) {
    if (check) assert.equal(await readFile(new URL(path, root), 'utf8'), content, `${path} 已过期，请运行 python tools/build.py`);
    else await writeFile(new URL(path, root), content);
  }
  const single = await packageHTML(root);
  if (check) assert.equal(await readFile(new URL('polymer-atlas.html', root), 'utf8'), single, '离线网页已过期');
  else await writeFile(new URL('polymer-atlas.html', root), single);
  console.log(check ? 'PASS: all website artifacts match README.' : 'Generated website JSON, JS, HTML and standalone HTML from README.');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(`FAIL: ${error.message}`); process.exitCode = 1; });
}
