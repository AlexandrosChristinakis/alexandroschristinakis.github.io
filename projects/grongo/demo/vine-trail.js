/* One vine for the whole page, in the Team Grongo vine style (teamgrongo.com team-vines.js colours and leaf).
   It sprouts at the repo bar, winds around it (in front of the bar on some turns, behind it on others),
   drops down the gutter and weaves over and under every section divider line, zig-zagging down the page. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const STEM = '#648751', SHADOW = '#9baa78';
  const form = document.querySelector('#repo-form');
  if (!form) return;
  const formWrap = form.closest('.wrap') || form.parentElement;
  const dividers = [...document.querySelectorAll('.section:not(.band) > .wrap')];
  const foot = document.querySelector('.tg-footer');

  const mk = cls => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'vine-trail ' + cls);
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    document.body.append(s);
    return s;
  };
  const back = mk('vine-back'), front = mk('vine-front');

  const leaf = (x, y, rot, shade = STEM, s = 1.15) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${s})">
      <path d="M0 0C2-5 10-7 14-5C12 2 4 4 0 0Z" fill="${shade}"/>
      <path d="M1 0L11-4" fill="none" stroke="#e5eccd" stroke-width=".6"/></g>`;
  // Bounding rects are zoomed; the SVG uses unzoomed document coordinates.
  const page = (el, zoom) => {
    const r = el.getBoundingClientRect();
    return { l: (r.left + scrollX) / zoom, t: (r.top + scrollY) / zoom, r: (r.right + scrollX) / zoom, b: (r.bottom + scrollY) / zoom, w: r.width / zoom };
  };

  /* Use a subsegment of the same curve where the stem passes behind a divider. */
  const wave = (x, y, dx, amp, start = 0, end = 1) => {
    const px = t => x + dx * (1.08 * t - .24 * t ** 2 + .16 * t ** 3);
    const py = t => y + 3.99 * amp * t * (1 - t);
    const vx = t => dx * (1.08 - .48 * t + .48 * t ** 2);
    const vy = t => 3.99 * amp * (1 - 2 * t);
    const third = (end - start) / 3;
    const move = start ? `M${px(start)} ${py(start)}` : '';
    return `${move}C${px(start) + vx(start) * third} ${py(start) + vy(start) * third} ${px(end) - vx(end) * third} ${py(end) - vy(end) * third} ${px(end)} ${py(end)}`;
  };

  function draw() {
    frame = 0;
    const root = document.documentElement;
    const zoom = parseFloat(getComputedStyle(root).zoom) || 1;
    const bar = page(form, zoom), wrap = page(formWrap, zoom);
    const garden = foot && page(foot, zoom);
    const gardenHeight = garden ? parseFloat(getComputedStyle(foot, '::before').height) || 100 : 0;
    const lines = dividers.filter(w => w.offsetParent !== null && getComputedStyle(w).borderTopWidth !== '0px')
      .map(w => { const p = page(w, zoom); return { y: p.t, l: p.l, r: p.r, report: w.parentElement.id === 'step-report' }; })
      .filter(p => p.y > bar.b + 74)
      .sort((a, b) => a.y - b.y);
    const W = root.clientWidth / zoom, H = Math.ceil(garden?.b ?? document.body.offsetHeight);
    const layout = JSON.stringify([W, H, bar, wrap.l, wrap.r, garden?.t, gardenHeight, lines], (key, value) => typeof value === 'number' ? Math.round(value * 2) / 2 : value);
    if (layout === lastLayout) return;
    lastLayout = layout;
    for (const s of [back, front]) { s.setAttribute('width', W); s.setAttribute('height', H); s.setAttribute('viewBox', `0 0 ${W} ${H}`); }

    const margin = Math.max(7, Math.min(34, wrap.l * .45));
    const gutL = wrap.l - margin, gutR = wrap.r + margin;
    const compact = root.clientWidth <= 640;
    const A = compact ? 6 : 8;

    let backD = '', frontD = '', rearD = '';
    const leaves = [];

    /* 1. wind around the bar: along the top edge left→right, round the right end, back along the bottom edge */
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

    /* 2. drop from the bar's lower-left corner into the left gutter */
    let cx, cy;
    rearD += `M${bar.l + 20} ${bot}C${bar.l - 4} ${bot + 4} ${gutL + 6} ${bot + 8} ${gutL} ${bot + 34}`;
    cx = gutL; cy = bot + 34;
    leaves.push(leaf(gutL + 2, bot + 20, 120));

    /* 3. zig-zag down through every divider line */
    let side = 'L';
    const posts = [], wraps = [];
    /* a bamboo cane behind every run down the side: it holds the vine, which winds round it */
    const curls = [];
    const CW = compact ? 6 : 9;
    const caneBits = (x0, y, h) => `<rect x="${x0}" y="${y}" width="${CW}" height="${h}" fill="url(#vt-cane)"/>
      <rect x="${x0 + 2.2}" y="${y}" width="1.4" height="${h}" fill="#eae0bd" opacity=".45"/>
      <rect x="${x0 + CW - 2}" y="${y}" width="1.2" height="${h}" fill="#7f7333" opacity=".35"/>`;
    /* a bamboo cane behind every run down the side: nodes, shading, sprays of narrow bamboo leaves */
    const post = (gx, y1, y2) => {
      const x0 = gx - CW / 2, top = y1 - 4, h = y2 - top - 4;
      let nodes = '', n = 0;
      for (let g = top + 30; g < top + h - 10; g += 44 + ((n * 7) % 11), n++) {
        nodes += `<rect x="${x0 - 1}" y="${g - 1.8}" width="${CW + 2}" height="3.6" rx="1.8" fill="url(#vt-node)"/>
          <path d="M${x0 + 1.5} ${g + 2.6}h${CW - 3}" stroke="#e2d6ae" stroke-width=".7" opacity=".5"/>
          <path d="M${x0 + 1.5} ${g - 2.6}h${CW - 3}" stroke="#6f6430" stroke-width=".5" opacity=".35"/>`;
        if (n % 3 === 1 && g > top + 50 && g < top + h - 50) {
          const side = n % 2 ? 1 : -1, sx = side > 0 ? x0 + CW : x0;
          const blade = (rot, len, c) => `<path transform="translate(${sx} ${g}) rotate(${rot}) scale(${side} 1)" d="M0 0q${len * .45}-4.5 ${len}-1q${-len * .5} 3.6 ${-len} 1Z" fill="${c}"/>`;
          const scale = compact ? .6 : 1;
          nodes += blade(-28, 26 * scale, '#97995f') + blade(-8, 21 * scale, n % 2 ? '#b39a62' : '#aaa873') + blade(14, 17 * scale, '#86895a');
        }
      }
      let mark = '';
      if (posts.length === 0 && h > 90) {
        mark = `<path class="vt-cane-mark" transform="translate(${gx} ${top + 51})" d="M-2.6-5Q-.8-8 1.2-5Q3.1-1 1.9 5Q.5 9-1.6 6Q-3.1 3-2.6-5Z" fill="#796b4b" opacity=".2"/>`;
      } else if (posts.length === 1 && h > 90) {
        mark = `<ellipse class="vt-cane-mark" cx="${gx + 1}" cy="${top + 64}" rx=".85" ry="1.15" fill="#50452f" opacity=".48"/>`;
      }
      posts.push(`<g><rect x="${x0 + 2}" y="${top + 3}" width="${CW}" height="${h}" rx="3" fill="#5b4a1d" opacity=".12"/>
        <g>${caneBits(x0, top, h).replace('height', 'rx="3" height')}</g>${mark}${nodes}</g>`);
    };
    /* the vine twists tightly round the cane: crossing in front, then behind, all the way down */
    const stemDown = (gx, y1, y2, caneEnd = y2) => {
      const pitch = 30, R = compact ? 8 : 12;
      if (caneEnd !== null && caneEnd - y1 >= 15) post(gx, y1, caneEnd);
      if (y2 - y1 < 15) return `M${gx} ${y1}L${gx} ${y2}`;
      let d = '';
      const outward = gx === gutL ? -1 : 1;
      for (let k = 0, ya = y1; ya < y2; k++, ya += pitch) {
        const s = k % 2 ? -outward : outward, dy = Math.min(pitch, y2 - ya);
        const radius = R * dy / pitch;
        const c1 = k === 0 ? gx : gx + s * radius * 1.3;
        const c2 = gx + s * radius * (k === 0 ? 2 : 1.3);
        const curve = `C${c1} ${ya + dy * .1} ${c2} ${ya + dy * .9} ${gx} ${ya + dy}`;
        if (k === 0) {
          // Keep the approach and the first turn behind the cane before it wraps to the front.
          rearD += curve;
          d = `M${gx} ${ya + dy}`;
        } else {
          d += curve;
        }
        if (dy < pitch) continue;
        if (k % 2 === 1 && ya + dy + 8 < y2) wraps.push([gx, ya + dy]); // round the back of the cane here
        const ly = ya + dy * .5, lx = gx + ((c1 - gx) + (c2 - gx)) * .375;
        if (k % 3 !== 2) leaves.push(leaf(lx, ly, s < 0 ? 190 + (k % 4) * 12 : -10 - (k % 4) * 12, k % 2 ? '#839e60' : STEM, (compact ? .64 : .9) + (k % 3) * .12));
        if (!compact && k % 5 === 3) curls.push(`M${lx} ${ly}c${s * 6} 1 ${s * 10} -4 ${s * 8} -9c${-s * 1.5} -3.5 ${-s * 5.5} -3 ${-s * 5} 0c${s * .4} 2 ${s * 2.5} 2 ${s * 2.6} .2`);
        if (k % 7 === 5) leaves.push(`<g transform="translate(${lx + s * 4} ${ly + 3})"><path d="M0 0l${s * 3} 4" stroke="${STEM}" stroke-width=".9"/><ellipse cx="${s * 4}" cy="6.5" rx="3" ry="3.6" fill="#f4dde3" stroke="#c98fa0" stroke-width=".7"/><path d="M${s * 2} 5.2q${s * 2} -2 ${s * 4} 0" fill="none" stroke="#839e60" stroke-width="1"/></g>`);
      }
      return d;
    };

    const ground = garden && garden.t + gardenHeight;
    let reportBranch;
    for (const ln of lines) {
      const gx = side === 'L' ? gutL : gutR, ex = side === 'L' ? ln.l : ln.r, dir = side === 'L' ? 1 : -1;
      const turnY = ln.y - 26;
      backD += stemDown(gx, cy, turnY, ln.report && garden ? ground + 4 : turnY);
      // turn onto the line
      backD += `C${gx} ${ln.y - 6} ${gx + dir * 6} ${ln.y} ${ex} ${ln.y}`;
      const len = ln.r - ln.l, m = Math.max(4, Math.round(len / 118)), h = len / m;
      const trim = Math.min(.09, 4 / h);
      let lx = ex;
      for (let i = 0; i < m; i++) {
        const s = i % 2 ? 1 : -1;
        const start = i > 0 && i % 2 === 0 ? trim : 0;
        const end = i < m - 1 && i % 2 === 1 ? 1 - trim : 1;
        backD += wave(lx, ln.y, dir * h, s * A, start, end);
        leaves.push(leaf(lx + dir * h * .45, ln.y + s * A, s < 0 ? (dir > 0 ? -28 : 208) : (dir > 0 ? 152 : 28), i % 2 ? '#839e60' : STEM, compact ? .85 : 1.15));
        lx += dir * h;
      }
      // leave the line into the other gutter
      const og = side === 'L' ? gutR : gutL;
      rearD += `M${lx} ${ln.y}C${og - dir * 6} ${ln.y} ${og} ${ln.y + 6} ${og} ${ln.y + 26}`;
      if (ln.report) reportBranch = { x: gx, y: ln.y };
      cx = og; cy = ln.y + 26; side = side === 'L' ? 'R' : 'L';
    }

    /* 4. plant the final canes at the base of the footer garden */
    if (garden) {
      backD += stemDown(cx, cy, ground + 4);
      if (reportBranch) {
        // The incoming cane is already drawn through to the garden. Wrap the vine around it.
        const { x, y } = reportBranch;
        rearD += `M${x} ${y - 26}V${y + 26}`;
        backD += stemDown(x, y + 26, ground + 4, null);
      }
    } else {
      const s = side === 'L' ? 1 : -1;
      rearD += `M${cx} ${cy}C${cx} ${cy + 22} ${cx + s * 14} ${cy + 30} ${cx + s * 16} ${cy + 20}`;
    }

    const stems = d => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${SHADOW}" stroke-width="1" transform="translate(.8 .9)" opacity=".55"/><path d="${d}" stroke="${STEM}" stroke-width="1.9"/></g>`;
    const wood = `<defs><linearGradient id="vt-cane" x1="0" x2="1"><stop offset="0" stop-color="#8f8466"/><stop offset=".3" stop-color="#c9bc95"/><stop offset=".55" stop-color="#b2a47c"/><stop offset="1" stop-color="#776c50"/></linearGradient><linearGradient id="vt-node" x1="0" x2="1"><stop offset="0" stop-color="#5e5238"/><stop offset=".4" stop-color="#8f7f58"/><stop offset="1" stop-color="#554a33"/></linearGradient></defs>`;
    const wrapSvg = wraps.map(([gx, y]) => caneBits(gx - CW / 2, y - 5, 10)).join('');
    const curlSvg = curls.length ? `<path d="${curls.join('')}" fill="none" stroke="${STEM}" stroke-width="1" stroke-linecap="round"/>` : '';
    back.innerHTML = wood + stems(rearD) + posts.join('') + stems(backD) + wrapSvg + curlSvg + leaves.join('');
    /* a few small residents of the vine */
    const at = (x, y, body, cls = '', flip = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip} 1)"><g class="${cls}">${body}</g></g>`;
    const ladybug = `<g class="vt-crawl"><ellipse cx="0" cy="0" rx="4.6" ry="3.8" fill="#c4533a"/><path d="M0 -3.8v7.6" stroke="#3a2a22" stroke-width=".6"/>
        <circle cx="4.6" cy="0" r="2.1" fill="#2f2924"/><circle cx="-1.8" cy="-1.6" r=".8" fill="#2f2924"/><circle cx="1.7" cy="1.5" r=".8" fill="#2f2924"/><circle cx="-2" cy="1.8" r=".6" fill="#2f2924"/></g>`;
    const caterpillar = `<g class="vt-inch">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${-i * 4.2}" cy="${i % 2 ? -.8 : 0}" r="${i ? 3 : 3.4}" fill="${i ? (i % 2 ? '#9cb85c' : '#8aa84f') : '#a9c468'}" stroke="#6f8c3c" stroke-width=".5"/>`).join('')}
        <circle cx="1.2" cy="-.9" r=".7" fill="#2b2620"/><path d="M1 -3l1.5-2.5M-1 -3.2l.2-2.8" stroke="#6f8c3c" stroke-width=".6" stroke-linecap="round"/></g>`;
    const snail = `<g><path d="M-9 2q8 2.5 20 0q1-3-2-3.5l-15 .3z" fill="#c9b89a"/><path d="M9 -1q2-4 1-7M11 -1q3-3 3.5-6" stroke="#b29f80" stroke-width=".8" fill="none" stroke-linecap="round"/>
        <circle cx="-1" cy="-5" r="7" fill="#b07c4c"/><path d="M-1 -5m-4.8 0a4.8 4.8 0 1 0 4.8-4.8a3 3 0 1 0 1.5 4.5" fill="none" stroke="#7d5330" stroke-width="1"/></g>`;
    const butterfly = `<g class="vt-flutter"><g class="vt-wing"><path d="M0 0q-11-14-15-6q-2 7 15 6z" fill="#e8b04c" stroke="#9a6232" stroke-width=".6"/><path d="M0 0q-9 9-12 4q-1-5 12-4z" fill="#f0c977" stroke="#9a6232" stroke-width=".6"/><circle cx="-10" cy="-6" r="1.4" fill="#fff6dc"/></g>
        <g class="vt-wing vt-wing-r"><path d="M0 0q11-14 15-6q2 7-15 6z" fill="#e8b04c" stroke="#9a6232" stroke-width=".6"/><path d="M0 0q9 9 12 4q1-5-12-4z" fill="#f0c977" stroke="#9a6232" stroke-width=".6"/><circle cx="10" cy="-6" r="1.4" fill="#fff6dc"/></g>
        <ellipse cx="0" cy="1" rx="1.3" ry="5" fill="#4a3826"/><path d="M0 -3q-2-4-4-5M0 -3q2-4 4-5" stroke="#4a3826" stroke-width=".6" fill="none"/></g>`;
    let critters = '';
    critters += at(bar.l + bar.w * .3, bot + 6, ladybug, '');            // a ladybug on the vine under the bar
    critters += `<g transform="translate(${(gutL + CW / 2 + 1).toFixed(1)} ${(bot + 150).toFixed(1)}) rotate(-90)">${caterpillar}</g>`; // inching up the cane
    if (lines[0]) critters += at(lines[0].l + (lines[0].r - lines[0].l) * .58, lines[0].y - 2, snail, '', -1); // a snail on the first divider
    const bl = lines[1] || lines[0];
    if (bl) critters += at(bl.r - (bl.r - bl.l) * .22, bl.y - 12, butterfly, '');                         // a butterfly resting on a leaf
    front.innerHTML = (frontD ? stems(frontD) : '') + critters;
  }

  let frame = 0, lastLayout;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
  const observer = new ResizeObserver(schedule);
  for (const element of [document.body, form, formWrap, ...dividers, foot]) {
    if (element) observer.observe(element);
  }
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  schedule();
})();
