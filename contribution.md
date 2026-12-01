# Contributing

Help expand this collection of datasets for organic polymer materials and PolymerAI. **For catalog additions, edit only the Markdown files in `data/categories/`; no README or website changes are required.** Write new descriptions in English. Chinese translations are optional.

## Add a dataset to an existing category

1. Fork the repository and find the appropriate category file.
2. Append a row using the five columns below.
3. Open a pull request describing the resource and its source.

```markdown
| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2025.06 | Journal / Conference / arXiv | [Paper or resource title](https://doi.org/your-doi) | https://github.com/owner/dataset | Dataset size and research domain. |
```

Replace placeholder links with real URLs. Sorting is automatic: newest month first, with source order preserved within the same month.

## Create a category

Add a file such as `data/categories/polymer-rheology.md`, containing a name, a brief introduction, and at least one resource:

```markdown
# Polymer Rheology Datasets

Experimental rheology data for polymer melts and solutions, supporting processing prediction and structure–rheology studies.

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2025.06 | Journal / Venue | [Paper or resource title](https://doi.org/your-doi) | https://github.com/owner/dataset | Dataset size and research domain. |
```

Use lowercase English letters, numbers, and hyphens in filenames. Avoid duplicating existing categories. No registration or script changes are needed; new categories are ordered by filename after the existing numbered categories.

## Field requirements

| Field | Requirement |
| --- | --- |
| Date | Use `YYYY.MM`, with years `2000`–`2099` and months `01`–`12`. Use the paper's publication month, or the dataset's initial release month if no paper exists. |
| Journal / Venue | Journal, conference, arXiv, or publishing platform; use `-` if unknown. |
| Title [link] | Use `[Title](https://...)`, preferably linking to a DOI or official paper page; otherwise link to the dataset description. |
| Dataset | Full HTTP(S) URLs, separated by `<br>` if needed. If unavailable, use `Not available: reason`. |
| Notes | Briefly state dataset size and research domain. If the size is unknown, write `Size not specified`. |

Keep each resource on one line and fill all five columns. Use `<br>` for line breaks and `&#124;` for literal pipes. Update existing rows for new versions and explain the differences; justify listings across multiple categories.

## Optional research briefs

The detail page separates **The paper** (background, question, method, experiments)
from **The dataset** (size, counting unit, representation, files, labels, tasks,
applications, access and limitations). Add a sourced, bilingual profile to
`data/details.json` to expand a resource beyond its catalog summary. Use the
ADEPT-PolyGraphMT profile as a complete example.

Key each profile by the exact primary paper URL in the category row. Set
`sourceNotes` to the plain-text English Notes value, then provide both `en` and
`zh-CN` content. Include official paper/repository/data-documentation links in
`sources`. Distinguish reported experiments from suggested applications, and
property records from unique polymer counts. Do not infer a license or download
status from an accessible home page.

Each brief must explain the sample unit, representation, files, label origin,
research tasks, suggested uses and practical limitations in both languages.
Use `dataset.fieldType: "conceptual"` when the contents table describes groups of
scientific information rather than verified literal file columns. Record
`reviewedAt`; add an `evidence` note when only partial paper or release information
could be checked. Dataset papers should describe resource validation rather than
inventing a model accuracy score. Retain correction notices and distinctions
between full-study data, public subsets, mirrors and predicted screening libraries.

Entries without a profile remain valid and display a compact catalog brief with
one notice identifying the missing paper interpretation. Unknown access conditions
are explicitly marked unverified. A change to Notes requires reviewing its profile;
the build rejects a mismatched `sourceNotes` value. Build with
`python tools/build.py`; do not edit generated JSON/JS or the offline HTML.

## Validation and automatic updates

Optional local validation requires Python 3.10+ with no third-party dependencies:

```bash
python tools/build_readme.py --validate
```

PRs are checked automatically and provide a `catalog-preview` download. After merging, both README languages and the website are rebuilt, checked for consistency, and published to GitHub Pages. **Catalog contributions only require category files; optional research briefs also update `data/details.json`.**

Existing Chinese translations are retained in `data/translations/zh-CN.json`. Translation records are tied to the exact English source; new or edited entries fall back to English with a translation-pending notice until a matching translation is available.

See [.github/MAINTENANCE.md](.github/MAINTENANCE.md) for maintenance and deployment instructions.
