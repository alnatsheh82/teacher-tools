/* مِسك الختام — «خريطة المفاهيم» و«جدول المقارنة»، ومحرك الفراغات المشترك بينهما.
   يحدد المعلم الفراغات، ويضع الطالب البطاقات فيها ثم يضغط «تحقق»: تبقى الصحيحة وترجع الخاطئة.
   فرديًا: «يكمل الطالب نفسه» أو «طالب جديد» — النقاط لأول محاولة لكل طالب فقط.
   جماعيًا: تتناوب الفرق، ويأخذ كل فريق نقاط ما يصيبه في دوره. */
(function () {
  var MK = window.MK, h = MK.h, ar = MK.toArabicDigits, U = MK.ui;
  var field = U.field, bindInput = U.bindInput, itemHead = U.itemHead;
  var T = function (s) { return MK.t(s); };

  MK.EN = MK.EN || {};
  Object.assign(MK.EN, {
    'خريطة المفاهيم': 'Concept Map', 'جدول المقارنة': 'Comparison Table',
    'أكمل الخريطة: ضع كل بطاقة في مربعها ثم اضغط «تحقق»': 'Complete the map: put each card in its box, then press Check',
    'أكمل الجدول: ضع كل بطاقة في خانتها ثم اضغط «تحقق»': 'Complete the table: put each card in its cell, then press Check',
    'املأ كل الفراغات أولًا': 'Fill all the blanks first', 'بعض البطاقات لا مكان لها': 'Some cards have no place',
    'الدور الآن: ': 'Now playing: ', 'دور ': 'Turn: ', 'فراغ': 'Blank',
    'من أول مرة: ': 'First try: ', 'بعد محاولة: ': 'After a retry: ', 'خاطئة: ': 'Wrong: ', 'ممتاز وسريع! ⚡': 'Great and fast! ⚡', 'أحسنت!': 'Well done!',
    'ابدأ الجولة': 'Start the round', 'فرصة للفريق الآخر': 'Chance for the other team', 'حاول مرة أخرى': 'Try again', 'صحيحة بعد محاولة': 'Correct after a retry'
  });

  // ===== صورة صغيرة للبطاقة (تُصغَّر لتبقى ملفات الأنشطة خفيفة) =====
  MK.pickCardImage = function (done) {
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
  };
  // زر الصورة في صفحة التعديل
  function imgButton(obj, key) {
    var box = h('div', { class: 'vn-img' });
    function draw() {
      MK.clear(box);
      if (obj[key]) box.appendChild(h('div', { class: 'bd-thumb' }, h('img', { src: obj[key], alt: '' }),
        h('button', { type: 'button', class: 'mini-x', title: 'احذف الصورة', 'aria-label': 'احذف الصورة', onclick: function () { obj[key] = ''; draw(); } }, MK.icon('trash'))));
      else box.appendChild(h('button', { type: 'button', class: 'btn small ghost', title: 'أضف صورة', onclick: function () { MK.pickCardImage(function (u) { obj[key] = u; draw(); }); } }, MK.icon('image'), 'صورة'));
    }
    draw(); return box;
  }
  MK.cardImgButton = imgButton;
  function has(x) { return x && (String(x.t || '').trim() || x.img); }
  function keyOf(x) { return MK.normAr ? MK.normAr(MK.plain(x.t || '')) + '|' + (x.img ? x.img.length + x.img.slice(-24) : '') : String(x.t || '').trim() + '|' + (x.img || ''); }
  function content(x) {
    var fr = document.createDocumentFragment();
    if (x.img) fr.appendChild(h('img', { src: x.img, alt: '', draggable: 'false' }));
    if (String(x.t || '').trim()) fr.appendChild(h('span', null, MK.rich(x.t)));
    return fr;
  }
  MK.cardContent = content;
  // محرر المشتتات (مشترك)
  function distractEditor(c, rerender) {
    if (!Array.isArray(c.distract)) c.distract = [];
    var box = h('div', { class: 'sg-dis' }, h('h3', null, 'بطاقات مشتتة (اختيارية)'),
      h('div', { class: 'hint' }, 'بطاقات خاطئة لا مكان لها، تبقى في الأسفل ولا تمنع «تحقق». حتى ٦ بطاقات.'));
    var list = h('div', { class: 'sg-dis-list' });
    c.distract.forEach(function (d, i) {
      var nd = nodeEd(d, 'dis', 'بطاقة مشتتة ' + (i + 1), box, function () { c.distract.splice(i, 1); rerender(); touch(box); });
      nd.querySelector('.ed-tg').remove();
      list.appendChild(nd);
    });
    box.appendChild(list);
    if (c.distract.length < 6) box.appendChild(h('button', { type: 'button', class: 'btn small ghost', onclick: function () { c.distract.push({ t: '', img: '' }); rerender(); touch(box); } }, MK.icon('plus'), 'أضف بطاقة مشتتة'));
    return box;
  }

  // ===== أدوات المحرر المرئي =====
  function touch(el) { el.dispatchEvent(new Event('input', { bubbles: true })); }
  function countHoles(box) { var n = box.querySelectorAll('.ed-node.hole').length, e = box.querySelector('.ed-count'); if (e) e.textContent = 'الفراغات: ' + ar(n); }
  function edLegend(box, what) {
    return h('div', { class: 'ed-legend' },
      h('span', null, 'اضغط ', h('span', { class: 'ed-ico-demo' }, MK.icon('hole')), ' داخل ' + what + ' لتجعله فراغًا يملؤه الطالب'),
      h('span', { class: 'ed-swatch-wrap' }, h('span', { class: 'ed-swatch' }), 'فراغ'),
      h('span', { class: 'ed-count' }));
  }
  // مربع قابل للتعديل: نص يكبر مع المحتوى + أيقونة الفراغ + أيقونة الصورة (+ حذف عند التمرير)
  function nodeEd(x, cls, label, box, onRemove) {
    var ta = MK.ui.grow(bindInput(h('textarea', { rows: 1, placeholder: label, 'aria-label': label }), x, 't'));
    var d = h('div', { class: 'ed-node ' + cls + (x.hide ? ' hole' : '') });
    var tg = h('button', { type: 'button', class: 'ed-tg', title: 'اجعله فراغًا', 'aria-label': 'اجعله فراغًا: ' + label, 'aria-pressed': x.hide ? 'true' : 'false' }, MK.icon('hole'));
    tg.onclick = function () { x.hide = !x.hide; d.classList.toggle('hole', x.hide); tg.setAttribute('aria-pressed', x.hide ? 'true' : 'false'); countHoles(box); touch(box); };
    var th = h('div', { class: 'ed-thumb' });
    var im = h('button', { type: 'button', class: 'ed-im', title: 'أضف صورة', 'aria-label': 'أضف صورة: ' + label });
    function drawImg() {
      MK.clear(th); MK.clear(im); im.appendChild(MK.icon('image'));
      d.classList.toggle('has-img', !!x.img);
      if (x.img) th.appendChild(h('span', { class: 'ed-thumb-in' }, h('img', { src: x.img, alt: '' }),
        h('button', { type: 'button', class: 'mini-x', title: 'احذف الصورة', 'aria-label': 'احذف الصورة', onclick: function () { x.img = ''; drawImg(); touch(box); } }, MK.icon('close'))));
    }
    im.onclick = function () { MK.pickCardImage(function (u) { x.img = u; drawImg(); touch(box); }); };
    drawImg();
    d.appendChild(th); d.appendChild(ta); d.appendChild(tg); d.appendChild(im);
    if (onRemove) d.appendChild(h('button', { type: 'button', class: 'ed-rm', title: 'احذف', 'aria-label': 'احذف: ' + label, onclick: onRemove }, MK.icon('trash')));
    return d;
  }
  MK.edNode = function (x, cls, label, box, onRemove) { var d = nodeEd(x, cls, label, box, onRemove); var t = d.querySelector('.ed-tg'); if (t) t.remove(); return d; };
  function linkEd(x, ph) { return bindInput(h('input', { type: 'text', class: 'ed-link', placeholder: ph, 'aria-label': ph }), x, 'link'); }

  // ===== محرك الفراغات =====
  // o: { slots: [{el, ans}], distract: [..], pool: عنصر, hint: نص, layout(): بعد كل تغيير }
  function slotGame(ctx, o) {
    var sec = +ctx.act.settings.timer || 0, solo = !!window.MISK_PLAYER, teams = ctx.teamCount && ctx.teamCount() > 1;
    var slots = o.slots.map(function (s) { return { el: s.el, key: keyOf(s.ans), card: null, locked: false }; });
    var cards = MK.shuffle(o.slots.map(function (s) { return { t: s.ans.t, img: s.ans.img, key: keyOf(s.ans) }; })
      .concat((o.distract || []).filter(has).map(function (d) { return { t: d.t, img: d.img, key: '#d' }; })));
    var total = slots.length, firstOk = 0, sel = null, busy = false, t0 = 0, tm = null, anon = 0, tries = {};
    var pool = o.pool, info = o.info, tmBox = o.tmBox;
    cards.forEach(function (cd) {
      var el = h('button', { type: 'button', class: 'chip vn-card sg-card' + (cd.img ? ' has-img' : '') }, content(cd));
      cd.el = el; cd.slot = null;
      MK.dragChip(el, {
        targetSel: '.sg-slot:not(.locked)', canDrag: function () { return !busy && !(cd.slot && cd.slot.locked); },
        onTap: function () {
          if (busy || (cd.slot && cd.slot.locked)) return;
          if (cd.slot) { if (sel && sel !== cd) { put(sel, cd.slot); return; } unput(cd); MK.sound.click(); return; }
          if (sel) sel.el.classList.remove('sel');
          sel = sel === cd ? null : cd; if (sel) { el.classList.add('sel'); MK.sound.pick(); }
          markHot();
        },
        onDrop: function (tgt) {
          if (busy) return;
          var s = tgt && slots.filter(function (x) { return x.el === tgt; })[0];
          if (s) put(cd, s); else if (cd.slot) unput(cd);
        }
      });
    });
    slots.forEach(function (s) {
      s.el.classList.add('sg-slot');
      s.el.addEventListener('click', function (e) {
        if (busy || s.locked || e.target.closest('.sg-card')) return;
        if (sel) put(sel, s);
      });
    });
    function markHot() { slots.forEach(function (s) { s.el.classList.toggle('hot', !!sel && !s.locked); }); }
    function put(cd, s) {
      if (s.locked) return;
      if (sel) { sel.el.classList.remove('sel'); sel = null; }
      if (s.card && s.card !== cd) unput(s.card);
      if (cd.slot) { cd.slot.card = null; cd.slot.el.classList.remove('full'); }
      cd.slot = s; s.card = cd; s.el.classList.add('full');
      s.el.appendChild(cd.el); cd.el.classList.add('in'); cd.el.classList.remove('land'); void cd.el.offsetWidth; cd.el.classList.add('land');
      MK.sound.drop ? MK.sound.drop() : MK.sound.click();
      markHot(); draw();
    }
    function unput(cd) {
      if (cd.slot) { cd.slot.card = null; cd.slot.el.classList.remove('full'); }
      cd.slot = null; cd.el.classList.remove('in', 'land', 'ok', 'no'); pool.appendChild(cd.el); draw();
    }
    function empty() { return slots.filter(function (s) { return !s.card; }).length; }
    function draw() {
      var l = empty(), done = slots.filter(function (s) { return s.locked; }).length;
      info.textContent = T('بقي: ') + ar(l);
      ctx.setProgress(done / total);
      if (o.layout) o.layout();
    }
    function who() { var s = ctx.student ? ctx.student() : null; return s ? 's' + s.id : 'a' + anon; }
    function whoName() { var s = ctx.student ? ctx.student() : null; return s ? s.name : ''; }
    function attempt() {
      busy = false; t0 = performance.now(); if (ctx.mark) ctx.mark();
      MK.shuffle(cards.filter(function (x) { return !x.slot; })).forEach(function (x) { pool.appendChild(x.el); });
      MK.clear(tmBox); if (tm) tm.stop();
      tm = sec ? MK.startTimer(ctx, sec, function () { MK.toast(T('انتهى الوقت')); check(true); }) : null;
      if (tm && tm.el) tmBox.appendChild(tm.el);
      MK.clear(ctx.foot);
      if (teams) ctx.foot.appendChild(h('span', { class: 'sg-turn' }, MK.icon('users'), T('دور ') + ctx.teamName()));
      ctx.foot.appendChild(h('button', { type: 'button', class: 'btn big', onclick: function () { check(false); } }, MK.icon('check'), T('تحقّق')));
      draw();
    }
    function check(timeUp) {
      if (busy) return;
      if (!timeUp && empty()) { MK.toast(T('املأ كل الفراغات أولًا')); pool.classList.remove('shake'); void pool.offsetWidth; pool.classList.add('shake'); MK.sound.wrong(); return; }
      busy = true; if (tm) tm.stop();
      if (sel) { sel.el.classList.remove('sel'); sel = null; } markHot();
      var k = teams ? 't' + ctx.turn() + '-' + Math.random() : who(); tries[k] = (tries[k] || 0) + 1; var first = tries[k] === 1;
      var open = slots.filter(function (s) { return !s.locked; });
      var good = open.filter(function (s) { return s.card && s.card.key === s.key; }), bad = open.filter(function (s) { return !(s.card && s.card.key === s.key); });
      good.forEach(function (s) { s.locked = true; s.el.classList.add('locked'); s.card.el.classList.add('ok', 'locked'); });
      bad.forEach(function (s) { if (s.card) s.card.el.classList.add('no'); });
      if (first) {
        if (good.length) { firstOk += good.length; if (ctx.rightMany) ctx.rightMany(good.length, { elapsed: (performance.now() - t0) / 1000 }); else ctx.right(1, { n: good.length }); }
        if (bad.length) ctx.wrong(bad.length);
      } else if (good.length && ctx.addRaw) ctx.addRaw(0, T('أحسنت التصحيح!'));
      if (bad.length) { MK.sound.wrong(); if (ctx.mascot) ctx.mascot('sad'); } else { MK.sound.correct(); if (ctx.mascot) ctx.mascot('cheer'); }
      draw();
      if (!bad.length) { setTimeout(function () { ctx.setProgress(1); ctx.end({ correct: firstOk, total: total }); }, 1100); return; }
      setTimeout(function () {
        bad.forEach(function (s) { if (s.card) unput(s.card); });
        MK.clear(ctx.foot);
        if (teams) {
          ctx.nextTurn();
          MK.toast(T('الدور الآن: ') + ctx.teamName());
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
    return function () { if (tm) tm.stop(); };
  }
  // الإطار المشترك: سطر علوي + منطقة + بطاقات
  function frame(ctx, hint, cls) {
    var body = MK.clear(ctx.body); MK.clear(ctx.foot); ctx.setProgress(0);
    var info = h('span', { class: 'vn-info' }), tmBox = h('span', { class: 'vn-tm' });
    var root = h('div', { class: 'sg ' + cls },
      h('div', { class: 'vn-top' }, h('span', { class: 'hint' }, T(hint)), info, tmBox));
    var pool = h('div', { class: 'sg-pool' });
    body.appendChild(root);
    return { root: root, pool: pool, info: info, tmBox: tmBox };
  }
  function slotEl(x) { return h('div', { class: 'sg-box sg-hole', 'aria-label': T('فراغ') }); }
  function fixedEl(x, cls) { return h('div', { class: 'sg-box ' + (cls || '') }, content(x)); }

  // ================= خريطة المفاهيم =================
  var MAXB = 6, MAXK = 3;
  function node() { return { t: '', img: '', hide: false, link: '' }; }
  var cmap = {
    id: 'cmap', name: 'خريطة المفاهيم', icon: 'cmap', teamsOk: true, timerOk: true,
    timeChoices: [60, 90, 120, 180, 300], timeLabel: 'وقت المحاولة',
    desc: 'مفهوم رئيس تتفرع منه مفاهيم وتفاصيل، فيها مربعات فارغة يملؤها الطالب بالبطاقات ثم يتحقق.',
    blank: function () {
      var b = function () { var n = node(); n.kids = [node()]; return n; };
      return { root: node(), branches: [b(), b(), b()], distract: [{ t: '', img: '' }] };
    },
    edit: function (c) {
      if (!Array.isArray(c.branches)) c.branches = [];
      if (!Array.isArray(c.distract)) c.distract = [];
      c.branches.forEach(function (b) { if (!Array.isArray(b.kids)) b.kids = []; });
      var box = h('div', { class: 'sg-edit cm-ed' });
      function draw() {
        MK.clear(box);
        box.appendChild(edLegend(box, 'المربع'));
        box.appendChild(h('div', { class: 'cm-ed-root' }, nodeEd(c.root, 'root', 'المفهوم الرئيس', box)));
        var cols = h('div', { class: 'cm-ed-cols', style: { gridTemplateColumns: 'repeat(' + c.branches.length + ', minmax(150px, 1fr))' + (c.branches.length < MAXB ? ' 64px' : '') } });
        c.branches.forEach(function (b, i) {
          var col = h('div', { class: 'cm-ed-col' });
          col.appendChild(h('div', { class: 'cm-ed-colbar' }, linkEd(b, 'كلمة الربط'),
            c.branches.length > 2 ? h('button', { type: 'button', class: 'ce-ic', title: 'احذف الفرع ' + (i + 1), 'aria-label': 'احذف الفرع ' + (i + 1), onclick: function () { c.branches.splice(i, 1); draw(); touch(box); } }, MK.icon('trash')) : null));
          col.appendChild(nodeEd(b, 'br', 'الفرع ' + (i + 1), box));
          b.kids.forEach(function (k, j) {
            col.appendChild(linkEd(k, 'كلمة الربط'));
            col.appendChild(nodeEd(k, 'kd', 'تفصيل ' + (j + 1) + ' للفرع ' + (i + 1), box, function () { b.kids.splice(j, 1); draw(); touch(box); }));
          });
          if (b.kids.length < MAXK) col.appendChild(h('button', { type: 'button', class: 'cm-ed-add', onclick: function () { b.kids.push(node()); draw(); touch(box); } }, MK.icon('plus'), 'تفصيل'));
          cols.appendChild(col);
        });
        if (c.branches.length < MAXB) cols.appendChild(h('button', { type: 'button', class: 'cm-ed-add cm-ed-addb', onclick: function () { var n = node(); n.kids = []; c.branches.push(n); draw(); touch(box); } }, MK.icon('plus'), 'فرع'));
        box.appendChild(h('div', { class: 'cm-ed-scroll' }, cols));
        box.appendChild(distractEditor(c, draw));
        countHoles(box);
      }
      draw();
      return box;
    },
    options: function () { return [h('div', { class: 'hint' }, 'يتحقق الطالب بعد ملء الفراغات كلها: تبقى الصحيحة وترجع الخاطئة. فرديًا يكمل هو أو طالب جديد، وجماعيًا تتناوب الفرق.')]; },
    validate: function (c) {
      if (!has(c.root)) return 'اكتب المفهوم الرئيس.';
      var bs = (c.branches || []), holes = c.root.hide ? 1 : 0;
      if (bs.length < 2) return 'أضف فرعين على الأقل.';
      if (bs.length > MAXB) return 'الحد الأعلى ٦ فروع.';
      for (var i = 0; i < bs.length; i++) {
        if (!has(bs[i])) return 'الفرع ' + ar(i + 1) + ' فارغ.';
        if (bs[i].hide) holes++;
        var ks = bs[i].kids || [];
        if (ks.length > MAXK) return 'الحد الأعلى ٣ تفاصيل تحت كل فرع.';
        for (var j = 0; j < ks.length; j++) { if (!has(ks[j])) return 'تفصيل فارغ تحت الفرع ' + ar(i + 1) + '.'; if (ks[j].hide) holes++; }
      }
      if (holes < 2) return 'اجعل مربعين على الأقل فراغًا.';
      return null;
    },
    play: function (ctx) {
      var c = ctx.act.content, F = frame(ctx, 'أكمل الخريطة: ضع كل بطاقة في مربعها ثم اضغط «تحقق»', 'sg-map');
      var slots = [];
      function box(x, cls) { var e = x.hide ? slotEl(x) : fixedEl(x, cls); if (x.hide) { e.classList.add(cls); slots.push({ el: e, ans: x }); } return e; }
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'cm-lines'); svg.setAttribute('aria-hidden', 'true');
      var rootEl = box(c.root, 'cm-root');
      var bs = c.branches.filter(has);
      var cols = h('div', { class: 'cm-cols', style: { gridTemplateColumns: 'repeat(' + bs.length + ', minmax(0, 1fr))' } });
      var links = [];
      bs.forEach(function (b) {
        var col = h('div', { class: 'cm-col' });
        var bl = String(b.link || '').trim() ? h('div', { class: 'cm-link' }, MK.rich(b.link)) : h('div', { class: 'cm-link empty' });
        var be = box(b, 'cm-branch'); col.appendChild(bl); col.appendChild(be);
        var kids = (b.kids || []).filter(has);
        var kes = kids.map(function (k) {
          var kl = String(k.link || '').trim() ? h('div', { class: 'cm-link' }, MK.rich(k.link)) : h('div', { class: 'cm-link empty sm' });
          var ke = box(k, 'cm-kid'); col.appendChild(kl); col.appendChild(ke); return ke;
        });
        links.push({ b: be, kids: kes });
        cols.appendChild(col);
      });
      var map = h('div', { class: 'cm-map' }, svg, h('div', { class: 'cm-rootrow' }, rootEl), cols);
      F.root.appendChild(h('div', { class: 'sg-main sg-bottom' }, map, F.pool));
      function line(x1, y1, x2, y2) { var l = document.createElementNS(ns, 'path'); l.setAttribute('d', 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2); svg.appendChild(l); }
      function layout() {
        var R = map.getBoundingClientRect(); if (!R.width) return;
        svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height); while (svg.firstChild) svg.removeChild(svg.firstChild);
        function rc(e) { var r = e.getBoundingClientRect(); return { cx: r.left - R.left + r.width / 2, top: r.top - R.top, bot: r.bottom - R.top }; }
        var r = rc(rootEl), tops = links.map(function (l) { return rc(l.b); });
        var bus = r.bot + (Math.min.apply(null, tops.map(function (t) { return t.top; })) - r.bot) * 0.35;
        line(r.cx, r.bot, r.cx, bus);
        line(Math.min.apply(null, tops.map(function (t) { return t.cx; }).concat(r.cx)), bus, Math.max.apply(null, tops.map(function (t) { return t.cx; }).concat(r.cx)), bus);
        links.forEach(function (l, i) {
          var b = tops[i]; line(b.cx, bus, b.cx, b.top);
          if (l.kids.length) { var last = rc(l.kids[l.kids.length - 1]); line(b.cx, b.bot, b.cx, last.top); }
        });
      }
      var ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if (ro) ro.observe(map);
      var stop = slotGame(ctx, { slots: slots, distract: c.distract, pool: F.pool, info: F.info, tmBox: F.tmBox, layout: function () { requestAnimationFrame(layout); } });
      requestAnimationFrame(layout);
      return function () { stop(); if (ro) ro.disconnect(); };
    }
  };

  // ================= جدول المقارنة =================
  var MAXR = 8;
  function cell() { return { t: '', img: '', hide: false }; }
  var ctable = {
    id: 'ctable', name: 'جدول المقارنة', icon: 'ctable', teamsOk: true, timerOk: true,
    timeChoices: [60, 90, 120, 180, 300], timeLabel: 'وقت المحاولة',
    desc: 'جدول بأعمدة للمقارَنات وصفوف لجوانب المقارنة، فيه خانات فارغة يملؤها الطالب بالبطاقات ثم يتحقق.',
    blank: function () {
      var r = function () { return { h: '', cells: [cell(), cell(), cell()] }; };
      return { cols: ['', '', ''], n: 2, rows: [r(), r(), r()], distract: [{ t: '', img: '' }] };
    },
    edit: function (c) {
      if (!Array.isArray(c.cols)) c.cols = ['', '', ''];
      while (c.cols.length < 3) c.cols.push('');
      if (!Array.isArray(c.rows)) c.rows = [];
      if (!Array.isArray(c.distract)) c.distract = [];
      c.rows.forEach(function (r) { if (!Array.isArray(r.cells)) r.cells = []; while (r.cells.length < 3) r.cells.push(cell()); });
      var box = h('div', { class: 'sg-edit ct-ed' });
      function draw() {
        MK.clear(box);
        var n = c.n === 3 ? 3 : 2;
        box.appendChild(h('div', { class: 'field' }, h('label', null, 'عدد الأعمدة'),
          MK.choice([{ value: 2, label: 'عمودان' }, { value: 3, label: 'ثلاثة أعمدة' }], n, function (v) { c.n = v; draw(); touch(box); }, { label: 'عدد الأعمدة' })));
        box.appendChild(edLegend(box, 'الخانة'));
        var g = h('div', { class: 'ct-ed-grid', style: { gridTemplateColumns: 'minmax(110px, 0.7fr) repeat(' + n + ', minmax(0, 1fr)) 32px' } });
        g.appendChild(h('span'));
        for (var i = 0; i < n; i++) g.appendChild(h('div', { class: 'ct-ed-head k' + i }, MK.ui.grow(bindInput(h('textarea', { rows: 1, placeholder: i === 0 ? 'مثال: الزكاة' : i === 1 ? 'مثال: الصدقة' : 'العمود ' + ar(i + 1), 'aria-label': 'عنوان العمود ' + (i + 1) }), c.cols, i))));
        g.appendChild(h('span'));
        c.rows.forEach(function (r, k) {
          g.appendChild(h('div', { class: 'ct-ed-rh' }, MK.ui.grow(bindInput(h('textarea', { rows: 1, placeholder: 'مثال: الحكم', 'aria-label': 'عنوان الصف ' + (k + 1) }), r, 'h'))));
          for (var j = 0; j < n; j++) g.appendChild(nodeEd(r.cells[j], 'cell', 'خانة الصف ' + (k + 1) + ' العمود ' + (j + 1), box));
          g.appendChild(c.rows.length > 2 ? h('button', { type: 'button', class: 'ce-ic', title: 'احذف الصف ' + (k + 1), 'aria-label': 'احذف الصف ' + (k + 1), onclick: function () { c.rows.splice(k, 1); draw(); touch(box); } }, MK.icon('trash')) : h('span'));
        });
        box.appendChild(g);
        if (c.rows.length < MAXR) box.appendChild(h('div', { class: 'ce-foot' }, h('button', { type: 'button', class: 'btn small ghost', onclick: function () { c.rows.push({ h: '', cells: [cell(), cell(), cell()] }); draw(); touch(box); } }, MK.icon('plus'), 'أضف صفًا')));
        box.appendChild(distractEditor(c, draw));
        countHoles(box);
      }
      draw();
      return box;
    },
    options: function () { return [h('div', { class: 'hint' }, 'يتحقق الطالب بعد ملء الخانات الفارغة كلها: تبقى الصحيحة وترجع الخاطئة. فرديًا يكمل هو أو طالب جديد، وجماعيًا تتناوب الفرق.')]; },
    validate: function (c) {
      var n = c.n === 3 ? 3 : 2, holes = 0;
      for (var i = 0; i < n; i++) if (!String(c.cols[i] || '').trim()) return 'العمود ' + ar(i + 1) + ' بلا عنوان.';
      var rs = c.rows || [];
      if (rs.length < 2) return 'أضف صفين على الأقل.';
      if (rs.length > MAXR) return 'الحد الأعلى ٨ صفوف.';
      for (var k = 0; k < rs.length; k++) {
        if (!String(rs[k].h || '').trim()) return 'الصف ' + ar(k + 1) + ' بلا عنوان.';
        for (var j = 0; j < n; j++) { var cl = rs[k].cells[j]; if (!has(cl)) return 'خانة فارغة في الصف ' + ar(k + 1) + '.'; if (cl.hide) holes++; }
      }
      if (holes < 2) return 'اجعل خانتين على الأقل فراغًا.';
      return null;
    },
    play: function (ctx) {
      var c = ctx.act.content, n = c.n === 3 ? 3 : 2, F = frame(ctx, 'أكمل الجدول: ضع كل بطاقة في خانتها ثم اضغط «تحقق»', 'sg-table');
      var slots = [];
      var grid = h('div', { class: 'ct-grid', style: { gridTemplateColumns: 'minmax(90px, 0.7fr) repeat(' + n + ', minmax(0, 1fr))' } });
      grid.appendChild(h('div', { class: 'ct-corner' }));
      for (var i = 0; i < n; i++) grid.appendChild(h('div', { class: 'ct-head k' + i }, MK.rich(c.cols[i])));
      c.rows.forEach(function (r) {
        grid.appendChild(h('div', { class: 'ct-rh' }, MK.rich(r.h)));
        for (var j = 0; j < n; j++) {
          var cl = r.cells[j], e;
          if (cl.hide) { e = slotEl(cl); e.classList.add('ct-cell'); slots.push({ el: e, ans: cl }); }
          else e = fixedEl(cl, 'ct-cell');
          grid.appendChild(e);
        }
      });
      F.root.appendChild(h('div', { class: 'sg-main sg-side' + (c.rows.length > 5 ? ' sg-tall' : '') }, F.pool, h('div', { class: 'ct-wrap' }, grid)));
      return slotGame(ctx, { slots: slots, distract: c.distract, pool: F.pool, info: F.info, tmBox: F.tmBox });
    }
  };
  MK.templates.cmap = cmap;
  MK.templates.ctable = ctable;
})();
