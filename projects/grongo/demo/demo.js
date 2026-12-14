/* G.R.O.N.G.O product demo: add a repo, build the index, change a rule, read the report.
   The backend is faked: everything comes from window.GRONGO_DEMO (demo/data/demo-data.js),
   which holds real G.R.O.N.G.O output copied from recorded runs. */
(() => {
  const D = window.GRONGO_DEMO;
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, text) => {
    const n = tag.startsWith('svg:') ? document.createElementNS(NS, tag.slice(4)) : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.setAttribute('class', v); else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v);
    }
    if (text != null) n.textContent = text;
    return n;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const base = p => p.split('/').pop();

  const CHECKS = ['PD_LOGGING', 'PD_THIRD_PARTY', 'TRACKING_BEFORE_CONSENT', 'PD_UNENCRYPTED',
    'RETENTION_MINIMISATION', 'ERASURE_RIGHTS', 'SPECIAL_CATEGORY', 'PD_EXPOSURE'];
  const CHECK_LABEL = {
    PD_LOGGING: 'LOGGING', PD_THIRD_PARTY: 'THIRD PARTIES', TRACKING_BEFORE_CONSENT: 'CONSENT',
    PD_UNENCRYPTED: 'ENCRYPTION', RETENTION_MINIMISATION: 'RETENTION', ERASURE_RIGHTS: 'ERASURE',
    SPECIAL_CATEGORY: 'SPECIAL DATA', PD_EXPOSURE: 'EXPOSURE', LLM_PROMPTS: 'AI PROMPTS'
  };
  let S = { repo: null, data: null, chunks: [], edit: null, busy: false, groups: [], pos: new Map() };

  /* ---------------- stepper ---------------- */
  const steps = ['add', 'index', 'rule', 'report'];
  function setStep(name, { enable = [], disable = [] } = {}) {
    for (const b of document.querySelectorAll('#stepper button')) {
      const s = b.dataset.step;
      if (disable.includes(s)) b.disabled = true;
      if (enable.includes(s)) b.disabled = false;
      b.classList.toggle('done', steps.indexOf(s) < steps.indexOf(name) && !b.disabled);
    }
    moveThumb(name);
  }
  /* the dark-green pill travels to whichever step you press, and follows you as you scroll */
  const stepper = $('#stepper'), thumb = el('span', { class: 'step-thumb', 'aria-hidden': 'true' });
  stepper.prepend(thumb);
  let here = 'add', scrollTarget = null, scrollFrame = 0;
  const moveThumb = name => {
    const b = stepper.querySelector(`button[data-step="${name}"]`);
    if (!b) return;
    here = name;
    thumb.style.width = b.offsetWidth + 'px';
    thumb.style.transform = `translateX(${b.offsetLeft - 5}px)`;
    stepper.querySelectorAll('button').forEach(button => {
      button.classList.toggle('here', button === b);
      if (button === b) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  };
  const sectionOf = name => $('#step-' + name);
  const anchorOf = section => section.querySelector('h2') || section;
  const header = $('.masthead');
  const headerHeight = () => header.getBoundingClientRect().height;
  const scrollToStep = top => {
    const root = document.scrollingElement;
    scrollTarget = Math.max(0, Math.min(top, root.scrollHeight - root.clientHeight));
    const nearby = Math.abs(scrollY - scrollTarget) <= innerHeight * 2.5;
    window.scrollTo({ top: scrollTarget, behavior: !reduce && nearby ? 'smooth' : 'instant' });
  };
  document.querySelectorAll('#stepper button').forEach(b => b.addEventListener('click', () => {
    const name = b.dataset.step, t = sectionOf(name);
    if (!t || b.disabled) return;
    setStep(name);
    if (name === 'add') scrollToStep(0);
    else if (t.hidden) go(`#step-${name}`);
    else frame(t);
  }));
  const follow = () => {
    scrollFrame = 0;
    if (scrollTarget !== null) {
      if (Math.abs(scrollY - scrollTarget) < 2) scrollTarget = null;
      return;
    }
    const line = headerHeight() + 28;
    let best = 'add';
    for (const name of steps) {
      const t = sectionOf(name);
      if (t && !t.hidden && anchorOf(t).getBoundingClientRect().top <= line) best = name;
    }
    if (best !== here) moveThumb(best);
  };
  const queueFollow = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(follow); };
  addEventListener('scroll', queueFollow, { passive: true });
  addEventListener('scrollend', () => { scrollTarget = null; });
  for (const event of ['wheel', 'touchmove', 'pointerdown', 'keydown']) {
    addEventListener(event, () => { scrollTarget = null; }, { passive: true });
  }
  new ResizeObserver(() => moveThumb(here)).observe(stepper);
  requestAnimationFrame(() => moveThumb('add'));
  const frame = section => {
    scrollToStep(scrollY + anchorOf(section).getBoundingClientRect().top - headerHeight() - 20);
  };
  // show a section (with its reveal animation) without moving the page
  const unveil = id => {
    const section = $(id);
    if (section.hidden) {
      section.classList.remove('reveal');
      section.hidden = false;
      section.classList.add('reveal');
    }
    return section;
  };
  const go = id => frame(unveil(id));

  /* ---------------- step 1: add a repo ---------------- */
  const chips = $('#repo-chips');
  for (const [name, r] of Object.entries(D.repos)) {
    const b = el('button', { type: 'button', class: 'repo-chip' });
    b.append(el('b', {}, name), el('small', {}, r.blurb));
    b.addEventListener('click', () => { $('#repo-input').value = name; $('#repo-form').requestSubmit(); });
    chips.append(b);
  }
  $('#prov-runs').textContent = `${D.source.bench_run} (${D.source.bench_system}) and ${D.source.scan_run}`;

  /* Grongo speaks through the Team Grongo dialogue box (teamgrongo-mascot.js) */
  const speech = { set textContent(t) { if (typeof showDialogue === 'function') showDialogue({ text: `* ${t}` }); } };

  function normalise(v) {
    v = v.trim().replace(/^https?:\/\//, '').replace(/^(www\.)?github\.com\//i, '').replace(/\.git$/, '').replace(/\/+$/, '');
    const hit = Object.keys(D.repos).find(k => k.toLowerCase() === v.toLowerCase());
    return hit || null;
  }

  $('#repo-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (S.busy) return;
    const name = normalise($('#repo-input').value);
    if (!name) {
      const f = $('#repo-form'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
      $('#form-note').textContent = 'Pick a pre-recorded repository below.';
      speech.textContent = 'Pick a repository from the examples below.';
      return;
    }
    await bite(name);
    startRepo(name);
  });

  async function bite(name) {
    S.busy = true;
    const note = $('#form-note');
    note.textContent = '';
    if (reduce) return;

    const stage = $('#bite-stage'), dino = $('#grongo-mascot');
    const bounds = stage.getBoundingClientRect();
    const center = bounds.top + bounds.height * .45;
    if (center > innerHeight - 36 || center < headerHeight()) {
      frame(stage);
      await wait(350);
    }

    const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const from = $('#repo-input').getBoundingClientRect();
    const to = dino.getBoundingClientRect();
    const chip = el('div', { class: 'flying-repo', 'aria-hidden': 'true' }, name);
    chip.style.left = from.left / zoom + 'px';
    chip.style.top = from.top / zoom + 'px';
    document.body.append(chip);
    speech.textContent = `Chomp. Reading ${name}…`;
    await wait(30);
    const x = (to.left + to.width * .45 - from.left) / zoom;
    const y = (to.top + to.height * .35 - from.top) / zoom;
    chip.style.transform = `translate(${x}px, ${y}px) scale(.3) rotate(-25deg)`;
    chip.style.opacity = '.2';
    await wait(650);
    chip.remove();

    stage.classList.add('chomp');
    const crumbs = $('#crumbs');
    for (let i = 0; i < 18; i++) {
      const crumb = el('i');
      const angle = Math.random() * Math.PI * 2, distance = 80 + Math.random() * 140;
      crumb.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      crumb.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
      crumb.style.setProperty('--r', Math.random() * 360 + 'deg');
      crumb.style.background = ['#ddf88b', '#ffd66d', '#9fd8a4'][i % 3];
      crumbs.append(crumb);
    }
    await wait(380);
    stage.classList.remove('chomp');
    dino.classList.add('munch');
    await wait(900);
    crumbs.replaceChildren();
    dino.classList.remove('munch');
    speech.textContent = 'Tasty. Indexing it now.';
  }

  /* ---------------- index map ---------------- */
  const svg = $('#index-map');
  const MODEL = { x: 790, y: 290 }, POLICY = { x: 790, y: 100 };

  function layoutGroups(groups) {
    const cols = groups.length > 8 ? 5 : 4, rows = Math.ceil(groups.length / cols);
    const w = 800 / cols, h = 410 / rows;
    return groups.map((g, i) => ({ ...g, x: 30 + w * (i % cols) + w / 2, y: 22 + h * Math.floor(i / cols) + h / 2 + 6, rx: w / 2 - 10, ry: h / 2 - 22 }));
  }
  function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  function drawMap() {
    svg.innerHTML = '';
    const defs = el('svg:defs');
    svg.append(defs);
    const gl = el('svg:g', { id: 'g-isles' }), gd = el('svg:g', { id: 'g-dust' }), gb = el('svg:g', { id: 'g-beams' }), gc = el('svg:g', { id: 'g-chunks' }), gp = el('svg:g', { id: 'g-packets' });
    svg.append(gl, gd, gb, gc, gp);
    const R = rnd(7);
    for (const g of S.groups) {
      /* each check area is a clean rounded tile */
      g.isle = el('svg:rect', { class: 'isle', x: g.x - g.rx, y: g.y - g.ry - 14, width: g.rx * 2, height: g.ry * 2 + 28, rx: 14 });
      g.label = el('svg:text', { class: 'isle-label', x: g.x, y: g.y - g.ry + 6 }, g.label);
      gl.append(g.isle, g.label);
    }
    const node = (p, label, sub, id) => {
      const g = el('svg:g', { class: 'model-node', id });
      g.append(el('svg:rect', { x: p.x - 58, y: p.y - 30, width: 116, height: 60, rx: 12 }),
        el('svg:text', { x: p.x, y: p.y - 3 }, label), el('svg:text', { x: p.x, y: p.y + 14, style: 'fill:#9fbfb2;font-weight:400;font-size:10px' }, sub));
      svg.append(g); return g;
    };

  }

  function placeChunk(c, idxInGroup) {
    const g = S.groups.find(x => x.key === c.group);
    const cols = Math.max(3, Math.min(4, Math.floor((g.rx * 2 - 24) / 34)));
    const col = idxInGroup % cols, row = Math.floor(idxInGroup / cols);
    return { x: g.x + (col - (cols - 1) / 2) * 34, y: g.y - g.ry + 40 + row * 34 };
  }

  function addChunk(c) {
    const p = S.pos.get(c.id);
    const g = el('svg:g', { class: 'chunk enter', tabindex: '0', transform: `translate(${p.x} ${p.y})` });
    g.append(el('svg:title', {}, `${c.file}\n${c.sub || ''}`),
      el('svg:circle', { class: 'halo', r: 12 }), el('svg:circle', { class: 'ring', r: 12 }), el("svg:circle", { class: "core", r: 12.5 }));
    $('#g-chunks').append(g);
    c.node = g;
  }
  const setChunk = (c, ...cls) => { c.node.setAttribute('class', ['chunk', ...cls].join(' ')); };

  /* a ball flies between a chunk on the map and the G.R.O.N.G.O model card on the right */
  function screenPoint(p) {
    if (p === MODEL) {
      const led = $('#model-card .led') || $('#model-card');
      const r = led.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    const m = svg.getScreenCTM(), pt = svg.createSVGPoint();
    pt.x = p.x; pt.y = p.y;
    const q = pt.matrixTransform(m);
    return { x: q.x, y: q.y };
  }
  async function packet(from, to, color, ms = 520) {
    if (reduce) return;
    const a = screenPoint(from), b = screenPoint(to);
    const dot = el('div', { class: 'feed-ball', style: `background:${color}` });
    document.body.append(dot);
    await new Promise(res => {
      const t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 70;
        const x = (1 - e) ** 2 * a.x + 2 * (1 - e) * e * mx + e * e * b.x;
        const y = (1 - e) ** 2 * a.y + 2 * (1 - e) * e * my + e * e * b.y;
        dot.style.transform = `translate(${x - 6}px, ${y - 6}px) scale(${1 - .25 * Math.sin(Math.PI * e)})`;
        k < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });
    dot.remove();
    if (to === MODEL) { const c = $('#model-card'); c.classList.remove('gulp'); void c.offsetWidth; c.classList.add('gulp'); }
  }

  /* ---------------- counters, log, model ---------------- */
  const counter = (id, v) => { const n = $(id); n.textContent = v; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); };
  function log(html, cls = '') { const li = el('li', { class: cls, html }); $('#log').append(li); $('#log').scrollTop = 1e6; }
  function model(busy, text, pct) {
    $('#model-card').classList.toggle('busy', busy);
    $('#n-model')?.classList.toggle('busy', busy);
    if (text) $('#model-status').textContent = text;
    if (pct != null) $('#model-meter').style.width = pct + '%';
  }
  const phase = t => { $('#map-phase').textContent = t; };
  function actions(id, buttons) {
    const box = $(id); box.innerHTML = '';
    for (const [label, fn, cls] of buttons) { const b = el('button', { type: 'button', class: 'button ' + (cls || 'ghost') }, label); b.addEventListener('click', fn); box.append(b); }
  }

  /* ---------------- step 2: build the index ---------------- */
  function chunksFor(name, r) {
    if (r.kind === 'bench') {
      return r.chunks.map(c => ({ ...c, id: c.item_id, group: c.check, file: c.file_path, sub: `${c.check} · ${c.language}`, state: null }));
    }
    const out = [];
    for (const pr of r.prs) for (const f of pr.files) out.push({ id: pr.pr + ':' + f.path, group: 'pr' + pr.pr, file: f.path, sub: `PR #${pr.pr}`, pr, findings: f.findings });
    return out;
  }

  async function startRepo(name) {
    S = { ...S, repo: name, data: D.repos[name], edit: null };
    S.chunks = chunksFor(name, S.data);
    const isBench = S.data.kind === 'bench';
    S.groups = layoutGroups(isBench
      ? CHECKS.map(k => ({ key: k, label: CHECK_LABEL[k] }))
      : S.data.prs.map(p => ({ key: 'pr' + p.pr, label: '#' + p.pr })));
    const per = {};
    for (const c of S.chunks) { per[c.group] = (per[c.group] || 0); S.pos.set(c.id, placeChunk(c, per[c.group]++)); }

    $('#step-rule').hidden = true; $('#step-report').hidden = true;
    ['#c-chunks', '#c-recheck', '#c-reuse', '#c-flips'].forEach(i => $(i).textContent = '0');
    $('#log').innerHTML = ''; $('#index-actions').innerHTML = ''; $('#cost-card').hidden = true;
    $('#map-repo').textContent = name;

    $('#index-lead').textContent = 'Building the index of'; $('#index-repo').textContent = name;
    setStep('index', { enable: ['index'], disable: ['rule', 'report'] });
    drawMap();
    go('#step-index');
    await wait(500);

    const files = new Set(S.chunks.map(c => c.file)).size;
    phase('fetching');
    $('#c-chunks-label').textContent = isBench ? 'sample excerpts' : 'PR files';
    log(isBench ? `<b>load</b> ${S.chunks.length} benchmark excerpts from ${esc(name)} · a sample, not the full repo` : `<b>fetch</b> ${S.data.prs.length} recent pull requests from ${esc(name)} · held in memory only`);
    await wait(500);
    log(isBench ? `<b>files</b> ${files} files, one excerpt each` : `<b>split</b> ${S.data.prs.length} pull requests → ${S.chunks.length} changed files`);
    phase('embedding');
    document.querySelectorAll('.dust').forEach(d => d.classList.add('on'));
    for (const [i, c] of S.chunks.entries()) { addChunk(c); counter('#c-chunks', i + 1); await wait(70); }
    log(`<b>embed</b> ${S.chunks.length} ${isBench ? 'excerpts' : 'files'} → vectors, grouped by ${isBench ? 'privacy check' : 'pull request'}`);
    await wait(300);

    phase(isBench ? 'checking · policy v1' : 'checking pull requests');
    log(isBench ? `<b>check</b> every excerpt against policy v1 (first run only)` : `<b>check</b> ${S.data.prs.length} pull requests, ${S.chunks.length} files`);
    const n = S.chunks.length;
    for (const [i, c] of S.chunks.entries()) {
      setChunk(c, 'hot');
      model(true, `Checking ${base(c.file)}`, ((i + 1) / n) * 100);
      packet(S.pos.get(c.id), MODEL, '#ffd66d', 380);
      await wait(isBench ? 160 : 140);
      const bad = isBench ? c.v1 === 'yes' || c.raised_v1.length > 0 : c.findings.length > 0;
      c.state = bad ? 'issue' : 'pass';
      setChunk(c, c.state);
    }
    model(false, 'Idle. Baseline verdicts cached in the index.', 100);
    const issues = S.chunks.filter(c => c.state === 'issue').length;
    log(`<b>baseline</b> ${issues} possible issue${issues === 1 ? '' : 's'} · ${n - issues} clear`, issues ? 'warn' : '');
    log(`<b>retention</b> source code dropped from memory; the index keeps vectors, verdicts and cited lines`, 'dim');
    document.querySelectorAll('.dust').forEach(d => d.classList.remove('on'));
    phase('index ready');
    speech.textContent = isBench ? 'Indexed. Now change a rule and I’ll scan only the affected code.' : 'Scanned. Want the report?';

    if (isBench) {
      buildRules();
      unveil('#step-rule');                           // the rule cards are ready below as soon as the index is
      setStep('index', { enable: ['rule'] });
      actions('#index-actions', [['Change a rule', () => { setStep('rule'); go('#step-rule'); }, 'ghost'], ['Baseline report', () => showReport('baseline'), 'ghost']]);
    } else {
      setStep('index', { enable: ['report'] });
      actions('#index-actions', [['Read the report →', () => showReport('scan'), 'ghost']]);
    }
    S.busy = false;
  }

  /* ---------------- step 3: rule change ---------------- */
  function wordsDiff(oldT, newT) {
    if (!oldT) return `<mark>${esc(newT)}</mark>`;
    const old = new Set(oldT.toLowerCase().replace(/[^\w\s-]/g, '').split(/\s+/));
    return newT.split(/(\s+)/).map(w => /\s/.test(w) || old.has(w.toLowerCase().replace(/[^\w-]/g, '')) ? esc(w) : `<mark>${esc(w)}</mark>`).join('');
  }
  function buildRules() {
    const grid = $('#rule-grid'); grid.innerHTML = '';
    const order = [S.data.default_edit, ...S.data.edits.filter(e => e !== S.data.default_edit)];
    for (const eid of order) {
      const e = D.edits[eid];
      const touched = S.chunks.filter(c => c.edit === eid);
      const check = e.check || touched[0]?.check;
      const card = el('button', { type: 'button', class: 'rule-card', 'data-edit': eid });
      card.innerHTML = `<div class="rc-top"><span class="cid">${e.clause ? e.clause : 'P25 (new)'} · ${eid}</span><span class="kind ${e.kind}">${e.kind}</span></div>
        ${e.old ? `<p class="old">${esc(e.old)}</p>` : ''}<p class="new">${e.kind === 'remove' ? 'Clause removed from the policy.' : esc(e.text.replace(/^P25:\s*/, ''))}</p>
        <span class="check">${CHECK_LABEL[check] || check} · touches ${touched.length} chunk${touched.length === 1 ? '' : 's'} here${eid === S.data.default_edit ? ' · ★ try this one' : ''}</span>`;
      card.addEventListener('click', () => chooseRule(eid));
      grid.append(card);
    }
  }

  async function chooseRule(eid) {
    if (S.busy) return;
    S.busy = true; S.edit = eid;
    const e = D.edits[eid];
    document.querySelectorAll('.rule-card').forEach(c => { c.classList.toggle('chosen', c.dataset.edit === eid); c.classList.toggle('picked-away', c.dataset.edit !== eid); });
    $('.rule-diff')?.remove();
    const diff = el('div', { class: 'rule-diff' });
    const newText = e.kind === 'remove' ? '(clause removed)' : e.text.replace(/^P25:\s*/, '');
    diff.innerHTML = `<p class="eyebrow">Policy v1 → v2 · ${e.clause || 'new clause P25'} · ${e.kind}</p>
      <span class="lbl">WAS</span><span class="was">${e.old ? esc(e.old) : '(no such clause)'}</span>
      <span class="lbl">NOW</span><span class="now" id="typed"></span>`;
    $('#rule-grid').prepend(diff);
    frame(diff);
    const typed = $('#typed');
    if (reduce) typed.innerHTML = wordsDiff(e.old, newText);
    else {
      for (let i = 1; i <= newText.length; i += 2) { typed.innerHTML = esc(newText.slice(0, i)) + '<span class="caret"></span>'; await new Promise(r => setTimeout(r, 14)); }
      typed.innerHTML = wordsDiff(e.old, newText);
    }
    speech.textContent = 'New rule. I’ll scan the code it affects.';
    await wait(1100);
    await updateIndex(eid);
  }

  /* ---------------- incremental index update ---------------- */
  async function updateIndex(eid) {
    const e = D.edits[eid];
    const hit = S.chunks.filter(c => c.edit === eid);
    const check = e.check || hit[0]?.check;
    const g = S.groups.find(x => x.key === check);
    const n = S.chunks.length, k = hit.length;


    $('#index-lead').textContent = 'Re-checking only what changed in'; $('#index-repo').textContent = S.repo;
    $('#index-actions').innerHTML = '';
    ['#c-recheck', '#c-reuse', '#c-flips'].forEach(i => $(i).textContent = '0');
    for (const c of S.chunks) setChunk(c, c.state);
    setStep('index', { enable: ['index'] });
    go('#step-index');
    await wait(700);

    phase(`clause ${e.clause || 'P25'} v1 → v2`);
    log(`<b>policy</b> ${e.clause || 'P25'} ${e.kind === 'add' ? 'added' : e.kind === 'remove' ? 'removed' : e.kind + 'ed'} · re-embed 1 clause, not the codebase`);
    const beam = el('svg:path', { class: 'beam', d: `M${POLICY.x - 58} ${POLICY.y} Q ${(POLICY.x + g.x) / 2} ${Math.min(POLICY.y, g.y) - 40} ${g.x} ${g.y}` });

    await wait(600);
    g.isle.classList.add('active'); g.label.classList.add('active');
    $('#g-beams').append(el('svg:circle', { class: 'ripple', cx: g.x, cy: g.y, r: 10 }));
    await wait(500);
    log(`<b>retrieve</b> chunks linked to ${CHECK_LABEL[check] || check} for this clause → <b>${k}</b> of ${n}`);

    const rest = S.chunks.filter(c => !hit.includes(c));
    for (const [i, c] of rest.entries()) { setChunk(c, c.state, 'cached'); if (i % 2 === 0 || i === rest.length - 1) counter('#c-reuse', i + 1); await wait(35); }
    counter('#c-reuse', rest.length);
    log(`<b>reuse</b> ${rest.length} cached verdict${rest.length === 1 ? '' : 's'} untouched by the change`, 'dim');

    $('#cost-card').hidden = false;
    await wait(50);
    $('#cost-all').style.width = '100%'; $('#cost-all-n').textContent = n;
    $('#cost-target').style.width = Math.max(4, (k / n) * 100) + '%'; $('#cost-target-n').textContent = k;
    $('#cost-note').textContent = `${Math.round((1 - k / n) * 100)}% fewer model calls for this change in this repo.`;

    let flips = 0;
    for (const [i, c] of hit.entries()) {
      setChunk(c, 'hot');
      log(`<b>re-embed</b> ${esc(base(c.file))}`, 'dim');
      model(true, `Re-checking ${base(c.file)} under ${e.clause || 'P25'} v2`, (i / k) * 100);
      await wait(550);
      await packet(S.pos.get(c.id), MODEL, '#ffd66d', 560);
      await wait(450);
      model(true, null, ((i + 1) / k) * 100);
      const nowBad = c.v2 === 'yes' || c.raised_v2.length > 0;
      c.state2 = nowBad ? 'issue' : 'pass';
      await packet(MODEL, S.pos.get(c.id), nowBad ? '#ff8a6b' : '#ddf88b', 480);
      counter('#c-recheck', i + 1);
      if (c.flip) {
        flips++; counter('#c-flips', flips);
        setChunk(c, c.state2, 'flipped');
        log(`<b>FLIP</b> ${esc(base(c.file))} · ${c.v1 === 'yes' ? 'possible issue' : 'clear'} → ${c.v2 === 'yes' ? 'possible issue' : 'clear'}`, c.v2 === 'yes' ? 'warn' : '');
      } else {
        setChunk(c, c.state2);
        log(`<b>same</b> ${esc(base(c.file))} · verdict unchanged (${c.v2 === 'yes' ? 'possible issue' : 'clear'})`);
      }
      await wait(250);
    }
    beam.remove();
    g.isle.classList.remove('active'); g.label.classList.remove('active');
    model(false, `Idle. ${k} prompt${k === 1 ? '' : 's'} instead of ${n}.`, 100);
    phase('index up to date');
    log(`<b>done</b> index matches policy v2 · ${flips} verdict${flips === 1 ? '' : 's'} flipped`);
    speech.textContent = flips ? `${flips} verdict${flips === 1 ? '' : 's'} flipped. Report is ready.` : 'Nothing flipped. Still worth knowing, cheaply.';
    setStep('index', { enable: ['report'] });
    actions('#index-actions', [['Read the report →', () => showReport('recheck'), 'ghost'], ['Try another rule', () => { setStep('rule'); go('#step-rule'); document.querySelectorAll('.rule-card').forEach(c => c.classList.remove('picked-away', 'chosen')); }, 'ghost']]);
    S.busy = false;
  }

  /* ---------------- step 4: the report ---------------- */
  function parseAnswer(a) {
    if (!a || !/^Possible issues/.test(a)) return [];
    return a.split(/\n- \[/).slice(1).map(part => {
      const head = part.slice(0, part.indexOf(']'));
      const after = part.slice(part.indexOf(']') + 1);
      const firstLine = after.split('\n')[0].trim();
      const lm = after.match(/\n\s*Lines:\s*([\s\S]*?)(?:\n\s*Why:|$)/);
      const wm = after.match(/\n\s*Why:\s*([\s\S]*)$/);
      return { cite: head, area: firstLine, lines: lm ? lm[1].trim() : '', why: wm ? wm[1].trim() : '' };
    });
  }
  function codeBlock(code, findings, cls = 'hit') {
    const frags = findings.flatMap(f => f.lines.split('\n').map(s => s.trim()).filter(s => s.length > 5));
    const lines = code.split('\n');
    const hits = lines.map(line => {
      const body = line.replace(/^\s*\d+\s{2}/, '').trim();
      return body.length > 3 && frags.some(f => body.includes(f) || (f.includes(body) && body.length > 12));
    });
    const first = hits.indexOf(true), last = hits.lastIndexOf(true);
    const box = el('div', { class: 'code' });
    const from = first < 0 ? 0 : Math.max(0, first - 4), to = first < 0 ? Math.min(lines.length, 10) : Math.min(lines.length, last + 5);
    if (from > 0) box.append(el('div', { class: 'gap' }, '   …'));
    for (let i = from; i < to; i++) box.append(el('div', { class: hits[i] ? cls : '' }, lines[i]));
    if (to < lines.length) box.append(el('div', { class: 'gap' }, '   …'));
    if (first < 0) { const d = el('details', { class: 'gf-raw' }); d.append(el('summary', {}, 'Source excerpt'), box); return d; }
    return box;
  }
  const vpill = v => `<span class="gr-result${v === 'yes' ? ' gr-result-flag' : ''}">${v === 'yes' ? 'Potential issue' : 'No issue identified'}</span>`;

  function reportTable(caption, columns) {
    const table = el('table', { class: 'gr-table' });
    table.innerHTML = `<caption>${esc(caption)}</caption><thead><tr>${columns.map(column => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead>`;
    return table;
  }

  function reportLine(table, file, reference, verdict, detail) {
    const group = table.createTBody();
    const row = group.insertRow();
    row.innerHTML = `<th scope="row">${file}</th><td>${reference}</td><td>${verdict}</td>`;
    if (detail) {
      const cell = group.insertRow().insertCell();
      cell.colSpan = row.cells.length;
      cell.className = 'gr-detail';
      cell.append(detail);
    }
  }

  function reportEvidence(file) {
    const detail = el('details', { class: 'gr-evidence' });
    detail.append(el('summary', { 'aria-label': `Supporting evidence for ${file}` }, 'Supporting evidence'));
    return detail;
  }

  function benchLine(table, c, mode) {
    const useV2 = mode === 'recheck';
    const ans = useV2 ? c.answer_v2 : c.answer_v1;
    const fs = parseAnswer(ans);
    const verdict = useV2 ? c.v2 : c.v1;
    const flagged = (useV2 ? c.state2 : c.state) === 'issue';
    const detail = reportEvidence(c.file);
    detail.insertAdjacentHTML('beforeend', `${useV2 ? `<div class="verdict-swap">Clause ${esc(c.clause || 'P25')} · v1 ${vpill(c.v1)} <span class="arrow" aria-hidden="true">→</span> v2 ${vpill(c.v2)}</div>` : ''}
      ${fs.length ? fs.map(f => `<p class="gf-why"><b>[${esc(f.cite)}] ${esc(f.area)}.</b> ${esc(f.why)}</p>`).join('') : `<p class="gf-why">${flagged ? 'The automated review identified a potential issue. Refer to the model output for the full record.' : 'The automated review identified no issue in this excerpt.'}${useV2 && c.flip && !flagged ? ' The previous finding was cleared under the amended clause.' : ''}</p>`}`);
    const prevFs = useV2 && c.flip && !fs.length ? parseAnswer(c.answer_v1) : [];
    detail.append(codeBlock(c.code, fs.length ? fs : prevFs, fs.length ? 'hit' : 'ok'));
    const raw = el('details', { class: 'gf-raw' });
    raw.innerHTML = `<summary>Model output${useV2 ? ' (versions 1 and 2)' : ''}</summary>${useV2 ? `<pre>v1: ${esc(c.answer_v1)}</pre><pre>v2: ${esc(c.answer_v2)}</pre>` : `<pre>${esc(c.answer_v1)}</pre>`}`;
    detail.append(raw);
    const raised = useV2 ? c.raised_v2 : c.raised_v1;
    const references = new Set([...raised, ...fs.map(f => f.cite)]);
    if (useV2) references.add(c.clause || 'P25');
    const change = useV2 && c.flip ? `<small>${verdict === 'yes' ? 'New finding under the amended clause' : 'Finding cleared under the amended clause'}</small>` : '';
    reportLine(table, `<span class="gf-file">${esc(c.file)}</span><small>${esc(c.language)}</small>`, esc([...references].join(' · ') || '—'), `${vpill(flagged ? 'yes' : verdict)}${change}`, detail);
  }

  let printEvidence = [];
  addEventListener('beforeprint', () => {
    printEvidence = [...document.querySelectorAll('.gr-evidence:not([open]), .gr-evidence .gf-raw:has(.code):not([open])')];
    printEvidence.forEach(detail => { detail.open = true; });
  });
  addEventListener('afterprint', () => {
    printEvidence.forEach(detail => { detail.open = false; });
    printEvidence = [];
  });

  function showReport(mode) {
    const r = S.data, rep = $('#g-report');
    rep.innerHTML = '';
    const head = el('div', { class: 'gr-head' });
    const recordedRun = mode === 'scan' ? D.source.scan_run : D.source.bench_run;
    let title, sub;
    if (mode === 'scan') { title = 'Pull Request Compliance Review'; sub = `Changed files in ${r.prs.length} pull requests`; }
    else if (mode === 'baseline') { title = 'Baseline Compliance Assessment'; sub = 'ACME Internal Data Protection Coding Policy, version 1'; }
    else { const e = D.edits[S.edit]; title = 'Policy Amendment Reassessment'; sub = `Clause ${e.clause || 'P25'}, versions 1 and 2 (amendment ${S.edit})`; }
    head.innerHTML = `<img class="gr-logo" src="./assets/grongo-mark.svg" width="591" height="396" alt="G.R.O.N.G.O."><h3>Memorandum</h3>`;
    head.append(pdfButton(title));
    rep.append(head);
    const meta = el('dl', { class: 'gr-meta' });
    meta.innerHTML = `<div><dt>Subject</dt><dd>${esc(title)}</dd></div><div><dt>Repository</dt><dd>${esc(S.repo)}</dd></div><div><dt>Scope</dt><dd>${esc(sub)}</dd></div><div><dt>Reference</dt><dd>${esc(recordedRun)}</dd></div>`;
    rep.append(meta);

    const summary = el('section', { class: 'gr-summary', 'aria-labelledby': 'gr-summary-title' });
    summary.append(el('h4', { id: 'gr-summary-title' }, 'Review Summary'));
    const totals = el('dl', { class: 'gr-totals' });
    summary.append(totals);
    rep.append(summary);
    const body = el('div', { class: 'gr-body' });
    let foot;

    if (mode === 'scan') {
      const withF = [];
      for (const pr of r.prs) for (const f of pr.files) if (f.findings.length) withF.push({ pr, f });
      const nFiles = r.prs.reduce((a, p) => a + p.files.length, 0);
      const nFindings = withF.reduce((total, { f }) => total + f.findings.length, 0);
      totals.innerHTML = `<div><dt>Pull requests reviewed</dt><dd>${r.prs.length}</dd></div><div><dt>Changed files examined</dt><dd>${nFiles}</dd></div><div><dt>Potential issues</dt><dd>${nFindings}</dd></div><div><dt>GPU energy (${r.seconds} s)</dt><dd>${r.energy_wh} Wh</dd></div>`;
      const findings = reportTable('Findings Requiring Review', ['File and pull request', 'Checks and references', 'Result']);
      for (const { pr, f } of withF) {
        for (const x of f.findings) {
          const detail = reportEvidence(f.path);
          detail.append(el('p', { class: 'gf-why' }, x.why));
          const code = el('div', { class: 'code' });
          for (const [line, hit] of x.evidence) code.append(el('div', { class: hit ? 'hit' : '' }, line));
          detail.append(code);
          const checks = x.checks.map(c => CHECK_LABEL[c] || c).join(' · ');
          const articles = x.articles.map(a => `Art. ${a}`).join(' · ');
          reportLine(findings, `<span class="gf-file">${esc(f.path)}</span><small><a href="${esc(pr.url)}" target="_blank" rel="noopener">PR #${pr.pr}</a> · ${esc(pr.title)}</small>`, `${esc(checks)}<small>${esc(articles)}</small>`, vpill('yes'), detail);
        }
      }
      if (nFindings) body.append(findings);
      else body.append(el('p', { class: 'gr-empty' }, 'The review identified no potential issues.'));
      const pulls = reportTable('Pull requests reviewed', ['Pull request', 'Changed files', 'Result']);
      for (const pr of r.prs) {
        const nf = pr.files.reduce((a, f) => a + f.findings.length, 0);
        reportLine(pulls, `<a href="${esc(pr.url)}" target="_blank" rel="noopener">#${pr.pr}</a><small>${esc(pr.title)}</small>`, pr.files.length ? pr.files.map(f => esc(base(f.path))).join(' · ') : 'No eligible source files', nf ? `<strong>${nf} potential ${nf === 1 ? 'issue' : 'issues'}</strong>` : vpill('no'));
      }
      body.append(pulls);
      foot = `<p><b>Retention.</b> ${esc(r.retention_note)}</p><p><b>Method.</b> Recorded output from ${esc(r.model)} on one V100 GPU. Automated findings are preliminary and subject to human review. This memorandum does not constitute legal advice.</p>`;
    } else if (mode === 'baseline') {
      const bad = S.chunks.filter(c => c.state === 'issue');
      totals.innerHTML = `<div><dt>Code excerpts examined</dt><dd>${S.chunks.length}</dd></div><div><dt>Source files examined</dt><dd>${new Set(S.chunks.map(c => c.file)).size}</dd></div><div><dt>Excerpts flagged</dt><dd>${bad.length}</dd></div><div><dt>Excerpts without findings</dt><dd>${S.chunks.length - bad.length}</dd></div>`;
      const findings = reportTable('Findings Under Policy Version 1', ['Source file', 'Policy references', 'Result']);
      for (const c of bad) benchLine(findings, c, mode);
      body.append(bad.length ? findings : el('p', { class: 'gr-empty' }, 'The review identified no potential issues under policy version 1.'));
      body.append(cachedList(S.chunks.filter(c => c.state !== 'issue'), 'Excerpts without findings'));
      foot = sourceFoot();
    } else {
      const hit = S.chunks.filter(c => c.edit === S.edit), rest = S.chunks.filter(c => c.edit !== S.edit);
      const flips = hit.filter(c => c.flip).length;
      const nowIssues = hit.filter(c => c.state2 === 'issue').length + rest.filter(c => c.state === 'issue').length;
      totals.innerHTML = `<div><dt>Excerpts reassessed</dt><dd>${hit.length}</dd></div><div><dt>Determinations revised</dt><dd>${flips}</dd></div><div><dt>Prior results retained</dt><dd>${rest.length}</dd></div><div><dt>Excerpts flagged after review</dt><dd>${nowIssues}</dd></div>`;
      const e = D.edits[S.edit];
      const pol = el('div', { class: 'gr-policy' });
      pol.innerHTML = `<h4>Amendment to Clause ${esc(e.clause || 'P25')}</h4><dl><div><dt>Prior wording</dt><dd>${esc(e.old || 'Clause absent')}</dd></div><div><dt>Revised wording</dt><dd>${wordsDiff(e.old, e.kind === 'remove' ? 'Clause removed' : e.text.replace(/^P25:\s*/, ''))}</dd></div></dl>`;
      rep.append(pol);
      const findings = reportTable('Excerpts Reassessed', ['Source file', 'Policy references', 'Result']);
      for (const c of [...hit].sort((a, b) => b.flip - a.flip)) benchLine(findings, c, mode);
      body.append(hit.length ? findings : el('p', { class: 'gr-empty' }, 'The amendment affected no excerpts.'));
      body.append(cachedList(rest, 'Excerpts retaining prior results'));
      foot = sourceFoot();
    }
    rep.append(body, el('div', { class: 'gr-foot', html: foot }));
    buildRegister(mode);
    buildRunRecord(mode);
    deck.order = [0, 1, 2]; deck.busy = false; deckLayout();


    setStep('report', { enable: ['report'] });
    go('#step-report');
    setTimeout(measureDeck, 60);
    const acts = [['Review another repository', () => { setStep('add'); $('#repo-input').value = ''; $('#step-add').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); $('#repo-input').focus({ preventScroll: true }); }, 'ghost']];
    if (r.kind === 'bench') acts.unshift(['Change another rule', () => { setStep('rule'); go('#step-rule'); document.querySelectorAll('.rule-card').forEach(c => c.classList.remove('picked-away', 'chosen')); }]);
    else acts.unshift(['Try a rule change on FederatedAI/FATE', () => { $('#repo-input').value = 'FederatedAI/FATE'; window.scrollTo({ top: 0 }); $('#repo-form').requestSubmit(); }]);
    actions('#report-actions', acts);
  }

  /* ---------------- the report trio: memorandum, clause register, run record ---------------- */
  function pdfButton(title) {
    const pdf = el('button', { type: 'button', class: 'button ghost gr-pdf' }, 'Download PDF');
    pdf.addEventListener('click', () => {
      const was = document.title;
      document.title = `G.R.O.N.G.O - ${S.repo.replaceAll('/', ' ')} - ${title}`;
      window.print();
      setTimeout(() => { document.title = was; }, 500);
    });
    return pdf;
  }
  function sheetHead(sheet, kicker, title) {
    const head = el('div', { class: 'gr-head' });
    head.innerHTML = `<img class="gr-logo" src="./assets/grongo-mark.svg" width="591" height="396" alt="G.R.O.N.G.O."><div><p class="sheet-kicker">${esc(kicker)}</p><h3>${esc(title)}</h3></div>`;
    head.append(pdfButton(title));
    sheet.append(head);
  }
  const metaList = rows => { const m = el('dl', { class: 'gr-meta' }); m.innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''); return m; };
  // flagged state of a chunk in this report (re-check uses the amended verdicts for the chunks it touched)
  const flaggedIn = (c, mode) => mode === 'recheck' && c.edit === S.edit ? c.state2 === 'issue' : c.state === 'issue';

  function buildRegister(mode) {
    const sheet = $('#g-register'); sheet.innerHTML = '';
    const r = S.data;
    sheetHead(sheet, 'Policy view', 'Clause Register');
    const body = el('div', { class: 'gr-body' });
    if (r.kind === 'bench') {
      const version = mode === 'recheck' ? `version 2 (amendment ${S.edit})` : 'version 1';
      sheet.append(metaList([['Repository', S.repo], ['Policy', `ACME Internal Data Protection Coding Policy, ${version}`], ['Reference', D.source.bench_run]]));
      // coverage: every privacy check this repository was read against
      const cov = reportTable('Coverage by Privacy Check', ['Privacy check', 'Excerpts examined', 'Flagged']);
      for (const k of CHECKS) {
        const list = S.chunks.filter(c => c.check === k);
        if (!list.length) continue;
        const bad = list.filter(c => flaggedIn(c, mode)).length;
        reportLine(cov, esc(CHECK_LABEL[k] || k), String(list.length), bad ? `<strong>${bad}</strong>` : vpill('no'));
      }
      body.append(cov);
      // every clause the findings cite, with its wording and the files citing it
      const cited = new Map();
      for (const c of S.chunks) {
        if (!flaggedIn(c, mode)) continue;
        const ans = mode === 'recheck' && c.edit === S.edit ? c.answer_v2 : c.answer_v1;
        const refs = new Set(parseAnswer(ans).map(f => f.cite));
        for (const x of (mode === 'recheck' && c.edit === S.edit ? c.raised_v2 : c.raised_v1) || []) refs.add(x);
        for (const ref of refs) { if (!cited.has(ref)) cited.set(ref, []); cited.get(ref).push(c.file); }
      }
      const reg = el('section', { class: 'gr-register' });
      reg.append(el('h4', {}, 'Clauses Cited by Findings'));
      if (!cited.size) reg.append(el('p', { class: 'gr-empty' }, 'No clause was cited: the review identified no potential issues.'));
      const e = S.edit && D.edits[S.edit];
      for (const [ref, files] of [...cited].sort()) {
        const cl = D.clauses[ref];
        const amended = mode === 'recheck' && e && e.clause === ref;
        const text = amended ? (e.kind === 'remove' ? 'Clause removed' : e.text.replace(/^P25:\s*/, '')) : (cl ? cl.text : '');
        const item = el('article', { class: 'gr-clause' + (amended ? ' amended' : '') });
        item.innerHTML = `<header><b>${esc(ref)}</b>${cl ? `<span>${esc(CHECK_LABEL[cl.check] || cl.check)} · GDPR Art. ${esc(cl.articles.join(', '))}</span>` : ''}${amended ? '<em>amended</em>' : ''}</header>
          <p>${esc(text || 'Clause wording not in this record.')}</p>
          <ul>${[...new Set(files)].map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
        reg.append(item);
      }
      body.append(reg);
    } else {
      sheet.append(metaList([['Repository', S.repo], ['Scope', `Changed files in ${r.prs.length} pull requests`], ['Reference', D.source.scan_run]]));
      const byCheck = new Map(), byArticle = new Map();
      for (const pr of r.prs) for (const f of pr.files) for (const x of f.findings) {
        for (const c of x.checks) byCheck.set(c, (byCheck.get(c) || 0) + 1);
        for (const a of x.articles) { if (!byArticle.has(a)) byArticle.set(a, new Set()); byArticle.get(a).add(f.path); }
      }
      const cov = reportTable('Findings by Privacy Check', ['Privacy check', 'Findings', '']);
      for (const [k, n] of byCheck) reportLine(cov, esc(CHECK_LABEL[k] || k), String(n), '');
      body.append(byCheck.size ? cov : el('p', { class: 'gr-empty' }, 'No privacy check raised a finding in these pull requests.'));
      const reg = el('section', { class: 'gr-register' });
      reg.append(el('h4', {}, 'GDPR Articles Cited'));
      for (const [a, files] of [...byArticle].sort()) {
        const item = el('article', { class: 'gr-clause' });
        item.innerHTML = `<header><b>Art. ${esc(a)}</b></header><ul>${[...files].map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
        reg.append(item);
      }
      if (byArticle.size) body.append(reg);
    }
    sheet.append(body, el('div', { class: 'gr-foot', html: '<p><b>Note.</b> Clause wording is quoted from the policy used in the recorded run. Citations are the model\u2019s own and remain subject to human review.</p>' }));
  }

  function buildRunRecord(mode) {
    const sheet = $('#g-run'); sheet.innerHTML = '';
    const r = S.data;
    sheetHead(sheet, 'Engineering view', 'Run Record');
    const body = el('div', { class: 'gr-body' });
    const stat = (label, value, note = '') => `<div class="run-stat"><b>${esc(String(value))}</b><span>${esc(label)}</span>${note ? `<small>${esc(note)}</small>` : ''}</div>`;
    if (r.kind === 'bench') {
      sheet.append(metaList([['Model', `${D.source.bench_system}, one V100 GPU`], ['Repository', S.repo], ['Reference', D.source.bench_run]]));
      const total = S.chunks.length;
      const hit = mode === 'recheck' ? S.chunks.filter(c => c.edit === S.edit).length : total;
      const reused = total - hit;
      const flips = mode === 'recheck' ? S.chunks.filter(c => c.edit === S.edit && c.flip).length : 0;
      const grid = el('div', { class: 'run-grid' });
      grid.innerHTML = stat('excerpts in the index', total) + stat(mode === 'recheck' ? 're-checked' : 'checked (first run)', hit) +
        stat('reused from cache', reused) + stat('verdicts flipped', flips);
      body.append(grid);
      const bars = el('section', { class: 'run-bars' });
      const pct = total ? Math.round((1 - hit / total) * 100) : 0;
      bars.innerHTML = `<h4>Model prompts for this ${mode === 'recheck' ? 'rule change' : 'run'}</h4>
        <div class="run-bar"><span>Re-run everything</span><i style="--w:100%"></i><b>${total}</b></div>
        <div class="run-bar lime"><span>G.R.O.N.G.O, targeted</span><i style="--w:${total ? (hit / total) * 100 : 0}%"></i><b>${hit}</b></div>
        <p>${mode === 'recheck' ? `${pct}% fewer model calls: only the excerpts linked to clause ${esc(D.edits[S.edit].clause)} were asked again.` : 'A first run reads every excerpt once. Later rule changes reuse these verdicts.'}</p>`;
      body.append(bars);
      body.append(el('p', { class: 'run-context' }, `Whole benchmark run for context: ${D.source.bench_items} items, ${D.source.bench_prompts} prompts, ${D.source.bench_seconds} s on one V100.`));
    } else {
      sheet.append(metaList([['Model', `${r.model}, one V100 GPU`], ['Repository', S.repo], ['Reference', D.source.scan_run]]));
      const nFiles = r.prs.reduce((a, p) => a + p.files.length, 0);
      const grid = el('div', { class: 'run-grid' });
      grid.innerHTML = stat('pull requests', r.prs.length) + stat('changed files read', nFiles) + stat('seconds on the GPU', r.seconds) + stat('Wh of GPU energy', r.energy_wh);
      body.append(grid);
    }
    const lines = [...document.querySelectorAll('#log li')].map(li => li.textContent.trim()).filter(Boolean);
    if (lines.length) {
      const log = el('section', { class: 'run-log' });
      log.append(el('h4', {}, 'Run log'));
      const ol = el('ol');
      for (const t of lines) ol.append(el('li', {}, t));
      log.append(ol);
      body.append(log);
    }
    sheet.append(body, el('div', { class: 'gr-foot', html: `<p><b>Retention.</b> ${esc(r.retention_note || 'Source code is held in memory only during the run; the index keeps vectors, verdicts and cited lines.')}</p><p><b>Timing.</b> The demo replays a recorded run; the animation speed is illustrative.</p>` }));
  }

  /* the three sheets sit in a fanned stack; choosing one pulls it out sideways and slides it to the front */
  const deck = { order: [0, 1, 2], busy: false };
  const sheets = () => [$('#g-report'), $('#g-register'), $('#g-run')];
  function deckLayout() {
    const all = sheets();
    deck.order.forEach((idx, pos) => {
      const sh = all[idx];
      sh.classList.remove('pos-0', 'pos-1', 'pos-2');
      sh.classList.add('pos-' + pos);
      if (pos) sh.setAttribute('aria-hidden', 'true'); else sh.removeAttribute('aria-hidden');
    });
    document.querySelectorAll('.deck-tabs button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.sheet === deck.order[0])));
    measureDeck();
  }
  function measureDeck() {
    // the sheets behind take the front sheet's exact height; skip while the section is hidden (it measures 0)
    const h = sheets()[deck.order[0]].offsetHeight;
    if (h) $('#report-deck').style.setProperty('--deck-h', h + 'px');
    else if (!$('#step-report').hidden) requestAnimationFrame(() => setTimeout(measureDeck, 120)); // section just revealed: measure once it has a size
  }
  async function deckShow(idx, animate = true) {
    if (deck.busy || deck.order[0] === idx) { if (!animate) deckLayout(); return; }
    const pos = deck.order.indexOf(idx), sh = sheets()[idx];
    if (animate && !reduce) {
      deck.busy = true;
      sh.classList.add('pulled');                    // out to its side, clear of the stack
      await wait(300);
    }
    deck.order.splice(pos, 1);
    deck.order.unshift(idx);
    deckLayout();
    if (animate && !reduce) {
      await wait(30);
      sh.classList.remove('pulled');                 // and in to the front
      await wait(560);
      deck.busy = false;
    }
  }
  document.querySelectorAll('.deck-tabs button').forEach(b => b.addEventListener('click', () => deckShow(+b.dataset.sheet)));
  // a sheet at the back is one big button: a click anywhere on it (even on a link inside) just brings it forward
  sheets().forEach((sh, i) => sh.addEventListener('click', ev => {
    if (deck.order[0] === i) return;
    ev.preventDefault(); ev.stopPropagation();
    deckShow(i);
  }, true));
  new ResizeObserver(measureDeck).observe($('#g-report'));
  new ResizeObserver(measureDeck).observe($('#g-register'));
  new ResizeObserver(measureDeck).observe($('#g-run'));

  function cachedList(list, label) {
    const d = el('details', { class: 'cached-list' });
    d.innerHTML = `<summary>${esc(label)} (${list.length})</summary><ul>${list.map(c => `<li><i class="${c.state === 'issue' ? 'issue' : ''}"></i>${esc(c.file)} <span>· ${esc(CHECK_LABEL[c.check] || c.check)}</span></li>`).join('')}</ul>`;
    return d;
  }
  const sourceFoot = () => `<p><b>Method.</b> Recorded output from ${esc(D.source.bench_system)} on one V100 GPU (${D.source.bench_items} benchmark items, ${D.source.bench_prompts} prompts, ${D.source.bench_seconds} s). Source excerpts represent the merged version of each change.</p><p><b>Review status.</b> Independent benchmark annotation is in progress. Automated findings and changes in result remain subject to human review. This memorandum does not constitute legal advice.</p>`;

  /* ---------------- deep link: ?repo=owner/name&edit=E01 ---------------- */
  const q = new URLSearchParams(location.search);
  if (q.get('repo')) {
    $('#repo-input').value = q.get('repo');
    setTimeout(async () => {
      const name = normalise(q.get('repo')); if (!name) return;
      await bite(name); await startRepo(name);
      const ed = q.get('edit');
      if (ed && S.data.edits?.includes(ed)) { setStep('rule'); go('#step-rule'); await wait(600); await chooseRule(ed); if (q.has('report')) showReport('recheck'); }
      else if (q.has('report')) showReport(S.data.kind === 'scan' ? 'scan' : 'baseline');
      if (q.has('report') && +q.get('sheet')) { await wait(900); deckShow(+q.get('sheet')); }
    }, 400);
  }
})();
