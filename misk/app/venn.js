/* مِسك الختام — قالب «مخطط فن»: دائرتان أو ثلاث متداخلة، يوزع الطالب البطاقات ثم يضغط «تحقق».
   تبقى الصحيحة، وترجع الخاطئة ليكمل الطالب نفسه أو طالب جديد، حتى تكتمل البطاقات كلها.
   النقاط: أول محاولة لكل طالب فقط (ومعها السرعة)، وما يصححه الطالب نفسه بعد الخطأ لا نقاط له. */
(function () {
  var MK = window.MK, h = MK.h, ar = MK.toArabicDigits, U = MK.ui;
  var field = U.field, bindInput = U.bindInput, itemHead = U.itemHead;
  var T = function (s) { return MK.t(s); };
  var MAX = { 2: 16, 3: 12 };

  MK.EN = MK.EN || {};
  Object.assign(MK.EN, {
    'مخطط فن': 'Venn Diagram', 'ضع كل بطاقة في مكانها من المخطط ثم اضغط «تحقق»': 'Put each card in its place, then press Check',
    'وزّع كل البطاقات أولًا': 'Place all the cards first', 'ضع البطاقة داخل إحدى الدوائر': 'Drop the card inside a circle',
    'يكمل الطالب نفسه': 'Same student continues', 'طالب جديد': 'New student', 'أكمل': 'Continue', 'انتهى الوقت': "Time's up",
    'أحسنت التصحيح!': 'Nice correction!', 'بقي: ': 'Left: ', 'تحقّق': 'Check', 'يكمل ': 'Continue: '
  });

  // ====== هندسة المخطط (إحداثيات منطقية) ======
  var GEO = {
    2: { W: 1000, H: 600, c: [{ x: 610, y: 300, r: 280 }, { x: 390, y: 300, r: 280 }],
      lab: [{ x: 84, y: 7 }, { x: 16, y: 7 }] },
    3: { W: 1000, H: 820, c: [{ x: 600, y: 280, r: 245 }, { x: 400, y: 280, r: 245 }, { x: 500, y: 465, r: 245 }],
      lab: [{ x: 86, y: 6 }, { x: 14, y: 6 }, { x: 50, y: 94.5 }] }
  };
  function setName(c, i) { return String(c.sets[i] || '').trim() || 'الدائرة ' + ar(i + 1); }
  // مفاتيح المناطق: '0' و'1' و'01' ... مرتّبة
  function zones(n) { return n === 3 ? ['0', '1', '2', '01', '02', '12', '012'] : ['0', '1', '01']; }
  function zoneLabel(c, z) {
    if (z.length === 1) return MK.plain(setName(c, +z));
    if (z.length === 3) return 'الثلاثة معًا';
    if (c.n === 2) return 'المشترك';
    return z.split('').map(function (k) { return MK.plain(setName(c, +k)); }).join(' + ');
  }
  function liveCards(c) { return (c.cards || []).filter(function (x) { return String(x.t || '').trim() || x.img; }); }

  // صورة البطاقة: تُصغَّر لتبقى ملفات الأنشطة صغيرة
  function pickImage(done) {
    var fi = h('input', { type: 'file', accept: 'image/*', class: 'hidden' });
    fi.onchange = function () {
      var f = fi.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var im = new Image();
        im.onload = function () {
          var k = Math.min(1, 480 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
          cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
          var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
          done(cv.toDataURL('image/jpeg', 0.82));
        };
        im.onerror = function () { MK.toast('تعذّرت قراءة الصورة'); };
        im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    document.body.appendChild(fi); fi.click(); setTimeout(function () { fi.remove(); }, 60000);
  }

  var venn = {
    id: 'venn', name: 'مخطط فن', icon: 'venn', teamsOk: true, timerOk: true,
    timeChoices: [60, 90, 120, 180, 300], timeLabel: 'وقت المحاولة',
    desc: 'دائرتان أو ثلاث متداخلة للمقارنة: يضع الطالب كل بطاقة في دائرتها أو في منطقة التداخل، ثم يتحقق.',
    blank: function () { return { n: 2, sets: ['', '', ''], cards: [{ t: '', img: '', z: '' }, { t: '', img: '', z: '' }, { t: '', img: '', z: '' }, { t: '', img: '', z: '' }] }; },
    edit: function (c, rerender) {
      var box = h('div', { class: 'vn-edit' });
      if (!Array.isArray(c.sets)) c.sets = ['', '', ''];
      while (c.sets.length < 3) c.sets.push('');
      box.appendChild(h('div', { class: 'field' }, h('label', null, 'عدد الدوائر'),
        MK.choice([{ value: 2, label: 'دائرتان' }, { value: 3, label: 'ثلاث دوائر' }], c.n, function (v) {
          c.n = v; if (v === 2) c.cards.forEach(function (x) { if (x.z && x.z.indexOf('2') >= 0) x.z = ''; });
          rerender();
        }, { label: 'عدد الدوائر' })));
      var names = h('div', { class: c.n === 3 ? 'vn-names three' : 'vn-names' });
      for (var i = 0; i < c.n; i++) {
        var ni = bindInput(h('input', { type: 'text', placeholder: i === 0 ? 'مثال: الحج' : i === 1 ? 'مثال: العمرة' : 'مثال: …' }), c.sets, i);
        ni.addEventListener('change', function () { rerender(); }); // تتحدث أسماء أزرار «مكانها»
        names.appendChild(field('اسم الدائرة ' + ar(i + 1), ni));
      }
      box.appendChild(names);
      box.appendChild(h('div', { class: 'ws-banner' }, MK.icon('info'), h('span', null, 'اكتب كل عبارة واختر مكانها الصحيح. لا يظهر مكانها على البطاقة أثناء اللعب، وكل البطاقات بلون واحد. الحد الأعلى ' + ar(MAX[c.n]) + ' بطاقة.')));
      var list = h('div', { class: 'vn-cards' });
      c.cards.forEach(function (cd, k) {
        var imgBox = h('div', { class: 'vn-img' });
        function drawImg() {
          MK.clear(imgBox);
          if (cd.img) imgBox.appendChild(h('div', { class: 'bd-thumb' }, h('img', { src: cd.img, alt: '' }),
            h('button', { type: 'button', class: 'mini-x', title: 'احذف الصورة', 'aria-label': 'احذف الصورة', onclick: function () { cd.img = ''; drawImg(); } }, MK.icon('trash'))));
          else imgBox.appendChild(h('button', { type: 'button', class: 'btn small ghost', onclick: function () { pickImage(function (u) { cd.img = u; drawImg(); }); } }, MK.icon('image'), 'صورة'));
        }
        drawImg();
        list.appendChild(h('div', { class: 'item-box vn-item' },
          itemHead(k + 1, c.cards.length > 1 ? function () { c.cards.splice(k, 1); rerender(); } : null, 'بطاقة'),
          h('div', { class: 'vn-row' }, bindInput(h('input', { type: 'text', placeholder: 'العبارة', 'aria-label': 'عبارة البطاقة ' + (k + 1) }), cd, 't'), imgBox),
          h('div', { class: 'vn-zone' }, h('span', { class: 'hint' }, 'مكانها:'),
            MK.choice(zones(c.n).map(function (z) { return { value: z, label: zoneLabel(c, z) }; }), cd.z || null, function (v) { cd.z = v; }, { label: 'مكان البطاقة', cls: 'vn-zch' }))));
      });
      box.appendChild(list);
      if (c.cards.length < MAX[c.n]) box.appendChild(h('button', { type: 'button', class: 'btn ghost', onclick: function () { c.cards.push({ t: '', img: '', z: '' }); rerender(); } }, MK.icon('plus'), 'أضف بطاقة'));
      return box;
    },
    options: function () { return [h('div', { class: 'hint' }, 'يتحقق الطالب بعد توزيع البطاقات كلها: تبقى الصحيحة وترجع الخاطئة. فرديًا يكمل هو أو طالب جديد، وجماعيًا تتناوب الفرق.')]; },
    validate: function (c) {
      if (c.n !== 2 && c.n !== 3) return 'اختر عدد الدوائر.';
      for (var i = 0; i < c.n; i++) if (!String(c.sets[i] || '').trim()) return 'الدائرة ' + ar(i + 1) + ' بلا اسم.';
      var L = liveCards(c), zs = zones(c.n);
      if (L.length < 3) return 'أضف ثلاث بطاقات على الأقل.';
      if (L.length > MAX[c.n]) return 'الحد الأعلى ' + ar(MAX[c.n]) + ' بطاقة مع ' + (c.n === 3 ? 'ثلاث دوائر' : 'دائرتين') + '.';
      for (var k = 0; k < c.cards.length; k++) {
        var x = c.cards[k];
        if (!(String(x.t || '').trim() || x.img)) continue;
        if (zs.indexOf(x.z) < 0) return 'اختر مكان البطاقة ' + ar(k + 1) + '.';
      }
      return null;
    },
    play: function (ctx) {
      var c = ctx.act.content, n = c.n === 3 ? 3 : 2, G = GEO[n], sec = +ctx.act.settings.timer || 0;
      // النشاط الإنجليزي: الدائرة الأولى على اليسار
      if (MK.lang === 'en') G = { W: G.W, H: G.H, c: G.c.map(function (g) { return { x: G.W - g.x, y: g.y, r: g.r }; }), lab: G.lab.map(function (p) { return { x: 100 - p.x, y: p.y }; }) };
      var solo = !!window.MISK_PLAYER, teams = ctx.teamCount && ctx.teamCount() > 1;
      var cards = MK.shuffle(liveCards(c).map(function (x) { return { t: x.t, img: x.img, z: x.z, at: null, locked: false }; }));
      var total = cards.length, firstOk = 0, sel = null, busy = false, t0 = 0, tm = null, anon = 0, tries = {}, lastXY = null;
      var body = MK.clear(ctx.body); MK.clear(ctx.foot); ctx.setProgress(0);
      var root = h('div', { class: 'vn vn' + n });
      var top = h('div', { class: 'vn-top' });
      var info = h('span', { class: 'vn-info' });
      top.appendChild(h('span', { class: 'hint' }, T('ضع كل بطاقة في مكانها من المخطط ثم اضغط «تحقق»')));
      top.appendChild(info);
      var tmBox = h('span', { class: 'vn-tm' }); top.appendChild(tmBox);
      // المخطط
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + G.W + ' ' + G.H); svg.setAttribute('class', 'vn-svg'); svg.setAttribute('aria-hidden', 'true');
      var circ = G.c.map(function (g, i) {
        var e = document.createElementNS(ns, 'circle');
        e.setAttribute('cx', g.x); e.setAttribute('cy', g.y); e.setAttribute('r', g.r); e.setAttribute('class', 'vn-c k' + i);
        svg.appendChild(e); return e;
      });
      var board = h('div', { class: 'vn-board', style: { aspectRatio: G.W + ' / ' + G.H } }, svg);
      G.lab.forEach(function (p, i) { board.appendChild(h('div', { class: 'vn-lab k' + i, style: { left: p.x + '%', top: p.y + '%' } }, MK.rich(setName(c, i)))); });
      var pool = h('div', { class: 'vn-pool' });
      root.appendChild(top); root.appendChild(h('div', { class: 'vn-main' }, pool, board));
      body.appendChild(root);

      function zoneAt(cx, cy) {
        var r = board.getBoundingClientRect(); if (!r.width) return null;
        var x = (cx - r.left) / r.width * G.W, y = (cy - r.top) / r.height * G.H;
        var z = G.c.map(function (g, i) { return (x - g.x) * (x - g.x) + (y - g.y) * (y - g.y) <= g.r * g.r ? String(i) : ''; }).join('');
        return { z: z, x: x, y: y };
      }
      function hot(z) { circ.forEach(function (e, i) { e.classList.toggle('hot', !!z && z.indexOf(String(i)) >= 0); }); }
      function dragging() { return !!root.querySelector('.vn-card.ghost'); }
      function onMove(e) { lastXY = { x: e.clientX, y: e.clientY }; if (busy) return; if (sel || dragging()) { var p = zoneAt(e.clientX, e.clientY); hot(p ? p.z : ''); } }
      function onUp(e) { lastXY = { x: e.clientX, y: e.clientY }; setTimeout(function () { if (!sel) hot(''); }, 0); }
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp, true);

      function content(cd) {
        var fr = document.createDocumentFragment();
        if (cd.img) fr.appendChild(h('img', { src: cd.img, alt: '', draggable: 'false' }));
        if (String(cd.t || '').trim()) fr.appendChild(h('span', null, MK.rich(cd.t)));
        return fr;
      }
      cards.forEach(function (cd) {
        var el = h('button', { type: 'button', class: 'chip vn-card' + (cd.img ? ' has-img' : '') }, content(cd));
        cd.el = el;
        MK.dragChip(el, {
          targetSel: '.vn-board', canDrag: function () { return !cd.locked && !busy; },
          onTap: function () {
            if (cd.locked || busy) return;
            // بطاقة مختارة ثم ضغطة على بطاقة موضوعة: تُوضع المختارة في المكان نفسه
            if (cd.at && sel && sel !== cd && lastXY) { var p0 = zoneAt(lastXY.x, lastXY.y); if (p0 && p0.z) { p0.y += G.H * 0.07; place(sel, p0); } return; }
            if (cd.at) { unplace(cd); MK.sound.click(); return; }
            if (sel) sel.el.classList.remove('sel');
            sel = sel === cd ? null : cd; if (sel) { el.classList.add('sel'); MK.sound.pick(); } else hot('');
          },
          onDrop: function (tgt) {
            if (cd.locked || busy) return;
            var p = tgt && lastXY ? zoneAt(lastXY.x, lastXY.y) : null;
            if (p && p.z) place(cd, p); else if (cd.at) unplace(cd); else if (tgt) { MK.toast(T('ضع البطاقة داخل إحدى الدوائر')); }
            hot('');
          }
        });
      });
      board.addEventListener('click', function (e) {
        if (!sel || busy || e.target.closest('.vn-card')) return;
        var p = zoneAt(e.clientX, e.clientY);
        if (!p || !p.z) { MK.toast(T('ضع البطاقة داخل إحدى الدوائر')); return; }
        place(sel, p);
      });
      function place(cd, p) {
        if (sel) { sel.el.classList.remove('sel'); sel = null; }
        cd.at = { x: Math.max(7, Math.min(93, p.x / G.W * 100)), y: Math.max(6, Math.min(94, p.y / G.H * 100)), z: p.z };
        var el = cd.el; el.classList.add('placed'); el.style.left = cd.at.x + '%'; el.style.top = cd.at.y + '%';
        board.appendChild(el); el.classList.remove('land'); void el.offsetWidth; el.classList.add('land');
        MK.sound.drop ? MK.sound.drop() : MK.sound.click();
        hot(''); drawInfo();
      }
      function unplace(cd) {
        cd.at = null; var el = cd.el; el.classList.remove('placed', 'land', 'ok', 'no'); el.style.left = el.style.top = '';
        pool.appendChild(el); drawInfo();
      }
      function left() { return cards.filter(function (x) { return !x.locked && !x.at; }).length; }
      function drawInfo() {
        var l = left(), done = cards.filter(function (x) { return x.locked; }).length;
        info.textContent = T('بقي: ') + ar(l);
        pool.classList.toggle('empty', !l);
        ctx.setProgress(done / total);
      }
      // من يجيب الآن؟ (الطالب من العجلة، أو طالب بلا اسم)
      function who() { var s = ctx.student ? ctx.student() : null; return s ? 's' + s.id : 'a' + anon; }
      function whoName() { var s = ctx.student ? ctx.student() : null; return s ? s.name : ''; }

      // ===== محاولة =====
      function attempt() {
        busy = false; t0 = performance.now(); if (ctx.mark) ctx.mark();
        // البطاقات الباقية بترتيب جديد
        var rest = cards.filter(function (x) { return !x.locked; });
        MK.shuffle(rest).forEach(function (x) { if (!x.at) pool.appendChild(x.el); });
        MK.clear(tmBox);
        if (tm) tm.stop();
        tm = sec ? MK.startTimer(ctx, sec, function () { MK.toast(T('انتهى الوقت')); check(true); }) : null;
        if (tm && tm.el) tmBox.appendChild(tm.el);
        MK.clear(ctx.foot);
        if (teams) ctx.foot.appendChild(h('span', { class: 'sg-turn' }, MK.icon('users'), T('دور ') + ctx.teamName()));
        ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big', onclick: function () { check(false); } }, MK.icon('check'), T('تحقّق')));
        drawInfo();
      }
      function check(timeUp) {
        if (busy) return;
        if (!timeUp && left()) { MK.toast(T('وزّع كل البطاقات أولًا')); pool.classList.remove('shake'); void pool.offsetWidth; pool.classList.add('shake'); MK.sound.wrong(); return; }
        busy = true; if (tm) tm.stop();
        if (sel) { sel.el.classList.remove('sel'); sel = null; } hot('');
        var k = teams ? 't' + Math.random() : who(); tries[k] = (tries[k] || 0) + 1; var first = tries[k] === 1;
        var open = cards.filter(function (x) { return !x.locked; });
        var good = open.filter(function (x) { return x.at && x.at.z === x.z; }), bad = open.filter(function (x) { return !(x.at && x.at.z === x.z); });
        good.forEach(function (x) { x.locked = true; x.el.classList.add('ok', 'locked'); });
        bad.forEach(function (x) { if (x.at) x.el.classList.add('no'); });
        if (first) {
          if (good.length) { firstOk += good.length; if (ctx.rightMany) ctx.rightMany(good.length, { elapsed: (performance.now() - t0) / 1000 }); else ctx.right(1, { n: good.length }); }
          if (bad.length) ctx.wrong(bad.length);
        } else if (good.length && ctx.addRaw) ctx.addRaw(0, T('أحسنت التصحيح!'));
        if (bad.length) { MK.sound.wrong(); if (ctx.mascot) ctx.mascot('sad'); } else { MK.sound.correct(); if (ctx.mascot) ctx.mascot('cheer'); }
        drawInfo();
        if (!bad.length) { setTimeout(function () { ctx.setProgress(1); ctx.end({ correct: firstOk, total: total }); }, 1100); return; }
        // ترجع الخاطئة إلى الأسفل بالمظهر المحايد نفسه
        setTimeout(function () {
          bad.forEach(function (x) { if (x.at) unplace(x); });
          MK.clear(ctx.foot);
          if (teams) {
            ctx.nextTurn(); MK.toast(T('الدور الآن: ') + ctx.teamName());
            ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big', onclick: attempt }, MK.icon('play'), T('دور ') + ctx.teamName()));
            return;
          }
          var nm = whoName();
          if (solo) { ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big', onclick: attempt }, MK.icon('redo'), T('أكمل'))); return; }
          ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big soft', onclick: attempt }, MK.icon('redo'), nm ? T('يكمل ') + nm : T('يكمل الطالب نفسه')));
          ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big', onclick: function () {
            if (ctx.pickStudent) ctx.pickStudent(function (s) { if (!s) anon++; attempt(); });
            else { anon++; attempt(); }
          } }, MK.icon('users'), T('طالب جديد')));
        }, 950);
      }
      attempt();
      return function () {
        if (tm) tm.stop();
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp, true);
      };
    }
  };
  MK.templates.venn = venn;
})();
