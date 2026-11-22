// Manufacturing only: render ONE event-specific bitmap locally. No UI test.
// Existing Playwright installation, no dependencies installed or global cards changed.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../..');
const tokens = JSON.parse(fs.readFileSync('/Users/danielgamrot/Projects/codex-migration/config/daniel-design-tokens.json', 'utf8'));
const theme = tokens.themes.light;
const fonts = ['Regular', 'SemiBold', 'Bold'].map((name, i) => `@font-face{font-family:Plex;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'fonts/IBMPlexSans-' + name + '.woff2')).toString('base64')}) format('woff2');font-weight:${[400, 600, 700][i]}}`).join('');
const html = `<!doctype html><html lang="cs"><head><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box}body{margin:0;font-family:Plex,sans-serif;background:${theme.background};color:${theme.text}}
main{width:1200px;height:630px;padding:54px 64px;display:flex;flex-direction:column}
header{font-size:28px;font-weight:600;letter-spacing:-1px}header span{color:${theme.accent}}
.body{flex:1;display:flex;flex-direction:column;justify-content:center}h1{font-size:100px;letter-spacing:-5px;line-height:1.03;margin:0;font-weight:700}h1 span{display:block;color:${theme.accent}}
p{font-size:29px;color:${theme.secondary};margin:25px 0 0}footer{border-top:1px solid ${theme.divider};padding-top:22px;font-size:23px;display:flex;justify-content:space-between}
</style></head><body><main><header>Master the <span>Flow</span></header><div class="body"><h1>reMarkable<span>v&nbsp;praxi</span></h1><p>Od&nbsp;prvních poznámek po&nbsp;propojené postupy</p></div><footer><span>Daniel Gamrot &amp; Laco Bittner</span><span>Ukázky a&nbsp;otázky</span></footer></main></body></html>`;
(async () => {
  const executablePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (!fs.existsSync(executablePath)) throw new Error('Existing local Chrome is unavailable; no browser will be downloaded.');
  const browser = await chromium.launch({ headless: true, executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.route('**/*', route => route.abort());
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, 'show-and-tell/remarkable/share-card.png'), type: 'png' });
    console.log('Manufactured event card 1200×630; no visual review performed.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
