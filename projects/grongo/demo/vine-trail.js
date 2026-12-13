/* Decorative vines around the GitHub form and the horizontal bamboo dividers. */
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
    .map(wrap => ({ wrap, art: svg(wrap, 'bamboo-divider'), id: wrap.parentElement.id, width: 0 }));

  const leaf = (x, y, rot, shade = STEM, scale = 1.15) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${scale})">
      <path d="M0 0C2-5 10-7 14-5C12 2 4 4 0 0Z" fill="${shade}"/>
      <path d="M1 0L11-4" fill="none" stroke="#e5eccd" stroke-width=".6"/></g>`;
  const wave = (x, y, dx, amp) => `C${x + dx * .36} ${y + amp * 1.33} ${x + dx * .64} ${y + amp * 1.33} ${x + dx} ${y}`;
  const stems = d => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${SHADOW}" stroke-width="1" transform="translate(.8 .9)" opacity=".55"/><path d="${d}" stroke="${STEM}" stroke-width="1.9"/></g>`;

  /* the small residents of the vine and the bamboo */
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
  const put = (x, y, name, flip = 1, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${flip} 1)">${CRITTERS[name]}</g>`;
  // which residents sit on which divider, and where along it (0 to 1)
  const DIVIDER_CRITTERS = {
    'step-index': [['snail', .62, 9, -1], ['ladybug', .21, 9.5, 1]],
    'step-rule': [['caterpillar', .34, 7.5, 1], ['bird', .86, 9, -1]],
    'step-report': [['butterfly', .74, 2, 1], ['ladybug', .4, 9.5, -1]],
  };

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

  function drawDivider(divider) {
    const { wrap, art, id } = divider;
    const width = wrap.clientWidth;
    if (width < 24 || width === divider.width) return;
    divider.width = width;
    art.setAttribute('viewBox', `0 0 ${width} 28`);
    const center = 14, caneTop = 9, caneHeight = 10;
    const wood = `bamboo-wood-${id}`, node = `bamboo-node-${id}`;
    const count = Math.max(4, Math.round((width - 16) / 46));
    const pitch = (width - 16) / count;
    const leaves = [], crossings = [], nodes = [];
    let vine = `M8 ${center}`;

    for (let i = 0; i < count; i++) {
      const x = 8 + i * pitch;
      const amp = i % 2 ? 9 : -9;
      vine += wave(x, center, pitch, amp);
      if (i % 3 !== 2) {
        leaves.push(leaf(x + pitch * .48, center + amp, amp < 0 ? -23 : 148, i % 2 ? STEM : '#839e60', .8));
      }
      if (i % 2 === 1 && i < count - 1) {
        crossings.push(`<rect x="${x + pitch - 5}" y="${caneTop}" width="10" height="${caneHeight}" fill="url(#${wood})"/>`);
      }
    }

    for (let x = 28, i = 0; x < width - 18; x += 50 + (i * 7) % 17, i++) {
      nodes.push(`<rect x="${x}" y="${caneTop - .6}" width="3.5" height="${caneHeight + 1.2}" rx="1.4" fill="url(#${node})"/>`);
    }

    art.innerHTML = `<defs>
      <linearGradient id="${wood}" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#8f8466"/><stop offset=".3" stop-color="#c9bc95"/><stop offset=".55" stop-color="#b2a47c"/><stop offset="1" stop-color="#776c50"/></linearGradient>
      <linearGradient id="${node}" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#5e5238"/><stop offset=".4" stop-color="#8f7f58"/><stop offset="1" stop-color="#554a33"/></linearGradient>
      </defs>
      <rect x="2" y="11" width="${width - 4}" height="${caneHeight}" rx="5" fill="#5b4a1d" opacity=".12"/>
      <rect class="bamboo-cane" x="1" y="${caneTop}" width="${width - 2}" height="${caneHeight}" rx="5" fill="url(#${wood})"/>
      ${stems(vine)}${crossings.join('')}${nodes.join('')}${leaves.join('')}
      ${(DIVIDER_CRITTERS[id] || []).map(([name, at, y, flip]) => put(width * at, y, name, flip)).join('')}`;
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
