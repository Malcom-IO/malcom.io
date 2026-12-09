// Regenerate the health care share cards (1200×630):
//   public/assets/img/og-health-care.png  — the hub, the idea pages and the Oregon opinion
//   public/assets/img/og-oregon-uhp.png   — the Oregon Universal Health Plan explainer
// Same dark base and wordmark as the site card, with the hub's glow colors.
// Usage: node scripts/make-health-og-cards.mjs  (requires Google Chrome + macOS `sips`)
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Glow colors from src/scss/styles.scss (.glow-*), green is the brand default.
const C = {
  green: '#28a745',
  blue: '#3987e5',
  teal: '#1fb5a8',
  violet: '#9085e9',
  amber: '#e9a23b',
  rose: '#e66767',
};

const base = `
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1200px;height:630px;overflow:hidden}
  body{background:#10141a;color:#e9ecef;position:relative;-webkit-font-smoothing:antialiased;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .left{position:absolute;left:72px;top:0;height:100%;display:flex;flex-direction:column;justify-content:center;z-index:2}
  .wm{font-family:ui-monospace,Menlo,monospace;font-size:26px;font-weight:700;letter-spacing:-1px;margin-bottom:24px}
  .wm b{color:#28a745}
  .kicker{font-family:ui-monospace,Menlo,monospace;font-size:21px;color:#9aa4ae;letter-spacing:.5px;margin-bottom:14px}
  .title{font-weight:800;color:#fff;letter-spacing:-2px;line-height:1.02}
  .tag{font-size:28px;color:#cdd3d9;margin-top:22px;line-height:1.3}
  .url{font-family:ui-monospace,Menlo,monospace;font-size:22px;color:#37c862;margin-top:30px}
  .tile{position:relative;border-radius:16px;border:1.5px solid color-mix(in srgb,var(--g) 38%,#2a323c);
    background:radial-gradient(120% 120% at var(--gx) var(--gy),color-mix(in srgb,var(--g) 30%,transparent),transparent 65%),#161b22;
    color:#f1f3f5;font-weight:650;display:flex;align-items:flex-end}
`;

const tile = (label, g, gx, gy) =>
  `<div class="tile" style="--g:${g};--gx:${gx};--gy:${gy}">${label}</div>`;

// 1. Health care ideas: headline left, a grid of glow tiles naming the topics right.
const healthCare = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
  body{background:radial-gradient(90% 110% at 85% 50%, rgba(57,135,229,.10), transparent 60%), #10141a}
  .left{max-width:560px}
  .title{font-size:84px}
  .title2{font-size:46px;font-weight:700;color:#37c862;letter-spacing:-1px;margin-top:14px}
  .grid{position:absolute;right:64px;top:50%;transform:translateY(-50%);width:500px;
    display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .grid .tile{height:118px;padding:18px 22px;font-size:27px;line-height:1.15}
</style></head><body>
  <div class="left">
    <div class="wm"><b>Malcom</b> IO</div>
    <div class="title">Health care<br>is a mess.</div>
    <div class="title2">Here are some ideas.</div>
    <div class="tag">From a health care software engineer, with a source for every figure.</div>
    <div class="url">malcom.io/health-care</div>
  </div>
  <div class="grid">
    ${tile("Oregon's plan,<br>explained", C.green, '0%', '50%')}
    ${tile('Insurance<br>changes', C.blue, '0%', '0%')}
    ${tile('A public<br>option', C.teal, '100%', '100%')}
    ${tile('Medicare<br>Step-Up', C.violet, '0%', '100%')}
    ${tile('Health<br>records', C.amber, '0%', '0%')}
    ${tile('Direct<br>primary care', C.green, '0%', '100%')}
  </div>
</body></html>`;

// 2. Oregon explainer: what the page answers, as three glow rows.
const oregon = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
  body{background:radial-gradient(90% 110% at 85% 50%, rgba(40,167,69,.11), transparent 60%), #10141a}
  .left{max-width:560px}
  .title{font-size:62px}
  .rows{position:absolute;right:64px;top:50%;transform:translateY(-50%);width:450px;display:flex;flex-direction:column;gap:18px}
  .rows .tile{height:104px;padding:0 26px;font-size:26px;align-items:center}
  .rows .tile span{font-family:ui-monospace,Menlo,monospace;color:var(--g);margin-right:18px;font-size:26px}
</style></head><body>
  <div class="left">
    <div class="wm"><b>Malcom</b> IO</div>
    <div class="kicker">UNOFFICIAL · WITH SOURCES</div>
    <div class="title">Oregon's Universal Health Plan, explained</div>
    <div class="tag">In plain language, with a calculator for your household.</div>
    <div class="url">malcom.io/oregon-universal-health-plan</div>
  </div>
  <div class="rows">
    <div class="tile" style="--g:${C.green};--gx:0%;--gy:50%"><span>1</span>Who is covered</div>
    <div class="tile" style="--g:${C.blue};--gx:0%;--gy:50%"><span>2</span>The five tax models</div>
    <div class="tile" style="--g:${C.amber};--gx:0%;--gy:50%"><span>3</span>What you would pay</div>
  </div>
</body></html>`;

function render(name, html) {
  const htmlPath = join(tmpdir(), `${name}.html`);
  const twoX = join(tmpdir(), `${name}-2x.png`);
  const out = join(ROOT, `public/assets/img/${name}.png`);
  writeFileSync(htmlPath, html);
  const chrome = spawnSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--force-device-scale-factor=2', '--window-size=1200,630',
    `--screenshot=${twoX}`, `file://${htmlPath}`,
  ], { encoding: 'utf8' });
  if (chrome.status !== 0) { console.error('chrome failed:', chrome.stderr); process.exit(1); }
  const sips = spawnSync('sips', ['-z', '630', '1200', twoX, '--out', out], { encoding: 'utf8' });
  if (sips.status !== 0) { console.error('sips failed:', sips.stderr); process.exit(1); }
  console.log('wrote', out);
}

render('og-health-care', healthCare);
render('og-oregon-uhp', oregon);
