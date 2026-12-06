// Draws the artifact-annotate icon as SVG and renders plugins/artifact-annotate/.claude-plugin/icon.png (1024 px).
// Run from the repository root: node docs/make-icon.js (needs the playwright package).
const { chromium } = require('playwright');
const fs = require('fs');

const C = { ground: '#1d5fd6', groundDeep: '#1549a8', page: '#ffffff', fold: '#d9e3f5', line: '#c3cbd8', ink: '#141518', hi: '#ffcf1f', hiEdge: '#c99a00', bubble: '#141518' };

function svg(size) {
  const s = size / 1024; // design on a 1024 grid
  const line = (x, y, w, fill = C.line) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="${fill}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.ground}"/><stop offset="1" stop-color="${C.groundDeep}"/></linearGradient>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#0b2a66" flood-opacity=".45"/></filter>
  </defs>
  <rect width="1024" height="1024" fill="url(#g)"/>
  <!-- the page -->
  <g filter="url(#sh)">
    <path d="M232 168h420l140 140v548a40 40 0 0 1-40 40H232a40 40 0 0 1-40-40V208a40 40 0 0 1 40-40z" fill="${C.page}"/>
  </g>
  <path d="M652 168v100a40 40 0 0 0 40 40h100z" fill="${C.fold}"/>
  <!-- text lines -->
  ${line(272, 300, 300)}
  ${line(272, 380, 440)}
  <!-- highlighted line: the answered sentence -->
  <rect x="250" y="446" width="500" height="78" rx="14" fill="${C.hi}"/>
  <rect x="250" y="516" width="500" height="8" rx="4" fill="${C.hiEdge}" opacity=".55"/>
  ${line(272, 468, 400, C.ink)}
  ${line(272, 580, 420)}
  ${line(272, 660, 360)}
  ${line(272, 740, 260)}
  <!-- answer bubble with a tick -->
  <g transform="translate(616 600)">
    <circle cx="150" cy="150" r="150" fill="${C.bubble}"/><path d="M40 240L-22 302 92 276z" fill="${C.bubble}"/>
    <path d="M86 150l46 46 88-96" fill="none" stroke="${C.hi}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;
}

(async () => {
    const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0">${svg(1024)}</body></html>`);
  await page.locator('svg').screenshot({ path: 'plugins/artifact-annotate/.claude-plugin/icon.png' });
  await browser.close();
})();
