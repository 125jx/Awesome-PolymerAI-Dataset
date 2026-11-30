import assert from 'node:assert/strict';

const datePattern = /^20\d{2}\.(0[1-9]|1[0-2])$/;
const header = ['Date', 'Journal / Venue', 'Title [link]', 'Dataset', 'Notes'];
const legacyHeader = ['日期', 'Journal / Venue', '标题[链接]', '数据集地址', 'Notes'];

function cells(line) {
  assert.ok(line.startsWith('|') && line.endsWith('|'), '表格行必须以 | 开始、结束');
  const values = line.slice(1, -1).split('|').map(cell => cell.trim());
  assert.ok(values.length === 5 && values.every(Boolean), '表格必须有五个非空字段');
  return values;
}

function validURL(value) {
  assert.ok(!/[\s\\]/.test(value), `链接含有空白或多余转义：${value}`);
  const url = new URL(value);
  assert.ok(['https:', 'http:'].includes(url.protocol) && url.hostname, `无效链接：${value}`);
}

// Strip image markup before reading link destinations, so badge image URLs never
// become dataset resources. Preserve support for raw URLs and ordinary links.
export function resourceURLs(value) {
  const image = /!\[[^\]\n]*\]\((https?:\/\/(?:\\.|[^()\s]|\([^()\s]*\))+)\)/g;
  const link = () => /\[[^\]\n]+\]\((https?:\/\/(?:\\.|[^()\s]|\([^()\s]*\))+)\)/g;
  const cleaned = value.replace(image, 'Resource');
  const linked = [...cleaned.matchAll(link())].map(match => match[1]);
  const bare = cleaned.replace(link(), '').match(/https?:\/\/[^\s<>()（）]+/g) ?? [];
  return [...new Set([...linked, ...bare])];
}

// The generated category anchors identify dataset sections independently of introductory text.
// All generated views share this validated catalog.
export function readmeCatalog(markdown) {
  const text = markdown.replace(/\r\n/g, '\n');
  const anchors = [...text.matchAll(/^<a id="category-([a-z0-9-]+)"><\/a>\s*$/gm)];
  assert.ok(anchors.length, 'README 缺少生成的类别目录');
  const slugs = new Set();
  const names = new Set();
  let total = 0;
  const categories = [];
  for (const [index, anchor] of anchors.entries()) {
    const slug = anchor[1];
    assert.ok(!slugs.has(slug), `重复类别锚点：${slug}`);
    slugs.add(slug);
    const block = text.slice(anchor.index + anchor[0].length, anchors[index + 1]?.index ?? text.length).trim();
    const lines = block.split('\n');
    assert.match(lines[0], /^## .+/, `${slug}: 缺少类别名称`);
    const name = lines[0].slice(3).trim();
    assert.ok(!names.has(name.toLowerCase()), `重复类别名称：${name}`);
    names.add(name.toLowerCase());
    assert.ok(text.slice(0, anchors[0].index).includes(`- [${name}](#category-${slug})`), `${name}: 目录缺少链接`);
    const start = lines.findIndex(line => line.startsWith('|'));
    assert.ok(start > 1 && lines.slice(1, start).some(line => line.trim()), `${name}: 缺少类别介绍或表格`);
    assert.ok([header, legacyHeader].some(expected => JSON.stringify(cells(lines[start])) === JSON.stringify(expected)), `${name}: 表头不符合五列规范`);
    assert.match(lines[start + 1] ?? '', /^\|(?:\s*:?-{3,}:?\s*\|){5}$/, `${name}: 缺少表格分隔行`);
    const rows = lines.slice(start + 2).filter(line => line.trim());
    assert.ok(rows.length, `${name}: 类别中至少需要一个数据集`);
    let previousDate;
    const seen = new Set();
    for (const [offset, line] of rows.entries()) {
      const location = `${name}，条目 ${offset + 1}`;
      const [date, , title, address] = cells(line);
      assert.match(date, datePattern, `${location}: 日期必须为 YYYY.MM`);
      assert.ok(!previousDate || previousDate >= date, `${location}: 日期未按从新到旧排序`);
      previousDate = date;
      const links = [...title.matchAll(/\[[^\]\n]+\]\((https?:\/\/[^\s]+)\)/g)];
      assert.ok(links.length, `${location}: 标题缺少论文或资源链接`);
      for (const link of links) validURL(link[1]);
      const key = title.replace(/\\([\W_])/g, '$1').toLowerCase();
      assert.ok(!seen.has(key), `${location}: 重复标题与链接`);
      seen.add(key);
      const urls = resourceURLs(address);
      assert.ok(urls.length || ['暂无', '暂未提供', '-', 'Not available', 'N/A'].includes(address) || address.startsWith('暂未提供：') || address.startsWith('Not available:'), `${location}: 缺少数据集地址或原因`);
      urls.forEach(validURL);
    }
    categories.push({ slug, name, description: lines.slice(1, start).filter(line => line.trim()).join(" ").trim(), rows: rows.map(cells) });
    total += rows.length;
  }
  const counts = text.match(/共 \*\*(\d+)\*\* 个类别、\*\*(\d+)\*\* 条资源记录/) ?? text.match(/\*\*(\d+)\*\* categories · \*\*(\d+)\*\* resource entries/);
  assert.ok(counts, 'README 缺少资源数量统计');
  assert.equal(Number(counts[1]), anchors.length, 'README 类别统计与实际内容不一致');
  assert.equal(Number(counts[2]), total, 'README 条目统计与实际内容不一致');
  return categories;
}


export function verifyReadme(markdown) {
  const categories = readmeCatalog(markdown);
  return { categories: categories.length, datasets: categories.reduce((n, c) => n + c.rows.length, 0) };
}

export { validURL, datePattern };
