/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg, arg2) {
  if (typeof module === "object" && module.exports) {
    module.exports = arg2();
  } else {
    arg.SheetEngine = arg2();
  }
})(typeof self !== "undefined" ? self : this, function () {
  'use strict';

  const num = 11906;
  const num2 = 16838;
  const obj = {
    top: 850,
    bottom: 1100,
    side: 850,
    header: 450,
    footer: 560
  };
  const num3 = 440;
  const v2 = num - obj.side * 2;
  const v3 = num2 - obj.top - obj.bottom;
  const num4 = 0.045;
  const num5 = 85;
  const num6 = 20;
  const num7 = 900;
  const obj2 = {
    compact: {
      g0: 90,
      max: 160
    },
    normal: {
      g0: 140,
      max: 480
    },
    wide: {
      g0: 200,
      max: num7
    }
  };
  const list2 = [16, 15, 14];
  const str = "Sakkal Majalla";
  const str2 = "Calibri";
  const str3 = "urn:muead-awraq:sheet:v1";
  const num8 = 635;
  const list3 = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر", "السابع عشر", "الثامن عشر", "التاسع عشر", "العشرون", "الحادي والعشرون", "الثاني والعشرون", "الثالث والعشرون", "الرابع والعشرون", "الخامس والعشرون", "السادس والعشرون", "السابع والعشرون", "الثامن والعشرون", "التاسع والعشرون", "الثلاثون"];
  const v4 = Array.from({
    length: 60
  }, (arg3, arg4) => String(arg4 + 1));
  const fn = (arg5, arg6) => (arg6 === "en" ? v4[arg5] : list3[arg5]) || String(arg5 + 1);
  const obj3 = {
    ar: {
      a: ["أ", "ب", "ج", "د"]
    },
    en: {
      a: ["a", "b", "c", "d"]
    }
  };
  function fn2(arg7, arg8) {
    if (arg7 === "en") {
      return {
        quiz: "Quiz",
        worksheet: "Worksheet",
        support: "Support Sheet",
        enrichment: "Enrichment Sheet",
        model: "Version {m}",
        models: ["A", "B"],
        subject: "Subject",
        lesson: "Lesson",
        name: "Name",
        grade: "Grade",
        section: "Section",
        seat: "Seat No.",
        date: "Date",
        time: "Time",
        minutes: "minutes",
        count: "Questions",
        question: "Question",
        cont: "Question {n} (continued)",
        year: "Academic year",
        page: "Page",
        of: "of",
        by: "Prepared by",
        compareFace: "Point of comparison",
        closing: "Good luck!",
        bank: "Word bank",
        colA: "Column (A)",
        colB: "Column (B)",
        title: {
          mcq: "Choose the correct answer",
          tf: "Put (✓) for the correct statement and (✗) for the wrong one",
          compare: "Compare according to the table",
          image: "Look at the figure, then answer",
          open: "Answer the following questions",
          fill: "Fill in the blanks",
          reason: "Give reasons for the following",
          correct: "Correct the underlined words",
          term: "Write the scientific term for each statement",
          passage: "Read the following text, then answer",
          calc: "Solve the following problems",
          free: "",
          match: "Match column (A) with the suitable item in column (B)",
          order: "Put the following in the correct order",
          classify: "Classify the following words in the table",
          define: "Define each of the following",
          diagram: "Complete the following diagram",
          diagramOrder: "Put the following in order in the diagram"
        }
      };
    }
    const v14 = arg8;
    return {
      quiz: "اختبار قصير",
      worksheet: "ورقة عمل",
      support: "ورقة دعم",
      enrichment: "ورقة إثرائية",
      model: "نموذج ({m})",
      models: ["أ", "ب"],
      subject: "المادة",
      lesson: "الدرس",
      name: v14 ? "اسم الطالبة" : "اسم الطالب",
      grade: "الصف",
      section: "الشعبة",
      seat: "رقم الجلوس",
      date: "التاريخ",
      time: "الزمن",
      minutes: "دقيقة",
      count: "عدد الأسئلة",
      question: "السؤال",
      cont: "تابع السؤال {n}",
      year: "العام الدراسي",
      page: "صفحة",
      of: "من",
      by: "إعداد المعلم",
      compareFace: "وجه المقارنة",
      closing: v14 ? "مع تمنياتي لكنّ بالتوفيق والنجاح" : "مع تمنياتي لكم بالتوفيق والنجاح",
      title: {
        mcq: v14 ? "اختاري الإجابة الصحيحة" : "اختر الإجابة الصحيحة",
        tf: v14 ? "ضعي علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخاطئة" : "ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة الخاطئة",
        compare: v14 ? "قارني حسب الجدول الآتي" : "قارن حسب الجدول الآتي",
        image: v14 ? "تأملي الشكل ثم أجيبي" : "تأمل الشكل ثم أجب",
        open: v14 ? "أجيبي عما يلي" : "أجب عما يلي",
        fill: v14 ? "أكملي الفراغات الآتية بما يناسبها" : "أكمل الفراغات الآتية بما يناسبها",
        reason: v14 ? "علّلي لما يلي" : "علّل لما يلي",
        correct: v14 ? "صوّبي ما تحته خط" : "صوّب ما تحته خط",
        term: v14 ? "اكتبي المصطلح الدال على كل عبارة" : "اكتب المصطلح الدال على كل عبارة",
        passage: v14 ? "اقرئي النص الآتي ثم أجيبي" : "اقرأ النص الآتي ثم أجب",
        calc: v14 ? "حلي المسائل الآتية" : "حل المسائل الآتية",
        define: v14 ? "عرّفي كلًا مما يأتي" : "عرّف كلًا مما يأتي",
        diagram: v14 ? "أكملي المخطط الآتي" : "أكمل المخطط الآتي",
        diagramOrder: v14 ? "رتّبي ما يلي في المخطط الآتي" : "رتّب ما يلي في المخطط الآتي",
        free: "",
        match: v14 ? "صِلي العمود (أ) بما يناسبه من العمود (ب)" : "صِل العمود (أ) بما يناسبه من العمود (ب)",
        order: v14 ? "رتّبي ما يلي ترتيبًا صحيحًا بكتابة الرقم بين القوسين" : "رتّب ما يلي ترتيبًا صحيحًا بكتابة الرقم بين القوسين",
        classify: v14 ? "صنّفي الكلمات الآتية في الجدول" : "صنّف الكلمات الآتية في الجدول"
      },
      colA: "العمود (أ)",
      colB: "العمود (ب)",
      bank: "الكلمات"
    };
  }
  const fn3 = arg9 => (arg9.kind || "quiz") === "quiz" || !!arg9.gradesOn;
  const fn4 = (arg10, arg11) => arg10[arg11] || arg10.quiz;
  const fn5 = arg12 => arg12.bigFont ? [20, 19, 18, 17, 16] : list2;
  function fn6(arg13) {
    const v15 = Math.round((+arg13 || 0) * 2) / 2;
    const v16 = Math.floor(v15);
    if (v15 - v16) {
      if (v16) {
        return v16 + "½";
      } else {
        return "½";
      }
    } else {
      return String(v16);
    }
  }
  function fn7(arg14) {
    const v17 = Math.floor(arg14 + 1e-9);
    const v18 = arg14 - v17 >= 0.49;
    return "(" + (v17 || !v18 ? v17 : "") + (v18 ? "½" : "") + ")";
  }
  function fn8(arg15, arg16) {
    if (!(arg16 > 0)) {
      return [];
    }
    const v19 = Math.round((+arg15 || 0) * 2);
    const v20 = Math.floor(v19 / arg16);
    const v21 = v19 % arg16;
    return Array.from({
      length: arg16
    }, (arg17, arg18) => (v20 + (arg18 < v21 ? 1 : 0)) / 2);
  }
  function fn9(arg19, arg20) {
    const v22 = Math.round(arg19 * 2) / 2;
    if (arg20 === "en") {
      return v22 + (v22 === 1 ? " mark" : " marks");
    }
    if (v22 === 0.5) {
      return "نصف درجة";
    }
    if (v22 === 1) {
      return "درجة واحدة";
    }
    if (v22 === 2) {
      return "درجتان";
    }
    if (Number.isInteger(v22) && v22 >= 3 && v22 <= 10) {
      return v22 + " درجات";
    }
    return v22 + " درجة";
  }
  function fn10(arg21, arg22) {
    let num12 = 0;
    for (const v23 of String(arg21)) {
      const v24 = v23.codePointAt(0);
      if (v24 >= 1611 && v24 <= 1631 || v24 === 1648) {
        continue;
      }
      if (v24 >= 1536 && v24 <= 1791) {
        num12 += 0.4;
      } else if (v23 === " ") {
        num12 += 0.3;
      } else if (/[A-Z]/.test(v23)) {
        num12 += 0.64;
      } else if (/[a-z]/.test(v23)) {
        num12 += 0.52;
      } else if (/[0-9]/.test(v23)) {
        num12 += 0.52;
      } else if (/[.,:;()\-–'"!?]/.test(v23)) {
        num12 += 0.32;
      } else {
        num12 += 0.6;
      }
    }
    return num12 * arg22 * 20;
  }
  const v5 = /[ً-ْٰ]/g;
  const fn11 = arg23 => arg23.replace(v5, "").replace(/[أإآ]/g, "ا");
  const list4 = ["اكتب", "فسر", "علل", "اذكر", "وضح", "قارن", "حدد", "استخرج", "بين", "اكمل", "رتب", "صنف", "احسب", "ارسم", "اشرح", "استنتج", "اقترح", "علق", "صحح", "صوب", "عرف", "عدد", "لاحظ", "تامل", "ضع", "صل", "ميز", "لخص", "انقل", "استدل", "برهن", "اثبت", "اعرب", "اعط", "ادرس", "حل", "ابحث", "ناقش", "اربط", "ظلل", "لون", "اشر", "صمم", "نظم", "حلل", "قدر", "اختصر", "حول", "عبر", "اجمع", "اطرح", "اضرب", "اقسم", "بسط", "جد", "اختبر", "قارن", "لاحظ", "افحص", "سجل", "تتبع", "انسخ", "املا"];
  const obj4 = {
    اقرأ: "اقرئي",
    اقرا: "اقرئي",
    أجب: "أجيبي",
    اجب: "اجيبي",
    اختر: "اختاري",
    املأ: "املئي",
    املا: "املئي",
    أعد: "أعيدي",
    اعد: "اعيدي",
    سم: "سمي"
  };
  const set2 = new Set(list4);
  function fn12(arg24) {
    const v25 = arg24.replace(v5, "");
    if (obj4[v25]) {
      return obj4[v25];
    }
    if (obj4[fn11(arg24)]) {
      return obj4[fn11(arg24)];
    }
    if (set2.has(fn11(arg24).replace(/^ا/, "ا"))) {
      return arg24.replace(/ْ$/, "") + "ي";
    }
    return null;
  }
  function fn13(arg25) {
    const v26 = arg25.replace(v5, "");
    for (const v28 in obj4) {
      if (obj4[v28] === v26) {
        return v28;
      }
    }
    const v27 = fn11(arg25);
    if (v27.endsWith("ي") && set2.has(v27.slice(0, -1))) {
      return arg25.replace(/ِ?ي$/, "");
    }
    return null;
  }
  function fn14(arg26, arg27) {
    if (!arg26) {
      return arg26;
    }
    const v29 = arg27 ? fn12 : fn13;
    return String(arg26).replace(/(^|[.:،؛!؟]\s*|\sثم\s+|\sو)(?=[ء-ي])([ء-ْٰ]+)/g, (arg28, arg29, arg30) => {
      const v30 = v29(arg30);
      if (v30) {
        return arg29 + v30;
      } else {
        return arg28;
      }
    });
  }
  const list5 = [1.38, 1.3, 1.2];
  let v6 = list5[0];
  function fn15(arg31, arg32) {
    return Math.round(arg31 * 20 * (arg32 || v6));
  }
  const fn16 = arg33 => String(arg33 == null ? "" : arg33).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const str4 = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿˣⁱ";
  const str5 = "0123456789+-=()nxi";
  const str6 = "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₓₙₐₑₒ";
  const str7 = "0123456789+-=()xnaeo";
  const v7 = str4 + str6 + "½⅓⅔¼¾⅛⅜⅝⅞°";
  function fn17(arg34) {
    const list7 = [];
    for (const v31 of String(arg34)) {
      const v32 = str4.indexOf(v31);
      const v33 = str6.indexOf(v31);
      const v34 = v32 >= 0 ? "superscript" : v33 >= 0 ? "subscript" : "";
      const v35 = v32 >= 0 ? str5[v32] : v33 >= 0 ? str7[v33] : v31;
      const v36 = list7[list7.length - 1];
      if (v36 && v36.va === v34) {
        v36.t += v35;
      } else {
        list7.push({
          t: v35,
          va: v34
        });
      }
    }
    return list7;
  }
  function fn18(arg35) {
    const v37 = String(arg35 || "").replace(/\[\[.+?\]\]/g, " 1 ");
    return !/[؀-ۿ]/.test(v37) && /[0-9]/.test(v37);
  }
  const v8 = "\\(?[0-9][0-9.,]*[" + v7 + "]*\\)?|[" + v7 + "]+";
  const str8 = "[+\\-−×÷=/*<>≤≥≠≈^:]";
  const regExp = new RegExp(["(?:[0-9][0-9.,]*\\s?)?(?:°\\s?)?[A-Za-z][A-Za-z0-9" + v7 + "]*(?:(?:\\s*[.\\-+=/×÷−<>]\\s*|[ ])\\(?[A-Za-z0-9" + v7 + "]+\\)?)*(?:\\s*=)?", "(?:" + v8 + ")(?:\\s*" + str8 + "\\s*(?:" + v8 + "))+(?:\\s*=)?", "(?:" + v8 + ")\\s*=", "[0-9]+(?:[–\\-/][0-9]+)+", "[0-9]*[" + v7 + "]+"].join("|"), "g");
  function fn19(arg36) {
    const list8 = [];
    const regExp6 = new RegExp(regExp.source, "g");
    let num13 = 0;
    let v38;
    while (v38 = regExp6.exec(arg36)) {
      if (v38.index > num13) {
        list8.push({
          t: arg36.slice(num13, v38.index),
          ltr: false
        });
      }
      list8.push({
        t: v38[0],
        ltr: true
      });
      num13 = v38.index + v38[0].length;
    }
    if (num13 < arg36.length) {
      list8.push({
        t: arg36.slice(num13),
        ltr: false
      });
    }
    return list8;
  }
  const fn20 = () => ({
    list: [],
    map: new Map(),
    docPr: 1,
    fonts: new Set()
  });
  const str9 = "ﷺﷻ﷾﷿﵀-﵏";
  const regExp2 = new RegExp("([" + str9 + "])");
  const v9 = /[\u0671\u06E1\u06E5\u06E6\u08F0-\u08F2\u06ED\u0657\u065E\u06DF\u06E2\u06DC]/;
  const v10 = /(﴿[^﴿﴾]*﴾)/;
  const obj5 = {
    quran: "kfgqpc_hafs_uthmanic_script",
    sym: "Noto Naskh Arabic",
    brk: "KFGQPC Uthman Taha Naskh"
  };
  const fn21 = arg37 => /^﴿[^﴿﴾]*﴾$/.test(arg37) && v9.test(arg37);
  const fn22 = arg38 => regExp2.test(arg38) || arg38.indexOf("﴿") >= 0 && String(arg38).split(v10).some(fn21);
  const v11 = /(\[\[.+?\]\])/;
  const str10 = "+\\-−×÷=<>≤≥≠≈";
  const regExp3 = new RegExp("\\]\\]([\\s0-9.,()" + str10 + "]*)\\[\\[", "g");
  const regExp4 = new RegExp("\\]\\]((?:\\s*[" + str10 + "]\\s*[0-9.,]+)+)", "g");
  const regExp5 = new RegExp("((?:[0-9.,]+\\s*[" + str10 + "]\\s*)+)\\[\\[", "g");
  function fn23(arg39) {
    let v39 = String(arg39 == null ? "" : arg39);
    if (v39.indexOf("[[") < 0) {
      return v39;
    }
    let v40;
    do {
      v40 = v39;
      v39 = v39.replace(regExp3, "$1").replace(regExp4, "$1]]").replace(regExp5, "[[$1");
    } while (v39 !== v40);
    return v39;
  }
  function fn24(arg40) {
    const list9 = [...String(arg40)];
    let num14 = 0;
    const fn93 = () => {
      while (list9[num14] === " ") {
        num14++;
      }
    };
    function fn94(arg41) {
      const list10 = [];
      while (num14 < list9.length && list9[num14] !== arg41) {
        const v41 = fn96();
        if (v41) {
          list10.push(v41);
        }
      }
      return list10;
    }
    function fn95() {
      const v42 = list9[num14];
      if (v42 === undefined) {
        return null;
      }
      if (v42 === "{") {
        num14++;
        const v43 = fn94("}");
        num14++;
        return {
          t: "g",
          k: v43
        };
      }
      if (v42 === "(") {
        num14++;
        const v44 = fn94(")");
        num14++;
        return {
          t: "p",
          k: v44
        };
      }
      if (v42 === "√" || v42 === "∛" || v42 === "∜") {
        num14++;
        fn93();
        return {
          t: "rad",
          deg: v42 === "∛" ? "3" : v42 === "∜" ? "4" : "",
          e: fn96(true)
        };
      }
      if (/[0-9٠-٩]/.test(v42)) {
        let str13 = "";
        while (num14 < list9.length && /[0-9٠-٩.,٫]/.test(list9[num14])) {
          str13 += list9[num14++];
        }
        if (list9[num14] === "√") {
          num14++;
          fn93();
          return {
            t: "rad",
            deg: str13,
            e: fn96(true)
          };
        }
        return {
          t: "x",
          v: str13
        };
      }
      if (v42 === " ") {
        num14++;
        return null;
      }
      num14++;
      return {
        t: "x",
        v: v42
      };
    }
    function fn96(arg42) {
      let v45 = fn95();
      if (!v45) {
        return null;
      }
      while (true) {
        if (list9[num14] === "^") {
          num14++;
          v45 = {
            t: "sup",
            e: v45,
            s: fn95()
          };
        } else if (list9[num14] === "_") {
          num14++;
          v45 = {
            t: "sub",
            e: v45,
            s: fn95()
          };
        } else {
          break;
        }
      }
      if (!arg42) {
        let v46 = num14;
        while (list9[v46] === " ") {
          v46++;
        }
        if (list9[v46] === "/") {
          num14 = v46 + 1;
          fn93();
          v45 = {
            t: "f",
            n: v45,
            d: fn96()
          };
        }
      }
      return v45;
    }
    return fn94(null);
  }
  function fn25(arg43, arg44) {
    const fn97 = arg45 => !arg45 ? "" : Array.isArray(arg45) ? arg45.map(fn97).join("") : arg44(arg45, fn97);
    return fn97(arg43);
  }
  function fn26(arg46, arg47) {
    const fn98 = arg48 => "<m:r>" + arg47 + "<m:t xml:space=\"preserve\">" + fn16(arg48) + "</m:t></m:r>";
    return "<m:oMath>" + fn25(fn24(arg46), (arg49, arg50) => arg49.t === "x" ? fn98(arg49.v) : arg49.t === "g" ? arg50(arg49.k) : arg49.t === "p" ? fn98("(") + arg50(arg49.k) + fn98(")") : arg49.t === "f" ? "<m:f><m:num>" + arg50(arg49.n) + "</m:num><m:den>" + arg50(arg49.d) + "</m:den></m:f>" : arg49.t === "rad" ? "<m:rad><m:radPr>" + (arg49.deg ? "" : "<m:degHide m:val=\"1\"/>") + "</m:radPr><m:deg>" + (arg49.deg ? fn98(arg49.deg) : "") + "</m:deg><m:e>" + arg50(arg49.e) + "</m:e></m:rad>" : arg49.t === "sup" ? "<m:sSup><m:e>" + arg50(arg49.e) + "</m:e><m:sup>" + arg50(arg49.s) + "</m:sup></m:sSup>" : "<m:sSub><m:e>" + arg50(arg49.e) + "</m:e><m:sub>" + arg50(arg49.s) + "</m:sub></m:sSub>") + "</m:oMath>";
  }
  function fn27(arg51) {
    const fn99 = arg52 => fn16(arg52);
    return "<span class=\"mx\" dir=\"ltr\">" + fn25(fn24(arg51), (arg53, arg54) => arg53.t === "x" ? fn99(arg53.v) : arg53.t === "g" ? arg54(arg53.k) : arg53.t === "p" ? "(" + arg54(arg53.k) + ")" : arg53.t === "f" ? "<span class=\"mf\"><span>" + (arg54(arg53.n) || "&nbsp;") + "</span><span>" + (arg54(arg53.d) || "&nbsp;") + "</span></span>" : arg53.t === "rad" ? "<span class=\"mr\">" + (arg53.deg ? "<sup>" + fn99(arg53.deg) + "</sup>" : "") + "<i>√</i><span>" + (arg54(arg53.e) || "&nbsp;") + "</span></span>" : arg53.t === "sup" ? arg54(arg53.e) + "<sup>" + arg54(arg53.s) + "</sup>" : arg54(arg53.e) + "<sub>" + arg54(arg53.s) + "</sub>") + "</span>";
  }
  function fn28(arg55) {
    return fn23(arg55).replace(/\[\[(.+?)\]\]/g, (arg56, arg57) => fn25(fn24(arg57), (arg58, arg59) => arg58.t === "x" ? arg58.v : arg58.t === "g" ? arg59(arg58.k) : arg58.t === "p" ? "(" + arg59(arg58.k) + ")" : arg58.t === "f" ? (arg60 => arg60[0].length >= arg60[1].length ? arg60[0] : arg60[1])([arg59(arg58.n), arg59(arg58.d)]) + " " : arg58.t === "rad" ? arg58.deg + "√" + arg59(arg58.e) + " " : arg59(arg58.e) + arg59(arg58.s)) + " ");
  }
  function fn29(arg61) {
    const v47 = String(arg61);
    if (!/\[\[.+?\]\]/.test(v47)) {
      if (v47.indexOf("﴿") >= 0 && v47.split(v10).some(fn21)) {
        return 1.3;
      } else {
        return 0;
      }
    }
    if (/\[\[[^\]]*\/[^\]]*\]\]/.test(v47)) {
      return 1.85;
    }
    if (/\[\[[^\]]*[√∛∜][^\]]*\]\]/.test(v47)) {
      return 1.3;
    }
    return 1.15;
  }
  class Cls {
    constructor(arg62, arg63) {
      this.lang = arg62;
      this.rtl = arg62 !== "en";
      this.font = this.rtl ? str : str2;
      this.reg = arg63 || fn20();
    }
    get media() {
      return this.reg.list;
    }
    rPr(arg64) {
      const v48 = Math.round((arg64.sz || 16) * 2);
      const v49 = arg64.font || this.font;
      return "<w:rPr><w:rFonts w:ascii=\"" + v49 + "\" w:hAnsi=\"" + v49 + "\" w:eastAsia=\"" + v49 + "\" w:cs=\"" + v49 + "\"/>" + (arg64.b ? "<w:b/><w:bCs/>" : "") + ("<w:sz w:val=\"" + v48 + "\"/><w:szCs w:val=\"" + v48 + "\"/>") + (arg64.u ? "<w:u w:val=\"single\"/>" : "") + (arg64.va ? "<w:vertAlign w:val=\"" + arg64.va + "\"/>" : "") + (arg64.rtl ? "<w:rtl/>" : "") + "<w:lang w:val=\"en-US\" w:bidi=\"ar-QA\"/></w:rPr>";
    }
    runs(arg65, arg66 = {}) {
      if (!arg66.font && this.rtl && fn22(String(arg65))) {
        const fn101 = (arg67, arg68, arg69) => {
          this.reg.fonts.add(arg68);
          return "<w:r>" + this.rPr({
            ...arg66,
            ...arg69,
            font: obj5[arg68],
            rtl: true
          }) + "<w:t xml:space=\"preserve\">" + fn16(arg67) + "</w:t></w:r>";
        };
        return String(arg65).split(v10).map(arg70 => {
          if (!arg70) {
            return "";
          }
          if (fn21(arg70)) {
            const obj7 = {
              b: false,
              sz: (arg66.sz || 16) + 1
            };
            return fn101("﴿", "brk", obj7) + fn101(arg70.slice(1, -1), "quran", obj7) + fn101("﴾", "brk", obj7);
          }
          return arg70.split(regExp2).map(arg71 => !arg71 ? "" : arg71.length === 1 && regExp2.test(arg71) ? fn101(arg71, "sym", {
            b: false
          }) : this.runs(arg71, {
            ...arg66,
            noIsl: true
          })).join("");
        }).join("");
      }
      const v50 = fn23(arg65).split(v11);
      if (v50.length > 1) {
        return v50.map((arg72, arg73) => arg73 % 2 ? this.math(arg72.slice(2, -2), arg66) : arg72 ? this.runs(arg72, arg66) : "").join("");
      }
      const fn100 = (arg74, arg75) => fn17(arg74).map(arg76 => "<w:r>" + this.rPr({
        ...arg75,
        va: arg76.va
      }) + "<w:t xml:space=\"preserve\">" + fn16(arg76.t) + "</w:t></w:r>").join("");
      if (!this.rtl || arg66.font) {
        return fn100(String(arg65), arg66);
      }
      return fn19(String(arg65)).map(arg77 => fn100(arg77.ltr ? "‎" + arg77.t + "‎" : arg77.t, {
        ...arg66,
        rtl: !arg77.ltr && !arg66.ltrPara
      })).join("");
    }
    math(arg78, arg79 = {}) {
      const v51 = Math.round((arg79.sz || 16) * 2);
      return fn26(arg78, "<w:rPr><w:rFonts w:ascii=\"Cambria Math\" w:hAnsi=\"Cambria Math\"/>" + (arg79.b ? "<w:b/>" : "") + "<w:sz w:val=\"" + v51 + "\"/><w:szCs w:val=\"" + v51 + "\"/></w:rPr>");
    }
    p(arg80, arg81 = {}) {
      const v52 = arg81.sz || 16;
      const v53 = typeof arg80 === "string" ? fn29(arg80) : 0;
      const v54 = arg81.lh || Math.round(fn15(v52) * (v53 || 1));
      const v55 = typeof arg80 === "string" ? this.runs(arg80, {
        sz: v52,
        b: arg81.b,
        u: arg81.u,
        ltrPara: !!arg81.ltr
      }) : arg80.raw || "";
      const v56 = arg81.rule || (v55.indexOf("<m:oMath>") >= 0 || v55.indexOf(obj5.quran) >= 0 ? "atLeast" : "exact");
      const v57 = "<w:pPr>" + (arg81.keepNext ? "<w:keepNext/>" : "") + "<w:keepLines/>" + (arg81.pageBreak ? "<w:pageBreakBefore/>" : "") + "<w:widowControl w:val=\"0\"/>" + (arg81.bdrBottom ? "<w:pBdr><w:bottom w:val=\"" + arg81.bdrBottom + "\" w:sz=\"6\" w:space=\"1\" w:color=\"000000\"/></w:pBdr>" : "") + (this.rtl ? arg81.ltr ? "<w:bidi w:val=\"0\"/>" : "<w:bidi/>" : "") + ("<w:spacing w:before=\"" + (arg81.before || 0) + "\" w:after=\"" + (arg81.after || 0) + "\" w:line=\"" + v54 + "\" w:lineRule=\"" + v56 + "\"/>") + (arg81.jc || arg81.ltr ? "<w:jc w:val=\"" + (arg81.jc || "left") + "\"/>" : "") + this.rPr({
        sz: v52,
        rtl: this.rtl && !arg81.ltr
      }) + "</w:pPr>";
      return "<w:p>" + v57 + v55 + "</w:p>";
    }
    tiny(arg82 = {}) {
      return "<w:p><w:pPr>" + (arg82.keepNext ? "<w:keepNext/>" : "") + (this.rtl ? "<w:bidi/>" : "") + "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + (arg82.h || num6) + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/><w:szCs w:val=\"2\"/></w:rPr></w:pPr></w:p>";
    }
    sides(arg83, arg84, arg85) {
      const obj8 = {};
      for (const v58 of Object.keys(arg83)) {
        const v59 = v58 === "start" ? this.rtl ? "right" : "left" : v58 === "end" ? this.rtl ? "left" : "right" : v58;
        obj8[v59] = arg83[v58];
      }
      return arg84.filter(arg86 => arg85 || arg86 in obj8).map(arg87 => obj8[arg87] ? "<w:" + arg87 + " " + this.border(obj8[arg87]) + "/>" : "<w:" + arg87 + " w:val=\"nil\"/>").join("");
    }
    border(arg88) {
      if (!arg88) {
        return "";
      }
      const [v60, v61] = arg88.split(":");
      return "w:val=\"" + v60 + "\" w:sz=\"" + (v61 || 4) + "\" w:space=\"0\" w:color=\"000000\"";
    }
    table(arg89, arg90, arg91 = {}) {
      const v62 = arg89.reduce((arg92, arg93) => arg92 + arg93, 0);
      const v63 = arg91.borders || {};
      const v64 = this.sides(v63, ["top", "left", "bottom", "right", "insideH", "insideV"], true);
      let v65 = "<w:tbl><w:tblPr>" + (this.rtl && !arg91.visual ? "<w:bidiVisual/>" : "") + "<w:tblW w:w=\"" + v62 + "\" w:type=\"dxa\"/>" + ("<w:jc w:val=\"center\"/><w:tblBorders>" + v64 + "</w:tblBorders><w:tblLayout w:type=\"fixed\"/>") + ("<w:tblCellMar><w:top w:w=\"0\" w:type=\"dxa\"/><w:left w:w=\"" + (arg91.pad ?? num5) + "\" w:type=\"dxa\"/>") + ("<w:bottom w:w=\"0\" w:type=\"dxa\"/><w:right w:w=\"" + (arg91.pad ?? num5) + "\" w:type=\"dxa\"/></w:tblCellMar>") + "<w:tblLook w:val=\"0000\" w:firstRow=\"0\" w:lastRow=\"0\" w:firstColumn=\"0\" w:lastColumn=\"0\" w:noHBand=\"1\" w:noVBand=\"1\"/></w:tblPr>" + ("<w:tblGrid>" + arg89.map(arg94 => "<w:gridCol w:w=\"" + arg94 + "\"/>").join("") + "</w:tblGrid>");
      for (const v66 of arg90) {
        v65 += "<w:tr><w:trPr>" + (v66.cantSplit !== false ? "<w:cantSplit/>" : "") + (v66.h ? "<w:trHeight w:val=\"" + Math.round(v66.h) + "\" w:hRule=\"" + (v66.hRule || "atLeast") + "\"/>" : "") + "<w:jc w:val=\"center\"/></w:trPr>";
        let num15 = 0;
        for (const v67 of v66.cells) {
          const v68 = v67.span || 1;
          const v69 = arg89.slice(num15, num15 + v68).reduce((arg95, arg96) => arg95 + arg96, 0);
          num15 += v68;
          const v70 = v67.b || {};
          const v71 = this.sides(v70, ["top", "left", "bottom", "right"], false);
          let v72 = v67.content || this.tiny();
          if (/<\/w:tbl>$/.test(v72)) {
            v72 += this.tiny();
          }
          v65 += "<w:tc><w:tcPr><w:tcW w:w=\"" + v69 + "\" w:type=\"dxa\"/>" + (v68 > 1 ? "<w:gridSpan w:val=\"" + v68 + "\"/>" : "") + (v67.vMerge ? "<w:vMerge" + (v67.vMerge === "restart" ? " w:val=\"restart\"" : "") + "/>" : "") + (v71 ? "<w:tcBorders>" + v71 + "</w:tcBorders>" : "") + (v67.fill ? "<w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"" + v67.fill + "\"/>" : "") + (v67.mar ? "<w:tcMar><w:left w:w=\"" + v67.mar + "\" w:type=\"dxa\"/><w:right w:w=\"" + v67.mar + "\" w:type=\"dxa\"/></w:tcMar>" : "") + ("<w:vAlign w:val=\"" + (v67.vAlign || "center") + "\"/></w:tcPr>" + v72 + "</w:tc>");
        }
        v65 += "</w:tr>";
      }
      return v65 + "</w:tbl>";
    }
    gridTable(arg97, arg98 = {}) {
      const set3 = new Set([0]);
      for (const v75 of arg97) {
        let num16 = 0;
        for (const v76 of v75.cells) {
          num16 += Math.round(v76.w);
          set3.add(num16);
        }
      }
      const v73 = [...set3].sort((arg99, arg100) => arg99 - arg100);
      const v74 = v73.slice(1).map((arg101, arg102) => arg101 - v73[arg102]);
      for (const v77 of arg97) {
        let num17 = 0;
        for (const v78 of v77.cells) {
          const v79 = v73.indexOf(num17);
          num17 += Math.round(v78.w);
          v78.span = v73.indexOf(num17) - v79;
        }
      }
      return this.table(v74, arg97, arg98);
    }
    image(arg103, arg104, arg105, arg106) {
      let v80 = this.reg.map.get(arg103);
      if (!v80) {
        const v85 = this.reg.list.length + 1;
        v80 = {
          id: "rIdImg" + v85,
          file: "media/image" + v85 + ".png",
          bytes: arg103
        };
        this.reg.list.push(v80);
        this.reg.map.set(arg103, v80);
      }
      const v81 = v80.id;
      const v82 = Math.round(arg104 * num8);
      const v83 = Math.round(arg105 * num8);
      const v84 = this.reg.docPr++;
      return "<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:inline distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\">" + ("<wp:extent cx=\"" + v82 + "\" cy=\"" + v83 + "\"/><wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/><wp:docPr id=\"" + v84 + "\" name=\"" + fn16(arg106) + "\"/>") + "<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" noChangeAspect=\"1\"/></wp:cNvGraphicFramePr><a:graphic xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/picture\">" + ("<pic:pic xmlns:pic=\"http://schemas.openxmlformats.org/drawingml/2006/picture\"><pic:nvPicPr><pic:cNvPr id=\"" + v84 + "\" name=\"" + fn16(arg106) + "\"/><pic:cNvPicPr/></pic:nvPicPr>") + ("<pic:blipFill><a:blip r:embed=\"" + v81 + "\"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>") + ("<pic:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + v82 + "\" cy=\"" + v83 + "\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></pic:spPr>") + "</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>";
    }
  }
  function fn30(arg107, arg108, arg109, arg110) {
    v6 = arg110 || list5[0];
    const v86 = arg107.lang === "en" ? "en" : "ar";
    const cls = new Cls(v86, arg109.reg);
    const v87 = fn2(v86, arg107.gender === "girls");
    const v88 = arg109.measure || fn10;
    const fn102 = (arg111, arg112, arg113, arg114) => {
      const v92 = v88(fn28(arg111), arg112) * (arg114 ? 1.06 : 1) * (arg109.measure ? 1.02 : 1.04);
      return Math.max(1, Math.ceil(v92 / Math.max(500, arg113)));
    };
    const fn103 = (arg115, arg116, arg117 = {}) => {
      const v93 = arg117.sz || arg108;
      const v94 = fn29(arg115);
      const v95 = arg117.lh || Math.round(fn15(v93) * (v94 || 1));
      const v96 = fn102(arg115, v93, arg116, arg117.b);
      return {
        xml: cls.p(arg115, {
          ...arg117,
          sz: v93,
          lh: v95
        }),
        h: v96 * v95 + (arg117.before || 0) + (arg117.after || 0),
        lines: v96
      };
    };
    const v89 = arg107.gender === "girls";
    const fn104 = (arg118, arg119) => v86 === "en" || arg119 && arg119.keepText ? arg118 : fn14(arg118, v89);
    const v90 = fn3(arg107);
    const fn105 = (arg120, arg121, arg122) => v88(fn28(arg120), arg121) * (arg122 ? 1.06 : 1);
    const v91 = Math.floor(v3 * (1 - num4)) - 160 - Math.round(fn15(arg108) * 2.6) - 400;
    const obj9 = {
      lang: v86,
      W: cls,
      T: v87,
      sz: arg108,
      ls: v6,
      lines: fn102,
      para: fn103,
      adapt: fn104,
      width: fn105,
      showMarks: v90,
      LH: fn15(arg108),
      partMax: v91
    };
    obj9.mark = (arg123, arg124) => fn36(obj9, arg123, arg124);
    return obj9;
  }
  function fn31(arg125) {
    return {
      w: arg125,
      b: {
        bottom: "dotted:6"
      }
    };
  }
  function fn32(arg126, arg127, arg128) {
    const {
      W: v97,
      T: v98,
      sz: v99
    } = arg126;
    const list11 = [];
    let num18 = 0;
    const num19 = 1000;
    const num20 = 3400;
    const v100 = v2 - num20 * 2;
    const v101 = num20 - num5 * 2;
    const fn106 = arg129 => {
      let v123 = Math.round(num19 * arg129.w / arg129.h);
      let v124 = num19;
      if (v123 > v101) {
        v123 = v101;
        v124 = Math.round(v123 * arg129.h / arg129.w);
      }
      return [v123, v124];
    };
    let v102 = v97.tiny();
    if (arg128.ministryLogo) {
      const [v125, v126] = fn106(arg128.ministryLogo);
      v102 = v97.p({
        raw: v97.image(arg128.ministryLogo.bytes, v125, v126, "ministry")
      }, {
        lh: v126 + 60,
        rule: "atLeast",
        jc: "center"
      });
    }
    let v103;
    let v104 = num19;
    if (arg127.school && arg127.school.logo) {
      const [v127, v128] = fn106(arg127.school.logo);
      v103 = v97.p({
        raw: v97.image(arg127.school.logo.bytes, v127, v128, "school")
      }, {
        lh: v128 + 60,
        rule: "atLeast",
        jc: "center"
      });
    } else {
      const v129 = arg126.para(arg127.school && arg127.school.name || "", v101, {
        sz: v99,
        b: true,
        jc: "center"
      });
      v103 = v129.xml;
      v104 = Math.max(num19, v129.h);
    }
    const v105 = fn4(v98, arg127.kind);
    const v106 = arg126.para("" + v105 + (arg127.number ? " (" + arg127.number + ")" : ""), v100 - num5 * 2, {
      sz: v99 + 5,
      b: true,
      jc: "center"
    });
    if (arg127.model) {
      const v130 = arg126.para(v98.model.replace("{m}", v98.models[arg127.model === "B" ? 1 : 0]), v100 - num5 * 2, {
        sz: v99 + 1,
        b: true,
        jc: "center",
        before: 40
      });
      v106.xml += v130.xml;
      v106.h += v130.h;
    }
    const v107 = Math.max(num19, v104, v106.h) + 100;
    list11.push(v97.table([num20, v100, num20], [{
      h: v107,
      cells: [{
        w: num20,
        content: v102
      }, {
        w: v100,
        content: v106.xml
      }, {
        w: num20,
        content: v103
      }]
    }], {
      borders: {
        bottom: "single:6"
      }
    }));
    num18 += v107 + 30;
    list11.push(v97.tiny());
    num18 += num6;
    const v108 = arg127.timeMin && ((arg127.kind || "quiz") === "quiz" || arg127.showTime);
    const list12 = [[v98.subject, arg127.subject], [v98.lesson, arg127.lesson]];
    if (arg127.grade && arg127.showSeat) {
      list12.push([v98.grade, arg127.grade]);
    }
    if (v108) {
      list12.push([v98.time, arg127.timeMin + "\xA0" + v98.minutes]);
    }
    const str14 = "        ";
    const v109 = v97.p({
      raw: list12.map(([arg130, arg131]) => v97.runs(arg130 + ": ", {
        sz: v99,
        b: true
      }) + v97.runs(arg131 || "", {
        sz: v99
      })).join(v97.runs(str14, {
        sz: v99
      }))
    }, {
      sz: v99,
      jc: "center",
      before: 80,
      after: 120
    });
    const v110 = arg126.lines(list12.map(([arg132, arg133]) => arg132 + ": " + (arg133 || "")).join(str14), v99, v2, true);
    list11.push(v109);
    num18 += v110 * arg126.LH + 200;
    const v111 = fn3(arg127);
    const v112 = v111 ? 1300 : 0;
    const v113 = v2 - v112;
    const num21 = 80;
    const v114 = Math.round(arg126.LH * 1.6);
    const fn107 = arg134 => Math.round(arg126.width(arg134 + ":", v99, true) + num21 * 2 + 40);
    const fn108 = arg135 => ({
      w: fn107(arg135),
      vAlign: "bottom",
      content: v97.p(arg135 + ":", {
        sz: v99,
        b: true,
        after: 50
      })
    });
    const fn109 = (arg136, arg137) => ({
      w: arg136,
      vAlign: "bottom",
      content: v97.p(arg137 || "", {
        sz: v99,
        b: !!arg137,
        after: 50,
        bdrBottom: "dotted"
      })
    });
    const v115 = arg127.student || {};
    const v116 = v115.name || "";
    const v117 = v115.section || "";
    const num22 = 2100;
    const obj10 = {
      w: v112,
      b: {
        start: "single:6",
        end: "single:6"
      }
    };
    const obj11 = {
      w: v112,
      b: {
        start: "single:6",
        end: "single:6",
        top: "single:6"
      },
      content: v97.p(fn6(arg127.total), {
        sz: v99 + 1,
        b: true,
        jc: "center"
      })
    };
    const v118 = fn108(v98.name);
    const v119 = fn108(v98.date);
    const v120 = fn108(v98.section);
    let v121;
    let v122;
    if (arg127.showSeat) {
      const v131 = fn108(v98.seat);
      v121 = [v118, fn109(v113 - v118.w - v120.w - num22, v116), v120, fn109(num22, v117)];
      v122 = [v119, fn109(v113 - v119.w - v131.w - num22), v131, fn109(num22)];
    } else if (arg127.grade) {
      const v132 = Math.max(v120.w + num22, Math.round(arg126.width(v98.grade + ": " + arg127.grade, v99, true) + num21 * 2 + 60));
      const obj12 = {
        w: v132,
        vAlign: "bottom",
        content: v97.p({
          raw: v97.runs(v98.grade + ": ", {
            sz: v99,
            b: true
          }) + v97.runs(arg127.grade, {
            sz: v99
          })
        }, {
          sz: v99,
          after: 50
        })
      };
      v121 = [v118, fn109(v113 - v118.w - v132, v116), obj12];
      v122 = [v119, fn109(v113 - v119.w - v120.w - (v132 - v120.w)), v120, fn109(v132 - v120.w, v117)];
    } else {
      v121 = [v118, fn109(v113 - v118.w - v120.w - num22, v116), v120, fn109(num22, v117)];
      v122 = [v119, fn109(v113 - v119.w)];
    }
    if (v111) {
      v121.push(obj10);
      v122.push(obj11);
    }
    list11.push(v97.gridTable([{
      h: v114,
      hRule: "exact",
      cells: v121
    }, {
      h: v114,
      hRule: "exact",
      cells: v122
    }], {
      pad: num21,
      borders: {
        top: "single:6",
        bottom: "single:6",
        start: "single:6",
        end: "single:6"
      }
    }));
    num18 += v114 * 2 + 30;
    return {
      xml: list11.join(""),
      h: num18
    };
  }
  function fn33(arg138, arg139, arg140, arg141, arg142) {
    const {
      W: v133,
      T: v134,
      sz: v135,
      lang: v136
    } = arg138;
    const v137 = fn(arg140, v136);
    const v138 = arg139.title ? arg138.adapt(arg139.title, arg139) : v134.title[arg139.type === "diagram" && arg139.orderMode ? "diagramOrder" : arg139.type] || "";
    const v139 = arg141 ? v134.cont.replace("{n}", v137) : v134.question + " " + v137 + (v138 ? ": " + v138 : "");
    const v140 = arg142 && !arg141;
    const v141 = v140 ? 950 : 0;
    const v142 = v140 ? 150 : 0;
    const v143 = v2 - num5 * 2 - v141 - v142;
    const v144 = arg138.para(v139, v143 - 120, {
      sz: v135,
      b: true
    });
    if (!v140) {
      return {
        xml: v133.table([v143], [{
          cells: [{
            w: v143,
            content: v144.xml,
            b: {
              bottom: "single:8"
            },
            vAlign: "bottom"
          }]
        }], {
          pad: 60
        }),
        h: v144.h + 40
      };
    }
    const v145 = v135 - 1;
    const v146 = fn15(v145) + 20;
    const obj13 = {
      bottom: "single:8"
    };
    const str15 = "single:6";
    const list13 = [{
      h: v146,
      cells: [{
        w: v143,
        vMerge: "restart",
        vAlign: "bottom",
        b: obj13,
        content: v144.xml
      }, {
        w: v142
      }, {
        w: v141,
        b: {
          top: str15,
          start: str15,
          end: str15
        }
      }]
    }, {
      h: v146,
      cells: [{
        w: v143,
        vMerge: "continue",
        b: obj13
      }, {
        w: v142
      }, {
        w: v141,
        b: {
          top: str15,
          bottom: str15,
          start: str15,
          end: str15
        },
        content: v133.p(fn6(arg139.marks), {
          sz: v145,
          b: true,
          jc: "center"
        })
      }]
    }];
    return {
      xml: v133.table([v143, v142, v141], list13, {
        pad: 60
      }),
      h: Math.max(v146 * 2, v144.h) + 40
    };
  }
  function fn34(arg143) {
    if (arg143.type === "compare" || arg143.type === "classify" || arg143.type === "diagram") {
      return 0;
    }
    if (arg143.type === "match") {
      return (arg143.pairs || []).length;
    }
    return (arg143.items || []).length;
  }
  function fn35(arg144, arg145, arg146, arg147 = {}) {
    const {
      W: v147,
      sz: v148
    } = arg144;
    if (arg144.lang !== "en" && fn18(arg145)) {
      arg147 = {
        ...arg147,
        ltr: true
      };
    }
    if (!arg146) {
      return arg144.para(arg145, v12 - num5 * 2, {
        sz: v148,
        ...arg147
      });
    }
    const num23 = 900;
    const v149 = v12 - num23;
    const v150 = arg144.para(arg145, v149 - num5 * 2, {
      sz: v148,
      ...arg147
    });
    const v151 = v147.p(arg146, {
      sz: v148 - 1,
      b: true,
      jc: "center",
      after: arg147.after || 0
    });
    return {
      xml: v147.table([v149, num23], [{
        cells: [{
          w: v149,
          content: v150.xml,
          vAlign: "bottom"
        }, {
          w: num23,
          content: v151,
          vAlign: "bottom"
        }]
      }]) + v147.tiny(),
      h: v150.h + num6
    };
  }
  function fn36(arg148, arg149, arg150) {
    const v152 = fn34(arg149);
    if (!arg148.showMarks || !arg149.itemMarks || v152 < 2 || !(arg149.marks > 0)) {
      return "";
    }
    return fn7(fn8(arg149.marks, v152)[arg150 || 0] || 0);
  }
  let flag = false;
  const fn37 = arg151 => flag ? "" : arg151 + 1 + ". ";
  const fn38 = arg152 => (arg152.type === "match" ? (arg152.pairs || []).length : (arg152.items || []).length) === 1;
  const v12 = v2 - num5 * 2;
  function fn39(arg153, arg154) {
    const {
      W: v153
    } = arg153;
    const v154 = Math.round(arg153.LH * 1.25);
    const v155 = Array.from({
      length: arg154
    }, () => ({
      h: v154,
      hRule: "exact",
      cells: [{
        w: v12 - 400,
        content: v153.tiny(),
        b: {
          bottom: "dotted:6"
        }
      }]
    }));
    return {
      xml: v153.table([v12 - 400], v155, {
        pad: 0
      }),
      h: arg154 * v154
    };
  }
  function fn40(arg155, arg156, arg157, arg158) {
    const {
      W: v156,
      sz: v157,
      lang: v158
    } = arg155;
    const v159 = obj3[v158].a;
    const v160 = arg155.mark(arg158, arg157);
    const v161 = v160 ? 900 : 0;
    const v162 = (arg156.choices || []).slice(0, arg158.choiceCount || 4);
    const v163 = v162.length;
    const v164 = v12 - v161;
    const fn110 = arg159 => v162.every((arg160, arg161) => arg155.lines(v159[arg161] + ") " + arg160, v157, Math.floor(v164 / arg159) - num5 * 2) === 1);
    const v165 = v162.every(arg162 => arg155.lines(arg162, v157, Math.floor(v164 / 2) - num9 - num10 - num5 * 2) === 1);
    const v166 = arg158.choiceLayout;
    const v167 = v166 === 1 ? v163 : v166 === 2 && v163 === 4 ? 2 : v166 === 3 || v166 === 4 ? 1 : fn110(v163) ? v163 : v163 === 4 && v165 ? 2 : 1;
    if (v167 === 1) {
      return fn41(arg155, arg156, arg157, arg158, v162, v160, v161, v164);
    }
    if (v167 === 2 && v163 === 4) {
      return fn42(arg155, arg156, arg157, arg158, v162, v160, v161, v164);
    }
    const v168 = Math.floor(v164 / v167);
    const v169 = Array(v167).fill(v168);
    if (v161) {
      v169.push(v164 - v168 * v167 + v161);
    }
    const v170 = v161 ? v169[v169.length - 1] : 0;
    const v171 = arg155.para(fn37(arg157) + arg155.adapt(arg156.stem, arg158), v168 * v167 - num5 * 2, {
      sz: v157,
      before: 60,
      ltr: arg155.lang !== "en" && fn18(arg156.stem)
    });
    const list14 = [{
      w: v168 * v167,
      span: v167,
      vAlign: "bottom",
      content: v171.xml
    }];
    if (v161) {
      list14.push({
        w: v170,
        vAlign: "bottom",
        content: v156.p(v160, {
          sz: v157 - 1,
          b: true,
          jc: "center"
        })
      });
    }
    const list15 = [{
      cells: list14
    }];
    let v172 = v171.h;
    for (let num24 = 0; num24 < Math.ceil(v162.length / v167); num24++) {
      const list16 = [];
      let num25 = 0;
      for (let num26 = 0; num26 < v167; num26++) {
        const v173 = num24 * v167 + num26;
        if (v173 >= v162.length) {
          list16.push({
            w: v168
          });
          continue;
        }
        const v174 = arg155.para(v159[v173] + ") " + v162[v173], v168 - num5 * 2, {
          sz: v157
        });
        list16.push({
          w: v168,
          content: v174.xml,
          vAlign: "top"
        });
        num25 = Math.max(num25, v174.h);
      }
      if (v161) {
        list16.push({
          w: v170
        });
      }
      list15.push({
        cells: list16
      });
      v172 += num25;
    }
    return {
      rows: list15,
      cols: v169,
      h: v172,
      k: v167
    };
  }
  function fn41(arg163, arg164, arg165, arg166, arg167, arg168, arg169, arg170) {
    const {
      W: v175,
      sz: v176,
      lang: v177
    } = arg163;
    const v178 = obj3[v177].a;
    const str16 = "single:6";
    const obj14 = {
      top: str16,
      bottom: str16,
      start: str16,
      end: str16
    };
    const num27 = 650;
    const num28 = 600;
    const v179 = Math.max(...(arg166.items || []).flatMap(arg171 => (arg171.choices || []).slice(0, arg166.choiceCount || 4)).map(arg172 => arg163.width(arg172 || "", v176)), 1500);
    const v180 = Math.round(Math.min(arg170 * 0.62, Math.max(2600, v179 + num5 * 2 + 200)));
    const v181 = arg170 - num28 - num27 - v180;
    const list17 = [num28, num27, v180, v181];
    if (arg169) {
      list17.push(arg169);
    }
    const v182 = arg163.para(fn37(arg165) + arg163.adapt(arg164.stem, arg166), arg170 - num5 * 2, {
      sz: v176,
      before: 60,
      after: 40,
      ltr: arg163.lang !== "en" && fn18(arg164.stem)
    });
    const list18 = [{
      w: num28 + num27 + v180 + v181,
      span: 4,
      vAlign: "bottom",
      content: v182.xml
    }];
    if (arg169) {
      list18.push({
        w: arg169,
        vAlign: "bottom",
        content: v175.p(arg168, {
          sz: v176 - 1,
          b: true,
          jc: "center",
          after: 40
        })
      });
    }
    const list19 = [{
      cells: list18
    }];
    let v183 = v182.h;
    arg167.forEach((arg173, arg174) => {
      const v184 = arg163.para(arg173, v180 - num5 * 2, {
        sz: v176,
        before: 30,
        after: 50
      });
      const list20 = [{
        w: num28,
        b: obj14
      }, {
        w: num27,
        b: obj14,
        content: v175.p(v178[arg174], {
          sz: v176,
          b: true,
          jc: "center",
          before: 30,
          after: 50
        })
      }, {
        w: v180,
        b: obj14,
        content: v184.xml
      }, {
        w: v181
      }];
      if (arg169) {
        list20.push({
          w: arg169
        });
      }
      list19.push({
        cells: list20
      });
      v183 += v184.h + 20;
    });
    list19.push({
      h: 80,
      hRule: "exact",
      cells: list17.map(arg175 => ({
        w: arg175
      }))
    });
    v183 += 80;
    return {
      rows: list19,
      cols: list17,
      h: v183,
      k: 1
    };
  }
  const num9 = 520;
  const num10 = 520;
  function fn42(arg176, arg177, arg178, arg179, arg180, arg181, arg182, arg183) {
    const {
      W: v185,
      sz: v186,
      lang: v187
    } = arg176;
    const v188 = obj3[v187].a;
    const str17 = "single:6";
    const obj15 = {
      top: str17,
      bottom: str17,
      start: str17,
      end: str17
    };
    const v189 = Math.floor(arg183 / 2);
    const v190 = v189 - num9 - num10;
    const v191 = arg183 - v189 - num9 - num10;
    const list21 = [num9, num10, v190, num9, num10, v191];
    if (arg182) {
      list21.push(arg182);
    }
    const v192 = arg176.para(fn37(arg178) + arg176.adapt(arg177.stem, arg179), arg183 - num5 * 2, {
      sz: v186,
      before: 60,
      after: 40,
      ltr: arg176.lang !== "en" && fn18(arg177.stem)
    });
    const list22 = [{
      w: arg183,
      span: 6,
      vAlign: "bottom",
      content: v192.xml
    }];
    if (arg182) {
      list22.push({
        w: arg182,
        vAlign: "bottom",
        content: v185.p(arg181, {
          sz: v186 - 1,
          b: true,
          jc: "center",
          after: 40
        })
      });
    }
    const list23 = [{
      cells: list22
    }];
    let v193 = v192.h;
    for (let num29 = 0; num29 < 2; num29++) {
      const list24 = [];
      let num30 = 0;
      for (let num31 = 0; num31 < 2; num31++) {
        const v194 = num29 * 2 + num31;
        const v195 = num31 ? v191 : v190;
        const v196 = arg176.para(arg180[v194] || "", v195 - num5 * 2, {
          sz: v186,
          before: 30,
          after: 50
        });
        num30 = Math.max(num30, v196.h);
        list24.push({
          w: num9,
          b: obj15
        }, {
          w: num10,
          b: obj15,
          content: v185.p(v188[v194], {
            sz: v186,
            b: true,
            jc: "center",
            before: 30,
            after: 50
          })
        }, {
          w: v195,
          b: obj15,
          content: v196.xml
        });
      }
      if (arg182) {
        list24.push({
          w: arg182
        });
      }
      list23.push({
        cells: list24
      });
      v193 += num30 + 20;
    }
    list23.push({
      h: 80,
      hRule: "exact",
      cells: list21.map(arg184 => ({
        w: arg184
      }))
    });
    v193 += 80;
    return {
      rows: list23,
      cols: list21,
      h: v193,
      k: 2,
      grid: true
    };
  }
  function fn43(arg185, arg186, arg187, arg188) {
    const {
      W: v197,
      sz: v198
    } = arg185;
    const v199 = arg185.mark(arg188, arg187);
    const num32 = 1500;
    const v200 = v199 ? 900 : 0;
    const v201 = v12 - num32 - v200;
    const v202 = arg185.para(fn37(arg187) + arg186.text, v201 - num5 * 2, {
      sz: v198,
      before: 40,
      after: 40
    });
    const v203 = v197.p("(        )", {
      sz: v198,
      jc: "center",
      after: 40
    });
    const list25 = [{
      w: v201,
      content: v202.xml,
      vAlign: "bottom"
    }, {
      w: num32,
      content: v203,
      vAlign: "bottom"
    }];
    const list26 = [v201, num32];
    if (v199) {
      list25.push({
        w: v200,
        vAlign: "bottom",
        content: v197.p(v199, {
          sz: v198 - 1,
          b: true,
          jc: "center",
          after: 40
        })
      });
      list26.push(v200);
    }
    return {
      rows: [{
        cells: list25
      }],
      cols: list26,
      h: v202.h
    };
  }
  function fn44(arg189, arg190) {
    const {
      W: v204,
      sz: v205,
      T: v206
    } = arg189;
    let v207 = null;
    if (arg190.stem) {
      v207 = arg189.para(arg189.adapt(arg190.stem, arg190), v12 - num5 * 2, {
        sz: v205,
        before: 60,
        after: 60
      });
    }
    const num33 = 2600;
    const v208 = arg190.columns.length;
    const v209 = Math.floor((v12 - 200 - num33) / v208);
    const list27 = [num33, ...Array(v208).fill(v209)];
    const str18 = "single:6";
    const obj16 = {
      top: str18,
      bottom: str18,
      start: str18,
      end: str18
    };
    const v210 = arg189.para(v206.compareFace, num33 - num5 * 2, {
      sz: v205,
      b: true,
      jc: "center"
    });
    let v211 = v210.h;
    const list28 = [{
      w: num33,
      content: v210.xml,
      b: obj16
    }];
    arg190.columns.forEach(arg191 => {
      const v214 = arg189.para(arg191, v209 - num5 * 2, {
        sz: v205,
        b: true,
        jc: "center"
      });
      v211 = Math.max(v211, v214.h);
      list28.push({
        w: v209,
        content: v214.xml,
        b: obj16
      });
    });
    const v212 = Math.max(1, arg190.lines || 2) * arg189.LH + 80;
    const v213 = arg190.rows.map(arg192 => {
      const v215 = arg189.para(arg192, num33 - num5 * 2, {
        sz: v205,
        b: true,
        jc: "center"
      });
      const v216 = Math.max(v212, v215.h + 60);
      return {
        h: v216,
        cells: [{
          w: num33,
          content: v215.xml,
          b: obj16
        }, ...arg190.columns.map(() => ({
          w: v209,
          b: obj16
        }))]
      };
    });
    const obj17 = {
      rows: [{
        cells: list28
      }],
      cols: list27,
      h: v211 + 60,
      role: "compare-head"
    };
    const list29 = [];
    if (v207) {
      list29.push({
        xml: v207.xml,
        h: v207.h,
        role: "compare-stem"
      });
    }
    list29.push(obj17);
    v213.forEach((arg193, arg194) => list29.push({
      rows: [arg193],
      cols: list27,
      h: arg193.h,
      role: "compare",
      from: arg194,
      to: arg194 + 1,
      repeat: obj17
    }));
    return list29;
  }
  function fn45(arg195, arg196) {
    const {
      W: v217
    } = arg195;
    const list30 = [];
    if (arg196.image) {
      let v218 = Math.min(v12 - 400, Math.round((arg196.image.widthCm || 12) * 567));
      let v219 = Math.round(v218 * arg196.image.h / arg196.image.w);
      const v220 = arg195.partMax - 300;
      if (v219 > v220) {
        v219 = v220;
        v218 = Math.round(v219 * arg196.image.w / arg196.image.h);
      }
      list30.push({
        xml: v217.p({
          raw: v217.image(arg196.image.bytes, v218, v219, "figure")
        }, {
          lh: v219 + 120,
          rule: "atLeast",
          jc: "center",
          before: 60
        }),
        h: v219 + 180,
        role: "figure",
        wTw: v218
      });
    }
    (arg196.items || []).forEach((arg197, arg198) => {
      const v221 = fn35(arg195, fn37(arg198) + arg195.adapt(arg197.stem, arg196), arg195.mark(arg196, arg198), {
        before: 60
      });
      let v222 = v221.xml;
      let v223 = v221.h;
      if (arg197.lines) {
        const v224 = fn39(arg195, arg197.lines);
        v222 += v224.xml + v217.tiny();
        v223 += v224.h + num6;
      }
      list30.push({
        xml: v222,
        h: v223,
        item: arg198
      });
    });
    return list30;
  }
  function fn46(arg199, arg200, arg201, arg202) {
    const v225 = arg200.lines ? fn39(arg199, arg200.lines) : null;
    return fn47(arg199, fn37(arg201), arg199.adapt(arg200.stem, arg202), arg199.mark(arg202, arg201), v225, arg201);
  }
  function fn47(arg203, arg204, arg205, arg206, arg207, arg208) {
    const v226 = fn35(arg203, arg204 + arg205, arg206, {
      before: 60
    });
    const v227 = arg207 ? arg207.h : 0;
    const v228 = arg207 ? arg207.xml : "";
    if (v226.h + v227 <= arg203.partMax) {
      return {
        xml: v226.xml + v228,
        h: v226.h + v227,
        item: arg208
      };
    }
    const v229 = Math.floor((arg203.partMax - 200) / 3);
    const fn111 = arg209 => fn35(arg203, arg209, arg206, {
      before: 60
    }).h <= v229;
    const list31 = [];
    for (const v231 of String(arg205).split(/(?<=[.!؟?؛])\s+/)) {
      if (fn111(v231)) {
        list31.push(v231);
        continue;
      }
      let str20 = "";
      for (const v232 of v231.split(/\s+/)) {
        const v233 = str20 ? str20 + " " + v232 : v232;
        if (str20 && !fn111(v233)) {
          list31.push(str20);
          str20 = v232;
        } else {
          str20 = v233;
        }
      }
      if (str20) {
        list31.push(str20);
      }
    }
    const list32 = [];
    let str19 = "";
    for (const v234 of list31) {
      const v235 = str19 ? str19 + " " + v234 : v234;
      if (str19 && !fn111((list32.length ? "" : arg204) + v235)) {
        list32.push(str19);
        str19 = v234;
      } else {
        str19 = v235;
      }
    }
    if (str19) {
      list32.push(str19);
    }
    const v230 = list32.map((arg210, arg211) => {
      const v236 = arg211 === 0;
      const v237 = arg211 === list32.length - 1;
      const v238 = fn35(arg203, (v236 ? arg204 : "") + arg210, v236 ? arg206 : "", {
        before: v236 ? 60 : 0
      });
      return {
        xml: v238.xml + (v237 ? v228 : ""),
        h: v238.h + (v237 ? v227 : 0),
        item: arg208,
        role: "piece",
        text: arg210,
        first: v236,
        last: v237
      };
    });
    return v230;
  }
  const fn48 = arg212 => String(arg212 || "").replace(/\s*(\.{3,}|…+|_{3,})\s*/g, (arg213, arg214) => {
    const v239 = arg214[0] === "…" ? arg214.length * 3 : arg214.length;
    return " " + ".".repeat(Math.min(72, Math.round(v239 / 3) * 18)) + " ";
  }).trim();
  function fn49(arg215, arg216) {
    const v240 = Math.round(arg215.LH * 1.25) * arg216;
    return {
      xml: arg215.W.tiny({
        h: v240
      }),
      h: v240
    };
  }
  function fn50(arg217, arg218, arg219) {
    const str21 = "single:6";
    return {
      xml: arg217.W.tiny({
        h: 80
      }) + arg217.W.table([v12 - 400], [{
        cells: [{
          w: v12 - 400,
          content: arg217.W.tiny({
            h: 60
          }) + arg218 + arg217.W.tiny({
            h: 60
          }),
          b: {
            top: str21,
            bottom: str21,
            start: str21,
            end: str21
          }
        }]
      }]) + arg217.W.tiny({
        h: 80
      }),
      h: arg219 + 120 + 160 + num6
    };
  }
  function fn51(arg220, arg221) {
    const v241 = String(arg221.bank || "").split(/[،,\n]+/).map(arg222 => arg222.trim()).filter(Boolean);
    if (!v241.length) {
      return null;
    }
    const v242 = v241.join("     ");
    const v243 = arg220.para(arg220.T.bank + ":  " + v242, v12 - 400 - num5 * 2, {
      sz: arg220.sz,
      jc: "center"
    });
    const v244 = arg220.W.p({
      raw: arg220.W.runs(arg220.T.bank + ":  ", {
        sz: arg220.sz,
        b: true
      }) + arg220.W.runs(v242, {
        sz: arg220.sz
      })
    }, {
      sz: arg220.sz,
      jc: "center"
    });
    return fn50(arg220, v244, v243.h);
  }
  function fn52(arg223) {
    return String(arg223.passage || "").split(/\n+/).map(arg224 => arg224.trim()).filter(Boolean);
  }
  function fn53(arg225, arg226) {
    const v245 = fn52(arg226);
    if (!v245.length) {
      return [];
    }
    const v246 = v12 - 400 - num5 * 2;
    const v247 = arg225.partMax - 300;
    const list33 = [];
    v245.forEach((arg227, arg228) => {
      const v248 = arg225.para(arg227, v246, {
        sz: arg225.sz,
        jc: "both",
        after: 40
      });
      if (v248.h <= v247) {
        list33.push({
          t: arg227,
          pi: arg228
        });
        return;
      }
      let str23 = "";
      for (const v249 of arg227.split(/(?<=[.!؟?؛])\s+/)) {
        const v250 = str23 ? str23 + " " + v249 : v249;
        if (str23 && arg225.para(v250, v246, {
          sz: arg225.sz,
          jc: "both",
          after: 40
        }).h > v247) {
          list33.push({
            t: str23,
            pi: arg228,
            cont: true
          });
          str23 = v249;
        } else {
          str23 = v250;
        }
      }
      if (str23) {
        list33.push({
          t: str23,
          pi: arg228,
          cont: true
        });
      }
    });
    const list34 = [];
    let str22 = "";
    let num34 = 0;
    let list35 = [];
    const fn112 = () => {
      if (list35.length) {
        list34.push({
          ...fn50(arg225, str22, num34),
          role: "passage",
          texts: list35
        });
        str22 = "";
        num34 = 0;
        list35 = [];
      }
    };
    for (const v251 of list33) {
      const v252 = arg225.para(v251.t, v246, {
        sz: arg225.sz,
        jc: "both",
        after: 40
      });
      if (list35.length && num34 + v252.h > v247) {
        fn112();
      }
      str22 += v252.xml;
      num34 += v252.h;
      list35.push(v251.t);
    }
    fn112();
    return list34;
  }
  function fn54(arg229, arg230, arg231, arg232) {
    return fn47(arg229, fn37(arg231), fn48(arg230.text), arg229.mark(arg232, arg231), null, arg231);
  }
  function fn55(arg233, arg234, arg235, arg236) {
    return fn47(arg233, fn37(arg235), arg233.adapt(arg234.stem, arg236), arg233.mark(arg236, arg235), fn49(arg233, Math.max(1, arg234.lines || 4)), arg235);
  }
  function fn56(arg237, arg238, arg239, arg240, arg241, arg242, arg243) {
    const {
      W: v253,
      sz: v254
    } = arg237;
    const v255 = arg237.mark(arg239, arg238);
    const v256 = v255 ? 900 : 0;
    const v257 = v12 - arg242 - v256;
    const v258 = arg237.para(fn37(arg238) + arg241, v257 - num5 * 2, {
      sz: v254,
      before: 40,
      after: 40
    });
    const v259 = v253.p({
      raw: v253.runs(fn37(arg238), {
        sz: v254
      }) + arg240
    }, {
      sz: v254,
      before: 40,
      after: 40
    });
    const list36 = [{
      w: v257,
      content: v259,
      vAlign: "bottom"
    }, {
      w: arg242,
      content: arg243,
      vAlign: "bottom"
    }];
    const list37 = [v257, arg242];
    if (v255) {
      list36.push({
        w: v256,
        vAlign: "bottom",
        content: v253.p(v255, {
          sz: v254 - 1,
          b: true,
          jc: "center",
          after: 40
        })
      });
      list37.push(v256);
    }
    return {
      rows: [{
        cells: list36
      }],
      cols: list37,
      h: v258.h
    };
  }
  function fn57(arg244, arg245, arg246, arg247) {
    const {
      W: v260,
      sz: v261
    } = arg244;
    const v262 = arg244.mark(arg247, arg246);
    const v263 = v262 ? 900 : 0;
    const v264 = num5 * 2;
    const v265 = "" + fn37(arg246) + (arg245.term || "") + ":";
    const v266 = Math.min(Math.round((v12 - v263) * 0.6), Math.round(arg244.width(v265, v261, true) + v264 + 60));
    const v267 = Math.round(arg244.LH * 1.25);
    const v268 = Math.max(1, arg245.lines || 2);
    const fn113 = arg248 => ({
      w: arg248,
      vAlign: "bottom",
      content: v260.p("", {
        sz: v261,
        after: 40,
        bdrBottom: "dotted"
      })
    });
    const list38 = [{
      w: v266,
      vAlign: "bottom",
      content: v260.p({
        raw: v260.runs(fn37(arg246), {
          sz: v261
        }) + v260.runs((arg245.term || "") + ":", {
          sz: v261,
          b: true
        })
      }, {
        sz: v261,
        after: 40
      })
    }, fn113(v12 - v263 - v266)];
    if (v263) {
      list38.push({
        w: v263,
        vAlign: "bottom",
        content: v260.p(v262, {
          sz: v261 - 1,
          b: true,
          jc: "center",
          after: 40
        })
      });
    }
    const list39 = [{
      h: v267,
      hRule: "atLeast",
      cells: list38
    }];
    for (let num35 = 1; num35 < v268; num35++) {
      const list40 = [fn113(v12 - v263)];
      if (v263) {
        list40.push({
          w: v263
        });
      }
      list39.push({
        h: v267,
        hRule: "exact",
        cells: list40
      });
    }
    return {
      xml: v260.gridTable(list39) + v260.tiny(),
      h: v268 * v267 + num6 + 40
    };
  }
  function fn58(arg249, arg250, arg251, arg252) {
    const {
      W: v269,
      sz: v270
    } = arg249;
    const v271 = String(arg250.text || "");
    const v272 = v271.split(/\*([^*]+)\*/).map((arg253, arg254) => arg253 ? v269.runs(arg253, {
      sz: v270,
      u: arg254 % 2 === 1
    }) : "").join("");
    const v273 = v269.p("", {
      sz: v270,
      after: 40,
      bdrBottom: "dotted"
    });
    return fn56(arg249, arg251, arg252, v272, v271.replace(/\*/g, ""), 2800, v273);
  }
  function fn59(arg255, arg256, arg257, arg258) {
    const {
      W: v274,
      sz: v275
    } = arg255;
    const v276 = v274.p("(                  )", {
      sz: v275,
      jc: "center",
      after: 40
    });
    return fn56(arg255, arg257, arg258, v274.runs(arg256.text || "", {
      sz: v275
    }), arg256.text || "", 2800, v276);
  }
  function fn60(arg259) {
    let num36 = 2166136261;
    for (const v277 of String(arg259)) {
      num36 ^= v277.codePointAt(0);
      num36 = Math.imul(num36, 16777619);
    }
    return () => {
      num36 ^= num36 << 13;
      num36 ^= num36 >>> 17;
      num36 ^= num36 << 5;
      return (num36 >>> 0) % 100000 / 100000;
    };
  }
  function fn61(arg260, arg261) {
    const v278 = fn60(arg261);
    const list41 = [...Array(arg260).keys()];
    for (let num37 = 0; num37 < 30; num37++) {
      for (let v279 = arg260 - 1; v279 > 0; v279--) {
        const v280 = Math.floor(v278() * (v279 + 1));
        [list41[v279], list41[v280]] = [list41[v280], list41[v279]];
      }
      if (arg260 < 2 || list41.every((arg262, arg263) => arg262 !== arg263)) {
        break;
      }
    }
    return list41;
  }
  function fn62(arg264) {
    const v281 = arg264.pairs || [];
    const v282 = String(arg264.extra || "").trim();
    const v283 = v281.map(arg265 => ({
      t: arg265.b || "",
      img: arg265.bImg || null
    })).concat(v282 ? [{
      t: v282,
      img: null
    }] : []);
    if (arg264.shuffle === false) {
      return v283;
    }
    return fn61(v283.length, (arg264.seed || "") + "|" + v283.map((arg266, arg267) => arg266.t || "img" + arg267).join("|")).map(arg268 => v283[arg268]);
  }
  const obj6 = {
    en: "abcdefghijklmnop".split(""),
    ar: ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح", "ط", "ي", "ك", "ل", "م", "ن"]
  };
  const num11 = 1150;
  function fn63(arg269, arg270, arg271, arg272, arg273, arg274) {
    const {
      W: v284,
      sz: v285
    } = arg269;
    if (!arg272) {
      const v291 = arg269.para(arg270 + (arg271 || ""), arg273 - num5 * 2, {
        sz: v285,
        before: 40,
        after: 40,
        jc: arg274
      });
      return v291;
    }
    let v286 = num11;
    let v287 = Math.round(v286 * arg272.w / arg272.h);
    const v288 = arg273 - num5 * 2 - (arg270 ? Math.round(arg269.width(arg270, v285)) + 80 : 0);
    if (v287 > v288) {
      v287 = v288;
      v286 = Math.round(v287 * arg272.h / arg272.w);
    }
    let v289 = v284.p({
      raw: (arg270 ? v284.runs(arg270, {
        sz: v285
      }) : "") + v284.image(arg272.bytes, v287, v286, "match")
    }, {
      sz: v285,
      lh: v286 + 80,
      rule: "atLeast",
      jc: arg270 ? undefined : "center",
      before: 60,
      after: 40
    });
    let v290 = v286 + 180;
    if (arg271) {
      const v292 = arg269.para(arg271, arg273 - num5 * 2, {
        sz: v285,
        jc: "center",
        after: 40
      });
      v289 += v292.xml;
      v290 += v292.h;
    }
    return {
      xml: v289,
      h: v290
    };
  }
  function fn64(arg275, arg276) {
    const {
      W: v293,
      sz: v294,
      T: v295,
      lang: v296
    } = arg275;
    const v297 = obj6[v296] || obj6.ar;
    const v298 = arg276.pairs || [];
    const v299 = fn62(arg276);
    const v300 = Math.max(v298.length, v299.length);
    const v301 = arg275.mark(arg276, 0) ? 900 : 0;
    const fn114 = (arg277, arg278) => ({
      w: v301,
      vAlign: arg276.matchMode === "line" ? "center" : "bottom",
      content: arg278 ? v293.p(arg275.mark(arg276, arg277), {
        sz: v294 - 1,
        b: true,
        jc: "center",
        after: 40
      }) : v293.tiny()
    });
    const fn115 = arg279 => !!arg279 && (!!String(arg279.a || "").trim() || !!arg279.aImg);
    if (arg276.matchMode === "line") {
      const str24 = "single:6";
      const obj18 = {
        top: str24,
        bottom: str24,
        start: str24,
        end: str24
      };
      const num39 = 420;
      const num40 = 1900;
      const v303 = Math.floor((v12 - v301 - num40 - num39 * 2) / 2);
      const v304 = v12 - v301 - num40 - num39 * 2 - v303;
      const list45 = [v303, num39, num40, num39, v304];
      if (v301) {
        list45.push(v301);
      }
      const fn116 = (arg280, arg281) => ({
        w: arg280,
        vAlign: "center",
        content: arg281 ? v293.p("●", {
          sz: v294 - 2,
          jc: "center"
        }) : v293.tiny()
      });
      const list46 = [{
        w: v303,
        content: v293.p(v295.colA, {
          sz: v294,
          b: true,
          jc: "center",
          after: 40
        })
      }, {
        w: num39
      }, {
        w: num40
      }, {
        w: num39
      }, {
        w: v304,
        content: v293.p(v295.colB, {
          sz: v294,
          b: true,
          jc: "center",
          after: 40
        })
      }];
      if (v301) {
        list46.push({
          w: v301
        });
      }
      const list47 = [{
        rows: [{
          cells: list46
        }],
        cols: list45,
        h: arg275.LH + 80
      }];
      for (let num41 = 0; num41 < v300; num41++) {
        const v305 = v298[num41];
        const v306 = v299[num41];
        const v307 = fn115(v305);
        const v308 = !!v306 && (!!v306.t || !!v306.img);
        const v309 = v307 ? fn63(arg275, fn37(num41), arg275.adapt(v305.a || "", arg276), v305.aImg, v303) : {
          xml: v293.tiny(),
          h: 0
        };
        const v310 = v308 ? fn63(arg275, "", v306.t, v306.img, v304, "center") : {
          xml: v293.tiny(),
          h: 0
        };
        const v311 = Math.max(v309.h, v310.h, arg275.LH + 80);
        const list48 = [{
          w: v303,
          vAlign: "center",
          b: v307 ? obj18 : null,
          content: v309.xml
        }, fn116(num39, v307), {
          w: num40
        }, fn116(num39, v308), {
          w: v304,
          vAlign: "center",
          b: v308 ? obj18 : null,
          content: v310.xml
        }];
        if (v301) {
          list48.push(fn114(num41, v307));
        }
        list47.push({
          rows: [{
            h: v311,
            cells: list48
          }, {
            h: 140,
            hRule: "exact",
            cells: list45.map(arg282 => ({
              w: arg282
            }))
          }],
          cols: list45,
          h: v311 + 140
        });
      }
      return list47;
    }
    const num38 = 1300;
    const v302 = Math.floor((v12 - num38 - v301) / 2);
    const list42 = [v302, num38, v12 - num38 - v301 - v302];
    if (v301) {
      list42.push(v301);
    }
    const list43 = [{
      w: list42[0],
      content: v293.p(v295.colA, {
        sz: v294,
        b: true,
        jc: "center",
        after: 40
      }),
      b: {
        bottom: "single:6"
      }
    }, {
      w: num38
    }, {
      w: list42[2],
      content: v293.p(v295.colB, {
        sz: v294,
        b: true,
        jc: "center",
        after: 40
      }),
      b: {
        bottom: "single:6"
      }
    }];
    if (v301) {
      list43.push({
        w: v301
      });
    }
    const list44 = [{
      rows: [{
        cells: list43
      }],
      cols: list42,
      h: arg275.LH + 80
    }];
    for (let num42 = 0; num42 < v300; num42++) {
      const v312 = v298[num42];
      const v313 = v299[num42];
      const v314 = fn115(v312);
      const v315 = !!v313 && (!!v313.t || !!v313.img);
      const v316 = v314 ? fn63(arg275, fn37(num42), arg275.adapt(v312.a || "", arg276), v312.aImg, list42[0]) : {
        xml: v293.tiny(),
        h: 0
      };
      const v317 = v315 ? fn63(arg275, v297[num42] + ") ", v313.t, v313.img, list42[2]) : {
        xml: v293.tiny(),
        h: 0
      };
      const list49 = [{
        w: list42[0],
        content: v316.xml,
        vAlign: "bottom"
      }, {
        w: num38,
        vAlign: "bottom",
        content: v314 ? v293.p("(       )", {
          sz: v294,
          jc: "center",
          after: 40
        }) : v293.tiny()
      }, {
        w: list42[2],
        content: v317.xml,
        vAlign: "bottom"
      }];
      if (v301) {
        list49.push(fn114(num42, v314));
      }
      list44.push({
        rows: [{
          cells: list49
        }],
        cols: list42,
        h: Math.max(v316.h, v317.h, arg275.LH + 80)
      });
    }
    return list44;
  }
  function fn65(arg283, arg284) {
    const v318 = arg284.items || [];
    const v319 = arg284.shuffle === false ? v318.map((arg285, arg286) => arg286) : fn61(v318.length, (arg284.seed || "") + "|" + v318.map(arg287 => arg287.text).join("|"));
    return v319.map((arg288, arg289) => fn56(arg283, arg289, arg284, arg283.W.runs(v318[arg288].text || "", {
      sz: arg283.sz
    }), v318[arg288].text || "", 1300, arg283.W.p("(       )", {
      sz: arg283.sz,
      jc: "center",
      after: 40
    })));
  }
  function fn66(arg290, arg291) {
    const {
      W: v320,
      sz: v321
    } = arg290;
    const v322 = String(arg291.words || "").split(/[،,\n]+/).map(arg292 => arg292.trim()).filter(Boolean);
    const v323 = (arg291.cats || []).map(arg293 => String(arg293 || "").trim()).filter(Boolean);
    const list50 = [];
    if (v322.length) {
      const v324 = arg291.shuffle === false ? v322 : fn61(v322.length, (arg291.seed || "") + "|" + v322.join("|")).map(arg294 => v322[arg294]);
      const v325 = v324.join("     ");
      const v326 = arg290.para(v325, v12 - 400 - num5 * 2, {
        sz: v321,
        jc: "center"
      });
      list50.push(fn50(arg290, v320.p(v325, {
        sz: v321,
        jc: "center"
      }), v326.h));
    }
    if (v323.length) {
      const v327 = v323.length;
      const v328 = Math.floor((v12 - 400) / v327);
      const v329 = Array(v327).fill(v328);
      const str25 = "single:6";
      const obj19 = {
        top: str25,
        bottom: str25,
        start: str25,
        end: str25
      };
      const v330 = Math.max(1, arg291.rows || Math.ceil(v322.length / v327) || 3);
      let num43 = 0;
      const v331 = v323.map(arg295 => {
        const v333 = arg290.para(arg295, v328 - num5 * 2, {
          sz: v321,
          b: true,
          jc: "center"
        });
        num43 = Math.max(num43, v333.h);
        return {
          w: v328,
          content: v333.xml,
          b: obj19
        };
      });
      const v332 = Math.round(arg290.LH * 1.35);
      const list51 = [{
        cells: v331
      }, ...Array.from({
        length: v330
      }, () => ({
        h: v332,
        hRule: "exact",
        cells: v323.map(() => ({
          w: v328,
          b: obj19
        }))
      }))];
      list50.push({
        xml: v320.table(v329, list51),
        h: num43 + 60 + v330 * v332
      });
    }
    return list50;
  }
  function fn67(arg296) {
    if (arg296.tree && typeof arg296.tree === "object") {
      return arg296.tree;
    }
    return {
      text: arg296.root || "",
      kids: (arg296.nodes || []).map(arg297 => ({
        text: arg297,
        kids: []
      }))
    };
  }
  const fn68 = arg298 => arg298.kids && arg298.kids.length ? arg298.kids.reduce((arg299, arg300) => arg299 + fn68(arg300), 0) : 1;
  const fn69 = arg301 => 1 + (arg301.kids && arg301.kids.length ? Math.max(...arg301.kids.map(fn69)) : 0);
  function fn70(arg302, arg303) {
    const {
      W: v334,
      sz: v335,
      lang: v336
    } = arg302;
    const v337 = v336 !== "en";
    const str26 = "single:8";
    const obj20 = {
      top: str26,
      bottom: str26,
      start: str26,
      end: str26
    };
    const v338 = Math.round(arg302.LH * 1.7);
    const num44 = 700;
    const v339 = v12 - 400;
    const fn117 = (arg304, arg305, arg306 = v335) => {
      arg304 = fn48(arg304);
      const v341 = arg302.para(arg304 || "", arg305 - num5 * 2, {
        sz: arg306,
        jc: "center"
      });
      return {
        cell: {
          w: arg305,
          b: obj20,
          vAlign: "center",
          content: arg304 ? v341.xml : v334.tiny()
        },
        h: Math.max(v338, v341.h + 120)
      };
    };
    const fn118 = (arg307, arg308) => ({
      w: arg308,
      vAlign: "center",
      content: v334.p({
        raw: v334.runs(arg307 + "︎", {
          sz: v335 + 2,
          font: "Segoe UI Symbol"
        })
      }, {
        sz: v335 + 2,
        jc: "center"
      })
    });
    const fn119 = arg309 => ({
      w: arg309
    });
    const v340 = arg303.shape || "sequence";
    let list52 = [];
    let num45 = 0;
    if (v340 === "sequence") {
      const v342 = (arg303.nodes || []).slice(0, 12).map(arg310 => String(arg310 || ""));
      const v343 = Math.max(1, v342.length);
      const v344 = !!arg303.orderMode;
      const fn120 = arg311 => {
        const v348 = Math.floor((v339 - num44 * (arg311 - 1)) / arg311) - num5 * 2;
        return v342.every(arg312 => arg302.lines(fn48(arg312), v335, v348) <= (arg311 === 5 ? 1 : 2));
      };
      const v345 = Math.min(v343, !v344 && v343 >= 5 && fn120(5) ? 5 : 4);
      const v346 = Math.floor((v339 - num44 * (v345 - 1)) / v345);
      const list53 = [];
      for (let num47 = 0; num47 < v345; num47++) {
        list53.push(v346);
        if (num47 < v345 - 1) {
          list53.push(num44);
        }
      }
      let str27 = "";
      let num46 = 0;
      if (v344) {
        const v349 = fn61(v342.length, (arg303.seed || "") + "|" + v342.join("|"));
        const v350 = v349.map(arg313 => v342[arg313]).filter(arg314 => arg314.trim()).map(arg315 => arg315.trim().replace(/\s+/g, "\xA0")).join("\xA0\xA0\xA0–     ");
        const v351 = arg302.para(v350, v339 - num5 * 2, {
          sz: v335,
          jc: "center",
          before: 60,
          after: 120
        });
        str27 = v351.xml;
        num46 = v351.h;
      }
      const v347 = Math.ceil(v343 / v345);
      for (let num48 = 0; num48 < v347; num48++) {
        const v352 = v342.slice(num48 * v345, num48 * v345 + v345);
        const v353 = num48 % 2 === 0;
        const v354 = Array(v345).fill(null);
        v352.forEach((arg316, arg317) => {
          v354[v353 ? arg317 : v345 - 1 - arg317] = arg316;
        });
        const list54 = [];
        let v355 = v338;
        for (let num49 = 0; num49 < v345; num49++) {
          const v356 = v354[num49];
          if (v356 == null) {
            list54.push(fn119(v346));
          } else {
            const v357 = fn117(v344 ? "" : v356, v346);
            list54.push(v357.cell);
            v355 = Math.max(v355, v357.h);
          }
          if (num49 < v345 - 1) {
            const v358 = v354[num49] != null && v354[num49 + 1] != null;
            list54.push(v358 ? fn118(v353 === v337 ? "←" : "→", num44) : fn119(num44));
          }
        }
        list52.push({
          h: v355,
          cells: list54
        });
        num45 += v355;
        if (num48 < v347 - 1) {
          const v359 = v353 ? v345 - 1 : 0;
          const list55 = [];
          for (let num50 = 0; num50 < v345; num50++) {
            list55.push(num50 === v359 ? fn118("↓", v346) : fn119(v346));
            if (num50 < v345 - 1) {
              list55.push(fn119(num44));
            }
          }
          list52.push({
            h: 380,
            cells: list55
          });
          num45 += 380;
        }
      }
      return {
        xml: str27 + v334.tiny({
          h: 80
        }) + v334.table(list53, list52, {
          pad: num5
        }) + v334.tiny({
          h: 80
        }),
        h: num45 + num46 + 160 + num6
      };
    } else if (v340 === "tree") {
      const v360 = fn67(arg303);
      const v361 = fn68(v360);
      const v362 = Math.floor(v339 / v361);
      const v363 = v361 > 6 ? v335 - 3 : v361 > 4 ? v335 - 2 : v335;
      const num51 = 20;
      const num52 = 110;
      const list56 = [];
      (function v365(arg318, arg319, arg320) {
        const v366 = fn68(arg318) * v362;
        (list56[arg319] = list56[arg319] || []).push({
          n: arg318,
          x0: arg320,
          x1: arg320 + v366
        });
        let v367 = arg320;
        for (const v368 of arg318.kids || []) {
          v365(v368, arg319 + 1, v367);
          v367 += fn68(v368) * v362;
        }
      })(v360, 0, 0);
      const v364 = v361 * v362;
      const fn121 = arg321 => arg321;
      const fn122 = arg322 => Math.round(fn121((arg322.x0 + arg322.x1) / 2));
      const fn123 = arg323 => {
        const v369 = fn121(arg323.x0);
        const v370 = fn121(arg323.x1);
        return [Math.min(v369, v370), Math.max(v369, v370)];
      };
      const fn124 = (arg324, arg325, arg326) => {
        const list57 = [];
        let num56 = 0;
        for (const [v371, v372, v373] of arg324.sort((arg327, arg328) => arg327[0] - arg328[0])) {
          if (v371 > num56) {
            list57.push({
              w: v371 - num56,
              content: v334.tiny({
                h: Math.min(arg325, num6)
              })
            });
          }
          list57.push({
            ...v373,
            w: v372 - v371
          });
          num56 = v372;
        }
        if (num56 < v364) {
          list57.push({
            w: v364 - num56,
            content: v334.tiny({
              h: Math.min(arg325, num6)
            })
          });
        }
        return {
          h: arg325,
          hRule: arg326 || "exact",
          cells: list57
        };
      };
      const fn125 = (arg329, arg330) => [arg329 - num51 / 2, arg329 + num51 / 2, {
        fill: "000000",
        content: v334.tiny({
          h: Math.min(arg330, num6)
        })
      }];
      const num53 = 200;
      const num54 = 140;
      const num55 = 170;
      list56.forEach((arg331, arg332) => {
        if (arg332 > 0) {
          list52.push(fn124(arg331.map(arg333 => fn125(fn122(arg333), num54)), num54));
          num45 += num54;
          list52.push(fn124(arg331.map(arg334 => {
            const v379 = fn122(arg334);
            return [v379 - 150, v379 + 150, {
              vAlign: "bottom",
              content: v334.p({
                raw: v334.runs("▼︎", {
                  sz: 7,
                  font: "Segoe UI Symbol"
                })
              }, {
                sz: 7,
                lh: num55,
                jc: "center"
              })
            }];
          }), num55));
          num45 += num55;
        }
        let v374 = v338;
        const v375 = arg331.map(arg335 => {
          const [v380, v381] = fn123(arg335);
          const v382 = fn122(arg335);
          const v383 = Math.min(3800, v381 - v380 - num52 * 2);
          const v384 = fn117(arg335.n.text, v383, v363);
          v374 = Math.max(v374, v384.h);
          return [v382 - Math.round(v383 / 2), v382 - Math.round(v383 / 2) + v383, {
            ...v384.cell,
            mar: 70
          }];
        });
        list52.push(fn124(v375, v374, "atLeast"));
        num45 += v374;
        const v376 = arg331.filter(arg336 => (arg336.n.kids || []).length);
        if (!v376.length) {
          return;
        }
        list52.push(fn124(v376.map(arg337 => fn125(fn122(arg337), num53)), num53));
        num45 += num53;
        const v377 = list56[arg332 + 1];
        const v378 = v376.map(arg338 => {
          const v385 = v377.filter(arg339 => arg339.x0 >= arg338.x0 && arg339.x1 <= arg338.x1);
          const v386 = v385.map(fn122);
          const v387 = Math.min(...v386, fn122(arg338));
          const v388 = Math.max(...v386, fn122(arg338));
          return [v387 - num51 / 2, v388 + num51 / 2, {
            fill: "000000",
            content: v334.tiny({
              h: num51
            })
          }];
        });
        list52.push(fn124(v378, num51));
        num45 += num51;
      });
      return {
        xml: v334.tiny({
          h: 80
        }) + v334.gridTable(list52, {
          pad: 0
        }) + v334.tiny({
          h: 80
        }),
        h: num45 + 160 + num6
      };
    } else {
      const v389 = (arg303.nodes || []).slice(0, 4);
      const v390 = Math.floor((v339 - num44 * 2) / 3);
      const fn126 = arg340 => v389[arg340] != null;
      const v391 = fn117(arg303.root, v390);
      const v392 = fn126(0) ? fn117(v389[0], v390) : null;
      const v393 = fn126(1) ? fn117(v389[1], v390) : null;
      const v394 = fn126(2) ? fn117(v389[2], v390) : null;
      const v395 = fn126(3) ? fn117(v389[3], v390) : null;
      const v396 = v337 ? v393 : v394;
      const v397 = v337 ? v394 : v393;
      const v398 = v337 ? "→" : "←";
      const v399 = v337 ? "←" : "→";
      const fn127 = arg341 => arg341 ? arg341.cell : fn119(v390);
      if (v392) {
        list52.push({
          h: v392.h,
          cells: [fn119(v390), fn119(num44), v392.cell, fn119(num44), fn119(v390)]
        });
        list52.push({
          h: 380,
          cells: [fn119(v390), fn119(num44), fn118("↑", v390), fn119(num44), fn119(v390)]
        });
        num45 += v392.h + 380;
      }
      const v400 = Math.max(v391.h, v396 ? v396.h : 0, v397 ? v397.h : 0);
      list52.push({
        h: v400,
        cells: [fn127(v396), v396 ? fn118(v398, num44) : fn119(num44), v391.cell, v397 ? fn118(v399, num44) : fn119(num44), fn127(v397)]
      });
      num45 += v400;
      if (v395) {
        list52.push({
          h: 380,
          cells: [fn119(v390), fn119(num44), fn118("↓", v390), fn119(num44), fn119(v390)]
        });
        list52.push({
          h: v395.h,
          cells: [fn119(v390), fn119(num44), v395.cell, fn119(num44), fn119(v390)]
        });
        num45 += v395.h + 380;
      }
    }
    return {
      xml: v334.tiny({
        h: 80
      }) + v334.gridTable(list52, {
        pad: num5
      }) + v334.tiny({
        h: 80
      }),
      h: num45 + 160 + num6
    };
  }
  function fn71(arg342, arg343) {
    flag = fn38(arg343);
    try {
      return fn72(arg342, arg343).flat();
    } finally {
      flag = false;
    }
  }
  function fn72(arg344, arg345) {
    if (arg345.type === "mcq") {
      return arg345.items.map((arg346, arg347) => fn40(arg344, arg346, arg347, arg345));
    }
    if (arg345.type === "tf") {
      return arg345.items.map((arg348, arg349) => fn43(arg344, arg348, arg349, arg345));
    }
    if (arg345.type === "open" || arg345.type === "reason" || arg345.type === "free") {
      return arg345.items.map((arg350, arg351) => fn46(arg344, arg350, arg351, arg345));
    }
    if (arg345.type === "fill") {
      const v401 = fn51(arg344, arg345);
      return [...(v401 ? [v401] : []), ...arg345.items.map((arg352, arg353) => fn54(arg344, arg352, arg353, arg345))];
    }
    if (arg345.type === "correct") {
      return arg345.items.map((arg354, arg355) => fn58(arg344, arg354, arg355, arg345));
    }
    if (arg345.type === "term") {
      return arg345.items.map((arg356, arg357) => fn59(arg344, arg356, arg357, arg345));
    }
    if (arg345.type === "calc") {
      return arg345.items.map((arg358, arg359) => fn55(arg344, arg358, arg359, arg345));
    }
    if (arg345.type === "passage") {
      return [...fn53(arg344, arg345), ...arg345.items.map((arg360, arg361) => fn46(arg344, arg360, arg361, arg345))];
    }
    if (arg345.type === "diagram") {
      return [fn70(arg344, arg345)];
    }
    if (arg345.type === "define") {
      return arg345.items.map((arg362, arg363) => fn57(arg344, arg362, arg363, arg345));
    }
    if (arg345.type === "match") {
      return fn64(arg344, arg345);
    }
    if (arg345.type === "order") {
      return fn65(arg344, arg345);
    }
    if (arg345.type === "classify") {
      return fn66(arg344, arg345);
    }
    if (arg345.type === "compare") {
      return fn44(arg344, arg345);
    }
    if (arg345.type === "image") {
      return fn45(arg344, arg345);
    }
    throw new Error("نوع سؤال غير معروف: " + arg345.type);
  }
  function fn73(arg364, arg365, arg366) {
    const {
      W: v402
    } = arg364;
    const fn128 = arg367 => /<\/w:tbl>$/.test(arg367);
    let v403 = arg365.xml + v402.tiny();
    let v404 = arg365.h + num6 + 80;
    let v405 = null;
    const fn129 = () => {
      if (v405) {
        v403 += v402.table(v405.cols, v405.rows) + v402.tiny();
        v404 += num6;
        v405 = null;
      }
    };
    for (const v406 of arg366) {
      if (v406.rows) {
        const v407 = v406.cols.join(",");
        if (!v405 || v405.key !== v407) {
          fn129();
          v405 = {
            key: v407,
            cols: v406.cols,
            rows: []
          };
        }
        v405.rows.push(...v406.rows);
        v404 += v406.h;
      } else {
        fn129();
        v403 += v406.xml + (fn128(v406.xml) ? v402.tiny() : "");
        v404 += v406.h + (fn128(v406.xml) ? num6 : 0);
      }
    }
    fn129();
    return {
      xml: v402.table([v2], [{
        cells: [{
          w: v2,
          content: v403 + v402.tiny({
            h: 60
          }),
          vAlign: "top"
        }]
      }], {
        pad: num5
      }),
      h: v404
    };
  }
  function fn74(arg368, arg369, arg370 = {}) {
    if (arg368.compress && !arg370._inner) {
      const v414 = Math.max(1, arg368.pages || 1);
      let v415 = null;
      for (let num57 = 1; num57 <= v414; num57++) {
        v415 = fn74({
          ...arg368,
          pages: num57
        }, arg369, {
          ...arg370,
          _inner: true
        });
        if (!v415.warnings.some(arg371 => arg371.code === "overflow" || arg371.code === "toolong")) {
          v415.warnings = v415.warnings.filter(arg372 => arg372.code !== "underfill");
          if (num57 < v414) {
            v415.warnings.push({
              code: "compressed",
              msg: "ضُغطت الورقة في " + fn75(num57) + " بدل " + fn75(v414) + "."
            });
          }
          return v415;
        }
      }
      return fn74(arg368, arg369, {
        ...arg370,
        _inner: true
      });
    }
    const v408 = Math.max(1, arg368.pages || 1);
    const v409 = fn5(arg368);
    const v410 = v409[v409.length - 1];
    const list58 = [...v409.map(arg373 => [arg373, list5[0]]), ...list5.slice(1).map(arg374 => [v410, arg374])];
    if (arg368.compress) {
      list58.push([v410, 1.15]);
    }
    let v411 = null;
    for (const [v416, v417] of list58) {
      const v418 = fn30(arg368, v416, arg370, v417);
      if (arg370.debug) {
        v418.debug = [];
        arg370.debug.push(v418.debug);
      }
      const v419 = fn76(v418, arg368, arg369, v408);
      v419.c = v418;
      v419.ls = v417;
      v411 = v419;
      if (v419.pages.length <= v408 && !v419.warnings.some(arg375 => arg375.code === "toolong") && (!arg368.closingFit || !v419.warnings.some(arg376 => arg376.code === "closing"))) {
        break;
      }
    }
    v6 = v411.ls;
    const v412 = v411.warnings;
    const v413 = v411.c.T;
    if (v411.pages.length > v408) {
      v412.push({
        code: "overflow",
        need: v411.pages.length,
        msg: "الأسئلة لا تتسع في " + fn75(v408) + ". احذف سؤالًا، أو قلّل الأسطر، أو أضف صفحة."
      });
    } else if (v411.pages.length < v408) {
      v412.push({
        code: "underfill",
        msg: "الأسئلة تملأ " + fn75(v411.pages.length) + " فقط من " + v408 + ". يمكنك تقليل عدد الصفحات."
      });
    }
    v413;
    return v411;
  }
  function fn75(arg377) {
    if (arg377 === 1) {
      return "صفحة واحدة";
    } else if (arg377 === 2) {
      return "صفحتين";
    } else if (arg377 <= 10) {
      return arg377 + " صفحات";
    } else {
      return arg377 + " صفحة";
    }
  }
  function fn76(arg378, arg379, arg380, arg381) {
    const v420 = Math.floor(v3 * (1 - num4));
    const v421 = fn3(arg379);
    const v422 = fn32(arg378, arg379, arg380);
    const list59 = [{
      blocks: [{
        kind: "header",
        xml: v422.xml,
        h: v422.h
      }],
      used: v422.h
    }];
    const list60 = [];
    const v423 = obj2[arg379.gap] || obj2.normal;
    const v424 = arg379.compress ? obj2.compact.g0 : v423.g0;
    const v425 = arg379.compress ? obj2.compact.max : v423.max;
    arg379.questions.forEach((arg382, arg383) => {
      if (arg382.newPage && arg383 > 0 && list59[list59.length - 1].blocks.some(arg384 => arg384.kind === "q")) {
        list59.push({
          blocks: [],
          used: 0,
          forced: true
        });
      }
      const v428 = fn71(arg378, arg382).map((arg385, arg386) => ({
        ...arg385,
        i: arg386
      }));
      const v429 = fn33(arg378, arg382, arg383, false, v421);
      let list61 = [];
      let v430 = v429;
      let flag2 = true;
      const fn130 = () => list59[list59.length - 1];
      const fn131 = () => {
        const v433 = fn73(arg378, v430, list61);
        if (fn130().used + v424 + v433.h > v420 && fn130().blocks.length) {
          list59.push({
            blocks: [],
            used: 0
          });
        }
        fn130().blocks.push({
          kind: "q",
          xml: v433.xml,
          h: v433.h,
          qi: arg383,
          cont: v430 !== v429,
          parts: list61.map(arg387 => ({
            i: arg387.i,
            k: arg387.k,
            grid: arg387.grid,
            first: arg387.first,
            last: arg387.last,
            text: arg387.text,
            role: arg387.role,
            item: arg387.item,
            from: arg387.from,
            to: arg387.to,
            texts: arg387.texts,
            wTw: arg387.wTw
          }))
        });
        if (arg378.debug) {
          arg378.debug.push({
            qi: arg383,
            h: v433.h,
            sz: arg378.sz
          });
        }
        fn130().used += v424 + v433.h;
      };
      const v431 = fn73(arg378, v429, v428).h;
      if (v431 <= v420 - v424) {
        list61 = v428;
        fn131();
        return;
      }
      list60.push({
        code: "long",
        qi: arg383,
        msg: "السؤال " + fn(arg383) + " يمتد على أكثر من صفحة."
      });
      const v432 = fn33(arg378, arg382, arg383, true, v421);
      for (const v434 of v428) {
        if (fn73(arg378, v432, [v434]).h > v420 - v424) {
          list60.push({
            code: "toolong",
            qi: arg383,
            msg: "في السؤال " + fn(arg383) + " جزء أطول من صفحة كاملة (فقرة " + (v434.i + 1) + "). قلّل أسطر الإجابة أو قسّم النص."
          });
          break;
        }
      }
      for (const v435 of v428) {
        const v436 = fn73(arg378, v430, [...list61, v435]).h;
        const v437 = (flag2 ? v420 - fn130().used : v420) - v424;
        if (list61.length && v436 > v437) {
          fn131();
          flag2 = false;
          list61 = [];
          v430 = fn33(arg378, arg382, arg383, true, v421);
          list59.push({
            blocks: [],
            used: 0
          });
          if (v435.repeat) {
            list61.push(v435.repeat);
          }
        }
        list61.push(v435);
      }
      if (list61.length) {
        fn131();
      }
    });
    const v426 = arg379.closing || {};
    if (v426.show !== false && arg379.questions.length) {
      const v438 = v426.text && v426.text.trim() || arg378.T.closing;
      const v439 = arg378.para(v438, v2, {
        sz: arg378.sz,
        b: true,
        jc: "center",
        before: 240
      });
      const v440 = list59[list59.length - 1];
      if (v440.used + v439.h <= v420) {
        v440.blocks.push({
          kind: "closing",
          xml: v439.xml,
          h: v439.h,
          text: v438
        });
        v440.used += v439.h;
      } else {
        list60.push({
          code: "closing",
          msg: "لم يبق مكان للعبارة الختامية في الصفحة الأخيرة، فلن تظهر."
        });
      }
    }
    const v427 = list59.length - 1;
    list59.forEach((arg388, arg389) => {
      const v441 = arg388.blocks.filter(arg390 => arg390.kind === "q");
      const v442 = v420 - arg388.used;
      let num58 = 0;
      const v443 = list59[arg389 + 1] && list59[arg389 + 1].forced;
      if (v441.length && !v443 && (arg389 < v427 || list59.length === arg381)) {
        num58 = Math.min(v425, Math.floor(v442 / v441.length));
      }
      arg388.gap = v424 + Math.max(0, num58);
      arg388.free = v442;
    });
    return {
      pages: list59,
      warnings: list60,
      sz: arg378.sz
    };
  }
  function fn77(arg391, arg392) {
    const {
      W: v444,
      T: v445,
      sz: v446
    } = arg391;
    const v447 = Math.min(12, v446 - 4);
    const v448 = fn15(v447);
    const v449 = Math.floor(v2 / 3);
    const v450 = arg392.teacher && arg392.teacher.show && arg392.teacher.name ? v445.by + ": " + arg392.teacher.name : "";
    const fn132 = (arg393, arg394) => ({
      w: arg393,
      content: arg394 ? v444.p(arg394, {
        sz: v447,
        lh: v448,
        jc: "center"
      }) : v444.tiny()
    });
    const v451 = v444.table([v449, v2 - v449 * 2, v449], [{
      h: v448 + 40,
      cells: [fn132(v449, arg392.school && arg392.school.name), fn132(v2 - v449 * 2, v445.year + " " + (arg392.year || "")), fn132(v449, v450)]
    }], {
      borders: {
        top: "single:4"
      }
    });
    return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:ftr " + str11 + ">" + v451 + fn78(arg391) + "</w:ftr>";
  }
  function fn78(arg395) {
    const {
      W: v452,
      sz: v453
    } = arg395;
    const v454 = obj.side - num3;
    const fn133 = arg396 => Math.round(arg396 * num8);
    const v455 = v452.rtl ? "leftMargin" : "rightMargin";
    const v456 = v452.rtl ? "right" : "left";
    const v457 = Math.min(13, Math.max(11, v453 - 3));
    const v458 = v452.rPr({
      sz: v457,
      b: true,
      rtl: false
    });
    const v459 = "<w:r>" + v458 + "<w:fldChar w:fldCharType=\"begin\"/></w:r><w:r>" + v458 + "<w:instrText xml:space=\"preserve\"> PAGE </w:instrText></w:r>" + ("<w:r>" + v458 + "<w:fldChar w:fldCharType=\"separate\"/></w:r><w:r>" + v458 + "<w:t>1</w:t></w:r><w:r>" + v458 + "<w:fldChar w:fldCharType=\"end\"/></w:r>");
    const v460 = "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"240\" w:lineRule=\"auto\"/><w:jc w:val=\"center\"/>" + v458 + "</w:pPr>" + v459 + "</w:p>";
    const v461 = "<w:r><w:rPr><w:noProof/></w:rPr><mc:AlternateContent><mc:Choice Requires=\"wps\"><w:drawing><wp:anchor distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\" simplePos=\"0\" relativeHeight=\"251660288\" behindDoc=\"0\" locked=\"1\" layoutInCell=\"1\" allowOverlap=\"1\">" + ("<wp:simplePos x=\"0\" y=\"0\"/><wp:positionH relativeFrom=\"" + v455 + "\"><wp:align>" + v456 + "</wp:align></wp:positionH>") + ("<wp:positionV relativeFrom=\"page\"><wp:posOffset>" + fn133(num2 - num3 - v454) + "</wp:posOffset></wp:positionV>") + ("<wp:extent cx=\"" + fn133(v454) + "\" cy=\"" + fn133(v454) + "\"/><wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/><wp:wrapNone/>") + "<wp:docPr id=\"900100\" name=\"PageNumber\"/><wp:cNvGraphicFramePr/><a:graphic><a:graphicData uri=\"http://schemas.microsoft.com/office/word/2010/wordprocessingShape\"><wps:wsp>" + ("<wps:cNvSpPr txBox=\"1\"/><wps:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + fn133(v454) + "\" cy=\"" + fn133(v454) + "\"/></a:xfrm>") + "<a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val=\"FFFFFF\"/></a:solidFill><a:ln w=\"6350\"><a:solidFill><a:srgbClr val=\"000000\"/></a:solidFill></a:ln></wps:spPr>" + ("<wps:txbx><w:txbxContent>" + v460 + "</w:txbxContent></wps:txbx>") + "<wps:bodyPr rot=\"0\" vert=\"horz\" wrap=\"square\" lIns=\"0\" tIns=\"0\" rIns=\"0\" bIns=\"0\" anchor=\"ctr\" anchorCtr=\"0\" upright=\"1\"><a:noAutofit/></wps:bodyPr></wps:wsp></a:graphicData></a:graphic></wp:anchor></w:drawing></mc:Choice></mc:AlternateContent></w:r>";
    return "<w:p><w:pPr>" + (v452.rtl ? "<w:bidi/>" : "") + "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + num6 + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/><w:szCs w:val=\"2\"/></w:rPr></w:pPr>" + v461 + "</w:p>";
  }
  const str11 = "xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" xmlns:wps=\"http://schemas.microsoft.com/office/word/2010/wordprocessingShape\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:wp=\"http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing\" xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:pic=\"http://schemas.openxmlformats.org/drawingml/2006/picture\" xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\"";
  function fn79(arg397, arg398) {
    const {
      W: v462
    } = arg397;
    let str28 = "";
    arg398.pages.forEach((arg399, arg400) => {
      arg399.blocks.forEach((arg401, arg402) => {
        if (arg401.kind === "q") {
          if (arg402 === 0 && arg400 > 0) {
            str28 += "<w:p><w:pPr><w:pageBreakBefore/>" + (v462.rtl ? "<w:bidi/>" : "") + "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + num6 + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/></w:rPr></w:pPr></w:p>";
          } else {
            str28 += v462.tiny({
              h: arg399.gap
            });
          }
        }
        str28 += arg401.xml;
      });
    });
    return str28;
  }
  function fn80(arg403, arg404) {
    const v463 = num3 / 20;
    const fn134 = arg405 => "<w:" + arg405 + " w:val=\"single\" w:sz=\"4\" w:space=\"" + v463 + "\" w:color=\"000000\"/>";
    return "<w:sectPr><w:footerReference w:type=\"default\" r:id=\"" + (arg404 ? "rIdFooter2" : "rIdFooter1") + "\"/><w:type w:val=\"nextPage\"/>" + ("<w:pgSz w:w=\"" + num + "\" w:h=\"" + num2 + "\"/>") + ("<w:pgMar w:top=\"" + obj.top + "\" w:right=\"" + obj.side + "\" w:bottom=\"" + obj.bottom + "\" w:left=\"" + obj.side + "\" w:header=\"" + obj.header + "\" w:footer=\"" + obj.footer + "\" w:gutter=\"0\"/>") + (arg404 ? "" : "<w:pgBorders w:offsetFrom=\"page\">" + fn134("top") + fn134("left") + fn134("bottom") + fn134("right") + "</w:pgBorders><w:pgNumType w:start=\"1\"/>") + ("<w:cols w:space=\"708\"/>" + (arg403.W.rtl ? "<w:bidi/>" : "") + "<w:docGrid w:linePitch=\"360\"/></w:sectPr>");
  }
  function fn81(arg406, arg407) {
    const v464 = arg406[0].res.c;
    const v465 = v464.W;
    const fn135 = arg408 => "<w:p><w:pPr>" + (v465.rtl ? "<w:bidi/>" : "") + "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + num6 + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/><w:szCs w:val=\"2\"/></w:rPr>" + arg408 + "</w:pPr></w:p>";
    let str29 = "";
    let flag3 = false;
    arg406.forEach((arg409, arg410) => {
      str29 += fn79(arg409.res.c, arg409.res);
      const v466 = arg410 === arg406.length - 1;
      const v467 = arg407 && arg409.res.pages.length % 2 === 1;
      if (!v466) {
        str29 += fn135(fn80(v464, false));
        if (v467) {
          str29 += fn135(fn80(v464, true));
        }
      } else if (v467) {
        str29 += fn135(fn80(v464, false));
        flag3 = true;
      }
    });
    return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:document " + str11 + "><w:body>" + str29 + v465.tiny() + fn80(v464, flag3) + "</w:body></w:document>";
  }
  const v13 = /(ما سبق|ما ذكر|كل ما|جميع|لا شيء|لا شىء|كلاهما|كل مما|all of|none of|both|neither|^[أبجد]\s*و\s*[أبجد]$|^[a-d]\s*(and|&)\s*[a-d]$)/i;
  const list6 = ["mcq", "tf", "fill", "correct", "term", "define"];
  function fn82(arg411, arg412) {
    if (arg412 !== "B") {
      return arg411;
    }
    const v468 = arg411.questions.map((arg413, arg414) => {
      const v469 = String(arg413.seed || arg413.id || arg414) + "|B";
      const obj21 = {
        ...arg413,
        seed: v469
      };
      const fn136 = (arg415, arg416) => fn61(arg415.length, arg416).map(arg417 => arg415[arg417]);
      if (list6.includes(arg413.type) && (arg413.items || []).length > 1) {
        obj21.items = fn136(arg413.items, v469 + "|items");
      }
      if (arg413.type === "match" && (arg413.pairs || []).length > 1) {
        obj21.pairs = fn136(arg413.pairs, v469 + "|pairs");
      }
      if (arg413.type === "mcq") {
        obj21.items = obj21.items.map((arg418, arg419) => {
          const v470 = (arg418.choices || []).slice(0, arg413.choiceCount || 4);
          const v471 = v470.map((arg420, arg421) => arg421).filter(arg422 => !v13.test(String(v470[arg422]).trim()));
          const v472 = fn61(v471.length, v469 + "|c" + arg419);
          const v473 = v470.slice();
          v471.forEach((arg423, arg424) => {
            v473[arg423] = v470[v471[v472[arg424]]];
          });
          return {
            ...arg418,
            choices: v473
          };
        });
      }
      return obj21;
    });
    return {
      ...arg411,
      questions: v468
    };
  }
  function fn83(arg425) {
    const v474 = arg425.W.font;
    const v475 = arg425.W.rtl;
    return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:styles xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\">" + ("<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii=\"" + v474 + "\" w:hAnsi=\"" + v474 + "\" w:eastAsia=\"" + v474 + "\" w:cs=\"" + v474 + "\"/><w:sz w:val=\"32\"/><w:szCs w:val=\"32\"/>") + "<w:lang w:val=\"en-US\" w:eastAsia=\"en-US\" w:bidi=\"ar-QA\"/></w:rPr></w:rPrDefault>" + ("<w:pPrDefault><w:pPr>" + (v475 ? "<w:bidi/>" : "") + "<w:spacing w:after=\"0\" w:line=\"240\" w:lineRule=\"auto\"/></w:pPr></w:pPrDefault></w:docDefaults>") + "<w:style w:type=\"paragraph\" w:default=\"1\" w:styleId=\"Normal\"><w:name w:val=\"Normal\"/><w:qFormat/></w:style><w:style w:type=\"table\" w:default=\"1\" w:styleId=\"TableNormal\"><w:name w:val=\"Normal Table\"/><w:tblPr><w:tblInd w:w=\"0\" w:type=\"dxa\"/><w:tblCellMar><w:top w:w=\"0\" w:type=\"dxa\"/><w:left w:w=\"108\" w:type=\"dxa\"/><w:bottom w:w=\"0\" w:type=\"dxa\"/><w:right w:w=\"108\" w:type=\"dxa\"/></w:tblCellMar></w:tblPr></w:style></w:styles>";
  }
  function fn84() {
    if (typeof window !== "undefined" && window.ExamFonts) {
      return window.ExamFonts;
    } else {
      return typeof globalThis !== "undefined" && globalThis.ExamFonts || null;
    }
  }
  function fn85(arg426) {
    if (typeof atob === "function") {
      const v476 = atob(arg426);
      const uint8Array = new Uint8Array(v476.length);
      for (let num59 = 0; num59 < v476.length; num59++) {
        uint8Array[num59] = v476.charCodeAt(num59);
      }
      return uint8Array;
    }
    return new Uint8Array(Buffer.from(arg426, "base64"));
  }
  function fn86(arg427, arg428) {
    const v477 = fn84();
    if (!v477 || !arg428 || !arg428.size) {
      return false;
    }
    const v478 = [...arg428].map(arg429 => v477[arg429]).filter(arg430 => arg430 && arg430.b64);
    if (!v478.length) {
      return false;
    }
    const fn137 = arg431 => Array.from({
      length: arg431
    }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join("");
    let str30 = "";
    let str31 = "";
    v478.forEach((arg432, arg433) => {
      const v479 = fn137(8) + "-" + fn137(4) + "-" + fn137(4) + "-" + fn137(4) + "-" + fn137(12);
      const v480 = v479.replace(/-/g, "");
      const list62 = [];
      for (let num60 = 15; num60 >= 0; num60--) {
        list62.push(parseInt(v480.substr(num60 * 2, 2), 16));
      }
      const v481 = fn85(arg432.b64);
      for (let num61 = 0; num61 < 32; num61++) {
        v481[num61] ^= list62[num61 % 16];
      }
      arg427.file("word/fonts/font" + (arg433 + 1) + ".odttf", v481);
      str31 += "<Relationship Id=\"rIdEmb" + (arg433 + 1) + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/font\" Target=\"fonts/font" + (arg433 + 1) + ".odttf\"/>";
      str30 += "<w:font w:name=\"" + fn16(arg432.name) + "\"><w:charset w:val=\"B2\"/><w:family w:val=\"auto\"/><w:pitch w:val=\"variable\"/><w:embedRegular r:id=\"rIdEmb" + (arg433 + 1) + "\" w:fontKey=\"{" + v479 + "}\"/></w:font>";
    });
    arg427.file("word/fontTable.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:fonts xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\">" + str30 + "</w:fonts>");
    arg427.file("word/_rels/fontTable.xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">" + str31 + "</Relationships>");
    return true;
  }
  const str12 = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:settings xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\"><w:zoom w:percent=\"100\"/><w:defaultTabStop w:val=\"720\"/><w:characterSpacingControl w:val=\"doNotCompress\"/><w:compat><w:compatSetting w:name=\"compatibilityMode\" w:uri=\"http://schemas.microsoft.com/office/word\" w:val=\"15\"/></w:compat><w:themeFontLang w:val=\"en-US\" w:bidi=\"ar-QA\"/></w:settings>";
  function fn87(arg434) {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(arg434).toString("base64");
    }
    let str32 = "";
    const uint8Array2 = new Uint8Array(arg434);
    for (let num62 = 0; num62 < uint8Array2.length; num62 += 32768) {
      str32 += String.fromCharCode.apply(null, uint8Array2.subarray(num62, num62 + 32768));
    }
    return btoa(str32);
  }
  function fn88(arg435) {
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(arg435, "base64"));
    }
    const v482 = atob(arg435);
    const uint8Array3 = new Uint8Array(v482.length);
    for (let num63 = 0; num63 < v482.length; num63++) {
      uint8Array3[num63] = v482.charCodeAt(num63);
    }
    return uint8Array3;
  }
  function fn89(arg436) {
    return JSON.stringify(arg436, (arg437, arg438) => arg438 instanceof Uint8Array || typeof ArrayBuffer !== "undefined" && arg438 instanceof ArrayBuffer ? {
      $b64: fn87(arg438)
    } : arg438);
  }
  function fn90(arg439) {
    return JSON.parse(arg439, (arg440, arg441) => arg441 && arg441.$b64 ? fn88(arg441.$b64) : arg441);
  }
  async function fn91(arg442, arg443, arg444 = {}) {
    const v483 = arg444.JSZip || typeof window !== "undefined" && window.JSZip;
    const v484 = fn20();
    const v485 = arg444.copies && arg444.copies.length ? arg444.copies : [{}];
    const v486 = v485.map(arg445 => {
      const obj22 = {
        ...fn82(arg442, arg445.model),
        model: arg445.model || undefined,
        student: arg445.student || undefined
      };
      return {
        res: fn74(obj22, arg443, {
          ...arg444,
          reg: v484
        })
      };
    });
    const v487 = v486[0].res;
    const v488 = v487.c;
    for (const v497 of v486) {
      const v498 = v497.res.warnings.filter(arg446 => arg446.code === "overflow" || arg446.code === "toolong");
      if (v498.length) {
        const error = new Error(v498.map(arg447 => arg447.msg).join(" "));
        error.code = "invalid-sheet";
        error.warnings = v498;
        throw error;
      }
    }
    const v489 = !!arg444.duplex;
    const v490 = fn81(v486, v489);
    const v491 = fn77(v488, arg442);
    const v4832 = new v483();
    v4832.file("[Content_Types].xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Default Extension=\"png\" ContentType=\"image/png\"/><Default Extension=\"odttf\" ContentType=\"application/vnd.openxmlformats-officedocument.obfuscatedFont\"/>" + (v484.fonts.size && fn84() ? "<Override PartName=\"/word/fontTable.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml\"/>" : "") + "<Override PartName=\"/word/document.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml\"/><Override PartName=\"/word/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml\"/><Override PartName=\"/word/settings.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml\"/><Override PartName=\"/word/footer1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml\"/><Override PartName=\"/word/footer2.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml\"/><Override PartName=\"/customXml/itemProps1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.customXmlProperties+xml\"/><Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/><Override PartName=\"/docProps/app.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\"/></Types>");
    v4832.file("_rels/.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"word/document.xml\"/><Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\"/><Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\" Target=\"docProps/app.xml\"/></Relationships>");
    const v492 = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    const v493 = (arg442.lesson || "") + " - " + fn4(v488.T, arg442.kind);
    v4832.file("docProps/core.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" + ("<dc:title>" + fn16(v493) + "</dc:title><dc:creator>" + fn16(arg442.teacher && arg442.teacher.name || "") + "</dc:creator>") + ("<dcterms:created xsi:type=\"dcterms:W3CDTF\">" + v492 + "</dcterms:created><dcterms:modified xsi:type=\"dcterms:W3CDTF\">" + v492 + "</dcterms:modified></cp:coreProperties>"));
    v4832.file("docProps/app.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\"><Application>معد أوراق العمل</Application></Properties>");
    v4832.file("word/document.xml", v490);
    v4832.file("word/styles.xml", fn83(v488));
    v4832.file("word/settings.xml", v484.fonts.size && fn84() ? str12.replace("<w:defaultTabStop", "<w:embedTrueTypeFonts/><w:defaultTabStop") : str12);
    v4832.file("word/footer1.xml", v491);
    v4832.file("word/footer2.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<w:ftr " + str11 + ">" + v488.W.tiny() + "</w:ftr>");
    const list63 = ["<Relationship Id=\"rIdStyles\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/>", "<Relationship Id=\"rIdSettings\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings\" Target=\"settings.xml\"/>", "<Relationship Id=\"rIdFooter1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer\" Target=\"footer1.xml\"/>", "<Relationship Id=\"rIdFooter2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer\" Target=\"footer2.xml\"/>", "<Relationship Id=\"rIdData\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml\" Target=\"../customXml/item1.xml\"/>"];
    for (const v499 of v488.W.media) {
      list63.push("<Relationship Id=\"" + v499.id + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/image\" Target=\"" + v499.file + "\"/>");
      v4832.file("word/" + v499.file, v499.bytes);
    }
    const v494 = fn86(v4832, v484.fonts);
    if (v494) {
      list63.push("<Relationship Id=\"rIdFontTable\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable\" Target=\"fontTable.xml\"/>");
    }
    v4832.file("word/_rels/document.xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">" + list63.join("") + "</Relationships>");
    v4832.file("customXml/item1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<sheet xmlns=\"" + str3 + "\" version=\"1\">" + fn16(arg444.data ? JSON.stringify(arg444.data) : fn89(arg442)) + "</sheet>");
    v4832.file("customXml/itemProps1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\r\n<ds:datastoreItem ds:itemID=\"{6B1F2C1E-7A51-4E6C-9C2B-0A1B2C3D4E5F}\" xmlns:ds=\"http://schemas.openxmlformats.org/officeDocument/2006/customXml\"><ds:schemaRefs><ds:schemaRef ds:uri=\"" + str3 + "\"/></ds:schemaRefs></ds:datastoreItem>");
    v4832.file("customXml/_rels/item1.xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps\" Target=\"itemProps1.xml\"/></Relationships>");
    const result = await v4832.generateAsync({
      type: "uint8array",
      compression: "DEFLATE"
    });
    const v495 = v489 ? v486.filter(arg448 => arg448.res.pages.length % 2 === 1).length : 0;
    const v496 = v486.reduce((arg449, arg450) => arg449 + arg450.res.pages.length, 0) + v495;
    return {
      bytes: result,
      totalPages: v496,
      copies: v486.length,
      plan: {
        sz: v487.sz,
        pages: v487.pages.map(arg451 => ({
          questions: arg451.blocks.filter(arg452 => arg452.kind === "q").map(arg453 => arg453.qi),
          fill: Math.round((1 - arg451.free / v3) * 100)
        })),
        warnings: v487.warnings
      }
    };
  }
  async function fn92(arg454, arg455 = {}) {
    const v500 = arg455.JSZip || typeof window !== "undefined" && window.JSZip;
    const result2 = await v500.loadAsync(arg454);
    for (const v501 of Object.keys(result2.files).filter(arg456 => /^customXml\/item\d+\.xml$/.test(arg456))) {
      const result3 = await result2.file(v501).async("string");
      if (result3.indexOf(str3) < 0) {
        continue;
      }
      const v502 = result3.match(/<sheet[^>]*>([\s\S]*)<\/sheet>/);
      if (!v502) {
        continue;
      }
      const v503 = v502[1].replace(/&quot;/g, "\"").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
      return fn90(v503);
    }
    return null;
  }
  return {
    HON: str9,
    UTHMANI_RE: v9,
    isQuran: fn21,
    QURAN_SPLIT: v10,
    GAPS: obj2,
    singleItem: fn38,
    SPACINGS: list5,
    mathOnly: fn18,
    scriptPieces: fn17,
    halfStr: fn6,
    MATCH_LETTERS: obj6,
    branchMarks: fn8,
    ordOf: fn,
    mathJoin: fn23,
    variantSheet: fn82,
    mathParse: fn24,
    mathHtml: fn27,
    mathPlain: fn28,
    mathTall: fn29,
    marksShown: fn3,
    kindTitle: fn4,
    sizesFor: fn5,
    treeOf: fn67,
    leaves: fn68,
    depthOf: fn69,
    buildDocx: fn91,
    readDocx: fn92,
    plan: fn74,
    marksLabel: fn9,
    itemMarkLabel: fn7,
    blanks: fn48,
    segments: fn19,
    matchOrder: fn62,
    shuffledOrder: fn61,
    branches: fn34,
    adaptImperative: fn14,
    texts: fn2,
    lineH: fn15,
    estWidthTw: fn10,
    pagesAr: fn75,
    ORD: list3,
    ORD_EN: v4,
    LABELS: obj3,
    SIZES: list2,
    BODY_H: v3,
    SAFETY: num4,
    serializeSheet: fn89,
    parseSheet: fn90,
    CONTENT_W: v2,
    BODY_H: v3
  };
});