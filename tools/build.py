"""Build or verify README and every website artifact from the category files."""
import argparse
from pathlib import Path
import shutil
import subprocess
import sys
from build_readme import render

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='只检查所有生成文件是否与类别源文件一致')
    args = parser.parse_args()
    try:
        node = shutil.which('node')
        if not node:
            raise ValueError('需要 Node.js 才能生成和校验网页')
        for filename, language in [('README.md', 'en'), ('README.zh-CN.md', 'zh-CN')]:
            content = render(ROOT, language)
            target = ROOT / filename
            if args.check:
                if not target.exists() or target.read_text(encoding='utf-8') != content:
                    raise ValueError(f'{filename} 已过期，请运行 python tools/build.py')
            else:
                target.write_text(content, encoding='utf-8')
        command = [node, str(ROOT / 'tools/build_website.mjs')]
        if args.check:
            command.append('--check')
        subprocess.run(command, check=True)
        subprocess.run([node, str(ROOT / 'tools/verify.mjs')], check=True)
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        print(f'ERROR: {exc}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
