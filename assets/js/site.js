(function () {
  'use strict';
  var D = window.SITE_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var SVG = 'http://www.w3.org/2000/svg';
  var ORANGE = '#e8601a', GREY = '#7c828b', INK = '#15171a', INK2 = '#464b53', RULE = '#d5d9de';

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) { if (attrs[k] !== undefined && attrs[k] !== null) node.setAttribute(k, attrs[k]); }
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function svg(tag, attrs, text) {
    var node = document.createElementNS(SVG, tag);
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  /* A design by its number, as in the paper: design 0 is the robot's original hardware */
  function designName(d) { return d === 0 ? 'Original hardware' : 'Design ' + d; }

  /* Top bar border once the page scrolls */
  var bar = $('.topbar');
  function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Photos and frames named in data.js */
  $$('img[data-photo]').forEach(function (img) {
    var src = D.photos[img.getAttribute('data-photo')];
    if (src) img.src = src;
  });

  /* Reveal on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (n) { io.observe(n); });
  } else {
    $$('.reveal').forEach(function (n) { n.classList.add('in'); });
  }

  /* Hero board: the loop of How it works, played as a video laid out like Fig. 2 of the paper. The video
     (tools/compose_loop.py) has the pictures; the words, the code, the checks and the arrows are drawn here, at the
     times in D.hero.cues. A pane keeps the last turn it showed until the loop comes round to it again. */
  var board = (function () {
    var root = $('#board');
    if (!root || !D.hero) return null;
    var H = D.hero, L = D.loop, cues = H.cues, STAGES = ['op', 'rd', 'ck', 'mt'];
    var panes = {}, shownTurn = {}, typed = [], typedCount = -1, lit = {};
    STAGES.forEach(function (k) { panes[k] = $('.pane.' + k, root); });
    var arcs = $$('.board-ring .arc', root);
    var caret = el('span', { 'class': 'caret' });

    function where(t) {
      var i = 0;
      for (var k = 0; k < cues.length; k++) if (t >= cues[k].op[0]) i = k;
      var c = cues[i], stage = 'op', span = [c.op[0], c.op[2]];
      STAGES.slice(1).forEach(function (s) { if (c[s] && t >= c[s][0]) { stage = s; span = c[s]; } });
      return { turn: i, cue: c, stage: stage, at: STAGES.indexOf(stage), end: span[span.length - 1], final: !c.rd };
    }

    function fill(pane, i) {
      if (shownTurn[pane] === i) return;
      shownTurn[pane] = i;
      var p = panes[pane];
      $('.tag', p).textContent = i < 0 ? '' : designName(pane === 'op' ? i : i + 1);
      if (pane === 'op') {
        var t = L[i], limit = $('.limit', p);
        $('.cam img', p).src = t.operate.frame;
        $('.cam figcaption', p).textContent = 'its ' + t.operate.camera.split(',')[0].toLowerCase();
        limit.textContent = '';
        if (t.final) {
          limit.appendChild(el('b', {}, '\u2713 '));
          limit.appendChild(document.createTextNode(t.limit));
          limit.appendChild(el('small', {}, t.fix));
        } else {
          limit.textContent = t.limit;
        }
      } else if (pane === 'rd') {
        var code = $('.src', p);
        $('.fix', p).textContent = i < 0 ? '' : L[i].fix;
        code.textContent = '';
        typed = [];
        typedCount = -1;
        if (i < 0) return;
        H.turns[i].code.forEach(function (line) {
          var kind = { file: 'file', hl: 'hl', '+': 'add', '-': 'del' }[line[0]] || '';
          var row = el('span', { 'class': 'ln ' + kind }), text = el('span', { 'class': 'tx' });
          var mark = null;
          if (line[0] === 'file') {
            row.appendChild(text);
            mark = row.appendChild(el('small', {}, line[2]));
          } else {
            row.appendChild(el('i', {}, line[0] === '+' ? '+' : line[0] === '-' ? '\u2212' : ''));
            row.appendChild(text);
          }
          code.appendChild(row);
          typed.push({ row: row, text: text, full: line[1], mark: mark });
        });
      } else if (pane === 'ck') {
        checkShown = -1;
        $('.builder', p).style.display = i < 0 ? 'none' : '';
      }
    }

    /* The builder's checks of one preview: which check of how many, four rows (passed, sent back, or never reached
       after a failed CAD build) that come up one after another, and the verdict. */
    var checkShown = -1, checkRows = $$('.checks li', panes.ck);
    function showCheck(i, k, share) {
      var tries = L[i].check.tries, tr = tries[k], key = i * 10 + k;
      if (checkShown !== key) {
        checkShown = key;
        $('.bhead', panes.ck).textContent = tries.length > 1 ? 'Builder check ' + (k + 1) + ' of ' + tries.length : 'Builder check';
        tr.rows.forEach(function (row, r) {
          checkRows[r].textContent = row[1];
          checkRows[r].className = row[0] === true ? '' : row[0] === false ? 'fail' : 'skip';
        });
        var foot = $('.bfoot', panes.ck);
        foot.textContent = tr.ok ? 'Passed' : 'Sent back to the agent';
        foot.className = 'bfoot' + (tr.ok ? ' ok' : '');
      }
      checkRows.forEach(function (li, r) { li.classList.toggle('later', share < 0.06 + r * 0.12); });
      $('.bfoot', panes.ck).classList.toggle('later', share < 0.58);
    }

    function type(share) {  // the first `share` of the code's characters, with a caret while it is being written
      var total = 0;
      typed.forEach(function (l) { total += l.full.length; });
      var n = Math.round(Math.max(0, Math.min(1, share)) * total);
      if (n === typedCount) return;
      typedCount = n;
      var left = n;
      typed.forEach(function (l) {
        l.row.style.display = left > 0 || n === total ? '' : 'none';
        l.text.textContent = l.full.slice(0, Math.max(0, left));
        if (left > 0 && left <= l.full.length && n < total) l.text.appendChild(caret);
        if (l.mark) l.mark.style.visibility = left > l.full.length || n === total ? '' : 'hidden';
        left -= l.full.length;
      });
    }

    function render(t) {
      var w = where(t);
      STAGES.forEach(function (pane, k) {
        fill(pane, pane === 'op' ? w.turn : (!w.final && w.at >= k ? w.turn : w.turn - 1));
        var now = pane === w.stage;
        if (lit[pane] !== now) { lit[pane] = now; panes[pane].classList.toggle('now', now); }
      });
      panes.op.classList.toggle('seen', t >= w.cue.op[1]);
      type(w.stage === 'rd' ? (t - w.cue.rd[0]) / ((w.cue.rd[1] - w.cue.rd[0]) * 0.72) : 1);
      if (shownTurn.ck >= 0) {
        var c = cues[shownTurn.ck], last = c.tries.length - 1;
        if (shownTurn.ck === w.turn && w.stage === 'ck') {  // the check under way, and how far it has got
          var k = 0;
          while (k < last && t >= c.tries[k + 1]) k++;
          var from = c.tries[k], to = k < last ? c.tries[k + 1] : c.ck[1];
          showCheck(shownTurn.ck, k, (t - from) / (to - from));
        } else {
          showCheck(shownTurn.ck, last, 1);
        }
      }
      arcs.forEach(function (arc, k) {  // each arrow draws itself in the last half second of the step it leaves
        var share = w.final ? 0 : k < w.at ? 1 : k > w.at ? 0 : Math.max(0, Math.min(1, (t - (w.end - 0.5)) / 0.45));
        arc.style.strokeDashoffset = String(1 - share);
        arc.classList.toggle('full', share >= 1);
      });
    }

    return {
      root: root, render: render, poster: H.poster, turnAt: function (t) { return where(t).turn; },
      captions: cues.map(function (c, i) { return [c.op[0], H.turns[i].caption]; })
    };
  })();

  /* Hero: the board and the real-robot clip take turns; captions follow the video. */
  var heroClips = {
    sim: { video: $('#hero-sim'), speed: '', cues: board ? board.captions : [[0, '']] },
    real: {
      video: $('#hero-real'), speed: 'Real robot, 2.5× speed',
      cues: [
        [0, 'The original gripper cannot hold a box wider than it opens.'],
        [6.0, 'The agent designs sleeves for its own fingers, and they are 3D printed.'],
        [9.76, 'Wearing the sleeves, the robot lifts the box.']
      ]
    }
  };
  var heroCaption = $('#hero-caption'), heroSpeed = $('#hero-speed');
  var heroNow = 'sim', heroCue = 0, heroInView = true, heroFrame = 0;

  function heroPlay(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function heroCaptionTo(text) {
    heroCaption.classList.add('fade');
    setTimeout(function () { heroCaption.textContent = text; heroCaption.classList.remove('fade'); }, 220);
  }
  function heroTick() {  // the board follows the video frame by frame while it plays
    heroFrame = 0;
    var v = heroClips.sim.video;
    if (heroNow !== 'sim') return;
    board.render(v.currentTime);
    if (!v.paused && !v.ended) heroFrame = requestAnimationFrame(heroTick);
  }
  function heroShow(name) {
    var clip = heroClips[name], other = heroClips[name === 'sim' ? 'real' : 'sim'];
    heroNow = name; heroCue = 0;
    other.video.pause(); other.video.classList.remove('on');
    if (clip.video.preload === 'none') { clip.video.preload = 'auto'; clip.video.load(); }
    clip.video.currentTime = 0; clip.video.classList.add('on');
    if (heroInView) heroPlay(clip.video);
    heroSpeed.textContent = clip.speed;
    heroSpeed.classList.toggle('off', !clip.speed);
    if (board) {
      board.root.classList.toggle('off', name !== 'sim');
      if (name === 'sim') board.render(0);
    }
    heroCaptionTo(clip.cues[0][1]);
    $$('#hero-switch button').forEach(function (b) {
      var on = b.getAttribute('data-clip') === name;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  if (heroClips.sim.video) {
    /* until the video plays (or if it never does), the board and caption match the poster, a moment when every pane
       has something in it; the first frame played takes them back to the start */
    if (board) {
      var started = !heroClips.sim.video.paused, t0 = started ? heroClips.sim.video.currentTime : board.poster;
      heroCue = board.turnAt(t0);
      board.render(t0);
      if (started) heroFrame = requestAnimationFrame(heroTick);  // autoplay may begin before this script runs
    }
    heroCaption.textContent = heroClips.sim.cues[heroCue][1];
    Object.keys(heroClips).forEach(function (name) {
      var clip = heroClips[name];
      clip.video.loop = false;
      clip.video.addEventListener('ended', function () { if (heroNow === name) heroShow(name === 'sim' ? 'real' : 'sim'); });
      clip.video.addEventListener('timeupdate', function () {
        if (heroNow !== name) return;
        var t = clip.video.currentTime, i = 0;
        for (var k = 0; k < clip.cues.length; k++) if (t >= clip.cues[k][0]) i = k;
        if (i !== heroCue) { heroCue = i; heroCaptionTo(clip.cues[i][1]); }
        if (name === 'sim' && board) board.render(t);
      });
    });
    if (board) {
      heroClips.sim.video.addEventListener('playing', function () { if (!heroFrame) heroFrame = requestAnimationFrame(heroTick); });
      heroClips.sim.video.addEventListener('seeked', function () { if (heroNow === 'sim') board.render(heroClips.sim.video.currentTime); });
    }
    /* fetch the real-robot clip once the simulation is playing */
    heroClips.sim.video.addEventListener('playing', function once() {
      heroClips.sim.video.removeEventListener('playing', once);
      var real = heroClips.real.video;
      if (real.preload === 'none') { real.preload = 'auto'; real.load(); }
    });
    $$('#hero-switch button').forEach(function (b) {
      b.addEventListener('click', function () { heroShow(b.getAttribute('data-clip')); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroInView = entries[0].isIntersecting;
        var v = heroClips[heroNow].video;
        if (heroInView) heroPlay(v); else v.pause();
      }).observe($('.hero-screen'));
    }
  }

  /* Videos below the fold play only while visible */
  var videos = $$('video.autoplay');
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
        else e.target.pause();
      });
    }, { threshold: 0.35 });
    videos.forEach(function (v) { vo.observe(v); });
  }

  /* Chart: tasks completed by number of redesigns */
  (function () {
    var host = $('#chart-cumulative'); if (!host) return;
    var narrow = host.parentNode.clientWidth < 520;
    var values = D.cumulative;
    var labels = narrow ? [['Original'], ['Up to 1', 'redesign'], ['Up to 2', 'redesigns'], ['Any', 'number']]
      : [['Original hardware'], ['Up to 1 redesign'], ['Up to 2 redesigns'], ['Any number']];
    var W = narrow ? 360 : 640, base = narrow ? 236 : 250, top = 42, maxH = base - top, total = 36;
    var bw = narrow ? 62 : 104, gap = narrow ? 30 : 54, x0 = narrow ? 4 : 8, fs = narrow ? 14 : 13.5;
    host.setAttribute('viewBox', '0 0 ' + W + ' ' + (narrow ? 290 : 300));
    host.appendChild(svg('line', { x1: 0, x2: W, y1: base, y2: base, stroke: INK, 'stroke-width': 1 }));
    host.appendChild(svg('line', { x1: 0, x2: W, y1: top, y2: top, stroke: RULE, 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
    host.appendChild(svg('text', { x: 0, y: top - 8, 'text-anchor': 'start', 'font-size': 13, fill: GREY }, 'all 36 tasks'));
    values.forEach(function (v, i) {
      var h = maxH * v / total, x = x0 + i * (bw + gap);
      host.appendChild(svg('rect', { x: x, y: base - h, width: bw, height: h, fill: i === 0 ? GREY : ORANGE, rx: 1 }));
      host.appendChild(svg('text', { x: x + bw / 2, y: base - h - 10, 'text-anchor': 'middle', 'font-size': narrow ? 22 : 24, 'font-weight': 650, fill: INK }, String(v)));
      labels[i].forEach(function (line, k) {
        host.appendChild(svg('text', { x: x + bw / 2, y: base + 22 + k * (fs + 3), 'text-anchor': 'middle', 'font-size': fs, fill: INK2 }, line));
      });
    });
  })();

  /* Chart: the two ablations */
  (function () {
    var host = $('#chart-ablation'); if (!host) return;
    var rows = [['HardwareRSI', 21, ''], ['Allowed one redesign', 9, '43%'], ['Told to design before operating', 5, '24%']];
    var narrow = host.parentNode.clientWidth < 420;
    var maxW = narrow ? 250 : 330;
    if (narrow) host.setAttribute('viewBox', '0 0 360 210');
    rows.forEach(function (r, i) {
      var y = 14 + i * 66, w = maxW * r[1] / 21;
      host.appendChild(svg('text', { x: 0, y: y, 'font-size': 14, 'font-weight': 560, fill: INK }, r[0]));
      host.appendChild(svg('rect', { x: 0, y: y + 10, width: maxW, height: 22, fill: '#e3e6ea', rx: 1 }));
      host.appendChild(svg('rect', { x: 0, y: y + 10, width: w, height: 22, fill: i === 0 ? ORANGE : GREY, rx: 1 }));
      host.appendChild(svg('text', { x: maxW + 12, y: y + 27, 'font-size': 18, 'font-weight': 650, fill: INK }, r[1] + ' of 21'));
      if (r[2]) host.appendChild(svg('text', { x: maxW + 12, y: y + 8, 'font-size': 12.5, fill: GREY }, r[2]));
    });
  })();

  /* The assembly chain: first the original hardware and every design the robot built for it (labels on the tiles),
     then the last design doing the job, with the step being done lit up. Times come from tools/encode_video.py
     (chain_grid). */
  (function () {
    var video = $('#chain-video'), items = $$('#chain-steps li'); if (!video || !items.length) return;
    var tiles = $('#chain-tiles'), caption = $('#chain-caption');
    var ZOOM = 7.2;
    var captions = [[0, 'The original hardware and every design the robot built for this job, each replaying the attempt that got furthest.'],
                    [ZOOM, 'Design 10, the last of them, does the whole job.']];
    var at = items.map(function (li) { return parseFloat(li.getAttribute('data-at')); });
    var step = -2, said = -1;
    function mark() {
      var t = video.currentTime, i = -1, c = 0;
      for (var k = 0; k < at.length; k++) if (t >= at[k]) i = k;
      for (var j = 0; j < captions.length; j++) if (t >= captions[j][0]) c = j;
      tiles.classList.toggle('off', t >= ZOOM);
      if (c !== said) {
        said = c;
        caption.classList.add('fade');
        setTimeout(function () { caption.textContent = captions[said][1]; caption.classList.remove('fade'); }, 220);
      }
      if (i === step) return;
      step = i;
      items.forEach(function (li, k) { li.classList.toggle('now', k === i); });
    }
    video.addEventListener('timeupdate', mark);
    mark();
  })();

  /* Chart: steps cut after the first success, one column per task (practice grey, a new design orange) */
  (function () {
    var host = $('#chart-after'); if (!host || !D.after) return;
    var rows = D.after, n = rows.length;
    var narrow = host.parentNode.clientWidth < 520;
    var W = narrow ? 380 : 720, H = narrow ? 260 : 280, left = narrow ? 34 : 40, top = 22, base = H - 26;
    var span = 0.75, fs = narrow ? 12 : 12.5;
    host.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var y = function (share) { return base - (base - top) * share / span; };
    [0, 0.25, 0.5, 0.75].forEach(function (v) {
      host.appendChild(svg('line', { x1: left, x2: W, y1: y(v), y2: y(v), stroke: v ? RULE : INK, 'stroke-width': 1 }));
      host.appendChild(svg('text', { x: left - 6, y: y(v) + 4, 'text-anchor': 'end', 'font-size': fs, fill: GREY }, Math.round(v * 100) + '%'));
    });
    var slot = (W - left - 4) / n, bw = Math.max(4, slot * 0.62);
    var totals = rows.map(function (r) { return r.cuts.reduce(function (a, c) { return a + c.share; }, 0); });
    rows.forEach(function (r, i) {
      var x = left + 4 + i * slot + (slot - bw) / 2, acc = 0;
      var g = svg('g', {});
      g.appendChild(svg('title', {}, r.name + ': ' + r.first + ' → ' + r.best + ' steps'));
      r.cuts.forEach(function (c) {
        g.appendChild(svg('rect', { x: x, y: y(acc + c.share), width: bw, height: y(acc) - y(acc + c.share),
                                    fill: c.kind === 'hardware' ? ORANGE : GREY }));
        acc += c.share;
      });
      host.appendChild(g);
    });
    var sorted = totals.slice().sort(function (a, b) { return a - b; });
    var median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    host.appendChild(svg('line', { x1: left, x2: W, y1: y(median), y2: y(median), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }));
    host.appendChild(svg('text', { x: W, y: y(median) - 7, 'text-anchor': 'end', 'font-size': fs + 1, 'font-weight': 650, fill: INK },
                         'median ' + Math.round(median * 100) + '%'));
    host.appendChild(svg('text', { x: left + 4, y: H - 6, 'font-size': fs, fill: GREY }, n + ' tasks, largest cut first'));
  })();

  /* How it works: the loop of the paper's Fig. 2, run through the five redesigns of the bin task (D.loop, from
     content/loop.json). Each card holds one layer per turn. On wide screens a highlight walks the loop, and each card
     changes to the next turn when the highlight reaches it, so the cards always read as one pass around the loop.
     The walk runs while the loop is on screen; Pause stops it, picking a turn stops it on that turn, Play resumes.
     With reduced motion it starts paused. */
  (function () {
    var ring = $('#loop-ring'); if (!ring || !D.loop) return;
    var T = D.loop, cards = $$('.stage-card', ring), arcs = $$('.ring .arc', ring);
    var strip = $('#loop-turns'), play = $('#loop-play');
    var PARTS = ['operate', 'redesign', 'check', 'mount'];
    var DWELL = [4200, 3200, 3200, 3200], HOLD = 5600;
    var wide = window.matchMedia('(min-width: 981px)');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var turn = 0, stage = 0, timer = null, paused = still.matches, inView = false;
    var ICON = { play: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1 L9 5 L2 9 z"/></svg>',
                 pause: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1 h2.3 v8 h-2.3 z M5.7 1 h2.3 v8 h-2.3 z"/></svg>' };

    function label(text) { return el('span', { class: 'label' }, text); }
    function shot(src, alt, caption, wideShot) {
      var f = el('figure', { class: 'shot' + (wideShot ? ' wide' : '') });
      f.appendChild(el('img', { src: src, alt: alt, loading: 'lazy' }));
      if (caption) f.appendChild(el('figcaption', {}, caption));
      return f;
    }
    function note(title, text, original) {
      var p = el('p', { class: 'note', title: original, lang: 'en' });
      p.appendChild(label(title));
      p.appendChild(document.createTextNode(text));
      return p;
    }
    var build = {
      operate: function (o) {
        var L = el('div', { class: 'layer' }), box = el('div');
        L.appendChild(shot(o.frame, o.camera + ', as the agent received it', o.camera));
        var rep = el('div', { class: 'report' });
        rep.appendChild(label('The robot reported'));
        o.report.forEach(function (r) {
          var c = el('code');
          c.appendChild(el('b', {}, r.tool));
          c.appendChild(document.createTextNode(r.text));
          rep.appendChild(c);
        });
        box.appendChild(rep);
        box.appendChild(note('Its notes', o.note, o.note_zh));
        L.appendChild(box);
        return L;
      },
      redesign: function (r) {
        var L = el('div', { class: 'layer solo' });
        var files = el('div', { class: 'files' });
        r.files.forEach(function (f) {
          var s = el('span', { class: f[1] }, f[0]);
          if (f[1] !== 'same') s.appendChild(el('small', {}, f[1] === 'new' ? 'new' : 'edited'));
          files.appendChild(s);
        });
        L.appendChild(files);
        r.code.forEach(function (c) {
          var w = el('div', { class: 'code' });
          w.appendChild(el('div', { class: 'file' }, c.file));
          var pre = el('pre');
          c.lines.forEach(function (ln) {
            var s = el('span', { class: 'ln ' + ({ hl: 'hl', '+': 'add', '-': 'del' }[ln[0]] || '') });
            s.appendChild(el('i', { 'aria-hidden': 'true' }, ln[0] === '+' ? '+' : ln[0] === '-' ? '−' : ''));
            s.appendChild(document.createTextNode(ln[1]));
            pre.appendChild(s);
          });
          w.appendChild(pre);
          L.appendChild(w);
        });
        return L;
      },
      check: function (c) {
        var L = el('div', { class: 'layer' }), box = el('div');
        L.appendChild(shot(c.preview, 'The preview of design ' + c.design + ' that the builder sent back', 'The preview it got back'));
        box.appendChild(label(c.tries.length === 1 ? 'The builder, first try' : 'The builder, ' + c.tries.length + ' tries'));
        var ul = el('ul', { class: 'tries' });
        c.tries.forEach(function (t) { ul.appendChild(el('li', { class: t.ok ? 'ok' : 'no' }, t.text)); });
        box.appendChild(ul);
        L.appendChild(box);
        return L;
      },
      mount: function (m) {
        var L = el('div', { class: 'layer' });
        L.appendChild(shot(m.image, designName(m.design) + ' on the arm, in simulation', null, true));
        L.appendChild(note('Its note on mounting', m.note, m.note_zh));
        return L;
      }
    };

    var layers = PARTS.map(function () { return []; });
    T.forEach(function (t, i) {
      PARTS.forEach(function (part, k) {
        if (!t[part]) return;
        var L = build[part](t[part]);
        L.setAttribute('aria-hidden', 'true');
        $('.layers', cards[k]).appendChild(L);
        layers[k][i] = L;
      });
      var li = el('li'), b = el('button', { type: 'button', 'aria-pressed': 'false' });
      b.appendChild(el('span', { class: 'n' }, t.final ? '✓' : String(i + 1)));
      b.appendChild(el('b', {}, t.limit));
      b.appendChild(el('span', { class: 'fix' }, t.fix));
      b.addEventListener('click', function () { setPaused(true); show(i); });
      li.appendChild(b); strip.appendChild(li);
    });
    var buttons = $$('button', strip), showing = [-1, -1, -1, -1];

    /* card k shows turn i, or the last turn it has (the final turn has only the Operate card) */
    function setCard(k, i) {
      var j = i;
      while (j > 0 && !layers[k][j]) j--;
      if (showing[k] === j) return;
      if (showing[k] >= 0) { layers[k][showing[k]].classList.remove('on'); layers[k][showing[k]].setAttribute('aria-hidden', 'true'); }
      layers[k][j].classList.add('on'); layers[k][j].removeAttribute('aria-hidden');
      showing[k] = j;
      $('.tag', cards[k]).textContent = designName(T[j][PARTS[k]].design);
    }
    function mark() {
      var walk = wide.matches, done = T[turn].final;
      cards.forEach(function (c, k) { c.classList.toggle('now', walk && k === stage); });
      arcs.forEach(function (a, k) { a.classList.toggle('on', done ? false : !walk || k === stage); });
      buttons.forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(i === turn));
        b.classList.toggle('done', i < turn);
        /* the bar over the current turn fills one quarter per step of the loop */
        b.style.setProperty('--p', i !== turn ? 0 : (!walk || done) ? 1 : (stage + 1) / 4);
      });
    }
    function show(i) {
      turn = i; stage = 0;
      PARTS.forEach(function (p, k) { setCard(k, i); });
      mark(); schedule();
    }
    function running() { return wide.matches && !paused && inView; }
    function schedule() {
      clearTimeout(timer); timer = null;
      if (running()) timer = setTimeout(advance, T[turn].final ? HOLD : DWELL[stage]);
    }
    function advance() {
      if (T[turn].final) { show(0); return; }
      if (stage < 3) stage++;
      else { turn++; stage = 0; }
      setCard(stage, turn);
      mark(); schedule();
    }
    function setPaused(p) {
      paused = p;
      play.innerHTML = (p ? ICON.play : ICON.pause) + '<span>' + (p ? 'Play' : 'Pause') + '</span>';
      schedule();
    }
    /* Play moves on one step at once, so the click always shows something, then keeps going */
    play.addEventListener('click', function () {
      if (!paused) { setPaused(true); return; }
      paused = false; inView = true;
      setPaused(false);
      advance();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { inView = e[0].isIntersecting; schedule(); }, { threshold: 0.15 }).observe(ring);
    }
    /* when the walk stops (narrow screen, reduced motion), every card shows the same turn again */
    function onMedia() { if (still.matches) setPaused(true); if (wide.matches) { mark(); schedule(); } else show(turn); }
    [wide, still].forEach(function (m) { if (m.addEventListener) m.addEventListener('change', onMedia); else m.addListener(onMedia); });
    setPaused(paused);
    show(0);
  })();

  /* Evolution stories */
  (function () {
    var tabs = $('#story-tabs'); if (!tabs) return;
    var story = 0, step = 0;
    var img = $('#stage-img'), strip = $('#strip');

    D.stories.forEach(function (s, i) {
      var b = el('button', { role: 'tab', type: 'button', 'aria-selected': 'false' }, s.title);
      b.addEventListener('click', function () { show(i, 0); });
      tabs.appendChild(b);
    });

    function show(i, j) {
      var changedStory = i !== story || !strip.children.length;
      story = i; step = j;
      var s = D.stories[story], v = s.versions[step], last = s.versions.length - 1;
      $$('button', tabs).forEach(function (b, k) { b.setAttribute('aria-selected', String(k === story)); });
      if (changedStory) {
        $('#story-setup').textContent = s.setup;
        $('#story-closing').textContent = s.closing;
        var ab = $('#story-ablation');
        ab.innerHTML = '';
        if (s.ablation) { ab.appendChild(el('b', {}, 'With only one redesign allowed')); ab.appendChild(document.createTextNode(s.ablation)); }
        strip.innerHTML = '';
        s.versions.forEach(function (ver, k) {
          var b = el('button', { type: 'button', 'aria-label': ver.label });
          if (ver.success) b.classList.add('success');
          var t = el('img', { src: ver.image, alt: '', loading: 'lazy' });
          b.appendChild(t);
          b.appendChild(el('span', {}, k === 0 ? 'Original' : String(k)));
          b.addEventListener('click', function () { show(story, k); });
          strip.appendChild(b);
        });
      }
      img.style.opacity = '0.25';
      var next = new Image();
      next.onload = function () { img.src = v.image; img.alt = s.title + ', ' + v.label.toLowerCase(); img.style.opacity = '1'; };
      next.src = v.image;
      img.style.transition = 'opacity .18s';
      $('#stage-version').textContent = v.label;
      $('#stage-count').textContent = step === 0 ? 'As the robot was built'
        : step + ' of ' + last + ', designed by the agent';
      $('#stage-change').textContent = v.change;
      $('#stage-outcome').textContent = v.outcome;
      $('#stage-result').classList.toggle('done', !!v.success);
      var note = $('#stage-note');
      note.hidden = !v.original; note.open = false;
      $('#stage-original').textContent = v.original || '';
      $('#prev').disabled = step === 0;
      $('#next').disabled = step === last;
      $$('button', strip).forEach(function (b, k) { b.setAttribute('aria-current', String(k === step)); });
      var current = strip.children[step];
      if (current && current.scrollIntoView && !changedStory) current.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      if (s.versions[step + 1]) { var pre = new Image(); pre.src = s.versions[step + 1].image; }
    }

    function move(d) {
      var n = D.stories[story].versions.length;
      var j = Math.max(0, Math.min(n - 1, step + d));
      if (j !== step) show(story, j);
    }
    $('#prev').addEventListener('click', function () { move(-1); });
    $('#next').addEventListener('click', function () { move(1); });

    var stage = $('#evolution'), inView = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { inView = e[0].isIntersecting; }, { threshold: 0.3 }).observe($('#stage'));
    }
    document.addEventListener('keydown', function (e) {
      if (!inView || e.target.closest('input, textarea, dialog[open]')) return;
      if (e.key === 'ArrowRight') { move(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
    });
    var sx = null;
    img.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    img.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    });
    show(0, 0);
  })();

  /* Gallery */
  (function () {
    var grid = $('#grid'); if (!grid) return;
    var PARTS = [['camera', 'Camera'], ['touch', 'Touch sensor'], ['servo', 'Servo'], ['linear', 'Linear actuator'], ['spring', 'Spring'], ['suction', 'Suction cup']];
    var family = null, part = null;
    var families = [];
    D.gallery.forEach(function (g) { if (families.indexOf(g.family) < 0) families.push(g.family); });

    function chipRow(host, items, onPick, allLabel) {
      var all = el('button', { type: 'button', class: 'chip', 'aria-pressed': 'true' }, allLabel);
      host.appendChild(all);
      var chips = [all];
      items.forEach(function (it) {
        var c = el('button', { type: 'button', class: 'chip', 'aria-pressed': 'false' }, it[1]);
        c.dataset.key = it[0];
        host.appendChild(c); chips.push(c);
      });
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === c)); });
          onPick(c.dataset.key || null);
        });
      });
    }
    chipRow($('#family-chips'), families.map(function (f) { return [f, f]; }), function (k) { family = k; filter(); }, 'All');
    chipRow($('#part-chips'), PARTS, function (k) { part = k; filter(); }, 'Anything');

    var tiles = D.gallery.map(function (g, i) {
      var t = el('button', { type: 'button', class: 'tile' });
      t.appendChild(el('img', { src: g.image, alt: g.name + ', the hardware the agent built for it', loading: 'lazy', width: 720, height: 720 }));
      t.appendChild(el('span', { class: 'name' }, g.name));
      t.appendChild(el('span', { class: 'meta' }, g.family + ', design ' + g.version));
      t.addEventListener('click', function () { openCard(i); });
      grid.appendChild(t);
      return t;
    });

    function filter() {
      var shown = 0;
      D.gallery.forEach(function (g, i) {
        var ok = (!family || g.family === family) && (!part || g.tags.indexOf(part) >= 0);
        tiles[i].hidden = !ok; if (ok) shown++;
      });
      $('#grid-empty').hidden = shown > 0;
    }

    var card = $('#design-card');
    function openCard(i) {
      var g = D.gallery[i];
      $('#card-img').src = g.image; $('#card-img').alt = g.name;
      $('#card-family').textContent = g.family;
      $('#card-name').textContent = g.name;
      var facts = $('#card-facts'); facts.innerHTML = '';
      facts.appendChild(el('div', {}, 'Design ' + g.version + (g.redesigns > g.version ? ' of ' + g.redesigns : '')));
      facts.appendChild(el('div', {}, 'First completed on attempt ' + g.first));
      facts.appendChild(el('div', {}, 'Shortest run: ' + g.steps + ' steps'));
      $('#card-note').textContent = g.note;
      $('#card-original').textContent = g.original || '';
      if (card.showModal) card.showModal(); else card.setAttribute('open', '');
    }
    $('.close', card).addEventListener('click', function () { card.close(); });
    card.addEventListener('click', function (e) { if (e.target === card) card.close(); });
  })();

  /* Results by family */
  (function () {
    var host = $('#family-rows'); if (!host) return;
    D.bench.forEach(function (f) {
      var total = f.tasks.length;
      var orig = f.tasks.filter(function (t) { return t.result === 'original'; }).length;
      var done = f.tasks.filter(function (t) { return t.result !== 'open'; }).length;
      var row = el('div', { class: 'frow' });
      row.appendChild(el('span', {}, f.family));
      var bars = el('div', { class: 'bars' });
      var b1 = el('div', { class: 'bar orig' }); b1.style.width = (100 * orig / total) + '%'; if (!orig) b1.style.width = '2px';
      var b2 = el('div', { class: 'bar' }); b2.style.width = (100 * done / total) + '%';
      bars.appendChild(b1); bars.appendChild(b2);
      row.appendChild(bars);
      row.appendChild(el('span', { class: 'n' }, orig + ' → ' + done + ' / ' + total));
      host.appendChild(row);
    });
  })();

  /* Benchmark list */
  (function () {
    var host = $('#bench-grid'); if (!host) return;
    D.bench.forEach(function (f) {
      var col = el('div');
      col.appendChild(el('h3', {}, f.family));
      var ul = el('ul');
      f.tasks.forEach(function (t) {
        var li = el('li');
        li.appendChild(el('i', { class: t.result === 'redesign' ? '' : t.result, 'aria-hidden': 'true' }));
        var span = el('span', {}, t.name);
        var note = t.result === 'original' ? 'with the original hardware'
          : t.result === 'open' ? 'not completed; ' + t.designs + (t.designs === 1 ? ' design tried' : ' designs tried')
          : t.version === 1 ? 'after 1 redesign' : 'after ' + t.version + ' redesigns';
        span.appendChild(el('small', {}, note));
        li.appendChild(span);
        ul.appendChild(li);
      });
      col.appendChild(ul);
      host.appendChild(col);
    });
  })();

  /* The sleeve in 3D, loaded on request */
  (function () {
    var box = $('#sleeve-viewer'); if (!box) return;
    var button = $('button', box);
    button.addEventListener('click', function () {
      button.textContent = 'Loading';
      button.disabled = true;
      var ready = window.customElements && customElements.get('model-viewer');
      function mount() {
        var mv = document.createElement('model-viewer');
        mv.setAttribute('src', box.getAttribute('data-src'));
        mv.setAttribute('alt', 'The left sleeve the agent designed, as printed');
        mv.setAttribute('camera-controls', '');
        mv.setAttribute('auto-rotate', '');
        mv.setAttribute('auto-rotate-delay', '0');
        mv.setAttribute('rotation-per-second', '24deg');
        mv.setAttribute('shadow-intensity', '0.7');
        mv.setAttribute('exposure', '1.05');
        mv.setAttribute('interaction-prompt', 'none');
        mv.addEventListener('load', function () { button.remove(); });
        box.appendChild(mv);
        box.appendChild(el('span', { class: 'hint' }, 'Drag to turn'));
      }
      if (ready) { mount(); return; }
      var s = document.createElement('script');
      s.type = 'module';
      s.src = 'assets/vendor/model-viewer.min.js';
      s.onload = mount;
      s.onerror = function () { button.textContent = 'Could not load the 3D viewer'; };
      document.head.appendChild(s);
    });
  })();

  /* Copy the BibTeX entry */
  (function () {
    var b = $('#copy-bibtex'); if (!b) return;
    b.addEventListener('click', function () {
      var text = $('#bibtex').textContent;
      function done() { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1600); }
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
      else { var r = document.createRange(); r.selectNodeContents($('#bibtex')); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    });
  })();
})();
