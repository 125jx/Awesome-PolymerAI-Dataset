import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const root = new URL('../', import.meta.url);
export async function packageHTML(root) {
let html = await readFile(new URL('dist/index.html', root), 'utf8');
const css = await readFile(new URL('dist/styles.css', root), 'utf8');
const data = await readFile(new URL('dist/data.js', root), 'utf8');
const app = await readFile(new URL('dist/app.js', root), 'utf8');
const favicon = await readFile(new URL('dist/favicon.svg', root));
html = html.replace('<link rel="stylesheet" href="styles.css">', `<style>\n${css}\n</style>`)
  .replace(/  <script src="(?:data|app)\.js" defer><\/script>\n/g, '')
  .replace('href="favicon.svg"', `href="data:image/svg+xml;base64,${favicon.toString('base64')}"`)
  .replace('</body>', `<script>\n${data.replace(/<\/script/gi, '<\\/script')}\n</script>\n<script>\n${app.replace(/<\/script/gi, '<\\/script')}\n</script>\n</body>`);
return html;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeFile(new URL('polymer-atlas.html', root), await packageHTML(root), 'utf8');
  console.log('Created polymer-atlas.html (standalone, no network dependencies).');
}
