# Annotation layer snippet

Copy everything inside the `html` code block below, without the fence lines, and paste it into the page just before `</body>`. Change only the settings at the top of its script (`VERDICTS`, `ROOT`, `WITH_HEADINGS`).

```html
<!-- artifact-annotate 0.2.4: select text to answer it in place, then Copy all and paste into the chat.
     Self-contained: no network requests. Paste this block just before </body>. Settings are at the top of the script. -->
<style>
.aa-ui{--aa-bg:var(--bg,light-dark(#fff,#1b1c1f));--aa-ink:var(--ink,light-dark(#16171a,#ececee));--aa-acc:var(--accent,light-dark(#1d5fd6,#86adff));--aa-line:color-mix(in srgb,var(--aa-ink) 16%,transparent);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--aa-ink);z-index:2147483000;text-align:start}
.aa-ui.aa-auto{color-scheme:light dark}
:root[data-theme=light] .aa-ui.aa-auto{color-scheme:light}
:root[data-theme=dark] .aa-ui.aa-auto{color-scheme:dark}
.aa-ui *{box-sizing:border-box;min-width:0}
.aa-ui[hidden],.aa-ui [hidden]{display:none!important}
.aa-ui button{font:inherit;color:inherit;background:var(--aa-bg);border:1px solid var(--aa-line);border-radius:8px;padding:8px 12px;min-height:40px;cursor:pointer}
.aa-ui button:hover{border-color:var(--aa-acc)}
.aa-ui button:focus-visible,.aa-ui input:focus-visible,.aa-ui textarea:focus-visible{outline:2px solid var(--aa-acc);outline-offset:2px}
.aa-ui button:disabled{opacity:.45;cursor:default}
.aa-ui button.aa-main{background:var(--aa-acc);border-color:var(--aa-acc);color:var(--aa-bg)}
.aa-ui button[aria-pressed=true]{border-color:var(--aa-acc);box-shadow:inset 0 0 0 1px var(--aa-acc)}
.aa-pop{position:fixed;width:min(340px,calc(100vw - 16px));background:var(--aa-bg);border:1px solid var(--aa-line);border-radius:12px;padding:12px;box-shadow:0 8px 28px rgb(0 0 0/.18);display:grid;gap:10px}
.aa-pop .aa-q{margin:0;font-size:13px;opacity:.75;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.aa-pop input{font:inherit;font-size:16px;color:inherit;background:transparent;border:1px solid var(--aa-line);border-radius:8px;padding:8px 10px;width:100%}
.aa-row{display:flex;flex-wrap:wrap;gap:6px}
.aa-row .aa-end{margin-inline-start:auto}
.aa-tab{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));border-radius:999px!important;box-shadow:0 2px 10px rgb(0 0 0/.15)}
.aa-tab b{display:inline-block;min-width:1.6em;margin-inline-start:6px;padding:0 6px;border-radius:999px;background:var(--aa-acc);color:var(--aa-bg);font-size:13px}
.aa-panel{position:fixed;top:0;right:0;bottom:0;width:min(380px,100vw);background:var(--aa-bg);border-inline-start:1px solid var(--aa-line);box-shadow:-8px 0 28px rgb(0 0 0/.12);display:flex;flex-direction:column}
@media(max-width:600px){.aa-panel{width:100%;border:0}}
.aa-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--aa-line)}
.aa-head h2{font-size:17px;margin:0;flex:1}
.aa-body{flex:1;overflow:auto;padding:8px 16px}
.aa-body p{margin:8px 0;font-size:14px}
.aa-list{list-style:none;margin:0;padding:0}
.aa-list li{padding:10px 0;border-bottom:1px solid var(--aa-line);display:grid;gap:4px}
.aa-list .aa-go{border:0;padding:0;min-height:0;text-align:start;font-size:14px;opacity:.8;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.aa-list .aa-n{font-weight:600}
.aa-list .aa-v{margin:0;font-weight:600;font-size:15px;overflow-wrap:anywhere}
.aa-list .aa-row button{min-height:32px;padding:4px 10px;font-size:13px}
.aa-foot{padding:12px 16px;border-top:1px solid var(--aa-line);display:grid;gap:8px}
.aa-foot textarea{width:100%;height:140px;font:13px/1.4 ui-monospace,monospace;color:inherit;background:transparent;border:1px solid var(--aa-line);border-radius:8px;padding:8px}
.aa-status{margin:0;font-size:13px;min-height:1.2em}
mark[data-annot-id]{background:color-mix(in srgb,#ffcf1f 42%,transparent);color:inherit;border-radius:2px;box-shadow:0 1px 0 color-mix(in srgb,#c99a00 70%,transparent);cursor:pointer}
mark[data-annot-id].aa-hot{background:color-mix(in srgb,#ffcf1f 80%,transparent)}
@media print{.aa-ui{display:none!important}mark[data-annot-id]{background:none;box-shadow:none}}
</style>
<script>
{
// ---- Settings ----
const VERDICTS = ['Yes', 'No', 'Explain this to me']; // one button each, in this order
const HEADER = 'Annotations on the artifact above:';  // first line of the copied block
const WITH_HEADINGS = false; // true: name the nearest h1–h4 above each quote
const ROOT = 'body';         // CSS selector of the part of the page that can be annotated

const start = () => {
  const root = document.querySelector(ROOT) || document.body;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const btn = (text, cls) => { const b = el('button', cls, text); b.type = 'button'; return b; };
  const tgt = ({ target }) => target;
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const skip = el => !el || el.closest('[data-aa-ui],script,style,textarea,input,select,[contenteditable=""],[contenteditable=true]');
  const notes = [];
  let seq = 0, pend = null, lastPtr = 'mouse', touchT = 0, clearT = 0;

  const ui = (html, cls) => { const d = document.createElement('div'); d.className = 'aa-ui ' + cls; d.dataset.aaUi = ''; d.innerHTML = html; document.body.append(d); return d; };
  const dock = ui(`<button type="button" class="aa-tab" aria-expanded="false" aria-controls="aa-panel">Notes<b>0</b></button>
<section id="aa-panel" class="aa-panel" aria-label="Annotations" hidden>
 <div class="aa-head"><h2>Notes</h2><button type="button" class="aa-close">Close</button></div>
 <div class="aa-body"><p class="aa-hint">Select text on the page to answer it. With a keyboard, select text and press Alt+A. Click a highlight to edit it.</p><ol class="aa-list"></ol></div>
 <div class="aa-foot"><div class="aa-row"><button type="button" class="aa-main aa-copy">Copy all</button><button type="button" class="aa-clear aa-end">Clear</button></div>
  <div class="aa-fb" hidden><p class="aa-status">Copy was blocked here. The text is selected: press Ctrl+C (⌘C on a Mac), then paste it into the chat.</p><textarea readonly aria-label="Notes as text"></textarea></div>
  <p class="aa-status aa-say" role="status" aria-live="polite"></p></div>
</section>`, 'aa-dock');
  const pop = ui(`<p class="aa-q"></p><input type="text" class="aa-note" placeholder="Note (optional)" aria-label="Note">
<div class="aa-row aa-verdicts"></div>
<div class="aa-row"><button type="button" class="aa-save">Save note only</button><button type="button" class="aa-del">Delete</button><button type="button" class="aa-cancel aa-end">Cancel</button></div>`, 'aa-pop');
  VERDICTS.forEach(v => { const b = btn(v); b.dataset.v = v; pop.querySelector('.aa-verdicts').append(b); });
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Answer the selected text'); pop.hidden = true;
  const q = s => dock.querySelector(s) || pop.querySelector(s);
  const tab = q('.aa-tab'), panel = q('.aa-panel'), list = q('.aa-list'), say = q('.aa-say'), fb = q('.aa-fb'), ta = q('textarea'), noteIn = q('.aa-note'), vbtns = [...pop.querySelectorAll('[data-v]')];
  const cs = getComputedStyle(document.documentElement).colorScheme;
  if (!cs || cs === 'normal') { dock.classList.add('aa-auto'); pop.classList.add('aa-auto'); }

  // ---- Highlights ----
  const marks = id => [...document.querySelectorAll('mark[data-annot-id="' + id + '"]')];
  const wrap = (range, id) => {
    const top = range.commonAncestorContainer, nodes = [];
    if (top.nodeType === 3) nodes.push(top);
    else { const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT, { acceptNode: n => range.intersectsNode(n) && n.nodeValue.trim() && !skip(n.parentElement) ? 1 : 2 }); let n; while ((n = w.nextNode())) nodes.push(n); }
    return Array.from(nodes, n => {
      const s = n === range.startContainer ? range.startOffset : 0, e = n === range.endContainer ? range.endOffset : n.nodeValue.length;
      if (e <= s || !n.nodeValue.slice(s, e).trim()) return null;
      if (e < n.nodeValue.length) n.splitText(e);
      const t = s > 0 ? n.splitText(s) : n, m = document.createElement('mark');
      m.dataset.annotId = id; t.parentNode.insertBefore(m, t); m.append(t); return m;
    }).filter(Boolean);
  };
  const unwrap = id => marks(id).forEach(m => { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); });
  // If the page re-rendered and dropped a highlight, find its text again (first match, spaces ignored).
  const find = text => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => skip(n.parentElement) ? 2 : 1 });
    let flat = '', map = [], n, sp = true;
    while ((n = w.nextNode())) for (let i = 0; i < n.nodeValue.length; i++) {
      const ws = /\s/.test(n.nodeValue[i]); if (ws && sp) continue;
      flat += ws ? ' ' : n.nodeValue[i]; map.push([n, i]); sp = ws;
    }
    const at = flat.indexOf(text); if (at < 0) return null;
    const r = document.createRange(), a = map[at], b = map[at + text.length - 1];
    r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1); return r;
  };
  const restore = n => { if (!marks(n.key).length) { const r = find(n.text); if (r) wrap(r, n.key); } };
  const sorted = () => { notes.forEach(restore); return notes.slice().sort((a, b) => {
    const x = marks(a.key)[0], y = marks(b.key)[0];
    if (!x || !y) return x ? -1 : y ? 1 : 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; }); };
  const heading = m => { let h = ''; for (const el of root.querySelectorAll('h1,h2,h3,h4')) { if (skip(el)) continue; if (el === m || el.contains(m) || el.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING) h = clean(el.textContent); else break; } return h; };
  const answer = n => [n.verdict, n.note].filter(Boolean).join(' — ');
  const output = () => HEADER + '\n\n' + Array.from(sorted(), (n, i) => {
    const h = WITH_HEADINGS && marks(n.key)[0] ? heading(marks(n.key)[0]) : '';
    return (i + 1) + '. ' + (h ? 'In "' + h + '":\n   ' : '') + '> ' + n.text + '\n   ' + answer(n);
  }).join('\n\n');

  // ---- Side list ----
  const tell = t => { say.textContent = t; };
  const render = () => {
    const all = sorted();
    tab.querySelector('b').textContent = all.length;
    q('.aa-hint').hidden = all.length > 0;
    q('.aa-copy').disabled = q('.aa-clear').disabled = !all.length;
    list.replaceChildren(...Array.from(all, (n, i) => {
      const li = el('li'), go = btn('', 'aa-go'), row = el('div', 'aa-row'), ed = btn('Edit'), del = btn('Delete');
      li.dataset.key = n.key; ed.dataset.act = 'edit'; del.dataset.act = 'del';
      go.setAttribute('aria-label', 'Note ' + (i + 1) + ', show on page: ' + n.text);
      go.append(el('span', 'aa-n', (i + 1) + '.'), ' ' + n.text);
      row.append(ed, del); li.append(go, el('p', 'aa-v', answer(n)), row); return li;
    }));
  };
  const setPanel = open => { panel.hidden = !open; tab.hidden = open; tab.setAttribute('aria-expanded', open); if (open) { render(); q('.aa-close').focus(); } else tab.focus({ preventScroll: true }); };
  const narrow = () => innerWidth < 760;

  // ---- Popup ----
  const place = () => {
    if (!pend || pop.hidden) return;
    const r = pend.range.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, vw = document.documentElement.clientWidth;
    const x = Math.min(Math.max(8, r.left + r.width / 2 - pw / 2), vw - pw - 8);
    let y = r.bottom + 8; if (y + ph > innerHeight - 8 && r.y - ph - 8 > 8) y = r.y - ph - 8;
    pop.setAttribute('style', 'left:' + x + 'px;top:' + Math.min(Math.max(8, y), innerHeight - ph - 8) + 'px');
  };
  const open = (range, text, edit) => {
    pend = { range, text, key: edit && edit.key, back: document.activeElement };
    pop.querySelector('.aa-q').textContent = '“' + (text.length > 160 ? text.slice(0, 160) + '…' : text) + '”';
    noteIn.value = edit ? edit.note : '';
    vbtns.forEach(b => b.setAttribute('aria-pressed', String(!!edit && b.dataset.v === edit.verdict)));
    q('.aa-del').hidden = !edit; q('.aa-save').textContent = edit ? 'Save' : 'Save note only';
    pop.hidden = false; place();
    if (lastPtr !== 'touch') (edit ? noteIn : vbtns[0] || noteIn).focus({ preventScroll: true });
  };
  const close = refocus => { pop.hidden = true; const b = pend && pend.back; pend = null; if (refocus && b && b.focus) b.focus({ preventScroll: true }); };
  const openEdit = id => {
    const n = notes.find(x => x.key === id), ms = marks(id); if (!n || !ms.length) return;
    if (narrow() && !panel.hidden) setPanel(false);
    const r = document.createRange(); r.setStartBefore(ms[0]); r.setEndAfter(ms[ms.length - 1]);
    ms[0].scrollIntoView({ block: 'nearest' }); open(r, n.text, n);
  };
  const save = verdict => {
    const note = noteIn.value.trim(), old = pend.key && notes.find(x => x.key === pend.key);
    const v = verdict === undefined ? (old ? old.verdict : '') : verdict;
    if (!v && !note) { noteIn.focus(); noteIn.placeholder = 'Type a note, or pick an answer'; return; }
    if (old) { old.verdict = v; old.note = note; tell('Note updated.'); }
    else {
      const id = 'a' + (++seq);
      if (!wrap(pend.range, id).length) { tell('That selection has no text to mark.'); close(); return; }
      notes.push({ key: id, text: pend.text, verdict: v, note }); tell('Note added. ' + notes.length + ' in all.');
    }
    getSelection().removeAllRanges(); close(true); render();
  };
  const remove = id => { const i = notes.findIndex(n => n.key === id); if (i < 0) return; unwrap(id); notes.splice(i, 1); render(); tell('Note deleted.'); };

  // ---- Selection ----
  // Keep only page text: a triple-click often runs on into the next block or into this layer.
  const texts = r => { const top = r.commonAncestorContainer, ok = n => root.contains(n) && n.nodeValue.trim() && !skip(n.parentElement);
    if (top.nodeType === 3) return ok(top) ? [top] : [];
    const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT, { acceptNode: n => r.intersectsNode(n) && ok(n) ? 1 : 2 }), a = []; let n;
    while ((n = w.nextNode())) a.push(n); return a; };
  const fromSelection = () => {
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return false;
    const r = s.getRangeAt(0), ns = texts(r); if (!ns.length) return false;
    const a = ns[0], b = ns[ns.length - 1], t = document.createRange();
    t.setStart(a, a === r.startContainer ? r.startOffset : 0); t.setEnd(b, b === r.endContainer ? r.endOffset : b.nodeValue.length);
    const same = !t.compareBoundaryPoints(Range.START_TO_START, r) && !t.compareBoundaryPoints(Range.END_TO_END, r);
    const text = clean(same ? s.toString() : t.toString());
    if (text.length < 2) return false;
    open(t, text); return true;
  };
  document.addEventListener('pointerdown', e => { lastPtr = e.pointerType || 'mouse'; if (!pop.hidden && !pop.contains(tgt(e))) close(); }, true);
  document.addEventListener('mouseup', e => {
    if (tgt(e).closest && tgt(e).closest('[data-aa-ui]')) return;
    setTimeout(() => { if (!pop.hidden) return; if (fromSelection()) return;
      const m = tgt(e).closest && tgt(e).closest('mark[data-annot-id]'); if (m && getSelection().isCollapsed) openEdit(m.dataset.annotId); }, 10);
  });
  document.addEventListener('selectionchange', () => { if (lastPtr !== 'touch' || !pop.hidden) return; clearTimeout(touchT); touchT = setTimeout(fromSelection, 700); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !pop.hidden) { e.preventDefault(); close(true); }
    else if (e.key === 'Escape' && !panel.hidden) setPanel(false);
    else if (e.altKey && e.code === 'KeyA' && pop.hidden) { if (fromSelection()) e.preventDefault(); }
  });
  addEventListener('scroll', place, { passive: true, capture: true });
  addEventListener('resize', place);

  pop.addEventListener('click', e => {
    const b = tgt(e).closest('button'); if (!b || !pend) return;
    if (b.dataset.v !== undefined) save(b.dataset.v);
    else if (b.classList.contains('aa-save')) save();
    else if (b.classList.contains('aa-del')) { const id = pend.key; close(); remove(id); }
    else if (b.classList.contains('aa-cancel')) close(true);
  });
  noteIn.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); save(); } });

  // ---- Panel ----
  tab.addEventListener('click', () => setPanel(true));
  q('.aa-close').addEventListener('click', () => setPanel(false));
  list.addEventListener('click', e => {
    const b = tgt(e).closest('button'), id = b && b.closest('li').dataset.key; if (!id) return;
    if (b.dataset.act === 'del') remove(id);
    else if (b.dataset.act === 'edit') openEdit(id);
    else { const ms = marks(id); if (!ms.length) return; if (narrow()) setPanel(false);
      ms[0].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      ms.forEach(m => m.classList.add('aa-hot')); setTimeout(() => ms.forEach(m => m.classList.remove('aa-hot')), 1600); }
  });
  q('.aa-copy').addEventListener('click', async () => {
    const t = output(); fb.hidden = true;
    try { await navigator.clipboard.writeText(t); tell('Copied ' + notes.length + ' note' + (notes.length === 1 ? '' : 's') + '. Paste into the chat.'); }
    catch (_) { fb.hidden = false; ta.value = t; ta.focus(); ta.setSelectionRange(0, ta.value.length); tell(''); }
  });
  q('.aa-clear').addEventListener('click', e => {
    const b = e.currentTarget;
    if (b.dataset.armed) { clearTimeout(clearT); delete b.dataset.armed; b.textContent = 'Clear'; notes.splice(0).forEach(n => unwrap(n.key)); fb.hidden = true; render(); tell('All notes cleared.'); return; }
    b.dataset.armed = '1'; b.textContent = 'Clear all notes?';
    clearT = setTimeout(() => { delete b.dataset.armed; b.textContent = 'Clear'; }, 4000);
  });

  globalThis.artifactAnnotate = { notes: () => Array.from(notes, n => ({ ...n })), output, version: '0.2.4' };
  render();
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
}
</script>
```
