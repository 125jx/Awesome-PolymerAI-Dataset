import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
import { verifyReadme, validURL, datePattern } from './readme_catalog.mjs';
import { websitePayload, renderIndex, readDetails } from './build_website.mjs';
import { packageHTML } from './package.mjs';
export { verifyReadme } from './readme_catalog.mjs';

export function verifyWebsiteData(data) {
  assert.ok(Array.isArray(data.categories) && data.categories.length, '网页缺少类别');
  assert.ok(Array.isArray(data.datasets) && data.datasets.length, '网页缺少数据集');
  const categoryIDs = new Set(data.categories.map(c => c.id));
  assert.equal(categoryIDs.size, data.categories.length, '网页类别 ID 重复');
  assert.ok(data.categories.every(c => c.id != null && c.name?.trim()), '网页类别缺少 ID 或名称');
  assert.equal(new Set(data.datasets.map(d => d.id)).size, data.datasets.length, '网页条目 ID 重复');
  for (const d of data.datasets) {
    assert.ok(typeof d.id === 'string' && d.id.trim(), '网页条目缺少 ID');
    assert.ok(typeof d.date === 'string');
    assert.match(d.date, datePattern, `${d.id}: 日期不合法`);
    assert.ok(d.name?.trim() && d.notes?.trim(), `${d.id}: 缺少名称或描述`);
    assert.ok(categoryIDs.has(d.category), `${d.id}: 引用不存在的类别`);
    assert.ok(Array.isArray(d.resources), `${d.id}: resources 必须是数组（允许为空）`);
    for (const resource of d.resources) validURL(resource.url);
  }
}

async function main() {
  assert.ok(process.argv.slice(2).every(arg => ['--website', '--readme-only'].includes(arg)), '用法：node tools/verify.mjs [--readme-only]');
  const readme = await readFile(new URL('README.md', root), 'utf8');
  const counts = verifyReadme(readme);
  console.log(`PASS: README ${counts.categories} categories, ${counts.datasets} entries, fields, URLs, TOC, counts and descending dates.`);
  if (process.argv.includes('--readme-only')) return;
  const dataJS = await readFile(new URL('dist/data.js', root), 'utf8');
  const context = { window: {} };
  vm.runInNewContext(dataJS, context, { timeout: 1000 });
  const data = JSON.parse(JSON.stringify(context.window.POLYMER_DATA));
  assert.deepEqual(data, JSON.parse(await readFile(new URL('dist/datasets.json', root), 'utf8')), '网页 JS 和 JSON 数据不一致');
  verifyWebsiteData(data);
  assert.deepEqual(data, websitePayload(readme, await readFile(new URL('README.zh-CN.md', root), 'utf8'), await readDetails()), '网页数据与 README 不一致，请运行 python tools/build.py');
  const html = await readFile(new URL('dist/index.html', root), 'utf8');
  for (const file of ['styles.css', 'app.js', 'data.js', 'favicon.svg']) {
    assert.ok(html.includes(file));
    await access(new URL('dist/' + file, root));
  }
  assert.ok(html.includes('id="download-data"'));
  assert.equal(html, renderIndex(html, data), '网页统计与 README 不一致');
  console.log(`PASS: website ${data.categories.length} categories, ${data.datasets.length} entries, shared JSON data and local assets (matches README).`);
  const standalone = await readFile(new URL('polymer-atlas.html', root), 'utf8');
  assert.equal(standalone, await packageHTML(root), '单文件网页已过期，请运行 python tools/build.py');
  const scripts = [...standalone.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 2);
  for (const script of scripts) new vm.Script(script[1]);
  const standaloneContext = { window: {} };
  vm.runInNewContext(scripts[0][1], standaloneContext, { timeout: 1000 });
  assert.deepEqual(JSON.parse(JSON.stringify(standaloneContext.window.POLYMER_DATA)), data, '单文件网页数据已过期，请运行 node tools/package.mjs');
  assert.ok(!/<script[^>]+src=|<link[^>]+rel="stylesheet"|@import/.test(standalone));
  console.log('PASS: standalone HTML has matching catalog data, valid inline scripts and no external script or stylesheet dependencies.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(`FAIL: ${error.message}`);
    process.exitCode = 1;
  });
}
