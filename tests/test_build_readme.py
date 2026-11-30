"""Regression tests for contribution formats and automatic catalog generation."""
from pathlib import Path
import sys
import shutil
import subprocess
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from build_readme import MARKER, parse_category, render, format_dataset_links

HEADER = '| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |\n| --- | --- | --- | --- | --- |\n'


def row(date='2025.06', title='Example', address='https://example.org/data', notes='数据规模与用途。'):
    return f'| {date} | Test Journal | [{title}](https://doi.org/10.0000/{title}) | {address} | {notes} |\n'


class CatalogTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'data/categories').mkdir(parents=True)
        (self.root / 'docs').mkdir()
        (self.root / 'docs/readme-template.md').write_text('# Catalog\n\n' + MARKER + '\n', encoding='utf-8')

    def category(self, filename='01-example.md', title='Example category', description='类别简介。', rows=None):
        path = self.root / 'data/categories' / filename
        path.write_text(f'# {title}\n\n{description}\n\n' + HEADER + (row() if rows is None else rows), encoding='utf-8')
        return path

    def test_existing_category_addition_needs_no_readme_edit(self):
        path = self.category()
        first = render(self.root)
        (self.root / 'README.md').write_text(first, encoding='utf-8')
        path.write_text(path.read_text(encoding='utf-8') + row('2026.11', 'New'), encoding='utf-8')
        updated = render(self.root)
        self.assertIn('**2** resource entries', updated)
        self.assertIn('[New]', updated)
        self.assertEqual((self.root / 'README.md').read_text(encoding='utf-8'), first)

    def test_new_category_adds_toc_description_table_and_count(self):
        self.category()
        self.category('new-category.md', '新增类别', '新类别的简短介绍。', row(title='Second'))
        result = render(self.root)
        self.assertIn('**2** categories · **2** resource entries', result)
        self.assertIn('[新增类别](#category-new-category)', result)
        self.assertIn('<a id="category-new-category"></a>', result)
        self.assertIn('## 新增类别\n\n新类别的简短介绍。', result)
        self.assertIn('[Second]', result)

    def test_dates_descend_across_years_and_ties_stay_stable(self):
        path = self.category(rows=row('2025.12', 'Older') + row('2026.01', 'First') + row('2026.01', 'Second') + row('2024.11', 'Oldest'))
        dates = [r[0] for r in parse_category(path).rows]
        self.assertEqual(dates, ['2026.01', '2026.01', '2025.12', '2024.11'])
        output = render(self.root)
        self.assertLess(output.index('[First]'), output.index('[Second]'))
        self.assertEqual(output, render(self.root))

    def test_category_rename_and_deletion_refresh_catalog(self):
        self.category()
        extra = self.category('new-category.md', 'Other', rows=row(title='Other'))
        self.assertIn('## Other', render(self.root))
        extra.unlink()
        result = render(self.root)
        self.assertNotIn('Other', result)
        self.assertIn('**1** categories', result)

    def test_invalid_month_or_date_has_file_and_line(self):
        for date in ['2025.13', '2025.00', '2025.6', '2025-06', '2025.06.01']:
            with self.subTest(date=date):
                path = self.category(rows=row(date))
                with self.assertRaisesRegex(ValueError, r'01-example.md: 第 7 行：日期'):
                    parse_category(path)

    def test_new_category_needs_description_and_data(self):
        with self.assertRaisesRegex(ValueError, '类别介绍'):
            parse_category(self.category(description=''))
        with self.assertRaisesRegex(ValueError, '至少需要一个数据集'):
            parse_category(self.category(rows=''))

    def test_missing_column_and_literal_pipe_fail(self):
        with self.assertRaisesRegex(ValueError, '五个非空字段'):
            parse_category(self.category(rows=row(notes='')))
        with self.assertRaisesRegex(ValueError, '五个非空字段'):
            parse_category(self.category(rows=row(notes='任务 A | B')))
        self.assertIn('&#124;', parse_category(self.category(rows=row(notes='任务 A &#124; B'))).rows[0][4])

    def test_titles_require_links_and_addresses_require_http(self):
        path = self.category(rows=row().replace('[Example](https://doi.org/10.0000/Example)', 'Example'))
        with self.assertRaisesRegex(ValueError, '标题必须包含'):
            parse_category(path)
        for address in ['javascript:alert(1)', 'ftp://example.org/data', 'https://', r'https://example\.org/data']:
            with self.subTest(address=address), self.assertRaises(ValueError):
                parse_category(self.category(rows=row(address=address)))

    def test_multiple_urls_and_explained_missing_url(self):
        for address in ['https://example.org/data<br>https://example.org/code', '暂未提供：需向作者申请', '暂无']:
            with self.subTest(address=address):
                self.assertEqual(len(parse_category(self.category(rows=row(address=address))).rows), 1)

    def test_duplicate_titles_and_categories_fail(self):
        with self.assertRaisesRegex(ValueError, '重复标题'):
            parse_category(self.category(rows=row() + row()))
        self.category()
        self.category('new-category.md')
        with self.assertRaisesRegex(ValueError, '类别名称重复'):
            render(self.root)

    def test_missing_template_preserves_readme_intro_and_updates_catalog(self):
        self.category()
        readme = self.root / 'README.md'
        readme.write_text(render(self.root), encoding='utf-8')
        (self.root / 'docs/readme-template.md').unlink()
        self.category('new-category.md', '新类别', rows=row(title='New'))
        result = render(self.root)
        self.assertTrue(result.startswith('# Catalog\n\n'))
        self.assertIn('**2** categories · **2** resource entries', result)
        self.assertIn('[新类别](#category-new-category)', result)
        # Regenerating an updated README must not accumulate old catalogs.
        readme.write_text(result, encoding='utf-8')
        self.assertEqual(render(self.root), result)
        (self.root / 'data/categories/new-category.md').unlink()
        self.assertIn('**1** categories · **1** resource entries', render(self.root))

    def test_missing_template_and_unrecognizable_readme_fail_clearly(self):
        self.category()
        (self.root / 'docs/readme-template.md').unlink()
        (self.root / 'README.md').write_text('# Manual text without catalog', encoding='utf-8')
        with self.assertRaisesRegex(ValueError, '无法定位自动生成区'):
            render(self.root)

    @unittest.skipUnless(shutil.which('node'), 'Node.js is required for the CLI integration test')
    def test_node_verifier_needs_only_readme_and_rejects_bad_updates(self):
        self.category()
        readme = self.root / 'README.md'
        readme.write_text(render(self.root), encoding='utf-8')
        shutil.rmtree(self.root / 'docs')
        shutil.rmtree(self.root / 'data')
        tools = self.root / 'tools'
        tools.mkdir()
        original = Path(__file__).resolve().parents[1] / 'tools/verify.mjs'
        for filename in ['verify.mjs', 'readme_catalog.mjs', 'build_website.mjs', 'package.mjs']:
            shutil.copyfile(original.parent / filename, tools / filename)
        command = [shutil.which('node'), str(tools / 'verify.mjs'), '--readme-only']
        valid = subprocess.run(command, capture_output=True, text=True)
        self.assertEqual(valid.returncode, 0, valid.stderr)
        self.assertIn('1 categories, 1 entries', valid.stdout)
        readme.write_text(readme.read_text(encoding='utf-8').replace('2025.06', '2025.13'), encoding='utf-8')
        invalid = subprocess.run(command, capture_output=True, text=True)
        self.assertNotEqual(invalid.returncode, 0)
        self.assertIn('日期', invalid.stderr)

    def test_dataset_links_use_platform_badges_and_short_labels(self):
        github = format_dataset_links('https://github.com/owner/dataset')
        self.assertIn('[![GitHub]', github)
        self.assertTrue(github.endswith('](https://github.com/owner/dataset)'))
        huggingface = format_dataset_links('https://huggingface.co/datasets/owner/dataset')
        self.assertIn('logo=huggingface', huggingface)
        self.assertIn('[Zenodo](https://zenodo.org/records/123)', format_dataset_links('https://zenodo.org/records/123'))
        self.assertEqual(format_dataset_links('Not available'), 'Not available')

    def test_dataset_link_formatting_handles_multiple_links_without_losing_targets(self):
        address = '[Code](https://github.com/owner/repo)<br>https://zenodo.org/records/123'
        result = format_dataset_links(address)
        self.assertIn('<br>', result)
        self.assertIn('](https://github.com/owner/repo)', result)
        self.assertIn('[Zenodo](https://zenodo.org/records/123)', result)
        self.assertEqual(format_dataset_links(result), result)
        path = self.category(rows=row(address='https://github.com/owner/repo'))
        before = path.read_text(encoding='utf-8')
        self.assertIn('[![GitHub]', render(self.root))
        self.assertEqual(path.read_text(encoding='utf-8'), before)

    def test_invalid_template_marker_fails(self):
        self.category()
        template = self.root / 'docs/readme-template.md'
        for text in ['no marker', MARKER + MARKER]:
            template.write_text(text, encoding='utf-8')
            with self.assertRaisesRegex(ValueError, '恰好包含一个'):
                render(self.root)


if __name__ == '__main__':
    unittest.main()
