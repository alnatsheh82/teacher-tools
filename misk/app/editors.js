/* مِسك الختام — محررات مختصرة: ما يراه المعلم يشبه ما يراه الطالب.
   - جدول الأزواج: عنوانا العمودين مرة واحدة، وكل زوج سطر، والحذف أيقونة في آخر السطر، وEnter ينزل لسطر جديد.
   - محرر الأسئلة: سؤال يكبر مع النص، وخيارات 2×2، والصحيحة بالضغط على حرفها، والتفسير مطوي.
   - صح أم خطأ: كل عبارة سطر، وفي آخره ✓ و✗.
   يُحمَّل بعد كل القوالب ويستبدل دوال التعديل فقط؛ شكل البيانات المحفوظة لا يتغير. */
(function () {
  var MK = window.MK, h = MK.h, ar = MK.toArabicDigits;
  var LETTERS = (MK.ui && MK.ui.LETTERS) || ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

  function dirty(el) { el.dispatchEvent(new Event('input', { bubbles: true })); }
  // نص يكبر مع المحتوى
  function grow(ta) {
    function fit() { ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px'; }
    ta.addEventListener('input', fit); requestAnimationFrame(fit); setTimeout(fit, 60);
    return ta;
  }
  function bind(el, obj, key) {
    el.value = obj[key] == null ? '' : obj[key];
    el.addEventListener('input', function () { obj[key] = el.value; });
    return el;
  }
  function iconBtn(icon, title, onclick, cls) {
    return h('button', { type: 'button', class: 'ce-ic ' + (cls || ''), title: title, 'aria-label': title, onclick: onclick }, MK.icon(icon));
  }

  // ===== جدول الأزواج والقوائم ذات الأعمدة =====
  // o: { cols: [{ key, label, ph, multi }], make(), min, max, add, hint }
  function grid(list, o) {
    var box = h('div', { class: 'ce-grid-wrap' });
    var n = o.cols.length;
    function cell(item, col, i) {
      var el = grow(h('textarea', { rows: 1 }));
      el.setAttribute('placeholder', col.ph || col.label);
      el.setAttribute('aria-label', col.label + ' ' + (i + 1));
      bind(el, item, col.key);
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
        e.preventDefault();
        var all = box.querySelectorAll('.ce-cell'), k = Array.prototype.indexOf.call(all, el);
        if (k === all.length - 1) { if (!o.max || list.length < o.max) { list.push(o.make()); draw(); dirty(box); focusAt(k + 1); } }
        else all[k + 1].focus();
      });
      el.classList.add('ce-cell');
      return el;
    }
    function focusAt(k) { var all = box.querySelectorAll('.ce-cell'); if (all[k]) all[k].focus(); }
    function draw() {
      MK.clear(box);
      if (o.hint) box.appendChild(h('div', { class: 'hint ce-hint' }, o.hint));
      var g = h('div', { class: 'ce-grid', style: { gridTemplateColumns: '28px repeat(' + n + ', minmax(0, 1fr)) 32px' } });
      g.appendChild(h('span'));
      o.cols.forEach(function (c) { g.appendChild(h('div', { class: 'ce-colhead' }, c.label)); });
      g.appendChild(h('span'));
      list.forEach(function (item, i) {
        g.appendChild(h('span', { class: 'ce-n' }, ar(i + 1)));
        o.cols.forEach(function (c) { g.appendChild(cell(item, c, i)); });
        g.appendChild(list.length > (o.min || 1) ? iconBtn('trash', 'احذف السطر ' + (i + 1), function () { list.splice(i, 1); draw(); dirty(box); }, 'ce-del') : h('span'));
      });
      box.appendChild(g);
      var foot = h('div', { class: 'ce-foot' });
      if (!o.max || list.length < o.max) foot.appendChild(h('button', { type: 'button', class: 'btn small ghost', onclick: function () { list.push(o.make()); draw(); dirty(box); focusAt(list.length * n - n); } }, MK.icon('plus'), o.add || 'أضف سطرًا'));
      foot.appendChild(h('span', { class: 'hint' }, 'Enter في آخر خانة يضيف سطرًا جديدًا.'));
      box.appendChild(foot);
    }
    draw();
    return box;
  }

  // ===== محرر الأسئلة المختصر =====
  function quizEdit(c) {
    var box = h('div', { class: 'ce-q-list' });
    function make() { return { q: '', options: ['', '', '', ''], correct: 0 }; }
    function draw() {
      MK.clear(box);
      c.questions.forEach(function (qq, qi) {
        var card = h('div', { class: 'ce-q' });
        var qta = grow(bind(h('textarea', { rows: 1, placeholder: 'نص السؤال', 'aria-label': 'نص السؤال ' + (qi + 1) }), qq, 'q'));
        card.appendChild(h('div', { class: 'ce-q-top' }, h('span', { class: 'num' }, ar(qi + 1)), qta,
          c.questions.length > 1 ? iconBtn('trash', 'احذف السؤال ' + (qi + 1), function () { c.questions.splice(qi, 1); draw(); dirty(box); }, 'ce-del') : null));
        var opts = h('div', { class: 'ce-opts' });
        var rows = [];
        function mark() { rows.forEach(function (r, oi) { var on = qq.correct === oi; r.classList.toggle('correct', on); r.querySelector('.ce-let').setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
        qq.options.forEach(function (op, oi) {
          var inp = grow(h('textarea', { rows: 1, placeholder: 'الخيار ' + LETTERS[oi], 'aria-label': 'الخيار ' + LETTERS[oi] + ' للسؤال ' + (qi + 1) }));
          inp.value = op;
          inp.addEventListener('input', function () { qq.options[oi] = inp.value; });
          inp.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault();
            var all = opts.querySelectorAll('textarea'); if (all[oi + 1]) all[oi + 1].focus();
          });
          var let_ = h('button', { type: 'button', class: 'ce-let', title: 'اجعله الإجابة الصحيحة', 'aria-label': 'الإجابة الصحيحة: ' + LETTERS[oi], 'aria-pressed': 'false',
            onclick: function () { qq.correct = oi; mark(); dirty(box); } }, h('span', { class: 'l' }, LETTERS[oi]), h('span', { class: 'v' }, MK.icon('check')));
          var row = h('div', { class: 'ce-opt' }, let_, inp,
            qq.options.length > 2 ? iconBtn('close', 'احذف الخيار ' + LETTERS[oi], function () {
              qq.options.splice(oi, 1);
              if (qq.correct >= qq.options.length) qq.correct = 0; else if (qq.correct > oi) qq.correct--;
              draw(); dirty(box);
            }, 'ce-x') : null);
          rows.push(row); opts.appendChild(row);
        });
        mark();
        card.appendChild(opts);
        var tools = h('div', { class: 'ce-q-tools' });
        if (qq.options.length < 6) tools.appendChild(h('button', { type: 'button', class: 'ce-link', onclick: function () { qq.options.push(''); draw(); dirty(box); } }, MK.icon('plus'), 'خيار'));
        if (qi === 0) tools.appendChild(h('span', { class: 'hint' }, 'اضغط حرف الخيار لتجعله الإجابة الصحيحة'));
        card.appendChild(tools);
        card.appendChild(h('details', { class: 'explain-ed ce-ex', open: qq.explain ? true : null }, h('summary', null, 'التفسير (اختياري): يظهر للطلاب بعد الإجابة الخاطئة'),
          grow(bind(h('textarea', { rows: 1, placeholder: 'لماذا كانت الإجابة الصحيحة صحيحة؟' }), qq, 'explain'))));
        box.appendChild(card);
      });
      box.appendChild(h('button', { type: 'button', class: 'btn ghost', onclick: function () { c.questions.push(make()); draw(); dirty(box); var t = box.querySelectorAll('.ce-q-top textarea'); if (t.length) t[t.length - 1].focus(); } }, MK.icon('plus'), 'أضف سؤالًا'));
    }
    draw();
    return box;
  }

  // ===== صح أم خطأ: سطر لكل عبارة =====
  function tfEdit(c) {
    var box = h('div', { class: 'ce-tf' });
    function draw() {
      MK.clear(box);
      var g = h('div', { class: 'ce-tf-grid' });
      g.appendChild(h('span')); g.appendChild(h('div', { class: 'ce-colhead' }, 'العبارة')); g.appendChild(h('div', { class: 'ce-colhead' }, 'الحكم')); g.appendChild(h('span'));
      c.items.forEach(function (it, i) {
        var ta = grow(bind(h('textarea', { rows: 1, placeholder: 'العبارة', 'aria-label': 'العبارة ' + (i + 1) }), it, 'text'));
        var seg = h('div', { class: 'ce-tfseg', role: 'group', 'aria-label': 'الحكم الصحيح للعبارة ' + (i + 1) });
        var bt = h('button', { type: 'button', class: 'ok', title: 'صحيحة', 'aria-label': 'صحيحة' }, MK.icon('check'));
        var bf = h('button', { type: 'button', class: 'no', title: 'خاطئة', 'aria-label': 'خاطئة' }, MK.icon('close'));
        function mark() { bt.classList.toggle('on', it.answer === true); bf.classList.toggle('on', it.answer === false); bt.setAttribute('aria-pressed', it.answer === true ? 'true' : 'false'); bf.setAttribute('aria-pressed', it.answer === false ? 'true' : 'false'); }
        bt.onclick = function () { it.answer = true; mark(); dirty(box); };
        bf.onclick = function () { it.answer = false; mark(); dirty(box); };
        mark(); seg.appendChild(bt); seg.appendChild(bf);
        g.appendChild(h('span', { class: 'ce-n' }, ar(i + 1)));
        g.appendChild(h('div', { class: 'ce-tf-text' }, ta,
          h('details', { class: 'ce-ex', open: it.explain ? true : null }, h('summary', null, 'تفسير'),
            grow(bind(h('textarea', { rows: 1, placeholder: 'لماذا كان الحكم كذلك؟ (يظهر بعد الإجابة الخاطئة)' }), it, 'explain')))));
        g.appendChild(seg);
        g.appendChild(c.items.length > 1 ? iconBtn('trash', 'احذف العبارة ' + (i + 1), function () { c.items.splice(i, 1); draw(); dirty(box); }, 'ce-del') : h('span'));
      });
      box.appendChild(g);
      box.appendChild(h('div', { class: 'ce-foot' }, h('button', { type: 'button', class: 'btn small ghost', onclick: function () { c.items.push({ text: '', answer: true }); draw(); dirty(box); var t = box.querySelectorAll('.ce-tf-text > textarea'); if (t.length) t[t.length - 1].focus(); } }, MK.icon('plus'), 'أضف عبارة')));
    }
    draw();
    return box;
  }

  MK.ui = MK.ui || {};
  MK.ui.grid = grid; MK.ui.grow = grow;

  // ===== تركيب المحررات الجديدة على القوالب =====
  var T = MK.templates;
  function pairs(id, la, lb, add, min, hint, listKey, ka, kb, multi) {
    if (!T[id]) return;
    T[id].edit = function (c) {
      var key = listKey || 'pairs';
      return grid(c[key], { cols: [{ key: ka || 'a', label: la, multi: multi }, { key: kb || 'b', label: lb, multi: multi }],
        make: function () { var o = {}; o[ka || 'a'] = ''; o[kb || 'b'] = ''; return o; }, min: min || 2, add: add || 'أضف زوجًا', hint: hint });
    };
  }
  pairs('match', 'المصطلح (العمود الثابت)', 'ما يطابقه (يُسحب)', null, 2);
  pairs('find', 'العبارة (تظهر في الأعلى)', 'ما يطابقها (بلاطة)', null, 2);
  pairs('memory', 'البطاقة الأولى', 'البطاقة الثانية (اختياري)', null, 2, 'اترك الخانة الثانية فارغة إن أردت بطاقتين متطابقتين تمامًا.');
  pairs('crossword', 'التعريف أو التلميح', 'الكلمة (بلا مسافات)', 'أضف كلمة', 3, 'تُبنى الشبكة تلقائيًا. الكلمات التي لا تتقاطع مع غيرها تُستبعد، فاختر كلمات تشترك في حروف.');
  pairs('balloon', 'المصطلح (على البالون)', 'التعريف (يظهر في الأعلى)', null, 2);
  pairs('flash', 'الوجه الأمامي', 'الوجه الخلفي', 'أضف بطاقة', 1, null, 'cards', 'front', 'back', true);
  pairs('tiles', 'الوجه الظاهر', 'الوجه المخفي', 'أضف بلاطة', 2, null, 'cards', 'front', 'back', true);
  if (T.boxes) T.boxes.edit = function (c) {
    return grid(c.items, { cols: [{ key: 'q', label: 'السؤال أو المهمة', multi: true }, { key: 'a', label: 'الإجابة (اختياري)', ph: 'تظهر بزر «أظهر الإجابة»' }],
      make: function () { return { q: '', a: '' }; }, min: 2, max: 30, add: 'أضف صندوقًا' });
  };
  if (T.tf) T.tf.edit = tfEdit;
  // رتّب التعريف: سطر لكل تعريف، ومعاينة القطع تحت التعريف
  if (T.unjumble && MK.ui.chunksOf) T.unjumble.edit = function (c) {
    var box = h('div', { class: 'ce-grid-wrap' });
    function draw() {
      MK.clear(box);
      box.appendChild(h('div', { class: 'hint ce-hint' }, 'ضع «/» بين أجزاء التعريف لتكون القطع عبارات، أو اتركه بلا «/» ليُقسَّم كلمة كلمة.'));
      var g = h('div', { class: 'ce-grid', style: { gridTemplateColumns: '28px minmax(0, 0.45fr) minmax(0, 1fr) 32px' } });
      g.appendChild(h('span')); g.appendChild(h('div', { class: 'ce-colhead' }, 'المصطلح')); g.appendChild(h('div', { class: 'ce-colhead' }, 'التعريف الصحيح')); g.appendChild(h('span'));
      c.items.forEach(function (it, i) {
        var prev = h('div', { class: 'ce-chunks' });
        var ta = grow(bind(h('textarea', { rows: 1, placeholder: 'عزم القلب / على فعل العبادة / تقربًا إلى الله تعالى', 'aria-label': 'التعريف ' + (i + 1) }), it, 'definition'));
        function upd() { MK.clear(prev); MK.ui.chunksOf(it.definition).forEach(function (p) { prev.appendChild(h('span', null, p)); }); }
        ta.addEventListener('input', upd); upd();
        g.appendChild(h('span', { class: 'ce-n' }, ar(i + 1)));
        g.appendChild(grow(bind(h('textarea', { rows: 1, placeholder: 'النية', 'aria-label': 'المصطلح ' + (i + 1) }), it, 'term')));
        g.appendChild(h('div', null, ta, prev));
        g.appendChild(c.items.length > 1 ? iconBtn('trash', 'احذف التعريف ' + (i + 1), function () { c.items.splice(i, 1); draw(); dirty(box); }, 'ce-del') : h('span'));
      });
      box.appendChild(g);
      box.appendChild(h('div', { class: 'ce-foot' }, h('button', { type: 'button', class: 'btn small ghost', onclick: function () { c.items.push({ term: '', definition: '' }); draw(); dirty(box); } }, MK.icon('plus'), 'أضف تعريفًا')));
    }
    draw();
    return box;
  };
  // محرر الأسئلة: كل قالب يستعمل محرر الاختبار القديم يأخذ الجديد
  var oldQ = T.quiz && T.quiz.edit;
  Object.keys(T).forEach(function (k) { if (oldQ && T[k].edit === oldQ) T[k].edit = quizEdit; });
  MK.quizEditCompact = quizEdit;
})();
