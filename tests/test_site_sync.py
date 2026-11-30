"""End-to-end tests: category-only edits must reach README and every site artifact."""
import json
import hashlib
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
HEADER = '| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |\n| --- | --- | --- | --- | --- |\n'


@unittest.skipUnless(shutil.which('node'), 'Node.js required')
class SiteSyncTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        for directory in ['tools', 'dist']:
            shutil.copytree(ROOT / directory, self.root / directory, ignore=shutil.ignore_patterns('__pycache__'))
        (self.root / 'data/categories').mkdir(parents=True)
        (self.root / 'README.md').write_text('# Test intro\n\n共 **0** 个类别、**0** 条资源记录。\n', encoding='utf-8')
        self.category = self.root / 'data/categories/01-example.md'
        self.category.write_text('# 示例类别\n\n示例介绍。\n\n' + HEADER + self.row('2025.01', 'Original'), encoding='utf-8')

    def row(self, date, title, notes='完整说明。'):
        return f'| {date} | Test Venue | [{title}](https://example.org/paper/{title}) | https://example.org/data/{title} | {notes} |\n'

    def command(self, *args, success=True):
        result = subprocess.run(args, cwd=self.root, capture_output=True, text=True)
        if success:
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        else:
            self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        return result

    def build(self):
        import sys
        self.command(sys.executable, 'tools/build.py')
        self.command(sys.executable, 'tools/build.py', '--check')
        return json.loads((self.root / 'dist/datasets.json').read_text(encoding='utf-8'))

    def test_category_only_additions_deletions_renames_and_counts(self):
        first = self.build()
        original_id = first['datasets'][0]['id']
        self.assertFalse((self.root / 'source.txt').exists())
        self.category.write_text(self.category.read_text(encoding='utf-8') + self.row('2026.11', 'New'), encoding='utf-8')
        new_category = self.root / 'data/categories/new-category.md'
        new_category.write_text('# 新类别\n\n新类别介绍。\n\n' + HEADER + self.row('2024.06', 'Other'), encoding='utf-8')
        data = self.build()
        self.assertEqual([c['name'] for c in data['categories']], ['示例类别', '新类别'])
        self.assertEqual([d['name'] for d in data['datasets']], ['New', 'Original', 'Other'])
        self.assertEqual(data['datasets'][1]['id'], original_id)
        html = (self.root / 'dist/index.html').read_text(encoding='utf-8')
        self.assertIn('id="total-stat">3<', html)
        self.assertIn('id="category-stat">2<', html)
        self.assertIn('id="year-stat">2024–2026<', html)
        self.assertIn('id="about-entry-count">3<', html)
        new_category.unlink()
        self.category.write_text(self.category.read_text(encoding='utf-8').replace('# 示例类别', '# 已改名类别').replace('完整说明。', '更新后的 Notes。'), encoding='utf-8')
        data = self.build()
        self.assertEqual(len(data['categories']), 1)
        self.assertEqual(data['categories'][0]['name'], '已改名类别')
        self.assertEqual(data['datasets'][0]['notes'], '更新后的 Notes。')
        before = {path: (self.root / path).read_bytes() for path in ['README.md', 'dist/index.html', 'dist/data.js', 'dist/datasets.json', 'polymer-atlas.html']}
        self.build()
        self.assertEqual(before, {path: (self.root / path).read_bytes() for path in before})

    def test_chinese_translation_is_invalidated_when_english_source_changes(self):
        record = ['2025.01', 'Test Venue', '[Original](https://example.org/paper/Original)',
                  'https://example.org/data/Original', 'English source description.']
        self.category.write_text('# English category\n\nEnglish category introduction.\n\n' + HEADER + '| ' + ' | '.join(record) + ' |\n', encoding='utf-8')
        key = hashlib.sha256(json.dumps(record, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
        translated = record[:4] + ['对应的中文说明。']
        locale = {'categories': {'01-example': {'sourceName': 'English category', 'sourceDescription': 'English category introduction.', 'name': '中文类别', 'description': '中文类别介绍。'}},
                  'records': {key: translated}}
        directory = self.root / 'data/translations'
        directory.mkdir()
        (directory / 'zh-CN.json').write_text(json.dumps(locale, ensure_ascii=False), encoding='utf-8')
        data = self.build()
        self.assertEqual(data['datasets'][0]['i18n']['zh-CN']['notes'], '对应的中文说明。')
        self.assertFalse(data['datasets'][0]['i18n']['zh-CN']['translationPending'])
        self.assertIn('对应的中文说明。', (self.root / 'README.zh-CN.md').read_text(encoding='utf-8'))
        self.category.write_text(self.category.read_text(encoding='utf-8').replace('English source description.', 'Updated English description.'), encoding='utf-8')
        data = self.build()
        self.assertEqual(data['datasets'][0]['i18n']['zh-CN']['notes'], 'Updated English description.')
        self.assertTrue(data['datasets'][0]['i18n']['zh-CN']['translationPending'])
        self.assertNotIn('对应的中文说明。', (self.root / 'README.zh-CN.md').read_text(encoding='utf-8'))
        self.assertIn('中文翻译待补充', (self.root / 'README.zh-CN.md').read_text(encoding='utf-8'))

    def test_stale_website_content_is_rejected_even_when_counts_match(self):
        self.build()
        readme = self.root / 'README.md'
        readme.write_text(readme.read_text(encoding='utf-8').replace('完整说明。', 'README 已更新，但网页没有。'), encoding='utf-8')
        invalid = self.command(shutil.which('node'), 'tools/verify.mjs', success=False)
        self.assertIn('网页数据与 README 不一致', invalid.stderr)

    def test_source_changes_require_rebuild_and_missing_standalone_fails(self):
        import sys
        self.build()
        self.category.write_text(self.category.read_text(encoding='utf-8') + self.row('2026.11', 'New'), encoding='utf-8')
        result = self.command(sys.executable, 'tools/build.py', '--check', success=False)
        self.assertIn('README.md 已过期', result.stderr)
        self.build()
        (self.root / 'polymer-atlas.html').unlink()
        self.command(shutil.which('node'), 'tools/verify.mjs', success=False)

    def test_stale_css_or_counts_in_standalone_are_rejected(self):
        self.build()
        css = self.root / 'dist/styles.css'
        css.write_text(css.read_text(encoding='utf-8') + '\n/* changed */\n', encoding='utf-8')
        invalid = self.command(shutil.which('node'), 'tools/verify.mjs', success=False)
        self.assertIn('单文件网页已过期', invalid.stderr)
        self.build()
        html = self.root / 'dist/index.html'
        html.write_text(html.read_text(encoding='utf-8').replace('id="total-stat">1<', 'id="total-stat">99<'), encoding='utf-8')
        self.command(shutil.which('node'), 'tools/verify.mjs', success=False)


if __name__ == '__main__':
    unittest.main()
