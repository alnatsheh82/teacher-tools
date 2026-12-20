/* مساعد التحضير الإلكتروني — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg) {
  'use strict';

  const str = "ء-ي٠-٩ٱ-ۓً-ٰٟ";
  const v = "(?<![" + str + "])";
  const v2 = "(?![" + str + "])";
  const fn = arg2 => new RegExp(v + arg2 + v2, "g");
  const v3 = [["إنشاء الله", "إن شاء الله"], ["انشاء الله", "إن شاء الله"], ["ان شاء الله", "إن شاء الله"], ["لاكن", "لكن"], ["هاذا", "هذا"], ["هاذه", "هذه"], ["ذالك", "ذلك"], ["هاؤلاء", "هؤلاء"], ["اللذي", "الذي"], ["اللتي", "التي"], ["اللذين", "الذين"], ["شيئ", "شيء"], ["إبن", "ابن"], ["إسم", "اسم"], ["إمرأة", "امرأة"], ["إمرأه", "امرأة"], ["امرأه", "امرأة"], ["إستخرج", "استخرج"], ["إستنتج", "استنتج"], ["إستنبط", "استنبط"], ["إستدل", "استدل"], ["إذكر", "اذكر"], ["إكتب", "اكتب"], ["إختر", "اختر"], ["إقرأ", "اقرأ"], ["إشرح", "اشرح"], ["النقاق", "النفاق"], ["علية وسلم", "عليه وسلم"], ["رسول اللة", "رسول الله"], ["الصلاه", "الصلاة"], ["الزكاه", "الزكاة"], ["الحياه", "الحياة"], ["الرحمه", "الرحمة"], ["السنه", "السنة"], ["الامه", "الأمة"], ["الأمه", "الأمة"], ["الجنه", "الجنة"], ["الكعبه", "الكعبة"], ["الشريعه", "الشريعة"], ["العقيده", "العقيدة"], ["الطهاره", "الطهارة"], ["الصدقه", "الصدقة"], ["التوبه", "التوبة"], ["الهجره", "الهجرة"], ["الغزوه", "الغزوة"], ["الصحابه", "الصحابة"], ["القبله", "القبلة"], ["المدينه", "المدينة"], ["مكه", "مكة"], ["الآيه", "الآية"], ["الايه", "الآية"], ["السوره", "السورة"], ["الكريمه", "الكريمة"], ["الشريفه", "الشريفة"], ["العباده", "العبادة"], ["الامانه", "الأمانة"], ["الأمانه", "الأمانة"], ["الطاعه", "الطاعة"], ["الجماعه", "الجماعة"], ["الدعوه", "الدعوة"], ["النبوه", "النبوة"], ["الرساله", "الرسالة"], ["الفاتحه", "الفاتحة"], ["البقره", "البقرة"], ["الاخره", "الآخرة"], ["الآخره", "الآخرة"], ["الاسلاميه", "الإسلامية"], ["الإسلاميه", "الإسلامية"], ["النبويه", "النبوية"], ["الشرعيه", "الشرعية"], ["الآتيه", "الآتية"], ["التاليه", "التالية"], ["الصحيحه", "الصحيحة"], ["الاجابة", "الإجابة"], ["الاجابه", "الإجابة"], ["الإجابه", "الإجابة"], ["إجابه", "إجابة"], ["الاسئلة", "الأسئلة"], ["اسئلة", "أسئلة"]].filter(([arg3, arg4]) => arg3 !== arg4);
  const list = ["عائشة", "خديجة", "فاطمة", "حفصة", "أم سلمة", "أسماء", "زينب", "سمية", "رقية", "أم كلثوم", "صفية", "ميمونة", "جويرية", "أم حبيبة", "سودة", "نسيبة", "أم عمارة", "الخنساء", "أم أيمن", "حليمة", "أم سليم", "خولة", "أم المؤمنين", "الصديقة", "أم الفضل", "أم هانئ", "الشفاء", "رفيدة", "أم حرام", "هند"];
  const regExp = new RegExp(v + "(" + list.join("|") + ")" + v2 + "([^\\n.،؛:]{0,40}?)\\s*(\\(?\\s*رضي الله عنه" + v2 + "\\s*\\)?|\\uFD41)", "g");
  const str2 = "استخرج|استنتج|استنبط|اذكر|اكتب|عدد|عدّد|هات|بين|بيّن|وضح|وضّح|سم|سمّ|حدد|حدّد|اشرح|علل|علّل";
  const list2 = ["أمران", "حكمان", "دليلان", "سببان", "أثران", "شرطان", "ركنان", "مثالان", "نوعان", "قسمان", "أدبان", "واجبان", "مظهران", "حديثان", "معنيان", "وجهان", "عملان", "حقان", "حقّان", "درسان", "اثنان", "أمرين"];
  const regExp2 = new RegExp(v + "(" + str2 + ")\\s+([" + str + "]{2,}تان|" + list2.join("|") + ")" + v2, "g");
  const fn2 = arg5 => arg5 === "اثنان" ? "اثنين" : arg5.replace(/تان$/, "تين").replace(/ان$/, "ين");
  const list3 = ["شرعا", "مثالا", "درسا", "أيضا", "مثلا", "دائما", "غالبا", "جميعا", "سببا", "حكما", "دليلا", "تعريفا", "وجها", "شيئا", "عملا", "قولا", "فعلا", "كثيرا", "قليلا", "نوعا", "أثرا", "معا", "تماما", "سابقا", "لاحقا", "خلقا", "أمرا", "رأيا", "ركنا", "شرطا", "مصطلحا", "سؤالا", "جوابا", "موقفا", "مظهرا", "واجبا", "حقا"];
  const regExp3 = new RegExp(v + "(" + list3.join("|") + ")" + v2, "g");
  const regExp4 = new RegExp(v + "(اثنين|اثنتين|ثلاث|ثلاثة|أربع|أربعة|خمس|خمسة|(?:" + str2 + ")\\s+[" + str + "]{2,}(?:ين|تين))" + v2);
  const v4 = /^\s*(?:\([^)]*\)\s*)?(هل|ماذا|لماذا|لمَ|لِمَ|كيف|متى|أين|كم|بمَ|بم|علامَ|ما)\s/;
  function fn3(arg6, arg7) {
    return String(arg6).split(/(﴿[^﴾]*﴾)/).map((arg8, arg9) => arg9 % 2 ? arg8 : arg7(arg8)).join("");
  }
  function fn4(arg10, arg11, arg12) {
    const list4 = [];
    String(arg10).split(/(﴿[^﴾]*﴾)/).forEach((arg13, arg14) => {
      if (arg14 % 2) {
        return;
      }
      arg11.lastIndex = 0;
      let v5;
      while (v5 = arg11.exec(arg13)) {
        const v6 = arg12(v5);
        if (v6) {
          list4.push(v6);
        }
        if (!arg11.global) {
          break;
        }
      }
    });
    return list4;
  }
  function fn5(arg15, arg16) {
    const list5 = [];
    if (!String(arg15).trim()) {
      return list5;
    }
    list5.push(...fn4(arg15, regExp, arg17 => arg17[3] === "﵁" ? {
      msg: "بعد اسم «" + arg17[1] + "»: رضي الله عنها",
      from: arg17[0],
      to: arg17[0].replace("﵁", "﵂")
    } : {
      msg: "بعد اسم «" + arg17[1] + "»: رضي الله عنها",
      from: arg17[0],
      to: arg17[0].replace(/عنه(?![ا-ي])/, "عنها")
    }));
    for (const [v7, v8] of v3) {
      list5.push(...fn4(arg15, fn(v7), arg18 => ({
        msg: "خطأ إملائي شائع",
        from: arg18[0],
        to: v8
      })));
    }
    list5.push(...fn4(arg15, new RegExp(v + "([" + str + "]{2,})\\s+\\1" + v2, "g"), arg19 => ({
      msg: "كلمة مكررة",
      from: arg19[0],
      to: arg19[1]
    })));
    list5.push(...fn4(arg15, / {2,}/g, arg20 => ({
      msg: "مسافة مكررة",
      from: arg20[0],
      to: " ",
      space: true
    })));
    list5.push(...fn4(arg15, /([^\s.])\s+([،؛؟!,])/g, arg21 => ({
      msg: "مسافة قبل علامة الترقيم",
      from: arg21[0],
      to: arg21[1] + arg21[2]
    })));
    list5.push(...fn4(arg15, regExp2, arg22 => ({
      msg: "بعد فعل الأمر يُنصب المثنى بالياء",
      from: arg22[0],
      to: arg22[1] + " " + fn2(arg22[2])
    })));
    list5.push(...fn4(arg15, regExp3, arg23 => ({
      msg: "تنوين النصب",
      from: arg23[0],
      to: arg23[0].slice(0, -1) + "ًا"
    })));
    if (!arg16.en) {
      list5.push(...fn4(arg15, /"([^"\n]{1,200})"|“([^”\n]{1,200})”/g, arg24 => ({
        msg: "علامتا التنصيص العربيتان « »",
        from: arg24[0],
        to: "«" + (arg24[1] || arg24[2]).trim() + "»"
      })));
    }
    if (arg16.question) {
      const v9 = String(arg15).trim();
      if (v4.test(v9) && !/[؟?]/.test(v9) && !/[:：]\s*$/.test(v9) && !/\.{3,}|…/.test(v9)) {
        const v10 = v9.replace(/[.\s]+$/, "");
        list5.push({
          msg: "جملة استفهامية بلا علامة استفهام",
          from: v9,
          to: v10 + "؟",
          whole: true
        });
      }
    }
    return list5;
  }
  function fn6(arg25, arg26, arg27, arg28, arg29 = {}) {
    const v11 = arg27();
    for (const v12 of fn5(v11, arg29)) {
      arg25.push({
        where: arg26,
        msg: v12.msg,
        from: v12.from,
        to: v12.to,
        ctx: fn8(v11, v12.from),
        fix: v12.to == null ? null : () => {
          const v13 = String(arg27());
          if (v12.whole) {
            arg28(v13.trim().replace(/[.\s]+$/, "") + "؟");
          } else if (v12.space) {
            arg28(fn3(v13, arg30 => arg30.replace(/ {2,}/g, " ")));
          } else {
            arg28(fn3(v13, arg31 => arg31.includes(v12.from) ? arg31.replace(v12.from, v12.to) : arg31));
          }
        }
      });
    }
  }
  function fn7(arg32, arg33, arg34, arg35) {
    if (!arg34) {
      return;
    }
    fn6(arg32, arg33, () => arg34.value, arg36 => {
      arg34.value = arg36;
      arg34.dispatchEvent(new Event("input", {
        bubbles: true
      }));
      arg34.dispatchEvent(new Event("change", {
        bubbles: true
      }));
    }, arg35);
  }
  function fn8(arg37, arg38) {
    const v14 = String(arg37);
    const v15 = v14.indexOf(arg38);
    if (v15 < 0) {
      return v14.slice(0, 90);
    }
    return [v14.slice(Math.max(0, v15 - 30), v15), v14.slice(v15 + arg38.length, v15 + arg38.length + 30)];
  }
  const fn9 = arg39 => String(arg39 || "").replace(/[\u064B-\u065F\s.,،:؟?"«»()\[\]*_…-]/g, "");
  const str3 = "\n.ttl-dlg{width:min(760px,calc(100% - 24px));border:0;border-radius:14px;padding:0;box-shadow:0 18px 50px rgba(0,0,0,.25);direction:rtl;text-align:right}\n.ttl-dlg::backdrop{background:rgba(20,20,30,.45)}\n.ttl-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#78213d;color:#fff;padding:12px 16px}\n.ttl-head h2{margin:0;font-size:18px;flex:1;color:#fff}\n.ttl-dlg button{font:inherit;font-size:14px;border-radius:8px;padding:5px 13px;cursor:pointer;border:1px solid #c5ccd6;background:#fff;color:#2c3140}\n.ttl-head button{background:transparent;color:#fff;border-color:rgba(255,255,255,.55)}\n.ttl-head button.go{background:#fff;color:#78213d;border-color:#fff;font-weight:bold}\n.ttl-body{padding:10px 16px 16px}\n.ttl-note{margin:0 0 8px;font-size:13.5px;color:#5b6170;line-height:1.7}\n.ttl-list{max-height:58vh;overflow:auto;display:flex;flex-direction:column;gap:6px}\n.ttl-item{display:flex;gap:10px;align-items:center;border:1px solid #e3e5ea;border-radius:8px;padding:6px 10px;background:#fff;line-height:1.7}\n.ttl-item.warn{border-inline-start:4px solid #c99a1e}\n.ttl-item.err{border-inline-start:4px solid #b3261e}\n.ttl-item .grow{flex:1}\n.ttl-item.done{opacity:.45}\n.ttl-item del{color:#b3261e}.ttl-item ins{color:#1b7f3b;text-decoration:none;font-weight:bold}\n.ttl-item button{padding:3px 11px;font-size:13px}";
  const set = new Set();
  function fn10(arg40, arg41, ...arg42) {
    const v16 = document.createElement(arg40);
    for (const [v17, v18] of Object.entries(arg41 || {})) {
      if (v18 == null) {
        continue;
      }
      if (v17 === "text") {
        v16.textContent = v18;
      } else if (v17 === "class") {
        v16.className = v18;
      } else if (v17.startsWith("on")) {
        v16.addEventListener(v17.slice(2), v18);
      } else {
        v16.setAttribute(v17, v18);
      }
    }
    for (const v19 of arg42.flat()) {
      if (v19 != null && v19 !== false) {
        v16.append(v19);
      }
    }
    return v16;
  }
  function fn11(arg43, arg44 = {}) {
    const v20 = arg43.filter(arg45 => !set.has(arg45.where + "|" + arg45.msg + "|" + arg45.from));
    if (arg44.forExport && !v20.length) {
      return Promise.resolve(true);
    }
    if (!document.getElementById("ttlCss")) {
      document.head.append(fn10("style", {
        id: "ttlCss",
        text: str3
      }));
    }
    return new Promise(arg46 => {
      let num = 0;
      const v21 = fn10("dialog", {
        class: "ttl-dlg"
      });
      const fn12 = arg47 => {
        v21.close();
        v21.remove();
        if (num && arg44.onFixed) {
          arg44.onFixed();
        }
        arg46(arg47);
      };
      const fn13 = arg48 => {
        arg48.classList.add("done");
        arg48.querySelectorAll("button").forEach(arg49 => {
          arg49.disabled = true;
        });
      };
      const v22 = v20.map(arg50 => {
        const v26 = fn10("div", {
          class: "ttl-item " + (arg50.level || "")
        });
        const v27 = Array.isArray(arg50.ctx) ? [fn10("span", {
          text: "…" + arg50.ctx[0]
        }), fn10("del", {
          text: arg50.from
        }), arg50.to != null ? fn10("ins", {
          text: " ← " + arg50.to
        }) : null, fn10("span", {
          text: arg50.ctx[1] + "…"
        })] : arg50.ctx ? [fn10("span", {
          text: arg50.ctx
        })] : [];
        const v28 = arg50.fix ? fn10("button", {
          type: "button",
          text: arg50.fixText || "تصحيح",
          onclick: () => {
            arg50.fix();
            num++;
            fn13(v26);
          }
        }) : null;
        const v29 = arg50.go ? fn10("button", {
          type: "button",
          text: "انتقال",
          onclick: () => {
            fn12(false);
            setTimeout(arg50.go, 50);
          }
        }) : null;
        v26.append(...[fn10("div", {
          class: "grow"
        }, fn10("b", {
          text: arg50.where + ": "
        }), fn10("span", {
          text: arg50.msg
        }), v27.length ? fn10("br") : null, ...v27), v28, v29, fn10("button", {
          type: "button",
          text: "تجاهل",
          onclick: () => {
            set.add(arg50.where + "|" + arg50.msg + "|" + arg50.from);
            fn13(v26);
          }
        })].filter(Boolean));
        arg50.fixBtn = v28;
        return v26;
      });
      const v23 = v20.filter(arg51 => arg51.fix);
      const v24 = fn10("div", {
        class: "ttl-head"
      }, fn10("h2", {
        text: arg44.title || "التدقيق"
      }), arg44.forExport ? fn10("button", {
        type: "button",
        class: "go",
        text: arg44.goText || "متابعة الاستخراج",
        onclick: () => fn12(true)
      }) : null, fn10("button", {
        type: "button",
        text: arg44.forExport ? "رجوع للتعديل" : "إغلاق",
        onclick: () => fn12(false)
      }));
      const v25 = v20.length ? (v20.length === 1 ? "ملاحظة واحدة" : v20.length + " ملاحظات") + ". اضغط «تصحيح» لقبول الاقتراح، أو «انتقال» للذهاب إلى موضعها، أو «تجاهل»." : "لم يجد المدقق ملاحظات.";
      v21.append(v24, fn10("div", {
        class: "ttl-body"
      }, fn10("p", {
        class: "ttl-note",
        text: v25 + (arg44.note ? " " + arg44.note : "")
      }), v23.length > 1 ? fn10("div", {
        style: "margin-bottom:8px"
      }, fn10("button", {
        type: "button",
        text: "تصحيح الكل (" + v23.length + ")",
        onclick: () => v23.forEach(arg52 => {
          if (arg52.fixBtn && !arg52.fixBtn.disabled) {
            arg52.fixBtn.click();
          }
        })
      })) : null, fn10("div", {
        class: "ttl-list"
      }, v22)));
      v21.addEventListener("cancel", arg53 => {
        arg53.preventDefault();
        fn12(false);
      });
      document.body.append(v21);
      v21.showModal();
    });
  }
  arg.TTLint = {
    textIssues: fn5,
    addText: fn6,
    addField: fn7,
    show: fn11,
    sig: fn9,
    outside: fn3
  };
})(typeof window !== "undefined" ? window : globalThis);