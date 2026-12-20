/* مِسك الختام — لوحة التحديات: أعمدة مجالات أو دروس، وبطاقات بقيم متصاعدة، واستثمار الفرص */
(function () {
  var MK = window.MK, h = MK.h, ar = MK.toArabicDigits;
  var VALS = { a: [100, 300, 600, 900], b: [100, 200, 300, 400], c: [200, 400, 600, 800, 1000] };
  Object.assign(MK.EN, { 'لوحة التحديات': 'Challenge Board', 'أظهر الإجابة': 'Show answer', 'صحيحة': 'Correct', 'خاطئة': 'Wrong',
    'فرصة لـ': 'A chance for ', 'أحسنتم استثمار الفرصة!': 'Great use of the chance!', 'الإجابة: ': 'Answer: ', 'عودة إلى اللوحة': 'Back to the board' });

  function blankCol(n, name) { var cells = []; for (var i = 0; i < n; i++) cells.push({ q: '', a: '' }); return { name: name || '', cells: cells }; }
  var MAXQ = 8;
  // يصغّر خط اسم الفريق حتى يتسع كاملًا داخل الخانة
  function fitOwner(tile) {
    var sp = tile.querySelector('.bd-owner'); if (!sp) return;
    var rg = document.createRange();
    function over() {
      var b = tile.getBoundingClientRect(); rg.selectNodeContents(sp); var r = rg.getBoundingClientRect();
      return r.width > b.width - 10 || r.height > b.height - 8;
    }
    var fs = Math.max(10, Math.min(40, tile.clientHeight * 0.42 || 24));
    sp.style.fontSize = fs + 'px';
    for (var i = 0; i < 60 && fs > 9 && over(); i++) { fs -= 1; sp.style.fontSize = fs + 'px'; }
    // يعاد الضبط كلما تغيّر حجم الخانة (تكبير الشاشة أو تصغيرها)
    if (!tile._fitRO && window.ResizeObserver) { var lastW = 0, lastH = 0; tile._fitRO = new ResizeObserver(function () { var w = tile.clientWidth, hh = tile.clientHeight; if (Math.abs(w - lastW) > 1 || Math.abs(hh - lastH) > 1) { lastW = w; lastH = hh; fitOwner(tile); } }); tile._fitRO.observe(tile); }
  }
  MK._fitOwner = fitOwner;
  
  // قيمة السؤال في الصف ri: القيم المختارة، ثم تستمر بالخطوة نفسها
  function valAt(c, ri) { var b = VALS[c.vals || 'a']; if (ri < b.length) return b[ri]; var st = b[b.length - 1] - b[b.length - 2]; return b[b.length - 1] + st * (ri - b.length + 1); }
  function valsFor(c, n) { var out = []; for (var i = 0; i < n; i++) out.push(valAt(c, i)); return out; }
  function maxRows(c) { return c.cols.reduce(function (m, col) { return Math.max(m, col.cells.length); }, 0); }
  // صورة السؤال: تُصغَّر إلى 1000 بكسل وتُحفظ داخل النشاط
  function pickImage(done) {
    var fi = h('input', { type: 'file', accept: 'image/*', class: 'hidden' });
    fi.onchange = function () {
      var f = fi.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        var im = new Image();
        im.onload = function () {
          var k = Math.min(1, 1000 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
          cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
          var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
          done(cv.toDataURL('image/jpeg', 0.82));
        };
        im.onerror = function () { MK.toast('تعذّر فتح الصورة'); };
        im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    document.body.appendChild(fi); fi.click(); setTimeout(function () { fi.remove(); }, 60000);
  }
  function autoGrow(ta) { function fit() { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; } ta.addEventListener('input', fit); requestAnimationFrame(fit); setTimeout(fit, 120); return ta; }

  // ===== قراءة الملفات: سؤال وجواب فقط =====
  function pairsFromLines(lines) {
    lines = lines.map(function (l) { return l.replace(/^\s*(\d+|[٠-٩]+)\s*[.)\-–]\s*/, '').trim(); }).filter(Boolean);
    var out = [], hasEq = lines.some(function (l) { return /\s=\s|=/.test(l); });
    if (hasEq) lines.forEach(function (l) { var i = l.indexOf('='); if (i > 0) out.push({ q: l.slice(0, i).trim(), a: l.slice(i + 1).trim() }); else if (out.length && !out[out.length - 1].a) out[out.length - 1].a = l; else out.push({ q: l, a: '' }); });
    else for (var i = 0; i < lines.length; i += 2) out.push({ q: lines[i], a: lines[i + 1] || '' });
    return out.filter(function (p) { return p.q && !/^(تعليمات|التعليمات|نموذج أسئلة|─)/.test(p.q); });
  }
  function readDocxLines(buf) {
    return MK.unzip(buf, 'word/document.xml').then(function (xml) { return MK._wsBlocks(xml); });
  }
  function readPptx(buf) {
    var out = [];
    function slide(n) {
      return MK.unzip(buf, 'ppt/slides/slide' + n + '.xml').then(function (xml) {
        if (!xml) return out;
        var doc = new DOMParser().parseFromString(xml, 'application/xml');
        var P = 'http://schemas.openxmlformats.org/presentationml/2006/main', A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
        var sps = doc.getElementsByTagNameNS(P, 'sp'), title = '', rest = [];
        for (var i = 0; i < sps.length; i++) {
          var ph = sps[i].getElementsByTagNameNS(P, 'ph')[0], type = ph ? ph.getAttribute('type') : '';
          var paras = sps[i].getElementsByTagNameNS(A, 'p'), txt = [];
          for (var k = 0; k < paras.length; k++) { var ts = paras[k].getElementsByTagNameNS(A, 't'), t = ''; for (var j = 0; j < ts.length; j++) t += ts[j].textContent; if (t.trim()) txt.push(t.trim()); }
          if (!txt.length) continue;
          if (!title && (type === 'title' || type === 'ctrTitle')) title = txt.join(' ');
          else rest.push(txt.join(' '));
        }
        if (!title && rest.length) title = rest.shift();
        if (title && !/^تعليمات/.test(title)) out.push({ q: title, a: rest.join(' ') });
        return slide(n + 1);
      }).catch(function () { return out; });
    }
    return slide(1);
  }

  function importColumn(c, ci, onDone) {
    var vals = valsFor(c, MAXQ), fileIn = h('input', { type: 'file', accept: '.docx,.pptx', class: 'hidden' });
    var ta = h('textarea', { rows: 5, placeholder: 'أو الصق هنا: كل سؤال وجوابه في سطر بينهما =\nمثال: ما محل النية؟ = القلب' });
    var prev = h('div', { class: 'bd-prev' }), items = [];
    function preview() {
      MK.clear(prev);
      if (!items.length) return;
      var t = h('table', { class: 'part-table' }, h('thead', null, h('tr', null, h('th', null, 'القيمة'), h('th', null, 'السؤال'), h('th', null, 'الجواب'))),
        h('tbody', null, items.slice(0, vals.length).map(function (p, i) {
          var aIn = h('input', { type: 'text', value: p.a }); aIn.addEventListener('input', function () { p.a = aIn.value; tr.classList.toggle('miss', !p.a.trim()); });
          var tr = h('tr', { class: p.a ? '' : 'miss' }, h('td', null, h('b', null, ar(vals[i]))), h('td', null, p.q), h('td', null, aIn));
          return tr;
        })));
      prev.appendChild(t);
      if (items.length > vals.length) prev.appendChild(h('p', { class: 'hint' }, 'في الملف ' + ar(items.length) + ' أسئلة، وفي العمود ' + ar(vals.length) + ' خانات، فأُخذت الأولى منها.'));
      if (items.slice(0, vals.length).some(function (p) { return !p.a.trim(); })) prev.appendChild(h('p', { class: 'ww-status warn' }, 'بعض الأسئلة بلا جواب: اكتبه في الجدول، أو أكمله في المحرّر قبل الحفظ.'));
    }
    ta.addEventListener('input', function () { items = pairsFromLines(ta.value.split(/\n+/)); preview(); });
    fileIn.addEventListener('change', function () {
      var f = fileIn.files[0]; if (!f) return;
      var kind = /\.pptx$/i.test(f.name) ? 'pptx' : 'docx';
      MK.checkFile(f, kind).then(function () { return f.arrayBuffer(); }).then(function (buf) { return kind === 'pptx' ? readPptx(buf) : readDocxLines(buf).then(pairsFromLines); })
        .then(function (r) { items = r; if (!items.length) MK.toast('لم أجد أسئلة في الملف'); preview(); })
        .catch(function (m) { MK.fileError(typeof m === 'string' ? m : 'تعذّرت قراءة الملف.'); });
    });
    var body = h('div', { class: 'bd-imp' },
      h('div', { class: 'bd-howto' },
        h('strong', null, 'جهّز ملفك هكذا: سؤال وجوابه فقط'),
        h('ul', null,
          h('li', null, h('b', null, 'Word: '), 'السؤال والجواب في سطر واحد بينهما علامة = ، أو السؤال في سطر وجوابه في السطر الذي يليه. مثال: ', h('code', null, 'ما محل النية؟ = القلب')),
          h('li', null, h('b', null, 'PowerPoint: '), 'كل شريحة سؤال واحد؛ العنوان هو السؤال، والنص تحته هو الجواب.'),
          h('li', null, 'رتّب الأسئلة من الأسهل إلى الأصعب: الأول يأخذ ' + ar(vals[0]) + '، والأخير ' + ar(vals[vals.length - 1]) + '.'),
          h('li', null, 'لا تكتب في الملف اسم المجال ولا القيمة.')),
        h('div', { class: 'bd-dl' }, 'نماذج جاهزة: ',
          h('a', { href: 'app/نماذج/نموذج أسئلة لوحة التحديات.docx', download: '' }, 'نموذج Word'), ' · ',
          h('a', { href: 'app/نماذج/نموذج أسئلة لوحة التحديات.pptx', download: '' }, 'نموذج PowerPoint'))),
      h('button', { type: 'button', class: 'btn', onclick: function () { fileIn.click(); } }, MK.icon('upload'), 'اختر ملف Word أو PowerPoint'), fileIn, ta, prev);
    MK.modal('استيراد أسئلة العمود ' + ar(ci + 1) + (c.cols[ci].name ? ': ' + c.cols[ci].name : ''), body, [
      { label: 'ضعها في العمود', onClick: function () {
        if (!items.length) { MK.toast('لا أسئلة بعد'); return false; }
        c.cols[ci].cells = items.slice(0, MAXQ).map(function (p) { return { q: p.q, a: p.a }; });
        onDone();
      } }, { label: 'إلغاء', cls: 'soft' }]);
    var md = document.querySelector('.modal'); if (md) md.classList.add('wide');
  }

  MK.templates.board = {
    id: 'board', name: 'لوحة التحديات', icon: 'grid', teamsOk: true, timerOk: true, preferTeams: true,
    desc: 'لوحة أعمدة (مجالات أو دروس) تحتها بطاقات بقيم متصاعدة، تتنافس عليها الفرق، ومن أخطأ أُتيحت الفرصة لغيره.',
    blank: function () {
      var d = MK.domains().slice(0, 5);
      return { colType: 'domains', vals: 'a', guide: true, cols: d.map(function (n) { return blankCol(4, n); }) };
    },
    edit: function (c, rerender) {
      c.cols.forEach(function (col) { if (!col.cells.length) col.cells.push({ q: '', a: '' }); });
      var vals = valsFor(c, MAXQ), box = h('div', { class: 'bd-edit' });
      if (c.guide !== false) box.appendChild(h('div', { class: 'ws-banner' }, MK.icon('info'),
        h('span', { style: { flex: 1 } }, 'اختر نوع الأعمدة (مجالات أو دروس)، ثم استورد أسئلة كل عمود من زره، أو اكتبها مباشرة. كل خانة سؤال وجوابه.'),
        h('button', { type: 'button', class: 'mini-x', 'aria-label': 'إخفاء', onclick: function () { c.guide = false; rerender(); } }, MK.icon('close'))));
      box.appendChild(h('div', { class: 'field' }, h('label', null, 'الأعمدة'),
        MK.choice([{ value: 'domains', label: 'مجالات' }, { value: 'lessons', label: 'دروس' }], c.colType || 'domains', function (v) { c.colType = v; rerender(); }, { label: 'الأعمدة' })));
      box.appendChild(h('div', { class: 'field' }, h('label', null, 'قيم البطاقات'),
        MK.choice([{ value: 'a', label: '100 / 300 / 600 / 900' }, { value: 'b', label: '100 / 200 / 300 / 400' }, { value: 'c', label: '200 … 1000 (خمس)' }], c.vals || 'a', function (v) { c.vals = v; rerender(); }, { label: 'القيم' })));
      var sugg = c.colType === 'lessons' ? (MK.lessonsFor ? MK.lessonsFor(MK._editAct && MK._editAct.grade, MK._editAct && MK._editAct.term) : []) : MK.domains();
      var dl = h('datalist', { id: 'bd-cols-dl' }, sugg.map(function (t) { return h('option', { value: t }); }));
      box.appendChild(dl);
      // اللوحة نفسها: رؤوس الأعمدة، وتحت كل عمود خانات القيم؛ الضغط على الخانة يفتح سؤالها
      var rowsN = Math.max.apply(null, c.cols.map(function (col) { return col.cells.length; }));
      function touch() { box.dispatchEvent(new Event('input', { bubbles: true })); }
      function openCell(col, ci, ri) {
        var cell = col.cells[ri], fresh = !cell;
        if (fresh) { cell = { q: '', a: '' }; }
        var q = autoGrow(h('textarea', { rows: 3, placeholder: 'السؤال', 'aria-label': 'السؤال' })); q.value = cell.q || '';
        var a = autoGrow(h('textarea', { rows: 1, placeholder: 'الجواب', 'aria-label': 'الجواب' })); a.value = cell.a || '';
        var img = cell.img || '', imgBox = h('div', { class: 'bd-img-ed' });
        function drawImg() {
          MK.clear(imgBox);
          if (img) imgBox.appendChild(h('div', { class: 'bd-thumb' }, h('img', { src: img, alt: '' }),
            h('button', { type: 'button', class: 'mini-x', title: 'احذف الصورة', 'aria-label': 'احذف الصورة', onclick: function () { img = ''; drawImg(); } }, MK.icon('trash'))));
          else imgBox.appendChild(h('button', { type: 'button', class: 'btn small ghost', onclick: function () { pickImage(function (u) { img = u; drawImg(); }); } }, MK.icon('image'), 'صورة'));
        }
        drawImg();
        var acts = [{ label: 'حفظ', onClick: function () {
          cell.q = q.value; cell.a = a.value; if (img) cell.img = img; else delete cell.img;
          if (fresh) col.cells.push(cell);
          touch(); rerender();
        } }, { label: 'إلغاء', cls: 'soft' }];
        if (!fresh && col.cells.length > 1) acts.push({ label: 'احذف السؤال', cls: 'danger', onClick: function () { col.cells.splice(ri, 1); touch(); rerender(); } });
        MK.modal((col.name || 'العمود ' + ar(ci + 1)) + ' — ' + ar(vals[ri]), h('div', { class: 'bd-ed-modal' },
          h('div', { class: 'field' }, h('label', null, 'السؤال'), q), h('div', { class: 'field' }, h('label', null, 'الجواب'), a), imgBox), acts);
        setTimeout(function () { q.focus(); }, 30);
      }
      var grid = h('div', { class: 'bd-ed-board', style: { gridTemplateColumns: 'repeat(' + c.cols.length + ', minmax(96px, 1fr))' } });
      c.cols.forEach(function (col, ci) {
        var nm = h('input', { type: 'text', list: 'bd-cols-dl', value: col.name, title: col.name, placeholder: c.colType === 'lessons' ? 'اسم الدرس' : 'اسم المجال', 'aria-label': 'اسم العمود ' + (ci + 1) });
        nm.addEventListener('input', function () { col.name = nm.value; nm.title = nm.value; });
        grid.appendChild(h('div', { class: 'bd-ed-head c' + (ci % 6) }, nm,
          h('div', { class: 'bd-ed-htools' },
            h('button', { type: 'button', class: 'ce-ic', title: 'استورد أسئلة هذا العمود', 'aria-label': 'استورد أسئلة العمود ' + (ci + 1), onclick: function () { importColumn(c, ci, rerender); } }, MK.icon('upload')),
            c.cols.length > 2 ? h('button', { type: 'button', class: 'ce-ic', title: 'احذف العمود', 'aria-label': 'احذف العمود ' + (ci + 1), onclick: function () { c.cols.splice(ci, 1); touch(); rerender(); } }, MK.icon('trash')) : null)));
      });
      for (var ri = 0; ri <= Math.min(rowsN, MAXQ - 1); ri++) {
        c.cols.forEach(function (col, ci) {
          var r = ri, cell = col.cells[r];
          if (ri > col.cells.length || (ri === col.cells.length && col.cells.length >= MAXQ)) { grid.appendChild(h('span')); return; }
          if (!cell) { grid.appendChild(h('button', { type: 'button', class: 'bd-ed-tile add', onclick: function () { openCell(col, ci, r); } }, MK.icon('plus'), 'سؤال')); return; }
          var has = String(cell.q || '').trim();
          grid.appendChild(h('button', { type: 'button', class: 'bd-ed-tile' + (has ? ' full' : ''), title: has ? MK.plain(cell.q) : 'اكتب السؤال', onclick: function () { openCell(col, ci, r); } },
            h('b', null, ar(vals[ri])), h('span', null, has ? MK.plain(cell.q).slice(0, 40) : 'اكتب السؤال'), cell.img ? MK.icon('image') : null));
        });
      }
      box.appendChild(grid);
      if (c.cols.length < 6) box.appendChild(h('button', { type: 'button', class: 'btn ghost', onclick: function () { c.cols.push(blankCol(4, '')); rerender(); } }, MK.icon('plus'), 'أضف عمودًا'));
      return box;
    },
    options: function () { return [h('div', { class: 'hint' }, 'تُلعب بالفرق في الغالب. لكل عمود عدد أسئلته (حتى ثمانية). تظهر الإجابة بزر «أظهر الإجابة» أو بانتهاء الوقت، ثم تعطي الدرجة. ولمن أخطأ أن تعطي «فرصة للفريق الآخر» قبل إظهار الإجابة، فإن أصاب أخذ نصف القيمة.')]; },
    validate: function (c) {
      for (var i = 0; i < c.cols.length; i++) {
        if (!c.cols[i].name.trim()) return 'العمود ' + ar(i + 1) + ' بلا اسم.';
        for (var j = 0; j < c.cols[i].cells.length; j++) if (!c.cols[i].cells[j].q.trim()) return 'العمود ' + ar(i + 1) + ': الخانة ' + ar(j + 1) + ' بلا سؤال.';
      }
      return null;
    },
    play: function (ctx) {
      var c = ctx.act.content, rows = maxRows(c), used = 0, total = 0, right = 0, full = 0, tm = { stop: function () { } };
      var body = MK.clear(ctx.body); MK.clear(ctx.foot);
      var grid = h('div', { class: 'bd-board' + (rows > 4 ? ' many' : ''), style: { gridTemplateColumns: 'repeat(' + c.cols.length + ',minmax(0,1fr))', gridTemplateRows: 'auto repeat(' + rows + ',minmax(0,1fr))' } });
      body.appendChild(grid);
      c.cols.forEach(function (col, ci) { grid.appendChild(h('div', { class: 'bd-head c' + (ci % 6), style: { animationDelay: (ci * 60) + 'ms' } }, MK.rich(col.name))); });
      for (var ri = 0; ri < rows; ri++) {
        c.cols.forEach(function (col, ci) {
          var cell = col.cells[ri], v = valAt(c, ri);
          if (!cell || !cell.q.trim()) { grid.appendChild(h('div', { class: 'bd-tile empty' })); return; }
          total++; full += v;
          var b = h('button', { type: 'button', class: 'bd-tile', style: { animationDelay: (ri * 70 + ci * 40) + 'ms' } }, ar(v));
          b.onclick = function () { if (!b.classList.contains('used')) open(col, cell, v, b, ci); };
          grid.appendChild(b);
        });
      }
      function teamCount() { return ctx.teamCount ? ctx.teamCount() : 1; }
      function open(col, cell, v, tile, ci) {
        MK.sound.flip();
        var over = h('div', { class: 'reveal-bg bd-over' });
        var card = h('div', { class: 'bd-card c' + (ci % 6) });
        over.appendChild(card); ctx.body.appendChild(over);
        var chance = false, shown = false, t0 = performance.now(), elapsed = 0;
        function head() {
          card.appendChild(h('div', { class: 'bd-card-h' }, h('span', null, MK.rich(col.name)), h('b', null, ar(v))));
          if (chance) card.appendChild(h('div', { class: 'bd-chance' }, MK.t('فرصة لـ') + ctx.teamName()));
          if (cell.img) card.appendChild(h('div', { class: 'bd-q-img' }, h('img', { src: cell.img, alt: '' })));
          card.appendChild(h('div', { class: 'bd-q' + (shown ? ' small' : '') }, MK.rich(cell.q)));
        }
        // المرحلة الأولى: السؤال والمؤقت، و«أظهر الإجابة» و«فرصة للفريق الآخر»
        function ask() {
          tm.stop(); MK.clear(card); head();
          var sec = chance ? 10 : (+ctx.act.settings.timer || 0);
          var tbox = h('div', { class: 'bd-timer' }); card.appendChild(tbox);
          // انتهاء الوقت لا يُظهر الإجابة: تظهر فقط بزر «أظهر الإجابة»
          tm = MK.startTimer(ctx, sec, function () { if (!tbox.isConnected) return; elapsed = sec; MK.clear(tbox).appendChild(h('div', { class: 'bd-timeup' }, '⏰ ' + MK.t('انتهى الوقت'))); });
          if (tm.el) tbox.appendChild(tm.el);
          card.appendChild(h('div', { class: 'bd-acts' },
            h('button', { type: 'button', class: 'btn big', onclick: reveal }, MK.icon('eye'), MK.t('أظهر الإجابة')),
            !chance && teamCount() > 1 ? h('button', { type: 'button', class: 'btn big soft', onclick: giveChance }, MK.icon('next'), MK.t('فرصة للفريق الآخر')) : null));
        }
        function giveChance() { tm.stop(); elapsed = 0; t0 = performance.now(); MK.sound.wrong(); ctx.mascot('sad'); ctx.nextTurn(); chance = true; ask(); }
        // المرحلة الثانية: الإجابة ظاهرة، ثم الدرجة
        function reveal() {
          if (shown) return; shown = true; tm.stop(); if (!elapsed) elapsed = (performance.now() - t0) / 1000;
          MK.sound.reveal(); MK.clear(card); head();
          card.appendChild(h('div', { class: 'bd-ans' }, MK.t('الإجابة: '), h('b', null, MK.rich(cell.a || '—'))));
          card.appendChild(h('div', { class: 'bd-acts' },
            h('button', { type: 'button', class: 'btn big bd-ok', onclick: function () { judge(true); } }, MK.icon('check'), MK.t('صحيحة')),
            h('button', { type: 'button', class: 'btn big bd-no', onclick: function () { judge(false); } }, MK.icon('close'), MK.t('خاطئة'))));
        }
        function judge(ok) {
          if (ok) {
            right++;
            ctx.right(chance ? 2 : 1, { raw: v, elapsed: elapsed });
            MK.sound.correct(); ctx.mascot('cheer');
          } else { ctx.wrong(); MK.sound.wrong(); ctx.mascot('sad'); }
          tile.classList.add('used', ok ? 'won' : 'lost');
          if (ok && ctx.teamCount && teamCount() > 1) { MK.clear(tile); tile.appendChild(h('span', { class: 'bd-owner' }, ctx.teamName())); fitOwner(tile); }
          used++; ctx.setProgress(used / total);
          over.remove();
          if (!chance && teamCount() > 1) ctx.nextTurn();
          if (used >= total) setTimeout(function () { ctx.setProgress(1); ctx.end({ correct: right, total: total, full: full }); }, 300);
        }
        ask();
      }
      return function () { tm.stop(); };
    }
  };
  // تُعرض في مجموعة «أنشطة حصص المراجعة»
})();
