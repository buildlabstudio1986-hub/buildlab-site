document.getElementById('year').textContent = new Date().getFullYear();

const lines = [
  '$ git push -u origin main',
  '✓ Pushed to GitHub',
  '$ npm run build',
  '✓ Build completed',
  '✓ Live on GitHub Pages',
];
const el = document.getElementById('typed');
let i = 0, j = 0;
function tick() {
  if (i >= lines.length) return;
  if (j <= lines[i].length) {
    el.textContent = lines.slice(0, i).join('\n') + (i ? '\n' : '') + lines[i].slice(0, j++);
    setTimeout(tick, 28);
  } else { i++; j = 0; setTimeout(tick, 380); }
}
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) el.textContent = lines.join('\n'); else tick();
