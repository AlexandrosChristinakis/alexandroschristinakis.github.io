/* Decorative vine around the GitHub form, and the leafy dividers between the demo steps, with their residents. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const STEM = '#648751', SHADOW = '#9baa78';
  const form = document.querySelector('#repo-form');
  if (!form) return;

  const svg = (parent, name) => {
    const node = document.createElementNS(NS, 'svg');
    node.setAttribute('class', name);
    node.setAttribute('aria-hidden', 'true');
    node.setAttribute('focusable', 'false');
    parent.append(node);
    return node;
  };
  const back = svg(document.body, 'vine-trail vine-back');
  const front = svg(document.body, 'vine-trail vine-front');
  const dividers = [...document.querySelectorAll('#step-index > .wrap, #step-rule > .wrap, #step-report > .wrap')]
    .map(wrap => ({ wrap, art: svg(wrap, 'leaf-divider'), id: wrap.parentElement.id, width: 0 }));

  const leaf = (x, y, rot, shade = STEM, scale = 1.15) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${scale})">
      <path d="M0 0C2-5 10-7 14-5C12 2 4 4 0 0Z" fill="${shade}"/>
      <path d="M1 0L11-4" fill="none" stroke="#e5eccd" stroke-width=".6"/></g>`;
  const wave = (x, y, dx, amp) => `C${x + dx * .36} ${y + amp * 1.33} ${x + dx * .64} ${y + amp * 1.33} ${x + dx} ${y}`;
  const stems = d => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${SHADOW}" stroke-width="1" transform="translate(.8 .9)" opacity=".55"/><path d="${d}" stroke="${STEM}" stroke-width="1.9"/></g>`;

  /* The small residents of the vines. */
  const CRITTERS = {
    bird: `<g class="vt-bird">
        <path d="M-15 -3q-6 2-9 7l7-2z" fill="#6f5a43"/>
        <ellipse cx="-4" cy="-8" rx="12" ry="8.5" fill="#8a6d50"/>
        <ellipse cx="-2" cy="-5" rx="8" ry="5.5" fill="#e9c9a1"/>
        <path d="M-12 -10q6-5 12-1q-5 4-12 1z" fill="#6f5a43"/>
        <g class="vt-bird-head"><circle cx="7" cy="-15" r="6.5" fill="#8a6d50"/><circle cx="9" cy="-12.5" r="3.4" fill="#d9714f"/>
        <circle cx="9.2" cy="-16.5" r="1.3" fill="#2b2620"/><circle cx="9.6" cy="-16.9" r=".4" fill="#fff"/><path d="M13 -15l4.5 1.4-4.5 1.2z" fill="#d6a24a"/></g>
        <path d="M-6 0v4M-1 0v4" stroke="#6f5a43" stroke-width="1.1" stroke-linecap="round"/></g>`,
    ladybug: `<g class="vt-crawl"><ellipse cx="0" cy="0" rx="4.6" ry="3.8" fill="#c4533a"/><path d="M0 -3.8v7.6" stroke="#3a2a22" stroke-width=".6"/>
        <circle cx="4.6" cy="0" r="2.1" fill="#2f2924"/><circle cx="-1.8" cy="-1.6" r=".8" fill="#2f2924"/><circle cx="1.7" cy="1.5" r=".8" fill="#2f2924"/><circle cx="-2" cy="1.8" r=".6" fill="#2f2924"/></g>`,
    caterpillar: `<g class="vt-inch">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${-i * 4.2}" cy="${i % 2 ? -.8 : 0}" r="${i ? 3 : 3.4}" fill="${i ? (i % 2 ? '#9cb85c' : '#8aa84f') : '#a9c468'}" stroke="#6f8c3c" stroke-width=".5"/>`).join('')}
        <circle cx="1.2" cy="-.9" r=".7" fill="#2b2620"/><path d="M1 -3l1.5-2.5M-1 -3.2l.2-2.8" stroke="#6f8c3c" stroke-width=".6" stroke-linecap="round"/></g>`,
    snail: `<g class="vt-slide"><path d="M-9 2q8 2.5 20 0q1-3-2-3.5l-15 .3z" fill="#c9b89a"/><path d="M9 -1q2-4 1-7M11 -1q3-3 3.5-6" stroke="#b29f80" stroke-width=".8" fill="none" stroke-linecap="round"/>
        <circle cx="-1" cy="-5" r="7" fill="#b07c4c"/><path d="M-1 -5m-4.8 0a4.8 4.8 0 1 0 4.8-4.8a3 3 0 1 0 1.5 4.5" fill="none" stroke="#7d5330" stroke-width="1"/></g>`,
    butterfly: `<g><g class="vt-wing"><path d="M0 0q-11-14-15-6q-2 7 15 6z" fill="#e8b04c" stroke="#9a6232" stroke-width=".6"/><path d="M0 0q-9 9-12 4q-1-5 12-4z" fill="#f0c977" stroke="#9a6232" stroke-width=".6"/><circle cx="-10" cy="-6" r="1.4" fill="#fff6dc"/></g>
        <g class="vt-wing vt-wing-r"><path d="M0 0q11-14 15-6q2 7-15 6z" fill="#e8b04c" stroke="#9a6232" stroke-width=".6"/><path d="M0 0q9 9 12 4q1-5-12-4z" fill="#f0c977" stroke="#9a6232" stroke-width=".6"/><circle cx="10" cy="-6" r="1.4" fill="#fff6dc"/></g>
        <ellipse cx="0" cy="1" rx="1.3" ry="5" fill="#4a3826"/><path d="M0 -3q-2-4-4-5M0 -3q2-4 4-5" stroke="#4a3826" stroke-width=".6" fill="none"/></g>`,
  };
  // who sits on which divider, and where along it (0 to 1); y is relative to the stem
  const DIVIDER_CRITTERS = {
    'step-index': [['snail', .7, -1.5, -1], ['ladybug', .22, -2.6, 1]],
    'step-rule': [['caterpillar', .3, -3, 1], ['bird', .82, -.5, -1]],
    'step-report': [['butterfly', .66, -16, 1], ['ladybug', .38, -2.6, -1]],
  };
  const put = (x, y, name, flip = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip} 1)">${CRITTERS[name]}</g>`;

  /* A pressed-leaf divider: one slender stem across the section, thinning out at both ends,
     with leaves in loose alternating pairs, a few buds, and a small sprig in the middle. */
  function drawDivider(divider) {
    const { wrap, art, id } = divider;
    const width = wrap.clientWidth;
    if (width < 40 || width === divider.width) return;
    divider.width = width;
    const H = 34, mid = 17;
    art.setAttribute('viewBox', `0 0 ${width} ${H}`);
    const fade = `leaf-fade-${id}`;
    // the stem: a long, low wave so it reads as hand-drawn rather than ruled
    const n = Math.max(3, Math.round(width / 260)), step = width / n;
    let d = `M0 ${mid}`;
    for (let i = 0; i < n; i++) d += wave(i * step, mid, step, i % 2 ? 1.6 : -1.6);
    // leaves: alternate above and below, leaning the way the stem grows (out from the middle)
    const leaves = [], buds = [];
    const gap = 34;
    for (let x = 26, i = 0; x < width - 26; x += gap + (i * 11) % 19, i++) {
      if (Math.abs(x - width / 2) < 34) continue;                      // leave room for the sprig
      const t = x / width, edge = Math.min(t, 1 - t);                  // 0 at the ends, .5 in the middle
      const size = .7 + Math.min(edge, .3) * 1.6;                     // smaller towards the ends
      const up = i % 2 === 0, out = x < width / 2 ? -1 : 1;            // grow outwards from the centre
      const rot = out > 0 ? (up ? -38 : 38) : (up ? -142 : 142);
      const y = mid + Math.sin(x / step * Math.PI) * 1.2;
      const shade = i % 3 === 0 ? '#839e60' : i % 3 === 1 ? STEM : '#9aac78';
      leaves.push(leaf(x, y, rot + (i % 4) * 3, shade, size));
      if (i % 5 === 3) buds.push(`<circle cx="${(x + out * 9).toFixed(1)}" cy="${(y + (up ? 3 : -3)).toFixed(1)}" r="1.6" fill="#d8c27a"/>`);
    }
    // the sprig in the middle: three leaves fanning up and a pair of small berries
    const c = width / 2;
    const sprig = `<g transform="translate(${c.toFixed(1)} ${mid})">
        <path d="M0 0C-1-5 0-9 2-12" fill="none" stroke="${STEM}" stroke-width="1.3" stroke-linecap="round"/>
        ${leaf(1.6, -11, -100, '#839e60', 1.05)}${leaf(.4, -6, -150, STEM, .95)}${leaf(.8, -5, -30, '#9aac78', .95)}
        <circle cx="-4" cy="3.2" r="2.1" fill="#c4533a"/><circle cx="-.6" cy="4.4" r="1.8" fill="#d9714f"/></g>`;
    const residents = (DIVIDER_CRITTERS[id] || []).map(([name, at, dy, flip]) => put(width * at, mid + dy, name, flip)).join('');
    art.innerHTML = `<defs><linearGradient id="${fade}" x1="0" x2="${width}" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop stop-color="${STEM}" stop-opacity="0"/><stop offset=".08" stop-color="${STEM}"/><stop offset=".92" stop-color="${STEM}"/><stop offset="1" stop-color="${STEM}" stop-opacity="0"/></linearGradient></defs>
      <path d="${d}" fill="none" stroke="${SHADOW}" stroke-width="1" transform="translate(.6 .9)" opacity=".4"/>
      <path d="${d}" fill="none" stroke="url(#${fade})" stroke-width="1.5" stroke-linecap="round"/>
      ${leaves.join('')}${buds.join('')}${sprig}${residents}`;
  }
  function drawBar() {
    const root = document.documentElement;
    const zoom = parseFloat(getComputedStyle(root).zoom) || 1;
    const bounds = form.getBoundingClientRect();
    const bar = { l: (bounds.left + scrollX) / zoom, r: (bounds.right + scrollX) / zoom,
      t: (bounds.top + scrollY) / zoom, b: (bounds.bottom + scrollY) / zoom, w: bounds.width / zoom };
    const W = root.clientWidth / zoom, H = Math.ceil(bar.b + 24);
    const layout = [W, bar.l, bar.t, bar.w, bar.b].map(n => Math.round(n * 2)).join(',');
    if (layout === lastBarLayout) return;
    lastBarLayout = layout;
    for (const layer of [back, front]) {
      layer.setAttribute('width', W);
      layer.setAttribute('height', H);
      layer.setAttribute('viewBox', `0 0 ${W} ${H}`);
    }

    const A = root.clientWidth <= 640 ? 6 : 8;
    let backD = '', frontD = '';
    const leaves = [];
    // Wind around the top, right end, and bottom of the GitHub bar.
    const top = bar.t, bot = bar.b, midY = (top + bot) / 2;
    const rad = Math.min((bot - top) / 2 + 9, Math.max(8, W - bar.r - 7));
    const n = Math.max(4, Math.round((bar.w - 40) / 70)), hw = (bar.w - 40) / n;
    let x = bar.l + 20;
    backD += `M${bar.l + 20} ${top}`;
    for (let i = 0; i < n; i++) {
      const inward = i % 2 === 1;                     // dips down over/behind the bar face
      const seg = wave(x, top, hw, inward ? A : -A);
      if (inward && i % 4 === 1) frontD += `M${x} ${top}${seg}`; // this turn passes in front of the bar
      backD += seg;
      if (!inward) leaves.push(leaf(x + hw * .45, top - A, i % 3 ? -30 : -18, i % 2 ? '#839e60' : STEM));
      x += hw;
    }
    // round the right end, outside the bar
    backD += `C${bar.r + rad * .9} ${top - 6} ${bar.r + rad} ${midY - rad * .4} ${bar.r + rad * .55} ${midY}
              C${bar.r + rad * .9} ${midY + rad * .5} ${bar.r + rad * .6} ${bot + 6} ${bar.r - 20} ${bot}`;
    leaves.push(leaf(bar.r + rad * .7, midY - 4, 20, '#839e60'));
    x = bar.r - 20;
    for (let i = 0; i < n; i++) {
      const inward = i % 2 === 1;                     // rises up over/behind the bar face
      const seg = wave(x, bot, -hw, inward ? -A : A);
      if (inward && i % 4 === 3) frontD += `M${x} ${bot}${seg}`;
      backD += seg;
      if (!inward) leaves.push(leaf(x - hw * .55, bot + A, i % 3 ? 150 : 165, i % 2 ? STEM : '#839e60'));
      x -= hw;
    }

    back.innerHTML = stems(backD) + leaves.join('');
    front.innerHTML = (frontD ? stems(frontD) : '') +
      put(bar.l + bar.w * .3, bot + 6, 'ladybug') +
      put(bar.l + 20 + hw * ((n - 1) % 2 ? n - 2 : n - 1) + hw * .5, top - 11, 'bird'); // perched on a crest of the vine
  }

  let frame = 0, lastBarLayout;
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      drawBar();
      dividers.forEach(drawDivider);
    });
  };
  const observer = new ResizeObserver(schedule);
  for (const element of [form, form.closest('.wrap'), ...dividers.map(({ wrap }) => wrap)]) {
    if (element) observer.observe(element);
  }
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  schedule();
})();
