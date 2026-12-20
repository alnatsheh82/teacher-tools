/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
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
    list5.push(...fn4(arg15, /"([^"\n]{1,200})"|“([^”\n]{1,200})”/g, arg24 => ({
      msg: "علامتا التنصيص العربيتان « »",
      from: arg24[0],
      to: "«" + (arg24[1] || arg24[2]).trim() + "»"
    })));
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
  function fn6(arg25, arg26, arg27) {
    const list6 = [];
    const fn8 = (arg28, arg29, arg30, arg31 = {}) => {
      const v11 = arg29[arg30];
      for (const v12 of fn5(v11, arg31)) {
        list6.push({
          where: arg28,
          msg: v12.msg,
          from: v12.from,
          to: v12.to,
          ctx: fn7(v11, v12.from),
          fix: v12.to == null ? null : () => {
            const v13 = String(arg29[arg30]);
            if (v12.whole) {
              arg29[arg30] = v13.trim().replace(/[.\s]+$/, "") + "؟";
              return;
            }
            if (v12.space) {
              arg29[arg30] = fn3(v13, arg32 => arg32.replace(/ {2,}/g, " "));
              return;
            }
            arg29[arg30] = fn3(v13, arg33 => arg33.includes(v12.from) ? arg33.replace(v12.from, v12.to) : arg33);
          }
        });
      }
    };
    if (/^\s*مدرسة\s/.test(arg25.school || "")) {
      list6.push({
        where: "اسم المدرسة",
        msg: "كلمة «مدرسة» مكتوبة في القالب قبل الاسم، فلا تُكرر",
        from: arg25.school,
        to: arg25.school.replace(/^\s*مدرسة\s+/, ""),
        ctx: arg25.school,
        fix: () => {
          arg25.school = arg25.school.replace(/^\s*مدرسة\s+/, "");
        }
      });
    }
    fn8("اسم الاختبار", arg25, "examName");
    let num = 1;
    arg25.mcq.forEach((arg34, arg35) => arg34.forEach(arg36 => {
      const v14 = num++;
      const v15 = "السؤال " + v14 + " (" + arg26[arg35] + ")";
      fn8(v15, arg36, "stem", {
        question: true
      });
      arg36.choices.forEach((arg37, arg38) => fn8(v15 + " — البديل " + (arg38 + 1), arg36.choices, arg38));
      const v16 = arg36.choices.map(arg39 => String(arg39).replace(/[\s.،]+/g, "").replace(/[ً-ٟ]/g, ""));
      const v17 = v16.findIndex((arg40, arg41) => arg40 && v16.indexOf(arg40) !== arg41);
      if (v17 >= 0) {
        list6.push({
          where: v15,
          msg: "بديلان متطابقان",
          from: arg36.choices[v17],
          to: null,
          ctx: arg36.choices.join(" / "),
          fix: null
        });
      }
    }));
    const fn9 = arg42 => String(arg42).replace(/[\u064B-\u065F\s.,،:؟?"«»()\[\]*-]/g, "");
    const map2 = new Map();
    let num2 = 1;
    arg25.mcq.forEach(arg43 => arg43.forEach(arg44 => {
      const v18 = num2++;
      const v19 = "m" + fn9([arg44.stem, ...arg44.choices].join("|"));
      if (fn9(arg44.stem) && map2.has(v19)) {
        list6.push({
          where: "السؤال " + v18,
          msg: "مكرر: مطابق للسؤال " + map2.get(v19),
          from: arg44.stem,
          to: null,
          ctx: String(arg44.stem).slice(0, 90),
          fix: null
        });
      } else {
        map2.set(v19, v18);
      }
      if (arg44.imported) {
        list6.push({
          where: "السؤال " + v18,
          msg: "سؤال مستورد لم تراجعه بعد (اضغط «تصحيح» إن راجعته)",
          from: arg44.stem,
          to: null,
          ctx: String(arg44.stem).slice(0, 90),
          fix: () => {
            arg44.imported = false;
          }
        });
      }
    }));
    arg25.essay.forEach(arg45 => arg45.forEach(arg46 => {
      const v20 = num2++;
      const v21 = "e" + fn9([arg46.stem, ...arg46.branches.map(arg47 => arg47.text)].join("|"));
      const v22 = arg46.branches.map(arg48 => arg48.text).join(" / ");
      if (fn9(v22) && map2.has(v21)) {
        list6.push({
          where: "السؤال " + v20,
          msg: "مكرر: مطابق للسؤال " + map2.get(v21),
          from: v22,
          to: null,
          ctx: v22.slice(0, 90),
          fix: null
        });
      } else {
        map2.set(v21, v20);
      }
      if (arg46.imported) {
        list6.push({
          where: "السؤال " + v20,
          msg: "سؤال مستورد لم تراجعه بعد (اضغط «تصحيح» إن راجعته)",
          from: v22,
          to: null,
          ctx: v22.slice(0, 90),
          fix: () => {
            arg46.imported = false;
          }
        });
      }
    }));
    arg25.essay.forEach((arg49, arg50) => arg49.forEach(arg51 => {
      const v23 = num++;
      fn8("السؤال " + v23, arg51, "stem");
      arg51.branches.forEach((arg52, arg53) => {
        if (arg52.onePoint && arg52.type !== "hadith" && regExp4.test(String(arg52.text).replace(/\*/g, ""))) {
          const v24 = "السؤال " + v23 + (arg51.branches.length > 1 ? " (" + arg27[arg53] + ")" : "");
          list6.push({
            where: v24,
            msg: "[يكتفى بنقطة واحدة] والسؤال يطلب أكثر من نقطة («تصحيح» يلغي العبارة)",
            from: arg52.text,
            to: null,
            ctx: String(arg52.text).slice(0, 90),
            fix: () => {
              arg52.onePoint = false;
            }
          });
        }
      });
      arg51.branches.forEach((arg54, arg55) => {
        const v25 = "السؤال " + v23 + (arg51.branches.length > 1 ? " (" + arg27[arg55] + ")" : "");
        fn8(v25, arg54, "text", {
          question: arg54.type === "free"
        });
        fn8(v25 + " — الإجابة", arg54, "answer");
        if (arg54.type === "compare") {
          arg54.cols.forEach((arg56, arg57) => fn8(v25 + " — عنوان العمود", arg54.cols, arg57));
          arg54.aspects.forEach((arg58, arg59) => fn8(v25 + " — وجه المقارنة", arg54.aspects, arg59));
          arg54.cells.forEach((arg60, arg61) => arg60.forEach((arg62, arg63) => fn8(v25 + " — خانة الإجابة", arg60, arg63)));
        }
      });
    }));
    return list6;
  }
  function fn7(arg64, arg65) {
    const v26 = String(arg64);
    const v27 = v26.indexOf(arg65);
    if (v27 < 0) {
      return v26.slice(0, 90);
    }
    return [v26.slice(Math.max(0, v27 - 30), v27), v26.slice(v27 + arg65.length, v27 + arg65.length + 30)];
  }
  arg.ExamChecker = {
    run: fn6,
    textIssues: fn5
  };
})(typeof window !== "undefined" ? window : globalThis);