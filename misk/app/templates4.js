/* مِسك الختام — قوالب 3.2: تذكرة الخروج، وشدّ الحبل، والسلّم والثعبان */
(function () {
  var MK = window.MK, h = MK.h, ar = MK.toArabicDigits, U = MK.ui;
  var T = function (s) { return MK.t(s); };
  var LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
  function btn(label, icon, onclick, cls) { return h('button', { type: 'button', class: 'btn big ' + (cls || ''), onclick: onclick }, icon ? MK.icon(icon) : null, label); }
  function dateStr(t) { var d = new Date(t); return ar(d.getDate()) + '/' + ar(d.getMonth() + 1) + '/' + ar(d.getFullYear()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

  // ================= ١) تذكرة الخروج =================
  var LIGHTS = [
    { k: 'g', name: 'أخضر', say: 'فهمت وأستطيع أن أشرح لغيري', col: '#2e9d5b' },
    { k: 'y', name: 'أصفر', say: 'فهمت أغلبه وعندي سؤال', col: '#e0a923' },
    { k: 'r', name: 'أحمر', say: 'أحتاج إعادة شرح', col: '#d2463c' }
  ];
  function prompts(c) {
    var out = [];
    if (c.useCheck && c.checkQ.trim()) out.push({ k: 'check', t: c.checkQ.trim() });
    if (c.useComplete && c.completeS.trim()) out.push({ k: 'complete', t: c.completeS.trim() });
    (c.extra || []).forEach(function (q) { if (String(q).trim()) out.push({ k: 'q', t: String(q).trim() }); });
    if (c.use321) out.push({ k: '321' });
    if (c.useTraffic) out.push({ k: 'traffic' });
    return out;
  }
  var P321 = [[3, 'أشياء تعلمتها اليوم'], [2, 'شيئان أثارا اهتمامي'], [1, 'سؤال ما زال عندي']];
  function lastLog(act, cls) {
    var L = (act.exitLog || []).slice().reverse();
    return (cls ? L.filter(function (x) { return x.cls === cls.id; })[0] : null) || L[0] || null;
  }
  function logLine(x) {
    var tot = (x.g || 0) + (x.y || 0) + (x.r || 0);
    return h('div', { class: 'ex-log' },
      h('b', null, dateStr(x.d) + (x.clsName ? ' · ' + x.clsName : '')),
      tot ? h('span', { class: 'ex-dots' }, LIGHTS.map(function (L) { return h('span', { class: 'ex-dot ' + L.k }, ar(x[L.k] || 0)); })) : h('span', { class: 'hint' }, T('بلا عدّ للألوان')),
      x.note ? h('span', { class: 'ex-note' }, x.note) : null);
  }

  // الطباعة: أربع تذاكر في صفحة A4
  function printTickets(act) { var pl = MK.lang; MK.lang = act.lang === 'en' ? 'en' : 'ar'; try { printTickets0(act); } finally { MK.lang = pl; } }
  function printTickets0(act) {
    var c = act.content, ps = prompts(c), P = MK.profile || {};
    var css = new URL('app/fonts.css', location.href).href;
    function one() {
      var s = '<div class="tk"><div class="hd">' + (P.logo ? '<img src="' + P.logo + '">' : '') + '<div><div class="sc">' + esc(P.school || '') + '</div><h1>تذكرة الخروج</h1><div class="ls">' + esc(act.title || '') + '</div></div></div>';
      s += '<div class="meta">' + (c.showName ? '<span>' + T('الاسم: ') + '................................</span>' : '') + '<span>الشعبة: ..........</span><span>التاريخ: ..........</span></div>';
      ps.forEach(function (p) {
        if (p.k === '321') s += '<div class="p">' + P321.map(function (x) { var l = ''; for (var i = 0; i < x[0]; i++) l += '<i></i>'; return '<div class="r3"><b>' + x[0] + '</b> ' + T(x[1]) + ':' + l + '</div>'; }).join('') + '</div>';
        else if (p.k === 'traffic') s += '<div class="p tf"><div class="q">' + T('ظلّل لون فهمك للدرس:') + '</div>' + LIGHTS.map(function (L) { return '<span><em style="border-color:' + L.col + '"></em>' + T(L.say) + '</span>'; }).join('') + '</div>';
        else s += '<div class="p"><div class="q">' + esc(p.t) + '</div><i></i><i></i>' + (p.k === 'check' ? '<i></i>' : '') + '</div>';
      });
      return s + '</div>';
    }
    var html = '<!DOCTYPE html><html lang="' + (MK.lang === 'en' ? 'en' : 'ar') + '" dir="' + (MK.lang === 'en' ? 'ltr' : 'rtl') + '"><head><meta charset="utf-8"><link rel="stylesheet" href="' + css + '"><style>' +
      '@page{size:A4;margin:8mm}*{box-sizing:border-box}body{margin:0;font-family:Cairo,Tahoma,sans-serif;color:#222}' +
      '.pg{display:grid;grid-template-columns:97mm 97mm;grid-template-rows:140mm 140mm;width:194mm;height:280mm;overflow:hidden}' +
      '.tk{border:1px dashed #999;padding:4mm 5mm;overflow:hidden;min-height:0;font-size:9pt;line-height:1.45;display:flex;flex-direction:column;gap:1.6mm}' +
      '.hd{display:flex;align-items:center;gap:3mm;border-bottom:2px solid #5a1a2e;padding-bottom:1.5mm}.hd img{height:12mm}.sc{font-size:8pt;color:#555}' +
      'h1{margin:0;font-size:14pt;color:#5a1a2e;line-height:1.3}.ls{font-weight:700;font-size:10pt}' +
      '.meta{display:flex;flex-wrap:wrap;gap:1mm 5mm;font-size:8.5pt}.q{font-weight:700}' +
      '.p i{display:block;border-bottom:1px solid #bbb;height:'+(ps.length>3?'5.2':'6.5')+'mm}.r3 b{color:#5a1a2e}.r3{margin-bottom:1mm}' +
      '.tf span{display:flex;align-items:center;gap:2mm;margin:1mm 0}.tf em{width:5mm;height:5mm;border-radius:50%;border:2.5px solid;flex:none}' +
      '</style></head><body><div class="pg">' + one() + one() + one() + one() + '</div></body></html>';
    var fr = h('iframe', { style: { position: 'fixed', width: '0', height: '0', border: '0', left: '-10px' }, 'aria-hidden': 'true' });
    document.body.appendChild(fr);
    var d = fr.contentWindow.document; d.open(); d.write(html); d.close();
    setTimeout(function () { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { MK.toast('تعذّرت الطباعة'); } setTimeout(function () { fr.remove(); }, 60000); }, 700);
  }

  var exit = {
    id: 'exit', name: 'تذكرة الخروج', icon: 'check', noScore: true, teamsOk: false, timerOk: false,
    desc: 'سؤالان أو ثلاثة في آخر الحصة، وإشارة مرور للفهم؛ تُطبع أو تُعدّ على الشاشة أو تُرسل للمنصة، وتُحفظ النتيجة للحصة القادمة.',
    blank: function () { return { useCheck: true, checkQ: '', useComplete: false, completeS: 'أهم ما تعلمته اليوم…', use321: false, useTraffic: true, extra: [], minutes: 3, showName: true }; },
    edit: function (c, rerender) {
      var box = h('div', { class: 'ex-edit' });
      box.appendChild(h('div', { class: 'ws-banner' }, MK.icon('info'), h('span', null, 'اختر ما تحويه التذكرة. في الصف: اعرضها على الشاشة، أو اطبعها (أربع في الصفحة)، ثم عُدّ ألوان إشارة المرور وتُحفظ النتيجة مع الشعبة.')));
      function part(key, label, sub, extra) {
        var cb = h('input', { type: 'checkbox', checked: !!c[key] });
        cb.addEventListener('change', function () { c[key] = cb.checked; rerender(); });
        return h('div', { class: 'item-box ex-part' + (c[key] ? ' on' : '') }, h('label', { class: 'toggle' }, cb, h('b', null, label), sub ? h('span', { class: 'hint' }, ' — ' + sub) : null), c[key] && extra ? extra : null);
      }
      box.appendChild(part('useCheck', 'سؤال تحقق', 'سؤال قصير عن صلب الدرس', U.bindInput(h('textarea', { rows: 2, placeholder: 'مثال: ما الفرق بين الفرض والواجب؟' }), c, 'checkQ')));
      box.appendChild(part('useComplete', 'أكمل الجملة', null, U.bindInput(h('input', { type: 'text' }), c, 'completeS')));
      box.appendChild(part('use321', h('bdi', { dir: 'ltr', style: { whiteSpace: 'nowrap', display: 'inline-block' } }, '3-2-1'), P321.map(function (x) { return x[1] + ' (' + ar(x[0]) + ')'; }).join('، ')));
      box.appendChild(part('useTraffic', 'إشارة المرور', 'أخضر وأصفر وأحمر لتقييم الفهم'));
      var ex = h('div', { class: 'item-box' }, h('b', null, 'أسئلة أخرى (اختياري)'));
      c.extra.forEach(function (q, i) {
        var inp = h('input', { type: 'text', placeholder: 'سؤال' }); inp.value = q; inp.addEventListener('input', function () { c.extra[i] = inp.value; });
        ex.appendChild(h('div', { class: 'opt-row' }, inp, h('button', { type: 'button', class: 'mini-x', 'aria-label': 'حذف', onclick: function () { c.extra.splice(i, 1); rerender(); } }, MK.icon('trash'))));
      });
      if (c.extra.length < 3) ex.appendChild(h('button', { type: 'button', class: 'btn small soft', onclick: function () { c.extra.push(''); rerender(); } }, MK.icon('plus'), 'أضف سؤالًا'));
      box.appendChild(ex);
      var act = MK._editAct;
      if (act) {
        box.appendChild(h('button', { type: 'button', class: 'btn soft', onclick: function () { if (!prompts(c).length) { MK.toast('اختر جزءًا واحدًا على الأقل'); return; } printTickets(act); } }, MK.icon('download'), 'اطبع التذاكر (أربع في الصفحة)'));
        if (act.exitLog && act.exitLog.length) box.appendChild(h('div', { class: 'item-box' }, h('b', null, 'نتائج سابقة'), act.exitLog.slice(-6).reverse().map(logLine)));
      }
      return box;
    },
    options: function (c) {
      return [
        h('div', { class: 'field' }, h('label', null, 'وقت الكتابة'), MK.choice([0, 2, 3, 5].map(function (m) { return { value: m, label: m ? ar(m) + ' دقائق' : 'بلا مؤقت' }; }), c.minutes, function (v) { c.minutes = v; }, { label: 'وقت الكتابة' })),
        h('div', { class: 'field' }, h('label', null, 'اسم الطالب في التذكرة المطبوعة'), MK.choice([{ value: true, label: 'بالاسم' }, { value: false, label: 'بلا اسم' }], c.showName, function (v) { c.showName = v; }, { label: 'اسم الطالب' }))
      ];
    },
    validate: function (c) {
      if (c.useCheck && !c.checkQ.trim()) return 'اكتب سؤال التحقق، أو ألغِ اختياره.';
      if (c.useComplete && !c.completeS.trim()) return 'اكتب الجملة التي يكملها الطالب.';
      for (var i = 0; i < c.extra.length; i++) if (!String(c.extra[i]).trim()) return 'السؤال الإضافي ' + ar(i + 1) + ' فارغ.';
      if (!prompts(c).length) return 'اختر جزءًا واحدًا على الأقل.';
      return null;
    },
    play: function (ctx) {
      var act = ctx.act, c = act.content, ps = prompts(c), tick = null;
      if (window.MISK_PLAYER) return studentForm(ctx, ps);
      function stop() { if (tick) { clearInterval(tick); tick = null; } }
      // الشاشة الأولى: التذكرة والمؤقت
      function ticket() {
        stop();
        var body = MK.clear(ctx.body); MK.clear(ctx.foot); ctx.setProgress(0);
        var last = lastLog(act, ctx.cls);
        if (last) body.appendChild(h('div', { class: 'ex-last' }, h('span', null, T('آخر تذكرة: ')), logLine(last)));
        body.appendChild(h('h2', { class: 'ex-title' }, '🎫 ' + T('تذكرة الخروج')));
        var tm = h('div', { class: 'ex-timer' });
        if (c.minutes) {
          var left = c.minutes * 60;
          var draw = function () { tm.textContent = ar(Math.floor(left / 60)) + ':' + ar(String(left % 60).padStart(2, '0')); tm.classList.toggle('low', left <= 30); };
          draw();
          var held = false, pb = h('button', { type: 'button', class: 'timer-pause' }, '⏸ ' + T('إيقاف'));
          pb.onclick = function () { held = !held; pb.textContent = held ? '▶ ' + T('متابعة') : '⏸ ' + T('إيقاف'); pb.setAttribute('aria-pressed', held); tm.classList.toggle('held', held); };
          tick = setInterval(function () { if (MK.paused || held) return; left--; draw(); ctx.setProgress(1 - left / (c.minutes * 60)); if (left <= 0) { stop(); MK.sound.timeup(); tm.textContent = T('سلّموا تذاكركم'); tm.classList.add('done'); pb.remove(); } }, 1000);
          body.appendChild(h('div', { class: 'ex-tline' }, tm, pb));
        }
        var grid = h('div', { class: 'ex-cards' + (ps.length > 3 ? ' many' : '') });
        ps.forEach(function (p, i) {
          var inner;
          if (p.k === '321') inner = h('div', { class: 'ex-321' }, P321.map(function (x) { return h('div', null, h('b', null, ar(x[0])), ' ' + T(x[1])); }));
          else if (p.k === 'traffic') inner = h('div', { class: 'ex-lights' }, LIGHTS.map(function (L) { return h('div', { class: 'ex-li ' + L.k }, h('i'), h('span', null, T(L.say))); }));
          else inner = h('div', { class: 'ex-q' }, MK.rich(p.t));
          grid.appendChild(h('div', { class: 'ex-card', style: { animationDelay: (i * 90) + 'ms' } }, inner));
        });
        body.appendChild(grid);
        ctx.foot.appendChild(btn(T('اطبع التذاكر'), 'download', function () { printTickets(act); }, 'ghost'));
        ctx.foot.appendChild(btn(c.useTraffic ? T('عُدّ الألوان') : T('التالي'), 'next', count));
      }
      // الشاشة الثانية: عدّ الألوان وحفظ النتيجة
      function count() {
        stop(); MK.sound.flip();
        var body = MK.clear(ctx.body); MK.clear(ctx.foot); ctx.setProgress(1);
        var n = { g: 0, y: 0, r: 0 }, note = h('textarea', { rows: 2, placeholder: T('ملاحظة للحصة القادمة (اختياري): ما الذي يحتاج مراجعة؟') });
        body.appendChild(h('h2', { class: 'ex-title' }, c.useTraffic ? T('كم طالبًا في كل لون؟') : T('ملاحظة للحصة القادمة')));
        var bar = h('div', { class: 'ex-bar' }), cols = h('div', { class: 'ex-count' });
        function drawBar() {
          var t = n.g + n.y + n.r; MK.clear(bar);
          LIGHTS.forEach(function (L) { if (n[L.k]) bar.appendChild(h('i', { class: L.k, style: { flex: n[L.k] } }, ar(Math.round(n[L.k] / t * 100)) + (MK.lang === 'en' ? '%' : '٪'))); });
          if (!t) bar.appendChild(h('span', { class: 'hint' }, T('اضغط على اللون لكل طالب يرفع يده')));
        }
        if (c.useTraffic) {
          LIGHTS.forEach(function (L) {
            var num = h('b', null, ar(0));
            var up = function () { n[L.k]++; num.textContent = ar(n[L.k]); drawBar(); MK.sound.click(); };
            var dn = h('button', { type: 'button', class: 'ex-minus', 'aria-label': 'أنقص', onclick: function (e) { e.stopPropagation(); if (n[L.k]) { n[L.k]--; num.textContent = ar(n[L.k]); drawBar(); } } }, '−');
            cols.appendChild(h('button', { type: 'button', class: 'ex-col ' + L.k, onclick: up }, h('i'), h('span', { class: 'nm' }, T(L.name)), h('span', { class: 'say' }, T(L.say)), num, dn));
          });
          body.appendChild(cols); body.appendChild(bar); drawBar();
        }
        body.appendChild(h('div', { class: 'ex-notebox' }, note));
        ctx.foot.appendChild(btn(T('رجوع'), 'back', ticket, 'ghost'));
        ctx.foot.appendChild(btn(T('احفظ النتيجة'), 'save', function () {
          var rec = { d: Date.now(), cls: ctx.cls ? ctx.cls.id : '', clsName: ctx.cls ? ctx.cls.name : '', g: n.g, y: n.y, r: n.r, note: note.value.trim() };
          act.exitLog = (act.exitLog || []).concat([rec]).slice(-40);
          ctx.saveAct().then(function () { done(rec, true); }, function (e) {
            if (e && e.name === 'Sample') { MK.toast('هذا مثال: انسخه لتُحفظ نتائجه'); done(rec, false); }
            else { MK.toast('تعذّر حفظ النتيجة: ' + (MK.store.whyFailed ? MK.store.whyFailed(e) : '')); done(rec, false); }
          });
        }));
      }
      function done(rec, saved) {
        var body = MK.clear(ctx.body); MK.clear(ctx.foot);
        var t = rec.g + rec.y + rec.r;
        body.appendChild(h('div', { class: 'end ex-end' },
          h('h2', { class: 'end-h' }, saved ? '✓ ' + T('حُفظت نتيجة التذكرة') : T('نتيجة التذكرة')),
          t ? h('div', { class: 'ex-bar big' }, LIGHTS.filter(function (L) { return rec[L.k]; }).map(function (L) { return h('i', { class: L.k, style: { flex: rec[L.k] } }, ar(rec[L.k])); })) : null,
          t ? h('p', { class: 'ex-advice' }, rec.r / t >= 0.25 ? 'ربع الطلاب أو أكثر يحتاجون إعادة شرح: ابدأ الحصة القادمة بمراجعة قصيرة.' : rec.y / t >= 0.4 ? 'كثير من الطلاب عندهم أسئلة: خصص دقائق في بداية الحصة القادمة للإجابة عنها.' : 'أغلب الطلاب فهموا الدرس. ما شاء الله!') : null,
          rec.note ? h('p', { class: 'ex-note' }, rec.note) : null,
          saved ? h('p', { class: 'hint' }, 'تظهر هذه النتيجة حين تعرض التذكرة في الحصة القادمة، وفي صفحة تعديل النشاط.') : null,
          h('div', { style: { display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '10px' } }, btn(T('خروج'), null, function () { ctx.exit(); }))));
        if (t && rec.g / t >= 0.6) { MK.sound.win(); MK.confetti(40); } else MK.sound.reveal();
      }
      ticket();
      return stop;
    }
  };
  // نسخة الطالب داخل حزمة SCORM: يكتب ويسلّم
  function studentForm(ctx, ps) {
    var body = MK.clear(ctx.body); MK.clear(ctx.foot);
    var form = h('div', { class: 'ex-form' }), get = [], light = { v: '' };
    body.appendChild(h('h2', { class: 'ex-title' }, '🎫 ' + T('تذكرة الخروج')));
    ps.forEach(function (p) {
      if (p.k === '321') P321.forEach(function (x) {
        var box = h('div', { class: 'ex-fq' }, h('b', null, ar(x[0]) + ' ' + T(x[1])));
        for (var i = 0; i < x[0]; i++) { var inp = h('input', { type: 'text' }); box.appendChild(inp); (function (inp, lab) { get.push(function () { return inp.value.trim() ? lab + ': ' + inp.value.trim() : ''; }); })(inp, T(x[1])); }
        form.appendChild(box);
      });
      else if (p.k === 'traffic') {
        var row = h('div', { class: 'ex-lights pick' });
        LIGHTS.forEach(function (L) {
          var b = h('button', { type: 'button', class: 'ex-li ' + L.k }, h('i'), h('span', null, T(L.say)));
          b.onclick = function () { light.v = L.k; Array.prototype.forEach.call(row.children, function (x) { x.classList.toggle('on', x === b); }); };
          row.appendChild(b);
        });
        form.appendChild(h('div', { class: 'ex-fq' }, h('b', null, T('كيف فهمك للدرس؟')), row));
      } else {
        var ta = h('textarea', { rows: p.k === 'complete' ? 1 : 3 });
        form.appendChild(h('div', { class: 'ex-fq' }, h('b', null, MK.rich(p.t)), ta));
        get.push(function () { return ta.value.trim() ? p.t + ' — ' + ta.value.trim() : ''; });
      }
    });
    body.appendChild(form);
    ctx.foot.appendChild(btn(T('سلّم التذكرة'), 'check', function () {
      var lines = get.map(function (f) { return f(); }).filter(Boolean);
      if (!lines.length && !light.v) { MK.toast(T('اكتب إجابتك أولًا')); return; }
      if (ps.some(function (p) { return p.k === 'traffic'; }) && !light.v) { MK.toast(T('اختر لون فهمك للدرس')); return; }
      var L = LIGHTS.filter(function (x) { return x.k === light.v; })[0];
      if (L) lines.push('الفهم: ' + T(L.name) + ' (' + T(L.say) + ')');
      if (MK.onFinish) try { MK.onFinish({ pct: 1, scored: false, comments: lines.join('\n') }); } catch (e) { }
      MK.clear(ctx.foot); MK.clear(body);
      body.appendChild(h('div', { class: 'end' }, h('h2', { class: 'end-h' }, T('شكرًا! سُلّمت تذكرتك')), h('div', { style: { marginTop: '10px' } }, btn(T('خروج'), null, function () { ctx.exit(); }))));
      MK.sound.correct();
    }));
    return function () { };
  }

  // ================= أدوات مشتركة لشدّ الحبل والسلّم: السؤال وحكم المعلم =================
  function qList(c) {
    var qs = c.questions.filter(function (q) { return q.q.trim(); }).map(function (q) {
      var opts = q.options.map(function (t, i) { return { t: t, ok: i === q.correct }; }).filter(function (o) { return o.t.trim(); });
      return { q: q.q, opts: c.shuffleOpts ? MK.shuffle(opts) : opts };
    });
    return c.shuffleQ ? MK.shuffle(qs) : qs;
  }
  // يعرض السؤال وخياراته؛ المعلم يضغط الخيار الذي قاله الفريق
  function qCard(q, opt) {
    var card = h('div', { class: 'tg-q' });
    if (opt.head) card.appendChild(opt.head);
    card.appendChild(h('div', { class: 'tg-qt' }, MK.rich(q.q)));
    var grid = h('div', { class: 'q-options tg-opts' }), done = false;
    var btns = q.opts.map(function (o, i) {
      var b = h('button', { type: 'button', class: 'q-opt' }, h('span', { class: 'letter' }, MK.lang === 'en' ? 'ABCDEF'[i] : LET[i]), h('span', null, MK.rich(o.t)));
      b.onclick = function () { if (done || (opt.ready && !opt.ready())) return; pick(i); };
      grid.appendChild(b); return b;
    });
    function pick(i) {
      var ok = i >= 0 && q.opts[i].ok;
      btns.forEach(function (b, j) { if (j === i) b.classList.add(ok ? 'right' : 'wrong'); });
      opt.onPick(ok, i);
    }
    function reveal() { done = true; btns.forEach(function (b, j) { b.disabled = true; if (q.opts[j].ok) b.classList.add('right'); else if (!b.classList.contains('wrong')) b.classList.add('dim'); }); }
    function block(i) { btns[i].disabled = true; }
    if (q.opts.length === 3) grid.style.gridTemplateColumns = 'repeat(3,minmax(0,1fr))';
    card.appendChild(grid);
    return { el: card, reveal: reveal, block: block, btns: btns };
  }
  function quizish(id, name, icon, desc, extra) {
    var Q = MK.templates.quiz;
    return Object.assign({
      id: id, name: name, icon: icon, desc: desc, teamsOk: true, timerOk: true, preferTeams: true,
      blank: function () { var b = Q.blank(); b.questions = [0, 1, 2, 3, 4].map(function () { return { q: '', options: ['', '', '', ''], correct: 0 }; }); return b; },
      edit: Q.edit, validate: Q.validate
    }, extra);
  }

  // ================= ٢) شدّ الحبل =================
  var tug = quizish('tug', 'شدّ الحبل', 'swap', 'فريقان يتسابقان: يختار المعلم الفريق الأسرع ثم إجابته، والصحيحة تشدّ الحبل نحوه.', {
    teamsOnly: true, twoTeams: true,
    blank: function () { var b = MK.templates.quiz.blank(); b.questions = [0, 1, 2, 3, 4, 5].map(function () { return { q: '', options: ['', '', '', ''], correct: 0 }; }); b.steps = 4; return b; },
    options: function (c) {
      return [h('div', { class: 'field' }, h('label', null, 'عدد الشدّات للفوز'), MK.choice([3, 4, 5, 6].map(function (n) { return { value: n, label: ar(n) }; }), c.steps || 4, function (v) { c.steps = v; }, { label: 'عدد الشدّات' })),
        U.toggle('اخلط ترتيب الأسئلة', c, 'shuffleQ'), U.toggle('اخلط ترتيب الخيارات', c, 'shuffleOpts'),
        h('div', { class: 'hint' }, 'المعلم يقرأ السؤال، ثم يضغط اسم الفريق الذي رفع يده أولًا، ثم الخيار الذي قاله. إن أخطأ انتقلت الفرصة للفريق الآخر.')];
    },
    play: function (ctx) {
      var c = ctx.act.content, qs = qList(c), N = Math.max(2, +c.steps || 4), pos = 0, idx = 0, wins = [0, 0], tm = { stop: function () { } };
      var two = ctx.teamCount() >= 2;
      var names = [two ? ctx.teamNameAt(0) : T('الفريق الأول'), two ? ctx.teamNameAt(1) : T('الفريق الثاني')];
      var body = MK.clear(ctx.body); MK.clear(ctx.foot);
      // المشهد: الفريق الأول على اليمين ويشدّ نحوه (pos موجب)
      var rope = h('div', { class: 'tg-rope' }, h('span', { class: 'tg-knot' }));
      var men = function (k) { var g = h('div', { class: 'tg-men t' + k }); for (var i = 0; i < 3; i++) g.appendChild(h('span', { class: 'tg-man' }, h('i'))); return g; };
      var marks = h('div', { class: 'tg-marks' }); for (var m = -N; m <= N; m++) marks.appendChild(h('span', { class: m === 0 ? 'mid' : (Math.abs(m) === N ? 'goal' : '') }));
      var scene = h('div', { class: 'tg-scene' },
        h('div', { class: 'tg-side t0' }, h('b', null, names[0])),
        h('div', { class: 'tg-field' }, marks, h('div', { class: 'tg-pull' }, men(0), rope, men(1))),
        h('div', { class: 'tg-side t1' }, h('b', null, names[1])));
      var pull = scene.querySelector('.tg-pull');
      var area = h('div', { class: 'tg-area' });
      body.appendChild(scene); body.appendChild(area);
      function drawPos(k) {
        pull.style.transform = 'translateX(' + (pos / N) * 47 + '%)';
        scene.classList.remove('heave0', 'heave1'); void scene.offsetWidth; if (k != null) scene.classList.add('heave' + k);
      }
      drawPos();
      function ask() {
        tm.stop();
        if (idx >= qs.length) return finish();
        var q = qs[idx], who = -1, tried = [false, false];
        ctx.setProgress(idx / qs.length);
        MK.clear(area);
        var head = h('div', { class: 'tg-head' }, h('span', { class: 'q-count' }, MK.t('السؤال ') + ar(idx + 1) + MK.t(' من ') + ar(qs.length)));
        var tbox = h('span'); head.appendChild(tbox);
        var whoRow = h('div', { class: 'tg-who' });
        var card = qCard(q, { head: head, ready: function () { if (who < 0) { MK.toast(T('اختر أولًا الفريق الذي أجاب')); whoRow.classList.remove('shake'); void whoRow.offsetWidth; whoRow.classList.add('shake'); return false; } return true; }, onPick: judge });
        function drawWho() {
          MK.clear(whoRow);
          whoRow.appendChild(h('span', { class: 'tg-ask' }, who < 0 ? T('من أجاب أولًا؟') : T('إجابة ') + names[who] + ':'));
          [0, 1].forEach(function (k) {
            whoRow.appendChild(h('button', { type: 'button', class: 'btn tg-tb t' + k + (who === k ? ' on' : ''), disabled: tried[k] ? true : null, onclick: function () { who = k; ctx.setTurn(k); drawWho(); MK.sound.click(); } }, names[k]));
          });
          whoRow.appendChild(h('button', { type: 'button', class: 'btn ghost small', onclick: function () { tm.stop(); card.reveal(); MK.sound.reveal(); nextLater(1600); } }, T('لم يُجب أحد')));
        }
        drawWho();
        area.appendChild(card.el); area.appendChild(whoRow);
        tm = MK.startTimer(ctx, +ctx.act.settings.timer || 0, function () { card.reveal(); nextLater(1600); });
        if (tm.el) tbox.appendChild(tm.el);
        ctx.mark();
        function judge(ok, i) {
          tried[who] = true;
          if (ok) {
            tm.stop(); card.reveal();
            ctx.setTurn(who); ctx.right(1, { noSpeed: true }); wins[who]++;
            pos += who === 0 ? 1 : -1; drawPos(who); MK.sound.correct(); ctx.mascot('cheer');
            if (Math.abs(pos) >= N) { setTimeout(finish, 1200); return; }
            nextLater(1500);
          } else {
            ctx.setTurn(who); ctx.wrong(); MK.sound.wrong(); ctx.mascot('sad'); card.block(i);
            var other = 1 - who;
            if (!tried[other]) { who = other; ctx.setTurn(other); drawWho(); whoRow.classList.add('chance'); }
            else { tm.stop(); card.reveal(); nextLater(1600); }
          }
        }
      }
      function nextLater(ms) { setTimeout(function () { if (!area.isConnected) return; idx++; ask(); }, ms); }
      function finish() {
        tm.stop(); ctx.setProgress(1);
        var w = pos > 0 ? 0 : pos < 0 ? 1 : (wins[0] === wins[1] ? null : (wins[0] > wins[1] ? 0 : 1));
        ctx.end({ correct: wins[0] + wins[1], total: qs.length, winner: two ? w : null });
      }
      ask();
      return function () { tm.stop(); };
    }
  });

  // ================= ٣) السلّم والثعبان =================
  function buildBoard(n) {
    var cols = n === 50 ? 10 : 6, rows = n / cols, row = function (x) { return Math.floor((x - 1) / cols); };
    var k = n === 50 ? 4 : 3;
    for (var att = 0; att < 300; att++) {
      var used = {}, L = [], S = [], ok = true;
      var take = function (a, b) { if (used[a] || used[b]) return false; used[a] = used[b] = 1; return true; };
      for (var i = 0; i < k && ok; i++) {
        var a = 2 + Math.floor(Math.random() * (n - cols - 2)), b = a + cols + Math.floor(Math.random() * Math.min(n - 1 - a - cols, cols * 2));
        if (b >= n || row(b) === row(a) || !take(a, b)) { ok = false; break; } L.push([a, b]);
      }
      for (i = 0; i < k && ok; i++) {
        var hd = cols + 2 + Math.floor(Math.random() * (n - cols - 3)), tl = hd - cols - Math.floor(Math.random() * Math.min(hd - cols - 1, cols * 2));
        if (tl < 2 || row(tl) === row(hd) || !take(hd, tl)) { ok = false; break; } S.push([hd, tl]);
      }
      if (ok) return { n: n, cols: cols, rows: rows, ladders: L, snakes: S };
    }
    return { n: n, cols: cols, rows: rows, ladders: [[3, 3 + cols + 2]], snakes: [[n - 2, n - 2 - cols - 1]] };
  }
  // مكان المربع x في الشبكة (يبدأ من أسفل اليمين، ويتعرّج)
  function cellRC(B, x) { var r = Math.floor((x - 1) / B.cols), c = (x - 1) % B.cols; if (r % 2) c = B.cols - 1 - c; return { row: B.rows - 1 - r, col: B.cols - 1 - c }; }
  var COLORS = ['#c0392b', '#2471a3', '#d4a017', '#7d3c98'];
  var ladder = quizish('ladder', 'السلّم والثعبان', 'order', 'لوحة بنرد للفرق: من وقف عند سلّم أجاب ليصعد، ومن وقف عند ثعبان أجاب لينجو.', {
    maxTeams: 4,
    blank: function () { var b = MK.templates.quiz.blank(); b.questions = [0, 1, 2, 3, 4, 5].map(function () { return { q: '', options: ['', '', '', ''], correct: 0 }; }); b.size = 30; return b; },
    options: function (c) {
      return [h('div', { class: 'field' }, h('label', null, 'حجم اللوحة'), MK.choice([{ value: 30, label: '30 مربعًا (أسرع)' }, { value: 50, label: '50 مربعًا' }], c.size || 30, function (v) { c.size = v; }, { label: 'حجم اللوحة' })),
        U.toggle('اخلط ترتيب الأسئلة', c, 'shuffleQ'), U.toggle('اخلط ترتيب الخيارات', c, 'shuffleOpts'),
        h('div', { class: 'hint' }, 'يظهر السؤال فقط عند الوقوف على أسفل سلّم (الصحيحة تصعده) أو رأس ثعبان (الصحيحة تنجيه). تُعاد الأسئلة إذا انتهت.')];
    },
    play: function (ctx) {
      var c = ctx.act.content, B = buildBoard(+c.size === 50 ? 50 : 30), pool = [], tm = { stop: function () { } }, busy = false, alive = true;
      var nT = Math.max(1, ctx.teamCount()), pos = [], answered = 0, rightN = 0;
      for (var i = 0; i < nT; i++) pos.push(1);
      function nextQ() { if (!pool.length) pool = qList(c); return pool.shift(); }
      var body = MK.clear(ctx.body); MK.clear(ctx.foot);
      var grid = h('div', { class: 'ld-grid', style: { gridTemplateColumns: 'repeat(' + B.cols + ',1fr)', gridTemplateRows: 'repeat(' + B.rows + ',1fr)' } });
      var cells = {};
      for (var x = 1; x <= B.n; x++) {
        var rc = cellRC(B, x);
        var cl = h('div', { class: 'ld-cell' + ((rc.row + rc.col) % 2 ? ' alt' : '') + (x === B.n ? ' goal' : '') + (x === 1 ? ' start' : ''), style: { gridRow: rc.row + 1, gridColumn: rc.col + 1 } }, h('span', { class: 'ld-n' }, x === B.n ? '🏁' : ar(x)));
        cells[x] = cl; grid.appendChild(cl);
      }
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'ld-svg'); svg.setAttribute('viewBox', '0 0 ' + (B.cols * 100) + ' ' + (B.rows * 100)); svg.setAttribute('preserveAspectRatio', 'none');
      function ctr(x) { var rc = cellRC(B, x); return { x: rc.col * 100 + 50, y: rc.row * 100 + 50 }; }
      function el(n, at) { var e = document.createElementNS('http://www.w3.org/2000/svg', n); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); svg.appendChild(e); return e; }
      B.ladders.forEach(function (L) {
        var a = ctr(L[0]), b = ctr(L[1]), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), nx = -dy / len * 14, ny = dx / len * 14;
        el('line', { x1: a.x + nx, y1: a.y + ny, x2: b.x + nx, y2: b.y + ny, class: 'ld-rail' }); el('line', { x1: a.x - nx, y1: a.y - ny, x2: b.x - nx, y2: b.y - ny, class: 'ld-rail' });
        for (var t = 0.12; t < 0.95; t += 0.17) el('line', { x1: a.x + dx * t + nx, y1: a.y + dy * t + ny, x2: a.x + dx * t - nx, y2: a.y + dy * t - ny, class: 'ld-rung' });
        cells[L[0]].classList.add('ld-lad');
      });
      B.snakes.forEach(function (S, si) {
        var a = ctr(S[0]), b = ctr(S[1]), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, d = 'M' + a.x + ' ' + a.y;
        for (var t = 1; t <= 8; t++) { var k = t / 8, w = (t % 2 ? 1 : -1) * 26 * (1 - k * 0.5); d += ' Q' + (a.x + dx * (k - 1 / 16) + nx * w) + ' ' + (a.y + dy * (k - 1 / 16) + ny * w) + ' ' + (a.x + dx * k) + ' ' + (a.y + dy * k); }
        el('path', { d: d, class: 'ld-snake s' + (si % 3) });
        el('circle', { cx: a.x, cy: a.y, r: 15, class: 'ld-head s' + (si % 3) });
        el('circle', { cx: a.x - 5, cy: a.y - 4, r: 3, fill: '#fff' }); el('circle', { cx: a.x + 5, cy: a.y - 4, r: 3, fill: '#fff' });
        cells[S[0]].classList.add('ld-snk');
      });
      var boardBox = h('div', { class: 'ld-board' + (B.cols > 6 ? ' wide' : '') }, grid, svg);
      var tokens = pos.map(function (_, k) { var t = h('span', { class: 'ld-tok', style: { background: COLORS[k % 4] } }, ar(k + 1)); boardBox.appendChild(t); return t; });
      function place() {
        var gw = grid.clientWidth, gh = grid.clientHeight; if (!gw) return;
        var by = {}; pos.forEach(function (p, k) { (by[p] = by[p] || []).push(k); });
        pos.forEach(function (p, k) {
          var rc = cellRC(B, p), list = by[p], j = list.indexOf(k), m = list.length;
          var ox = m > 1 ? ((j % 2) - 0.5) * 0.36 : 0, oy = m > 2 ? (Math.floor(j / 2) - 0.5) * 0.36 : 0;
          tokens[k].style.left = ((rc.col + 0.5 + ox) / B.cols * 100) + '%'; tokens[k].style.top = ((rc.row + 0.5 + oy) / B.rows * 100) + '%';
        });
      }
      var side = h('div', { class: 'ld-side' });
      var die = h('div', { class: 'ld-die' }, '🎲'), rollB = btn(T('ارمِ النرد'), null, roll), info = h('div', { class: 'ld-info' }), legend = h('div', { class: 'ld-legend' });
      side.appendChild(info); side.appendChild(die); side.appendChild(rollB); side.appendChild(legend);
      body.appendChild(h('div', { class: 'ld-wrap' }, boardBox, side));
      function turn() { return nT > 1 ? ctx.turn() : 0; }
      function drawInfo() {
        var k = turn(); MK.clear(info);
        info.appendChild(h('span', { class: 'ld-tok mini', style: { background: COLORS[k % 4] } }, ar(k + 1)));
        info.appendChild(h('b', null, nT > 1 ? MK.t('الدور: ') + ctx.teamNameAt(k) : MK.t('دورك')));
        MK.clear(legend);
        if (nT > 1) pos.forEach(function (p, j) { legend.appendChild(h('div', { class: j === k ? 'on' : '' }, h('span', { class: 'ld-tok mini', style: { background: COLORS[j % 4] } }, ar(j + 1)), ctx.teamNameAt(j), h('em', null, ar(p)))); });
        ctx.setProgress(Math.max.apply(null, pos) / B.n);
      }
      var ro = window.ResizeObserver ? new ResizeObserver(place) : null; if (ro) ro.observe(grid);
      setTimeout(place, 50); drawInfo();
      function move(k, to, done) {
        var step = function () {
          if (!alive) return;
          if (pos[k] === to) return done();
          pos[k] += to > pos[k] ? 1 : -1; place(); MK.sound.click(); setTimeout(step, 230);
        };
        step();
      }
      function jump(k, to, done) { pos[k] = to; tokens[k].classList.add('jump'); place(); setTimeout(function () { tokens[k].classList.remove('jump'); done(); }, 750); }
      function roll() {
        if (busy) return; busy = true; rollB.disabled = true;
        var k = turn(), v = 1 + Math.floor(Math.random() * 6), spins = 0;
        die.classList.add('spin');
        var sp = setInterval(function () {
          die.textContent = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][Math.floor(Math.random() * 6)];
          if (++spins > 8) {
            clearInterval(sp); die.classList.remove('spin'); die.textContent = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][v - 1]; MK.sound.flip();
            var to = Math.min(B.n, pos[k] + v);
            setTimeout(function () { move(k, to, function () { land(k); }); }, 300);
          }
        }, 70);
      }
      function land(k) {
        var p = pos[k];
        if (p >= B.n) return win(k);
        var L = B.ladders.filter(function (x) { return x[0] === p; })[0], S = B.snakes.filter(function (x) { return x[0] === p; })[0];
        if (!L && !S) return endTurn();
        ask(k, L ? 'ladder' : 'snake', function (ok) {
          if (L && ok) jump(k, L[1], function () { if (pos[k] >= B.n) win(k); else endTurn(); });
          else if (S && !ok) jump(k, S[1], endTurn);
          else endTurn();
        });
      }
      function ask(k, kind, cb) {
        var q = nextQ(); if (!q) return cb(false);
        var over = h('div', { class: 'reveal-bg ld-over' });
        var head = h('div', { class: 'ld-qh ' + kind }, kind === 'ladder' ? '🪜 ' + T('سلّم! أجب لتصعد') : '🐍 ' + T('ثعبان! أجب لتنجو'), nT > 1 ? h('span', null, ' — ' + ctx.teamNameAt(k)) : null);
        var tb = h('span', { class: 'ld-tm' }); head.appendChild(tb);
        var fin = false;
        var card = qCard(q, { head: head, onPick: function (ok) { finish(ok); } });
        function finish(ok) {
          if (fin) return; fin = true; tm.stop(); card.reveal(); answered++;
          if (ok) { rightN++; ctx.right(1, { noSpeed: true }); MK.sound.correct(); ctx.mascot('cheer'); } else { ctx.wrong(); MK.sound.wrong(); ctx.mascot('sad'); }
          setTimeout(function () { over.remove(); cb(ok); }, 1300);
        }
        card.el.classList.add('ld-card');
        card.el.appendChild(h('div', { style: { textAlign: 'center', marginTop: '8px' } }, h('button', { type: 'button', class: 'btn ghost small', onclick: function () { finish(false); } }, T('لم يُجب'))));
        over.appendChild(card.el); ctx.body.appendChild(over);
        tm = MK.startTimer(ctx, +ctx.act.settings.timer || 0, function () { finish(false); });
        if (tm.el) tb.appendChild(tm.el);
      }
      function endTurn() { if (!alive) return; if (nT > 1) ctx.nextTurn(); busy = false; rollB.disabled = false; drawInfo(); }
      function win(k) {
        busy = true; MK.sound.win(); MK.confetti(40);
        if (nT > 1) ctx.setTurn(k);
        setTimeout(function () { if (alive) { ctx.setProgress(1); ctx.end({ correct: rightN, total: Math.max(answered, 1), winner: nT > 1 ? k : null }); } }, 1100);
      }
      return function () { alive = false; tm.stop(); if (ro) ro.disconnect(); };
    }
  });

  Object.assign(MK.templates, { exit: exit, tug: tug, ladder: ladder });
  MK.printExitTickets = printTickets;
  // التحويل والاستيراد بصيغة «الاختبار»
  var P = MK.convP; P.tug = P.ladder = P.quiz; Object.assign(MK.convNeedsB, { tug: 1, ladder: 1 });
  if (MK.addImport && MK.importParsers.quiz) ['tug', 'ladder'].forEach(function (id) { MK.addImport(id, 'questions', 'الصيغة نفسها في قالب «الاختبار»: السؤال، ثم الخيارات، وضع * بعد الإجابة الصحيحة.', MK.importParsers.quiz, function (it) { return it.q + ' ← ' + it.options[it.correct]; }); });
  Object.assign(MK.EN, { 'فهمت وأستطيع أن أشرح لغيري': 'I understand and can explain it to others', 'فهمت أغلبه وعندي سؤال': 'I understand most of it and have a question', 'أحتاج إعادة شرح': 'I need it explained again', 'أخضر': 'Green', 'أصفر': 'Yellow', 'أحمر': 'Red', 'أشياء تعلمتها اليوم': 'things I learned today', 'شيئان أثارا اهتمامي': 'things that interested me', 'سؤال ما زال عندي': 'question I still have', 'بلا عدّ للألوان': 'No color count', 'آخر تذكرة: ': 'Last ticket: ', 'اطبع التذاكر': 'Print tickets', 'عُدّ الألوان': 'Count the colors', 'التالي': 'Next', 'اضغط على اللون لكل طالب يرفع يده': 'Tap a color for each student who raises a hand', 'ملاحظة للحصة القادمة (اختياري): ما الذي يحتاج مراجعة؟': 'Note for next lesson (optional): what needs review?', 'رجوع': 'Back', 'احفظ النتيجة': 'Save result', 'كيف فهمك للدرس؟': 'How well did you understand the lesson?', 'سلّم التذكرة': 'Hand in the ticket', 'اكتب إجابتك أولًا': 'Write your answer first', 'اختر لون فهمك للدرس': 'Choose your understanding color', 'الفهم: ': 'Understanding: ', 'الاسم: ': 'Name: ', 'الشعبة: ': 'Class: ', 'التاريخ: ': 'Date: ', 'ظلّل لون فهمك للدرس:': 'Shade your understanding color:', 'سلّموا تذاكركم': 'Hand in your tickets', 'كم طالبًا في كل لون؟': 'How many students per color?', 'ملاحظة للحصة القادمة': 'Note for next lesson', 'حُفظت نتيجة التذكرة': 'Ticket result saved', 'نتيجة التذكرة': 'Ticket result', 'شكرًا! سُلّمت تذكرتك': 'Thanks! Your ticket was handed in', 'الفريق الأول': 'Team 1', 'الفريق الثاني': 'Team 2', 'اختر أولًا الفريق الذي أجاب': 'First choose the team that answered', 'إجابة ': 'Answer ', 'الدور: ': 'Turn: ', 'دورك': 'Your turn', 'سلّم! أجب لتصعد': 'A ladder! Answer to climb', 'ثعبان! أجب لتنجو': 'A snake! Answer to escape', 'إيقاف': 'Pause', 'متابعة': 'Resume', 'تذكرة الخروج': 'Exit Ticket', 'شدّ الحبل': 'Tug of War', 'السلّم والثعبان': 'Snakes & Ladders', 'ارمِ النرد': 'Roll the die', 'من أجاب أولًا؟': 'Who answered first?', 'لم يُجب أحد': 'No answer', 'لم يُجب': 'No answer' });
})();
