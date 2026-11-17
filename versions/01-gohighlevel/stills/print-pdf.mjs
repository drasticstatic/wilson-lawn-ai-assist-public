// Headless Chrome over CDP: load a page, optionally remove the held-back card, print a PDF, optionally capture frames.
// usage: node print-pdf.mjs <url> <out.pdf> [framesDir]   (needs Google Chrome; runs it headless with a throwaway profile and a mock keychain)
// The frames for assets/home-hero-slider.gif came from framesDir (60 frames, 1280x720, every ~0.25 s), joined with Pillow at 800x450.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, outPdf, framesDir] = process.argv.slice(2);
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = mkdtempSync(join(process.env.SCRATCH || tmpdir(), 'chrome-'));
const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--use-mock-keychain', '--password-store=basic', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--disable-sync', '--hide-scrollbars', '--window-size=1920,1080', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
let swapped = 0;
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === 'Fetch.requestPaused') { const u = m.params.request.url; const nu = u.replace(/\/f_webp\/q_\d+\/r_\d+\//, '/f_jpeg/q_72/r_800/');
    if (nu !== u) swapped++;
    ws.send(JSON.stringify({ id: ++id, method: 'Fetch.continueRequest', params: nu !== u ? { requestId: m.params.requestId, url: nu } : { requestId: m.params.requestId } })); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;

await send('Page.enable');
await send('Fetch.enable', { patterns: [{ urlPattern: '*images.leadconnectorhq.com/image/*', requestStage: 'Request' }] });
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
await sleep(7000);
const REMOVE = `(function(){var r=[];var c=document.getElementById('col-IE5LOAQBrE');if(c){c.remove();r.push('col');}
// (the captures also removed any <img> whose address held the card picture's file id; that id is on the lane's reword list, so it is not repeated here)
document.querySelectorAll('img').forEach(function(i){i.loading='eager';});
return JSON.stringify({removed:r,cardGone:!document.getElementById('col-IE5LOAQBrE')});})()`;
console.log('remove:', await evalJs(REMOVE));

if (framesDir) {
  // the hero slider and entrance animations, from a fresh top-of-page view
  mkdirSync(framesDir, { recursive: true });
  await evalJs('window.scrollTo(0,0)');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
  await sleep(800);
  for (let f = 0; f < 60; f++) {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(framesDir, `f${String(f).padStart(3, '0')}.png`), Buffer.from(shot.result.data, 'base64'));
    await sleep(170);
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
}

// scroll through so lazy pictures and on-scroll animations settle, then back to the top
await evalJs(`(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}window.scrollTo(0,0);})()`);
await sleep(2500);
// GoHighLevel's resizer serves WebP, which Chrome embeds in a PDF uncompressed; ask it for JPEG at 800 px instead
const fix = (s) => s.replace(/\/f_webp\/q_\d+\/r_\d+\//g, '/f_jpeg/q_72/r_800/');
const REWRITE = `(async()=>{let n=0;const fix=${fix.toString()};
document.querySelectorAll('img').forEach(i=>{const a=i.getAttribute('src')||'',b=i.getAttribute('srcset')||'';
 if(a.includes('/f_webp/')){i.removeAttribute('srcset');i.src=fix(a);n++;} else if(b.includes('/f_webp/')){i.srcset=fix(b);n++;}});
document.querySelectorAll('source').forEach(s=>{const b=s.getAttribute('srcset')||'';if(b.includes('/f_webp/')){s.srcset=fix(b);n++;}});
document.querySelectorAll('[style*="f_webp"]').forEach(e=>{e.setAttribute('style',fix(e.getAttribute('style')));n++;});
await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,8000);})));
return n;})()`;
console.log('rewrote', await evalJs(REWRITE));
await sleep(2000);
console.log('recheck:', await evalJs(REMOVE));
const pdf = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: false, paperWidth: 8.5, paperHeight: 11,
  marginTop: 0.3, marginBottom: 0.3, marginLeft: 0.3, marginRight: 0.3, scale: 0.6 });
writeFileSync(outPdf, Buffer.from(pdf.result.data, 'base64'));
console.log('swapped', swapped, 'pdf bytes', Buffer.from(pdf.result.data, 'base64').length);
ws.close(); proc.kill();
