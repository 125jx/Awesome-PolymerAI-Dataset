# Automation and Maintenance

The `.github/` directory contains GitHub-specific repository configuration:

- `workflows/readme.yml`: validates PRs, regenerates and commits the README files and website on the default branch, and deploys GitHub Pages.
- `CONTRIBUTING.md`: directs GitHub's contribution entry point to the root contribution guide.
- `pull_request_template.md`: supplies the description and checklist shown when opening a PR.

The `tests/` directory contains regression tests for categories, dataset additions and deletions, date ordering, links, language switching, and README–website consistency. Commit it so Actions can run these checks.

## Initial setup

1. Upload the full repository, including `.github/`, `data/`, `tools/`, `tests/`, `dist/`, README files, and the offline website.
2. Enable Actions. Under **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**. See [GitHub's custom Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
3. Repository or organization policies must permit `contents: write`, and default-branch rules must allow the automated commit. Deployment uses `pages: write`, `id-token: write`, and the `github-pages` environment.
4. Push to the default branch or run the workflow manually. The `Deploy GitHub Pages` job reports the live URL. Later merges update the site automatically. First-time fork contributions may require approval to run checks.

The default branch is detected automatically. PRs create a `catalog-preview` artifact without committing or publishing. Default-branch updates commit verified generated files before uploading the same `dist/` output for deployment. Generation, validation, or commit failures stop publication.

Bot pushes using `GITHUB_TOKEN` generally do not trigger another push workflow, so deployment is included in the same run.

## Local maintenance

Requires Python 3.10+ and Node.js 16+; Actions uses Node.js 22.

```bash
python tools/build.py
python tools/build.py --check
python -m unittest discover -s tests -v
node tests/verify.test.mjs
```

The authoritative English catalog lives in `data/categories/*.md`. The build generates `README.md`, `README.zh-CN.md`, website JSON/JS, HTML statistics, and the standalone website. Categories and entries are updated together, with dates sorted newest first. Detail IDs depend on the category filename and primary paper URL, so inserting or sorting entries does not change IDs; changing either identifier does.

Optional bilingual research briefs live in `data/details.json`, keyed by primary paper URL. They supplement the catalog without changing README rows. The build merges them into website data and verifies their source Notes, both languages, required paper sections and source URLs. Review a brief whenever its catalog Notes change. Entries without a brief use the compact detail layout and never receive invented paper results. See the root contribution guide for the schema example and content requirements.

The current catalog has bilingual briefs for every entry. Briefs distinguish sample
counts, source labels, experimental validation and suggested applications. Conceptual
information tables explicitly avoid claiming to be literal column dictionaries.
Unconfirmed download states remain marked in access descriptions; a completed brief
does not certify that every external file was downloaded. Run the full build and
frontend rendering tests after changes so both hosted and standalone pages receive
the same expanded content.

English is the default website language. The header button switches to Chinese and remembers the choice locally. Both languages share IDs and URLs; language changes preserve filters and the current detail page. Search covers English and Chinese content.

Chinese translations in `data/translations/zh-CN.json` are keyed by the SHA-256 hash of the exact English row, serialized as compact UTF-8 JSON. Category translations include their source name and introduction. Changing the source invalidates its old translation: the Chinese view then displays the English text with an explicit notice. New contributions do not require a translation. Do not edit generated README files or website data to add translations.

The original Chinese content is preserved in translation data. `source.txt` is an optional historical backup; no build, check, test, or deployment depends on it. `tools/import_data.py` is a compatibility entry point to the current build.

For a local preview, run `node tools/preview.mjs` and open the printed URL. Alternatively, download and open `polymer-atlas.html` offline. Local verification does not publish changes; push to GitHub and enable Pages to deploy.
