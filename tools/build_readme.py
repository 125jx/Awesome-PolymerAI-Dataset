"""Validate category Markdown and generate README using only Python's standard library."""
import argparse
import hashlib
import json
from dataclasses import dataclass
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
HEADER = ('Date', 'Journal / Venue', 'Title [link]', 'Dataset', 'Notes')
LEGACY_HEADER = ('日期', 'Journal / Venue', '标题[链接]', '数据集地址', 'Notes')
MARKER = '<!-- DATASET_CATALOG -->'


@dataclass
class Category:
    slug: str
    name: str
    description: str
    rows: list


def cells(line):
    """An actual pipe inside a cell must be written as &#124;."""
    if not line.startswith('|') or not line.endswith('|'):
        raise ValueError('表格行必须以 | 开始、结束')
    result = tuple(cell.strip() for cell in line[1:-1].split('|'))
    if len(result) != 5 or not all(result):
        raise ValueError('每行必须恰好有五个非空字段；单元格中的 | 请写成 &#124;')
    return result


def valid_url(url):
    try:
        parts = urlsplit(url)
        return parts.scheme in ('http', 'https') and bool(parts.hostname) and not re.search(r'\s|\\', url)
    except ValueError:
        return False


def parse_category(path):
    try:
        if not re.fullmatch(r'(?:\d{2,}-)?[a-z][a-z0-9]*(?:-[a-z0-9]+)*', path.stem):
            raise ValueError('文件名请使用小写英文和连字符，例如 new-category.md')
        lines = path.read_text(encoding='utf-8').strip().splitlines()
        if not lines or not lines[0].startswith('# ') or not lines[0][2:].strip():
            raise ValueError('第一行必须是 # 类别名称')
        name = lines[0][2:].strip()
        table_start = next((i for i, line in enumerate(lines) if line.startswith('|')), None)
        if table_start is None:
            raise ValueError('缺少数据集表格')
        description = ' '.join(line.strip() for line in lines[1:table_start] if line.strip())
        if not description or any(line.startswith('#') for line in lines[1:table_start]):
            raise ValueError('标题之后必须提供简短类别介绍，不要添加其他标题')
        if cells(lines[table_start]) not in (HEADER, LEGACY_HEADER):
            raise ValueError('表头必须是：' + ' / '.join(HEADER))
        if table_start + 1 >= len(lines) or not re.fullmatch(r'\|(?:\s*:?-{3,}:?\s*\|){5}', lines[table_start + 1]):
            raise ValueError('表头之后必须有五列 Markdown 分隔行')
        rows = []
        seen = set()
        for number, line in enumerate(lines[table_start + 2:], table_start + 3):
            if not line.strip():
                continue
            try:
                row = cells(line)
                date, venue, title, address, notes = row
                if not re.fullmatch(r'20\d{2}\.(0[1-9]|1[0-2])', date):
                    raise ValueError('日期必须是 YYYY.MM（2000–2099，月份 01–12）')
                links = re.findall(r'\[[^\]\n]+\]\((https?://[^\s]+)\)', title)
                if not links or not all(valid_url(url) for url in links):
                    raise ValueError('标题必须包含 [标题](https://论文链接)')
                urls = re.findall(r'https?://[^\s<>()（）]+', address)
                if urls and not all(valid_url(url) for url in urls):
                    raise ValueError('数据集地址必须使用完整的 HTTP(S) 链接')
                if not urls and address not in ('暂无', '暂未提供', '-', 'Not available', 'N/A') and not address.startswith(('暂未提供：', 'Not available:')):
                    raise ValueError('无公开地址时请写 暂未提供：原因，并在 Notes 中说明')
                key = re.sub(r'\\([\W_])', r'\1', title).casefold()
                if key in seen:
                    raise ValueError('同一类别中出现重复标题和论文链接；版本差异请合并到同一行说明')
                seen.add(key)
                rows.append(row)
            except ValueError as exc:
                raise ValueError(f'第 {number} 行：{exc}') from exc
        if not rows:
            raise ValueError('新类别至少需要一个数据集')
        # Stable tie order keeps the contributor's file order within the same month.
        rows.sort(key=lambda row: row[0], reverse=True)
        return Category(path.stem, name, description, rows)
    except ValueError as exc:
        raise ValueError(f'{path.name}: {exc}') from exc


def format_dataset_links(address):
    """Render compact source links; category files retain their original URLs."""
    image = r'!\[[^\]\n]*\]\((https?://(?:\\.|[^()\s]|\([^()\s]*\))+)\)'
    link = r'\[[^\]\n]+\]\((https?://(?:\\.|[^()\s]|\([^()\s]*\))+)\)'
    cleaned = re.sub(image, 'Resource', address)
    urls = re.findall(link, cleaned)
    urls += re.findall(r'https?://[^\s<>()（）]+', re.sub(link, '', cleaned))
    urls = list(dict.fromkeys(urls))
    if not urls:
        return address
    labels = {
        'zenodo.org': 'Zenodo', 'figshare.com': 'Figshare',
        'doi.org': 'DOI', 'dx.doi.org': 'DOI',
        'borealisdata.ca': 'Borealis', 'materialscloud.org': 'Materials Cloud',
        'pubs.acs.org': 'Supplement', 'datacat.liverpool.ac.uk': 'Dataset',
    }
    rendered = []
    for url in urls:
        host = (urlsplit(url).hostname or '').removeprefix('www.')
        if host == 'github.com':
            rendered.append(f'[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)]({url})')
        elif host == 'huggingface.co':
            rendered.append(f'[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)]({url})')
        else:
            label = next((label for domain, label in labels.items() if host == domain or host.endswith('.' + domain)), 'Website')
            rendered.append(f'[{label}]({url})')
    return '<br>'.join(rendered)


def render(root=ROOT, language="en"):
    if language not in ("en", "zh-CN"):
        raise ValueError("Unsupported language")
    paths = sorted((root / 'data/categories').glob('*.md'))
    if not paths:
        raise ValueError('data/categories/ 中没有类别文件')
    categories = [parse_category(path) for path in paths]
    if len({c.name.casefold() for c in categories}) != len(categories):
        raise ValueError('类别名称重复，请向已有类别添加条目')
    if language == 'zh-CN':
        locale_path = root / 'data/translations/zh-CN.json'
        locale = json.loads(locale_path.read_text(encoding='utf-8')) if locale_path.exists() else {}
        for category in categories:
            translation = locale.get('categories', {}).get(category.slug, {})
            if translation.get('sourceName') == category.name and translation.get('sourceDescription') == category.description:
                category.name = translation['name']
                category.description = translation['description']
            translated_rows = []
            for row in category.rows:
                key = hashlib.sha256(json.dumps(row, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
                translated = locale.get('records', {}).get(key)
                if translated is not None:
                    if len(translated) != 5 or tuple(translated[:3]) != tuple(row[:3]):
                        raise ValueError('Chinese translation must preserve the date, venue and title/link')
                    translated_rows.append(tuple(translated))
                else:
                    translated_rows.append(tuple(row[:4]) + ('中文翻译待补充；以下为英文原文：' + row[4],))
            category.rows = translated_rows
    total = sum(len(c.rows) for c in categories)
    sections = [f'共 **{len(categories)}** 个类别、**{total}** 条资源记录（非去重后的独立数据集数）。' if language == 'zh-CN' else f'**{len(categories)}** categories · **{total}** resource entries (not a deduplicated dataset count).', '', '## 目录' if language == 'zh-CN' else '## Contents', '']
    sections.extend(f'- [{c.name}](#category-{c.slug})' for c in categories)
    for category in categories:
        sections.extend(['', f'<a id="category-{category.slug}"></a>', '', f'## {category.name}', '', category.description, '', '| ' + ' | '.join(LEGACY_HEADER if language == 'zh-CN' else HEADER) + ' |', '| --- | --- | --- | --- | --- |'])
        for row in category.rows:
            displayed = list(row)
            displayed[3] = format_dataset_links(displayed[3])
            sections.append('| ' + ' | '.join(displayed) + ' |')
    template_path = root / 'docs/readme-template.md'
    if language == 'zh-CN':
        template = '# Awesome-PolymerAI-Dataset\n\n[English](README.md) | **简体中文**\n\n有机高分子材料与 PolymerAI 数据集资源目录。贡献者只需修改 `data/categories/` 中的英文条目；README 和网页会同步生成。\n\n[贡献指南](contribution.md) · [维护与部署](.github/MAINTENANCE.md)\n\n' + MARKER + '\n'
    elif template_path.exists():
        template = template_path.read_text(encoding='utf-8')
    else:
        # README-only distributions need no extra template file. Keep the intro,
        # but always rebuild counts, navigation and tables from category sources.
        current = (root / 'README.md').read_text(encoding='utf-8')
        catalog_start = re.search(r'^(?:共 \*\*\d+\*\* 个类别、\*\*\d+\*\* 条资源记录|\*\*\d+\*\* categories · \*\*\d+\*\* resource entries).*$', current, re.M)
        if not catalog_start:
            raise ValueError('缺少 README 模板，且现有 README 中找不到资源数量统计，无法定位自动生成区')
        template = current[:catalog_start.start()] + MARKER + '\n'
    if template.count(MARKER) != 1:
        raise ValueError('README 模板必须恰好包含一个 ' + MARKER)
    return template.replace(MARKER, '\n'.join(sections)).rstrip() + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--validate', action='store_true', help='只校验数据，不修改 README')
    mode.add_argument('--check', action='store_true', help='校验已提交 README 与数据是否一致（供维护者使用）')
    args = parser.parse_args()
    try:
        output = render()
        target = ROOT / 'README.md'
        if args.check:
            if not target.exists() or target.read_text(encoding='utf-8') != output:
                raise ValueError('README 已过期，请运行 python tools/build_readme.py')
        elif not args.validate:
            target.write_text(output, encoding='utf-8')
    except (ValueError, OSError) as exc:
        print(f'ERROR: {exc}', file=sys.stderr)
        return 1
    print('PASS: category data validated' if args.validate else 'PASS: README checked' if args.check else 'Generated README.md')
    return 0


if __name__ == '__main__':
    sys.exit(main())
