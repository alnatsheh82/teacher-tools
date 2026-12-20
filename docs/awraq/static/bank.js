/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const fn = arg => document.getElementById(arg);
  const str = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const list = ["mcq", "tf", "fill", "term", "correct", "match", "order", "classify"];
  const list2 = ["open", "reason", "define", "compare", "free", "calc", "passage", "image", "diagram"];
  const obj = {
    mcq: "stem",
    tf: "text",
    fill: "text",
    term: "text",
    correct: "text",
    open: "stem",
    reason: "stem",
    define: "term",
    compare: "stem",
    free: "stem",
    calc: "stem"
  };
  const list3 = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  const fn2 = arg2 => JSON.parse(JSON.stringify(arg2));
  const fn3 = arg3 => String(arg3 == null ? "" : arg3).replace(/[&<>"]/g, arg4 => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;"
  })[arg4]);
  const fn4 = arg5 => String(arg5 || "").replace(/[ً-ْـ​-‏‪-‮]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
  const fn5 = () => {
    try {
      saveNow();
    } catch (v11) {
      console.warn(v11);
    }
  };
  const fn6 = () => "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const list4 = ["", "القرآن الكريم", "الحديث الشريف", "العقيدة الإسلامية", "الفقه الإسلامي", "السيرة والبحوث الإسلامية", "الآداب والأخلاق الإسلامية"];
  const obj2 = {
    العاشر: [[1, 1, 1, "سورة النور (1–29)"], [1, 1, 1, "سورة الجمعة (1–5)"], [1, 1, 1, "من سنن الله في الكون (الإسراء 9–17)"], [1, 1, 2, "التكافل الاجتماعي"], [1, 1, 3, "الإيمان حقيقته وشعبه"], [1, 1, 4, "أحكام الزواج"], [1, 1, 5, "أم المؤمنين عائشة"], [1, 1, 6, "تعظيم حرمات الله تعالى"], [1, 2, 1, "سورة النور (30–64)"], [1, 2, 1, "سورة الجمعة (6–11)"], [1, 2, 1, "توحيد الله وبر الوالدين (الإسراء 23–30)"], [1, 2, 2, "رقي الإسلام في التعامل مع الخادم والأجير"], [1, 2, 3, "الكفر (معناه وأنواعه وصوره)"], [1, 2, 4, "المحرمات من النساء في الزواج"], [1, 2, 5, "الحوار في السيرة النبوية"], [2, 1, 1, "سورة الفرقان (1–34)"], [2, 1, 1, "سورة المنافقون (1–6)"], [2, 1, 1, "من دعائم المجتمع المسلم (الإسراء 31–38)"], [2, 1, 2, "التقوى وحسن الخلق"], [2, 1, 3, "حقيقة المنافقين وخطرهم"], [2, 1, 4, "أحكام الطلاق والخلع"], [2, 1, 5, "مكانة المرأة في الإسلام"], [2, 1, 6, "التوبة"], [2, 2, 1, "سورة الفرقان (35–77)"], [2, 2, 1, "سورة المنافقون (7–11)"], [2, 2, 1, "من نعم الله تعالى على الإنسان (الإسراء 70–79)"], [2, 2, 2, "وسائل القرب من الله تعالى"], [2, 2, 3, "أحوال الناس يوم القيامة وحقيقة الشفاعة"], [2, 2, 4, "أحكام العدة"], [2, 2, 6, "المخدرات وخطرها على المجتمع"]].map(([arg6, arg7, arg8, arg9], arg10) => ({
      sem: arg6,
      bab: arg7,
      dom: arg8,
      lesson: arg9,
      i: arg10
    }))
  };
  const obj3 = {
    1: "الفصل الأول",
    2: "الفصل الثاني"
  };
  const obj4 = {
    1: "الباب الأول",
    2: "الباب الثاني"
  };
  function fn7() {
    if (!Array.isArray(profile.lessons)) {
      profile.lessons = [];
    }
    return profile.lessons;
  }
  function fn8(arg11) {
    const map2 = new Map();
    const fn65 = (arg12, arg13, arg14, arg15, arg16) => {
      const v12 = fn4(arg15);
      if (!v12 || map2.has(v12)) {
        return;
      }
      map2.set(v12, {
        sem: +arg12 || 0,
        bab: +arg13 || 0,
        dom: +arg14 || 0,
        lesson: arg15,
        i: arg16 == null ? 999 : arg16
      });
    };
    (obj2[arg11] || []).forEach(arg17 => fn65(arg17.sem, arg17.bab, arg17.dom, arg17.lesson, arg17.i));
    fn7().filter(arg18 => arg18.grade === arg11).forEach(arg19 => fn65(arg19.sem, arg19.bab, arg19.dom, arg19.lesson));
    fn12().filter(arg20 => arg20.grade === arg11).forEach(arg21 => fn65(arg21.sem, arg21.bab, arg21.dom, arg21.lesson));
    return [...map2.values()].sort((arg22, arg23) => (arg22.sem || 9) - (arg23.sem || 9) || (arg22.bab || 9) - (arg23.bab || 9) || (arg22.dom || 9) - (arg23.dom || 9) || arg22.i - arg23.i || arg22.lesson.localeCompare(arg23.lesson, "ar"));
  }
  function fn9(arg24, arg25) {
    const v13 = fn4(arg25);
    const v14 = (obj2[arg24] || []).find(arg26 => fn4(arg26.lesson) === v13) || fn7().find(arg27 => arg27.grade === arg24 && fn4(arg27.lesson) === v13);
    if (v14) {
      return {
        sem: +v14.sem || 0,
        bab: +v14.bab || 0,
        dom: +v14.dom || 0
      };
    } else {
      return null;
    }
  }
  function fn10(arg28, arg29, arg30, arg31, arg32) {
    if (!arg28 || !arg31 || !arg29) {
      return;
    }
    const v15 = fn4(arg31);
    if ((obj2[arg28] || []).some(arg33 => fn4(arg33.lesson) === v15)) {
      return;
    }
    const v16 = fn7().find(arg34 => arg34.grade === arg28 && fn4(arg34.lesson) === v15);
    if (v16) {
      v16.sem = +arg29;
      if (arg30) {
        v16.bab = +arg30;
      }
      if (arg32) {
        v16.dom = +arg32;
      }
    } else {
      fn7().push({
        grade: arg28,
        sem: +arg29,
        bab: +arg30 || 0,
        dom: +arg32 || 0,
        lesson: String(arg31).trim()
      });
    }
  }
  function fn11(arg35, arg36, arg37) {
    const v17 = fn4(arg36);
    for (const v19 of fn12()) {
      if (v19.grade === arg35 && fn4(v19.lesson) === v17) {
        Object.assign(v19, arg37);
      }
    }
    const v18 = fn7().find(arg38 => arg38.grade === arg35 && fn4(arg38.lesson) === v17);
    if (v18) {
      Object.assign(v18, arg37);
    } else if (!(obj2[arg35] || []).some(arg39 => fn4(arg39.lesson) === v17)) {
      const v20 = fn12().find(arg40 => arg40.grade === arg35 && fn4(arg40.lesson) === v17);
      if (v20 && v20.sem) {
        fn10(arg35, v20.sem, v20.bab, v20.lesson, v20.dom);
      }
    }
    fn5();
  }
  let flag = false;
  function fn12() {
    if (!Array.isArray(profile.sheetBank)) {
      profile.sheetBank = [];
    }
    if (!flag) {
      flag = true;
      for (const v21 of profile.sheetBank) {
        if (!v21.sem || !v21.dom) {
          const v22 = fn9(v21.grade, v21.lesson);
          if (v22) {
            v21.sem = v21.sem || v22.sem;
            v21.bab = v21.bab || v22.bab;
            v21.dom = v21.dom || v22.dom;
          }
        }
      }
      if (!profile.sheetBankFix196) {
        profile.sheetBankFix196 = true;
        for (const v23 of profile.sheetBank) {
          if (v23.sheet) {
            fn27(v23.sheet.questions, arg41 => fn26(fn25(arg41)));
          }
        }
        setTimeout(() => {
          try {
            saveNow();
          } catch (v24) {}
        }, 0);
      }
    }
    return profile.sheetBank;
  }
  const fn13 = arg42 => {
    const v25 = list3.indexOf(arg42);
    if (v25 < 0) {
      return 99;
    } else {
      return v25;
    }
  };
  function fn14(arg43, arg44, arg45) {
    const map3 = new Map();
    for (const v27 of fn12().filter(arg46 => arg46.grade === arg43 && (!arg44 || +arg46.sem === +arg44) && (!arg45 || +arg46.bab === +arg45))) {
      const v28 = fn4(v27.lesson);
      if (!map3.has(v28)) {
        map3.set(v28, {
          lesson: v27.lesson,
          sem: v27.sem || 0,
          bab: v27.bab || 0,
          dom: v27.dom || 0,
          items: []
        });
      }
      map3.get(v28).items.push(v27);
    }
    for (const v29 of map3.values()) {
      v29.items.sort((arg47, arg48) => arg47.ver - arg48.ver);
    }
    const v26 = fn8(arg43).map(arg49 => fn4(arg49.lesson));
    return [...map3.values()].sort((arg50, arg51) => (arg50.sem || 9) - (arg51.sem || 9) || (arg50.bab || 9) - (arg51.bab || 9) || (arg50.dom || 9) - (arg51.dom || 9) || v26.indexOf(fn4(arg50.lesson)) - v26.indexOf(fn4(arg51.lesson)));
  }
  const fn15 = arg52 => arg52.lesson + (arg52.ver > 1 ? " " + arg52.ver : "");
  const fn16 = arg53 => (arg53.sem ? obj3[arg53.sem] : "فصل غير محدد") + " – " + (arg53.bab ? obj4[arg53.bab] : "باب غير محدد");
  function fn17(arg54) {
    return JSON.stringify((arg54 || []).map(arg55 => {
      const v30 = fn2(arg55);
      delete v30.id;
      return v30;
    }));
  }
  function fn18(arg56, arg57, arg58, arg59, arg60, arg61, arg62) {
    arg57 = String(arg57 || "").trim();
    arg58 = String(arg58 || "").trim();
    if (!arg57 || !arg58 || !arg56 || !(arg56.questions || []).length) {
      return null;
    }
    const v31 = fn12().filter(arg63 => arg63.grade === arg57 && fn4(arg63.lesson) === fn4(arg58));
    const v32 = fn17(arg56.questions);
    if (v31.some(arg64 => fn17(arg64.sheet.questions) === v32)) {
      return null;
    }
    const v33 = fn9(arg57, arg58);
    arg60 = +(arg60 || arg56.sem || v33 && v33.sem || v31[0] && v31[0].sem) || 0;
    arg61 = +(arg61 || arg56.bab || v33 && v33.bab || v31[0] && v31[0].bab) || 0;
    arg62 = +(arg62 || arg56.dom || v33 && v33.dom || v31[0] && v31[0].dom) || 0;
    if (arg60) {
      fn10(arg57, arg60, arg61, arg58, arg62);
    }
    const v34 = fn2(arg56);
    delete v34.unitTest;
    const obj6 = {
      id: fn6(),
      grade: arg57,
      sem: arg60,
      bab: arg61,
      dom: arg62,
      lesson: v31.length ? v31[0].lesson : arg58,
      ver: v31.reduce((arg65, arg66) => Math.max(arg65, arg66.ver), 0) + 1,
      at: Date.now(),
      source: arg59 || "export",
      sheet: v34
    };
    for (const v35 of v31) {
      if (!v35.sem && arg60) {
        v35.sem = arg60;
      }
      if (!v35.bab && arg61) {
        v35.bab = arg61;
      }
      if (!v35.dom && arg62) {
        v35.dom = arg62;
      }
    }
    fn12().push(obj6);
    fn5();
    return obj6;
  }
  function fn19(arg67) {
    let num = 0;
    let num2 = 0;
    for (const v36 of arg67.questions || []) {
      const v37 = Array.isArray(v36.items) && obj[v36.type] ? v36.items.length : 1;
      if (list.includes(v36.type)) {
        num += v37;
      } else {
        num2 += v37;
      }
    }
    return {
      o: num,
      e: num2
    };
  }
  function fn20() {
    const exportWord2 = window.exportWord;
    window.exportWord = async function () {
      const v38 = fn2(sheet);
      const v39 = window.AwraqInterview && AwraqInterview.isOn() || fn51();
      const result = await exportWord2.apply(this, arguments);
      try {
        if (!v39 && /^تم/.test(fn("status").textContent || "")) {
          const v40 = fn18(v38, v38.grade, v38.lesson, "export");
          if (v40) {
            toast("حُفظت الورقة في «بنك الأوراق»: " + v40.grade + " ← " + fn15(v40));
            try {
              fn47();
            } catch (v41) {}
          }
        }
      } catch (v42) {
        console.warn("bank auto-save", v42);
      }
      return result;
    };
  }
  const fn21 = (arg68, arg69) => [...arg68.childNodes].filter(arg70 => arg70.nodeType === 1 && arg70.localName === arg69 && arg70.namespaceURI === str);
  const fn22 = arg71 => {
    for (let v43 = arg71.parentNode; v43; v43 = v43.parentNode) {
      if (v43.localName === "txbxContent" || v43.localName === "Fallback") {
        return true;
      }
    }
    return false;
  };
  const obj5 = {
    F072: " ﷺ ",
    F052: " ﷺ ",
    F074: " رضي الله عنه ",
    F049: " تعالى "
  };
  const fn23 = arg72 => {
    const v44 = arg72.getAttributeNS(str, "font") || "";
    const v45 = (arg72.getAttributeNS(str, "char") || "").toUpperCase();
    if (/Arabesque/i.test(v44) && obj5[v45]) {
      return obj5[v45];
    } else {
      return "";
    }
  };
  const fn24 = arg73 => [...arg73.getElementsByTagNameNS(str, "*")].filter(arg74 => (arg74.localName === "t" || arg74.localName === "sym") && !fn22(arg74)).map(arg75 => arg75.localName === "sym" ? fn23(arg75) : arg75.textContent).join("").replace(/[​-‍⁠﻿]/g, "").replace(/\s+/g, " ").trim();
  const fn25 = arg76 => typeof arg76 === "string" ? arg76.replace(/[ \t\u00a0]+([.،؛؟!:])/g, "$1").replace(/[ \t]{2,}/g, " ") : arg76;
  const fn26 = arg77 => typeof arg77 === "string" ? arg77.replace(/((?:^|[\s«"(])(?:رسول الله|للنبي|بالنبي|النبي|الرسول|للرسول))(?!\s*ﷺ)(?!\s*صلى)(?=\s*(?:[:.،؛«"(]|$))/gm, "$1 ﷺ").replace(/ﷺ\s+([.،؛:])/g, "ﷺ$1") : arg77;
  function fn27(arg78, arg79) {
    for (const v46 of arg78 || []) {
      for (const v47 of v46.items || []) {
        for (const v48 of Object.keys(v47)) {
          if (typeof v47[v48] === "string") {
            v47[v48] = arg79(v47[v48]);
          } else if (Array.isArray(v47[v48])) {
            v47[v48] = v47[v48].map(arg79);
          }
        }
      }
    }
  }
  const fn28 = arg80 => {
    const v49 = arg80.replace(/\s/g, "");
    return v49.length >= 8 && (v49.match(/[.…·_ـ]/g) || []).length / v49.length > 0.7;
  };
  const fn29 = arg81 => arg81.replace(/^\s*[\(\[]?\s*[0-9٠-٩]+\s*[\.\-\)\]]\s*/, "").trim();
  const v2 = /^[\(\[]?\s*[أابجدهـو]\s*[\)\]\.\-]?$/;
  const v3 = /^[\(\[]?\s*[0-9٠-٩]{1,2}\s*[\.\-\)\]]?$/;
  const v4 = /^(قال|قول|قوله|يقول|عن\s+\S+)/;
  async function fn30(arg82) {
    const result2 = await JSZip.loadAsync(await arg82.arrayBuffer());
    const v50 = result2.file("word/document.xml");
    if (!v50) {
      throw new Error("الملف «" + arg82.name + "» ليس ملف Word صالحًا.");
    }
    const v51 = new DOMParser().parseFromString(await v50.async("string"), "application/xml");
    const v52 = v51.getElementsByTagNameNS(str, "body")[0];
    const list6 = [];
    let v53 = null;
    let str4 = "";
    let v54 = null;
    let str5 = "";
    let str6 = "";
    const fn66 = (arg83, arg84) => {
      v53 = {
        type: arg83,
        title: arg84 || "",
        items: []
      };
      list6.push(v53);
      v54 = null;
    };
    const fn67 = arg85 => v2.test(arg85) || v3.test(arg85);
    for (const v55 of [...v52.childNodes].filter(arg86 => arg86.nodeType === 1)) {
      if (v55.localName === "tbl") {
        const v60 = fn21(v55, "tr").map(arg87 => fn21(arg87, "tc").map(fn24));
        const v61 = v60.flat().join(" ");
        if (/الطالب|التاريخ|المادة/.test(v61) && v60.length <= 3 && !list6.length) {
          const v64 = /(?:موضوع\s+الدرس|الدرس)\s*[:：]\s*([^|]+)/.exec(v60.flat().find(arg88 => /الدرس\s*[:：]/.test(arg88)) || "");
          if (v64) {
            str5 = v64[1].trim();
          } else {
            const v66 = v60.flat().find(arg89 => /^ورقة\s+/.test(arg89));
            if (v66) {
              str5 = v66.replace(/^ورقة\s+(عمل\s+)?/, "").trim();
            }
          }
          const v65 = list3.slice().reverse().find(arg90 => new RegExp("الصف\\s+" + arg90).test(v61));
          if (v65) {
            str6 = v65;
          }
          continue;
        }
        const fn68 = arg91 => arg91.filter(arg92 => arg92 && !fn67(arg92) && !fn28(arg92));
        const v62 = v60.slice(1).map(fn68);
        const v63 = fn68(v60[0] || []);
        if (v60.length >= 3 && v60.length <= 7 && v63.length === 1 && v62.length >= 2 && v62.every(arg93 => arg93.length === 1) && Math.max(...v60.map(arg94 => arg94.length)) <= 3) {
          if (!v53 || v53.type !== "mcq") {
            fn66("mcq", "");
          }
          v53.items.push({
            stem: (str4 ? str4 + "\n" : "") + fn29(v63[0]),
            choices: v62.map(arg95 => arg95[0])
          });
          str4 = "";
          v54 = null;
          continue;
        }
        if (v54) {
          const list9 = [...new Set(v60.flat().filter(arg96 => arg96 && !fn28(arg96)))];
          if (list9.length) {
            v54.stem += " (" + list9.join("، ") + ")";
          }
          v54.lines = Math.max(v54.lines, Math.min(8, v60.length * 2));
          v54._dots = true;
          continue;
        }
        for (const v67 of v60) {
          for (const v68 of v67) {
            if (v68 && !fn28(v68) && !fn67(v68)) {
              if (!v53 || list.includes(v53.type)) {
                fn66("open", "");
              }
              v54 = {
                stem: fn29(v68),
                lines: 1
              };
              v53.items.push(v54);
            }
          }
        }
        continue;
      }
      if (v55.localName !== "p") {
        continue;
      }
      const v56 = fn24(v55);
      if (!v56) {
        continue;
      }
      const v57 = /^السؤال\s+(ال\S+|[0-9٠-٩]+)\s*[:：]?\s*(.*)$/.exec(v56.trim());
      if (v57) {
        const v69 = v57[2].replace(/^[:：\s]+/, "").replace(/[:：\s]+$/, "").trim();
        if (str4 && v54) {
          v54.stem += "\n" + str4;
          str4 = "";
        }
        if (/اختر|الإجابة الصحيحة|ضع دائرة/.test(v69)) {
          fn66("mcq", v69);
        } else if (v69) {
          fn66("open", v69);
        } else if (!v53 || v53.type !== "mcq" || !v53.items.length) {
          v53 = null;
        }
        str4 = "";
        v54 = null;
        continue;
      }
      const v58 = v56.replace(/[.…·_ـ]{3,}/g, " ").replace(/\s+/g, " ").trim();
      const v59 = v58.length !== v56.replace(/\s+/g, " ").trim().length;
      if (v58.replace(/^[أ-ي]\s*[-–)]\s*/, "").replace(/[\s:：\-–]/g, "").length <= 1) {
        if (v54) {
          v54.lines = v54._dots ? v54.lines + 1 : 1;
          v54._dots = true;
        }
        continue;
      }
      if (v4.test(v56.trim()) && !/[؟?]\s*$/.test(v56) && !v59) {
        if (v54 && /[:：]\s*$/.test(v54.stem) && !v54._dots) {
          v54.stem += "\n" + v56.trim();
        } else {
          str4 = (str4 ? str4 + "\n" : "") + v56.trim();
        }
        continue;
      }
      if (!v53 || list.includes(v53.type)) {
        fn66("open", "");
      }
      v54 = {
        stem: (str4 ? str4 + "\n" : "") + fn29(v58),
        lines: 1,
        _dots: v59
      };
      str4 = "";
      v53.items.push(v54);
    }
    if (str4 && v54) {
      v54.stem += "\n" + str4;
    }
    const list7 = [];
    for (const v70 of list6) {
      const v71 = list7[list7.length - 1];
      if (v71 && v71.type === v70.type && (!v70.title || !v71.title || v71.title === v70.title)) {
        v71.items.push(...v70.items);
        if (!v71.title) {
          v71.title = v70.title;
        }
      } else {
        list7.push(v70);
      }
    }
    const list8 = [];
    for (const v72 of list7) {
      if (!v72.items.length) {
        continue;
      }
      v72.items.forEach(arg97 => {
        delete arg97._dots;
        if (arg97.choices) {
          arg97.choices = arg97.choices.slice(0, 4);
          while (arg97.choices.length < 4) {
            arg97.choices.push("");
          }
        }
      });
      fn27([v72], fn25);
      const obj7 = {
        id: "q" + fn6(),
        type: v72.type,
        title: v72.title,
        keepText: false,
        itemMarks: true,
        marks: v72.items.length,
        items: v72.items
      };
      if (v72.type === "mcq") {
        obj7.choiceCount = Math.max(2, Math.min(4, Math.max(...v72.items.map(arg98 => arg98.choices.filter(Boolean).length))));
      }
      list8.push(obj7);
    }
    if (!list8.length) {
      throw new Error("لم أجد أسئلة في «" + arg82.name + "».");
    }
    list8.lesson = str5;
    list8.grade = str6;
    return list8;
  }
  const v5 = /لا تتسع/;
  function fn31(arg99) {
    const v73 = fn2(sheet);
    let v74 = Math.max(1, +arg99.pages || 1);
    try {
      for (const v75 of Object.keys(sheet)) {
        delete sheet[v75];
      }
      Object.assign(sheet, blankSheet(), fn2(arg99));
      for (let v76 = v74; v76 <= 8; v76++) {
        sheet.pages = v76;
        v74 = v76;
        updatePlan();
        if (!(validate() || []).some(arg100 => v5.test(arg100))) {
          break;
        }
      }
    } catch (v77) {
      console.warn(v77);
    } finally {
      for (const v78 of Object.keys(sheet)) {
        delete sheet[v78];
      }
      Object.assign(sheet, v73);
      try {
        updatePlan();
      } catch (v79) {}
    }
    return v74;
  }
  function fn32(arg101, arg102, arg103) {
    const v80 = blankSheet();
    v80.questions = arg101;
    v80.grade = arg102;
    v80.lesson = arg103;
    v80.total = arg101.reduce((arg104, arg105) => arg104 + (+arg105.marks || 0), 0) || v80.total;
    v80.pages = fn31(v80);
    return v80;
  }
  let v6 = null;
  let list5 = [];
  const str2 = "\n#sbDialog { width: min(980px, 96vw); max-height: 92vh; padding: 0 18px 16px; box-sizing: border-box; }\n#sbDialog .sb-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }\n#sbDialog .sb-grade { margin: 12px 0 4px; font-size: 17px; color: #6b1d35; }\n#sbDialog table { width: 100%; border-collapse: collapse; font-size: 14px; }\n#sbDialog th, #sbDialog td { border: 1px solid #e3d3d9; padding: 5px 7px; text-align: center; }\n#sbDialog th { background: #f6eef1; }\n#sbDialog td.l { text-align: right; }\n#sbDialog .sb-pend { background: #fff9ec; border: 1px solid #f0d49b; border-radius: 10px; padding: 10px; margin: 8px 0; }\n#sbDialog .sb-pend input, #sbDialog .sb-pend select { width: 100%; box-sizing: border-box; }\n#sbDialog .sb-empty { color: #777; padding: 12px 0; }\n#iv_unit .u-t td input { width: 64px; }\n#iv_unit table { width: 100%; border-collapse: collapse; font-size: 14px; margin: 6px 0; }\n#iv_unit th, #iv_unit td { border: 1px solid #e3d3d9; padding: 5px 6px; text-align: center; }\n#iv_unit th { background: #f6eef1; } #iv_unit td.l { text-align: right; }\n#iv_unit .u-picks td.l { max-width: 520px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\nbody.unit-on #iv_unit { display: block; }\n";
  function fn33() {
    const styleEl = document.createElement("style");
    styleEl.textContent = str2;
    document.head.appendChild(styleEl);
    v6 = document.createElement("dialog");
    v6.id = "sbDialog";
    v6.innerHTML = "\n  <div class=\"dialog-head\"><h2>بنك الأوراق</h2><div><button type=\"button\" id=\"sbClose\">إغلاق</button></div></div>\n  <p class=\"note\">يحفظ الورقة كاملة كما هي تحت الصف ← الفصل ← الباب ← الدرس. كل ورقة تصدّرها تُحفظ هنا تلقائيًا (إن تغيّرت أسئلتها)، والنسخ الجديدة للدرس تُرقَّم: «المحرمات 2»، «المحرمات 3»…</p>\n  <div class=\"sb-bar\">\n    <select id=\"sbGrade\"></select>\n    <span style=\"flex:1\"></span>\n    <button type=\"button\" class=\"soft\" id=\"sbWord\">رفع أوراق Word</button>\n    <button type=\"button\" class=\"soft\" id=\"sbSave\">حفظ الورقة الحالية</button>\n    <button type=\"button\" class=\"soft\" id=\"sbExport\">تصدير البنك</button>\n    <button type=\"button\" class=\"soft\" id=\"sbImport\">استيراد بنك</button>\n    <input type=\"file\" id=\"sbWordFile\" accept=\".docx\" multiple hidden>\n    <input type=\"file\" id=\"sbImportFile\" accept=\".json\" hidden>\n  </div>\n  <div id=\"sbPend\"></div>\n  <div id=\"sbList\"></div>";
    document.body.appendChild(v6);
    fn("sbClose").addEventListener("click", () => v6.close());
    fn("sbGrade").addEventListener("change", fn38);
    fn("sbWord").addEventListener("click", () => fn("sbWordFile").click());
    fn("sbWordFile").addEventListener("change", async arg106 => {
      const list10 = [...arg106.target.files];
      arg106.target.value = "";
      await fn41(list10);
    });
    fn("sbSave").addEventListener("click", () => {
      if (!(sheet.questions || []).length) {
        alert("الورقة الحالية بلا أسئلة.");
        return;
      }
      if (!sheet.grade || !String(sheet.lesson || "").trim()) {
        alert("اختر الصف واكتب اسم الدرس في بيانات الورقة أولًا.");
        return;
      }
      const v81 = fn18(sheet, sheet.grade, sheet.lesson, "manual");
      alert(v81 ? "حُفظت في البنك: " + v81.grade + " ← " + fn15(v81) : "هذه الورقة محفوظة في البنك بالأسئلة نفسها.");
      fn35();
    });
    fn("sbExport").addEventListener("click", fn43);
    fn("sbImport").addEventListener("click", () => fn("sbImportFile").click());
    fn("sbImportFile").addEventListener("change", async arg107 => {
      const v82 = arg107.target.files[0];
      arg107.target.value = "";
      if (v82) {
        await fn44(v82);
      }
    });
  }
  function fn34() {
    if (!v6) {
      fn33();
    }
    fn35();
    if (!v6.open) {
      v6.showModal();
    }
  }
  function fn35() {
    const v83 = [...new Set(fn12().map(arg108 => arg108.grade))].sort((arg109, arg110) => fn13(arg109) - fn13(arg110));
    const sbGradeEl = fn("sbGrade");
    const v84 = sbGradeEl.value;
    sbGradeEl.innerHTML = "<option value=\"\">كل الصفوف</option>" + v83.map(arg111 => "<option" + (arg111 === v84 ? " selected" : "") + ">" + fn3(arg111) + "</option>").join("");
    fn42();
    fn38();
  }
  const fn36 = (arg112, arg113, arg114) => "<select " + arg112 + "><option value=\"0\">" + (arg114 || "المجال…") + "</option>" + list4.slice(1).map((arg115, arg116) => "<option value=\"" + (arg116 + 1) + "\"" + (+arg113 === arg116 + 1 ? " selected" : "") + ">" + arg115 + "</option>").join("") + "</select>";
  const fn37 = (arg117, arg118) => "<select " + arg117 + "><option value=\"0\">الباب…</option><option value=\"1\"" + (+arg118 === 1 ? " selected" : "") + ">الأول</option><option value=\"2\"" + (+arg118 === 2 ? " selected" : "") + ">الثاني</option></select>";
  function fn38() {
    const v85 = fn("sbGrade").value;
    const v86 = [...new Set(fn12().map(arg119 => arg119.grade))].filter(arg120 => !v85 || arg120 === v85).sort((arg121, arg122) => fn13(arg121) - fn13(arg122));
    if (!v86.length) {
      fn("sbList").innerHTML = "<p class=\"sb-empty\">البنك فارغ. صدّر ورقة فتُحفظ هنا، أو ارفع أوراق Word القديمة.</p>";
      return;
    }
    let str7 = "";
    for (const v87 of v86) {
      str7 += "<h3 class=\"sb-grade\">الصف " + fn3(v87) + "</h3><table><tr><th>المجال</th><th>الدرس</th><th>الباب</th><th>موضوعي</th><th>مقالي</th><th>المصدر</th><th>التاريخ</th><th></th></tr>";
      let str8 = "";
      for (const v88 of fn14(v87)) {
        const v89 = (v88.sem ? obj3[v88.sem] : "فصل غير محدد") + " – " + (v88.bab ? obj4[v88.bab] : "باب غير محدد");
        if (v89 !== str8) {
          str8 = v89;
          str7 += "<tr><td colspan=\"8\" class=\"l\" style=\"background:#fbf3f6;font-weight:bold;color:#6b1d35\">" + fn3(v89) + "</td></tr>";
        }
        v88.items.forEach((arg123, arg124) => {
          const v90 = fn19(arg123.sheet);
          const v91 = fn3(v87) + "|" + fn3(v88.lesson);
          const v92 = arg124 === 0;
          const v93 = v88.items.length;
          str7 += "<tr>" + (v92 ? "<td rowspan=\"" + v93 + "\">" + fn36("data-sbdom=\"" + v91 + "\"", v88.dom) + "</td>" : "") + "<td class=\"l\">" + fn3(arg123.lesson) + (v93 > 1 ? " <small>(" + arg123.ver + ")</small>" : "") + "</td>" + (v92 ? "<td rowspan=\"" + v93 + "\">" + fn37("data-sbbab=\"" + v91 + "\"", v88.bab) + "</td>" : "") + "<td>" + v90.o + "</td><td>" + v90.e + "</td><td>" + (arg123.source === "word" ? "Word" : arg123.source === "import" ? "بنك مستورد" : "تصدير") + "</td><td>" + new Date(arg123.at).toLocaleDateString("ar-QA-u-nu-latn") + "</td>\n                <td><button type=\"button\" class=\"mini primary\" data-open=\"" + arg123.id + "\">فتح</button> <button type=\"button\" class=\"mini danger-mini\" data-del=\"" + arg123.id + "\">حذف</button></td></tr>";
        });
      }
      str7 += "</table>";
    }
    fn("sbList").innerHTML = str7;
    const fn69 = arg125 => {
      const v94 = arg125.indexOf("|");
      return [arg125.slice(0, v94), arg125.slice(v94 + 1)];
    };
    fn("sbList").querySelectorAll("[data-sbdom]").forEach(arg126 => arg126.addEventListener("change", () => {
      const [v95, v96] = fn69(arg126.dataset.sbdom);
      fn11(v95, v96, {
        dom: +arg126.value || 0
      });
      fn38();
    }));
    fn("sbList").querySelectorAll("[data-sbbab]").forEach(arg127 => arg127.addEventListener("change", () => {
      const [v97, v98] = fn69(arg127.dataset.sbbab);
      fn11(v97, v98, {
        bab: +arg127.value || 0
      });
      fn38();
    }));
    fn("sbList").querySelectorAll("[data-open]").forEach(arg128 => arg128.addEventListener("click", () => fn39(arg128.dataset.open)));
    fn("sbList").querySelectorAll("[data-del]").forEach(arg129 => arg129.addEventListener("click", () => {
      const v99 = fn12().find(arg130 => arg130.id === arg129.dataset.del);
      if (!v99) {
        return;
      }
      if (!confirm("حذف «" + fn15(v99) + "» (الصف " + v99.grade + ") من البنك؟")) {
        return;
      }
      profile.sheetBank = fn12().filter(arg131 => arg131 !== v99);
      fn5();
      fn35();
    }));
  }
  function fn39(arg132) {
    const v100 = fn12().find(arg133 => arg133.id === arg132);
    if (!v100) {
      return;
    }
    if ((sheet.questions || []).length && !confirm("فتح «" + fn15(v100) + "» مكان الورقة الحالية؟ (الورقة الحالية تُحفظ في «الأوراق الأخيرة» إن كانت صدّرتها)")) {
      return;
    }
    fn59(false);
    if (window.AwraqInterview && AwraqInterview.isOn()) {
      AwraqInterview.setOn(false);
    }
    if (window.AwraqRemedial) {
      AwraqRemedial.setTab("sheets");
    }
    fn40(v100);
    v6.close();
    setStatus("فُتحت «" + fn15(v100) + "» من بنك الأوراق. اختر نوع الورقة ثم صدّرها.", "ok");
  }
  function fn40(arg134) {
    const v101 = sheet.kind;
    const v102 = sheet.number;
    const v103 = fn2(arg134.sheet);
    v103.grade = arg134.grade;
    v103.lesson = arg134.lesson;
    v103.sem = arg134.sem || v103.sem || 0;
    v103.bab = arg134.bab || v103.bab || 0;
    if (v101) {
      v103.kind = v101;
    }
    if (v102) {
      v103.number = v102;
    }
    delete v103.unitTest;
    loadSheet(v103, "فتح من البنك");
    try {
      fn47();
    } catch (v104) {}
  }
  async function fn41(arg135) {
    list5 = [];
    const str9 = "";
    for (const v105 of arg135) {
      try {
        const result3 = await fn30(v105);
        const v106 = result3.grade || sheet.grade || "";
        const v107 = result3.lesson || "";
        const v108 = v107 ? fn9(v106, v107) : null;
        list5.push({
          file: v105.name,
          qs: [...result3],
          grade: v106,
          sem: v108 ? v108.sem : +sheet.sem || 0,
          bab: v108 ? v108.bab : 0,
          dom: v108 ? v108.dom : 0,
          lesson: v107
        });
      } catch (v109) {
        list5.push({
          file: v105.name,
          err: v109.message || String(v109)
        });
      }
    }
    fn42();
  }
  function fn42() {
    if (!list5.length) {
      fn("sbPend").innerHTML = "";
      return;
    }
    let str10 = "<div class=\"sb-pend\"><b>أوراق Word المرفوعة</b> — اختر لكل ورقة الصف والدرس (دروس العاشر في القائمة فيُعرف فصلها وبابها، ولغيرها اكتب اسم الدرس واختر الفصل والباب)، ثم «حفظ في البنك».<table><tr><th>الملف</th><th>الأسئلة</th><th>الصف</th><th>الدرس</th><th>الفصل</th><th>الباب</th><th>المجال</th></tr>";
    list5.forEach((arg136, arg137) => {
      if (arg136.err) {
        str10 += "<tr><td class=\"l\">" + fn3(arg136.file) + "</td><td colspan=\"6\" style=\"color:#b3261e\">" + fn3(arg136.err) + "</td></tr>";
        return;
      }
      const v110 = fn19({
        questions: arg136.qs
      });
      str10 += "<tr><td class=\"l\">" + fn3(String(arg136.file).replace(/^[0-9a-f]{6,}-_*/i, "")) + "</td><td>موضوعي " + v110.o + " — مقالي " + v110.e + "</td>\n              <td><select data-pg=\"" + arg137 + "\"><option value=\"\">اختر الصف</option>" + list3.map(arg138 => "<option" + (arg138 === arg136.grade ? " selected" : "") + ">" + arg138 + "</option>").join("") + "</select></td>\n              <td><input data-pl=\"" + arg137 + "\" list=\"sbDl" + arg137 + "\" value=\"" + fn3(arg136.lesson) + "\" placeholder=\"اختر أو اكتب اسم الدرس\"><datalist id=\"sbDl" + arg137 + "\">" + fn8(arg136.grade).map(arg139 => "<option value=\"" + fn3(arg139.lesson) + "\">" + (arg139.sem ? fn3(obj3[arg139.sem] + " – " + obj4[arg139.bab]) : "") + "</option>").join("") + "</datalist></td>\n              <td><select data-ps=\"" + arg137 + "\"><option value=\"\">—</option><option value=\"1\"" + (arg136.sem === 1 ? " selected" : "") + ">الأول</option><option value=\"2\"" + (arg136.sem === 2 ? " selected" : "") + ">الثاني</option></select></td>\n              <td><select data-pb=\"" + arg137 + "\"><option value=\"\">—</option><option value=\"1\"" + (arg136.bab === 1 ? " selected" : "") + ">الأول</option><option value=\"2\"" + (arg136.bab === 2 ? " selected" : "") + ">الثاني</option></select></td>\n              <td>" + fn36("data-pd=\"" + arg137 + "\"", arg136.dom, "—") + "</td></tr>";
    });
    str10 += "</table><div class=\"sb-bar\"><span>لكل الأوراق:</span>\n  <select id=\"sbAllSem\"><option value=\"\">الفصل…</option><option value=\"1\">الفصل الأول</option><option value=\"2\">الفصل الثاني</option></select>\n  <select id=\"sbAllBab\"><option value=\"\">الباب…</option><option value=\"1\">الباب الأول</option><option value=\"2\">الباب الثاني</option></select>\n  " + fn36("id=\"sbAllDom\"", 0) + "\n  <span style=\"flex:1\"></span><button type=\"button\" class=\"mini soft\" id=\"sbPendCancel\">إلغاء</button><button type=\"button\" class=\"primary\" id=\"sbPendSave\">حفظ في البنك</button></div></div>";
    fn("sbPend").innerHTML = str10;
    const sbPendEl = fn("sbPend");
    fn("sbAllSem").addEventListener("change", arg140 => {
      const v111 = +arg140.target.value;
      if (!v111) {
        return;
      }
      list5.forEach(arg141 => {
        if (!arg141.err) {
          arg141.sem = v111;
        }
      });
      fn42();
    });
    fn("sbAllBab").addEventListener("change", arg142 => {
      const v112 = +arg142.target.value;
      if (!v112) {
        return;
      }
      list5.forEach(arg143 => {
        if (!arg143.err) {
          arg143.bab = v112;
        }
      });
      fn42();
    });
    fn("sbAllDom").addEventListener("change", arg144 => {
      const v113 = +arg144.target.value;
      if (!v113) {
        return;
      }
      list5.forEach(arg145 => {
        if (!arg145.err) {
          arg145.dom = v113;
        }
      });
      fn42();
    });
    sbPendEl.querySelectorAll("[data-pg]").forEach(arg146 => arg146.addEventListener("change", () => {
      list5[+arg146.dataset.pg].grade = arg146.value;
      fn42();
    }));
    sbPendEl.querySelectorAll("[data-pl]").forEach(arg147 => arg147.addEventListener("input", () => {
      const v114 = list5[+arg147.dataset.pl];
      v114.lesson = arg147.value;
      const v115 = fn9(v114.grade, v114.lesson) || (() => {
        const v116 = fn8(v114.grade).find(arg148 => fn4(arg148.lesson) === fn4(v114.lesson));
        if (v116 && v116.sem) {
          return v116;
        } else {
          return null;
        }
      })();
      if (v115) {
        v114.sem = v115.sem;
        v114.bab = v115.bab;
        v114.dom = v115.dom || v114.dom;
        sbPendEl.querySelector("[data-ps=\"" + arg147.dataset.pl + "\"]").value = String(v115.sem);
        sbPendEl.querySelector("[data-pb=\"" + arg147.dataset.pl + "\"]").value = String(v115.bab);
        sbPendEl.querySelector("[data-pd=\"" + arg147.dataset.pl + "\"]").value = String(v114.dom || 0);
      }
    }));
    sbPendEl.querySelectorAll("[data-ps]").forEach(arg149 => arg149.addEventListener("change", () => {
      list5[+arg149.dataset.ps].sem = +arg149.value || 0;
    }));
    sbPendEl.querySelectorAll("[data-pb]").forEach(arg150 => arg150.addEventListener("change", () => {
      list5[+arg150.dataset.pb].bab = +arg150.value || 0;
    }));
    sbPendEl.querySelectorAll("[data-pd]").forEach(arg151 => arg151.addEventListener("change", () => {
      list5[+arg151.dataset.pd].dom = +arg151.value || 0;
    }));
    fn("sbPendCancel").addEventListener("click", () => {
      list5 = [];
      fn42();
    });
    fn("sbPendSave").addEventListener("click", () => {
      const v117 = list5.filter(arg152 => !arg152.err);
      const v118 = v117.filter(arg153 => !arg153.grade || !String(arg153.lesson).trim() || !arg153.sem || !arg153.bab);
      if (v118.length) {
        alert("اختر لكل ورقة الصف والدرس والفصل والباب.");
        return;
      }
      let num3 = 0;
      for (const v119 of v117) {
        const v120 = fn32(v119.qs, v119.grade, v119.lesson.trim());
        v120.sem = v119.sem;
        v120.bab = v119.bab;
        v120.dom = v119.dom || 0;
        if (fn18(v120, v119.grade, v119.lesson.trim(), "word", v119.sem, v119.bab, v119.dom)) {
          num3++;
        }
      }
      list5 = [];
      fn35();
      try {
        fn47();
      } catch (v121) {}
      alert(num3 ? "حُفظت " + num3 + (num3 === 1 ? " ورقة" : num3 === 2 ? " ورقتان" : " أوراق") + " في البنك." : "لم يُضف شيء: الأوراق موجودة في البنك بالأسئلة نفسها.");
    });
  }
  async function fn43() {
    if (!fn12().length) {
      alert("البنك فارغ.");
      return;
    }
    const obj8 = {
      app: "awraq-sheetbank",
      v: 2,
      at: new Date().toISOString(),
      teacher: profile.teacher && profile.teacher.name || "",
      lessons: fn7(),
      items: fn12()
    };
    const v122 = new TextEncoder().encode(JSON.stringify(obj8));
    const v123 = safeName("بنك الأوراق" + (obj8.teacher ? " - " + obj8.teacher : "")) + ".json";
    if (AwraqLocal && AwraqLocal.on && AwraqLocal.saveFile) {
      try {
        const result4 = await AwraqLocal.saveFile(v122, v123, "application/json");
        setStatus("تم تصدير البنك: " + v123, "ok");
        if (result4 && result4.path) {
          const buttonEl = document.createElement("button");
          buttonEl.type = "button";
          buttonEl.className = "mini ok-folder";
          buttonEl.textContent = "فتح المجلد";
          buttonEl.addEventListener("click", () => AwraqLocal.open(result4.path));
          fn("status").append(" ", buttonEl);
        }
        return;
      } catch (v124) {
        console.warn(v124);
      }
    }
    download(v122, v123, "application/json");
    setStatus("تم تصدير البنك: " + v123, "ok");
  }
  async function fn44(arg154) {
    try {
      const v125 = JSON.parse(await arg154.text());
      if (!v125 || v125.app !== "awraq-sheetbank" || !Array.isArray(v125.items)) {
        throw new Error("x");
      }
      let num4 = 0;
      for (const v126 of v125.lessons || []) {
        if (v126 && v126.grade && v126.lesson) {
          fn10(v126.grade, v126.sem, v126.bab, v126.lesson, v126.dom);
        }
      }
      for (const v127 of v125.items) {
        if (v127 && v127.sheet && fn18(v127.sheet, v127.grade, v127.lesson, "import", v127.sem, v127.bab, v127.dom)) {
          num4++;
        }
      }
      fn5();
      try {
        fn47();
      } catch (v128) {}
      fn35();
      alert(num4 ? "أُضيفت " + num4 + (num4 === 1 ? " ورقة" : num4 === 2 ? " ورقتان" : " أوراق") + " إلى البنك." : "لم يُضف شيء: كل أوراق الملف موجودة في بنكك.");
    } catch (v129) {
      alert("هذا الملف ليس ملف «بنك الأوراق».");
    }
  }
  let v7 = null;
  let v8 = null;
  function fn45() {
    const lessonEl = fn("lesson");
    if (!lessonEl) {
      return;
    }
    const v130 = lessonEl.closest("label") || lessonEl.parentNode;
    v7 = document.createElement("div");
    v7.className = "lp-box";
    v7.innerHTML = "<div class=\"lp-row\">\n  <label>الفصل الدراسي<select id=\"lpSem\"><option value=\"\">—</option><option value=\"1\">الفصل الأول</option><option value=\"2\">الفصل الثاني</option></select></label>\n  <label class=\"lp-l\">الدرس (من البنك)<select id=\"lpLesson\"></select></label></div>\n  <p class=\"note lp-note\" id=\"lpNote\"></p>";
    const v131 = fn("grade") && fn("grade").closest("label") || v130;
    v131.parentNode.insertBefore(v7, v131.nextSibling);
    const styleEl2 = document.createElement("style");
    styleEl2.textContent = ".lp-box{grid-column:span 2;min-width:0}\n.lp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\n.lp-note{margin:4px 0 0;font-size:13px}body.unit-on .lp-box{display:none}\n@media (max-width:530px){.lp-box{grid-column:1/-1}.lp-row{grid-template-columns:1fr}}\n#lvDialog{width:min(620px,94vw);padding:0 16px 14px}#lvDialog .lv-item{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid #ead9df;border-radius:8px;padding:8px 10px;margin:6px 0}";
    document.head.appendChild(styleEl2);
    fn("lpSem").addEventListener("change", () => {
      sheet.sem = +fn("lpSem").value || 0;
      fn46();
      changed();
    });
    fn("lpLesson").addEventListener("focus", fn46);
    fn("lpLesson").addEventListener("change", () => {
      const v132 = fn("lpLesson").value;
      if (v132 === "__other") {
        sheet.bab = 0;
        sheet.dom = 0;
        fn("lpNote").textContent = "اكتب اسم الدرس في خانة «اسم الدرس في الترويسة» واختر فصله، فيُضاف إلى القائمة عند التصدير.";
        lessonEl.focus();
        return;
      }
      if (!v132) {
        return;
      }
      const v133 = fn8(sheet.grade).find(arg155 => fn4(arg155.lesson) === v132);
      if (!v133) {
        return;
      }
      lessonEl.value = v133.lesson;
      lessonEl.dispatchEvent(new Event("input", {
        bubbles: true
      }));
      sheet.lesson = v133.lesson;
      if (v133.sem) {
        sheet.sem = v133.sem;
        fn("lpSem").value = String(v133.sem);
      }
      sheet.bab = v133.bab || 0;
      sheet.dom = v133.dom || 0;
      changed();
      fn48(sheet.grade, v133.lesson);
    });
    const gradeEl = fn("grade");
    if (gradeEl) {
      gradeEl.addEventListener("change", () => setTimeout(fn47, 0));
    }
    lessonEl.addEventListener("change", () => {
      const v134 = fn9(sheet.grade, lessonEl.value);
      if (v134) {
        sheet.sem = v134.sem;
        sheet.bab = v134.bab;
        sheet.dom = v134.dom;
      } else {
        sheet.bab = 0;
        sheet.dom = 0;
      }
      fn47();
    });
    fn47();
  }
  function fn46() {
    const lpLessonEl = fn("lpLesson");
    if (!lpLessonEl) {
      return;
    }
    const v135 = sheet.grade || fn("grade") && fn("grade").value || "";
    const v136 = +fn("lpSem").value || 0;
    const v137 = fn8(v135).filter(arg156 => !v136 || !arg156.sem || arg156.sem === v136);
    const v138 = fn4(sheet.lesson);
    const fn70 = arg157 => fn12().filter(arg158 => arg158.grade === v135 && fn4(arg158.lesson) === fn4(arg157)).length;
    let v139 = "<option value=\"\">" + (v135 ? "اختر الدرس…" : "اختر الصف أولًا") + "</option>";
    let v140 = null;
    for (const v142 of v137) {
      const v143 = v142.sem ? obj3[v142.sem] + (v142.bab ? " – " + obj4[v142.bab] : "") : "دروس غير مصنفة";
      if (v143 !== v140) {
        if (v140 !== null) {
          v139 += "</optgroup>";
        }
        v139 += "<optgroup label=\"" + fn3(v143) + "\">";
        v140 = v143;
      }
      const v144 = fn70(v142.lesson);
      v139 += "<option value=\"" + fn3(fn4(v142.lesson)) + "\"" + (fn4(v142.lesson) === v138 ? " selected" : "") + ">" + fn3(v142.lesson) + (v144 ? " ✓" + (v144 > 1 ? " (" + v144 + " نسخ)" : "") : "") + "</option>";
    }
    if (v140 !== null) {
      v139 += "</optgroup>";
    }
    if (v135) {
      v139 += "<option value=\"__other\">درس آخر… (اكتبه في «اسم الدرس في الترويسة»)</option>";
    }
    lpLessonEl.innerHTML = v139;
    const v141 = v137.some(arg159 => fn4(arg159.lesson) === v138);
    fn("lpNote").textContent = !v135 ? "" : sheet.lesson && !v141 ? "الدرس «" + sheet.lesson + "» جديد: اختر فصله، فيُضاف إلى القائمة عند التصدير (والباب والمجال تحددهما من «بنك الأوراق»)." : "الدروس التي عليها ✓ لها أسئلة في «بنك الأوراق»؛ اختر الدرس فتظهر أسئلته.";
  }
  function fn47() {
    if (!v7) {
      return;
    }
    const v145 = sheet.lesson ? fn9(sheet.grade, sheet.lesson) : null;
    if (v145 && !sheet.sem) {
      sheet.sem = v145.sem;
      sheet.bab = v145.bab;
      sheet.dom = v145.dom;
    }
    fn("lpSem").value = sheet.sem ? String(sheet.sem) : "";
    fn46();
  }
  function fn48(arg160, arg161) {
    if (fn51() || window.AwraqInterview && AwraqInterview.isOn()) {
      return;
    }
    const v146 = fn12().filter(arg162 => arg162.grade === arg160 && fn4(arg162.lesson) === fn4(arg161)).sort((arg163, arg164) => arg163.ver - arg164.ver);
    if (!v146.length) {
      fn("lpNote").textContent = "لا توجد أسئلة لهذا الدرس في البنك بعد. اكتب أسئلته في الورقة، وعند تصديرها تُحفظ في البنك لهذا الدرس.";
      toast("لا توجد أسئلة لدرس «" + arg161 + "» في البنك بعد — اكتب أسئلته في الورقة.");
      return;
    }
    const fn71 = arg165 => {
      if ((sheet.questions || []).length && fn17(sheet.questions) !== fn17(arg165.sheet.questions) && !confirm("في الورقة أسئلة الآن. استبدالها بأسئلة «" + fn15(arg165) + "» من البنك؟")) {
        return;
      }
      fn40(arg165);
      setStatus("ظهرت أسئلة «" + fn15(arg165) + "» من بنك الأوراق. اختر نوع الورقة ثم صدّرها.", "ok");
    };
    if (v146.length === 1) {
      fn71(v146[0]);
      return;
    }
    if (!v8) {
      v8 = document.createElement("dialog");
      v8.id = "lvDialog";
      document.body.appendChild(v8);
    }
    v8.innerHTML = "<div class=\"dialog-head\"><h2>نسخ درس «" + fn3(arg161) + "»</h2><div><button type=\"button\" id=\"lvClose\">إلغاء</button></div></div>\n  <p class=\"note\">لهذا الدرس أكثر من ورقة في البنك، اختر منها:</p>" + v146.map(arg166 => {
      const v147 = fn19(arg166.sheet);
      return "<div class=\"lv-item\"><div><b>" + fn3(fn15(arg166)) + "</b><br><small>موضوعي " + v147.o + " — مقالي " + v147.e + " — " + new Date(arg166.at).toLocaleDateString("ar-QA-u-nu-latn") + "</small></div><button type=\"button\" class=\"mini primary\" data-lv=\"" + arg166.id + "\">اختيار</button></div>";
    }).join("");
    v8.querySelector("#lvClose").addEventListener("click", () => v8.close());
    v8.querySelectorAll("[data-lv]").forEach(arg167 => arg167.addEventListener("click", () => {
      v8.close();
      fn71(v146.find(arg168 => arg168.id === arg167.dataset.lv));
    }));
    v8.showModal();
  }
  let v9 = null;
  let v10 = null;
  let flag2 = false;
  const str3 = "اختبار وحدة شامل";
  const fn49 = () => {
    const v148 = sheet.unitTest && +sheet.unitTest.bab;
    if (v148) {
      return "اختبار " + obj4[v148];
    } else {
      return str3;
    }
  };
  function fn50() {
    if (!sheet.unitTest || typeof sheet.unitTest !== "object") {
      sheet.unitTest = {
        on: false,
        grade: "",
        cfg: {},
        picks: []
      };
    }
    return sheet.unitTest;
  }
  function fn51() {
    return !!sheet.unitTest && !!sheet.unitTest.on;
  }
  function fn52(arg169, arg170) {
    const list11 = [];
    const set2 = new Set();
    for (const v149 of fn12().filter(arg171 => arg171.grade === arg169 && fn4(arg171.lesson) === arg170)) {
      (v149.sheet.questions || []).forEach((arg172, arg173) => {
        const v150 = list.includes(arg172.type) ? "o" : "e";
        if (Array.isArray(arg172.items) && obj[arg172.type]) {
          arg172.items.forEach((arg174, arg175) => {
            const v151 = arg172.type + "|" + fn4(JSON.stringify(arg174));
            if (set2.has(v151)) {
              return;
            }
            set2.add(v151);
            list11.push({
              ref: v149.id + ":" + arg173 + ":" + arg175,
              cat: v150,
              type: arg172.type,
              text: arg174[obj[arg172.type]] || ""
            });
          });
        } else {
          const v152 = arg172.type + "|" + fn4(JSON.stringify({
            ...arg172,
            id: 0
          }));
          if (set2.has(v152)) {
            return;
          }
          set2.add(v152);
          list11.push({
            ref: v149.id + ":" + arg173 + ":-1",
            cat: v150,
            type: arg172.type,
            text: (typeof qSummary === "function" ? qSummary(arg172) : arg172.title) || ""
          });
        }
      });
    }
    return list11;
  }
  function fn53(arg176) {
    const [v153, v154, v155] = arg176.split(":");
    const v156 = fn12().find(arg177 => arg177.id === v153);
    if (!v156) {
      return null;
    }
    const v157 = v156.sheet.questions[+v154];
    if (!v157) {
      return null;
    }
    return {
      q: v157,
      item: +v155 >= 0 ? v157.items[+v155] : null
    };
  }
  function fn54(arg178) {
    for (let v158 = arg178.length - 1; v158 > 0; v158--) {
      const v159 = Math.floor(Math.random() * (v158 + 1));
      [arg178[v158], arg178[v159]] = [arg178[v159], arg178[v158]];
    }
    return arg178;
  }
  function fn55() {
    const v160 = fn50();
    const v161 = v160.grade;
    v160.picks = [];
    const list12 = [];
    for (const v163 of fn14(v161, v160.sem, v160.bab)) {
      const v164 = fn4(v163.lesson);
      const v165 = v160.cfg[v164];
      if (!v165 || !v165.on) {
        continue;
      }
      const v166 = fn52(v161, v164);
      for (const v167 of ["o", "e"]) {
        const v168 = Math.max(0, +(v167 === "o" ? v165.o : v165.e) || 0);
        const v169 = fn54(v166.filter(arg179 => arg179.cat === v167));
        if (v169.length < v168) {
          list12.push(v163.lesson + ": " + (v167 === "o" ? "الموضوعي" : "المقالي") + " المتوفر " + v169.length + " فقط");
        }
        v169.slice(0, v168).forEach(arg180 => v160.picks.push({
          lesson: v164,
          lessonName: v163.lesson,
          cat: v167,
          ref: arg180.ref
        }));
      }
    }
    if (!v160.picks.length) {
      alert("اختر درسًا واحدًا على الأقل واكتب عدد الأسئلة.");
      return;
    }
    const v162 = (+v160.sem ? obj3[v160.sem] : "الفصلان الأول والثاني") + " – " + (+v160.bab ? obj4[v160.bab] : "البابان الأول والثاني");
    const fn72 = (arg181, arg182) => {
      const v170 = fn(arg181);
      if (v170) {
        v170.value = arg182;
        v170.dispatchEvent(new Event("input", {
          bubbles: true
        }));
        v170.dispatchEvent(new Event("change", {
          bubbles: true
        }));
      }
    };
    fn72("grade", v161);
    fn72("lesson", v162);
    sheet.grade = v161;
    sheet.lesson = v162;
    fn56();
    if (list12.length) {
      alert("لم تكفِ الأسئلة في:\n" + list12.join("\n") + "\nأُخذ المتوفر منها.");
    }
  }
  function fn56() {
    const v171 = fn50();
    const list13 = [...list, ...list2];
    const map4 = new Map();
    const list14 = [];
    for (const v172 of v171.picks) {
      const v173 = fn53(v172.ref);
      if (!v173) {
        continue;
      }
      if (v173.item) {
        const v174 = v173.q.type;
        if (!map4.has(v174)) {
          map4.set(v174, {
            src: v173.q,
            items: []
          });
        }
        map4.get(v174).items.push(fn2(v173.item));
      } else {
        list14.push(fn2(v173.q));
      }
    }
    const list15 = [];
    for (const v175 of list13) {
      if (map4.has(v175)) {
        const v176 = map4.get(v175);
        const v177 = fn2(v176.src);
        const v178 = Math.max(0.5, +(list.includes(v175) ? v171.mo : v171.me) || 1);
        v177.id = "q" + fn6();
        v177.items = v176.items;
        v177.itemMarks = true;
        v177.marks = v176.items.length * v178;
        list15.push(v177);
      }
      for (const v179 of list14.filter(arg183 => arg183.type === v175)) {
        v179.id = "q" + fn6();
        list15.push(v179);
      }
    }
    sheet.questions = list15;
    sheet.total = list15.reduce((arg184, arg185) => arg184 + (+arg185.marks || 0), 0) || sheet.total;
    sheet.pages = 1;
    for (let num5 = 1; num5 <= 8; num5++) {
      sheet.pages = num5;
      updatePlan();
      if (!(validate() || []).some(arg186 => v5.test(arg186))) {
        break;
      }
    }
    try {
      const pagesEl = fn("pages");
      if (pagesEl) {
        pagesEl.value = String(sheet.pages);
      }
      renderQuestions();
      changed();
    } catch (v180) {
      console.warn(v180);
    }
    fn60();
  }
  function fn57(arg187) {
    const v181 = fn50();
    const v182 = v181.picks[arg187];
    if (!v182) {
      return;
    }
    const set3 = new Set(v181.picks.map(arg188 => arg188.ref));
    const v183 = fn53(v182.ref);
    const v184 = fn52(v181.grade, v182.lesson).filter(arg189 => arg189.cat === v182.cat && !set3.has(arg189.ref));
    const v185 = v184.filter(arg190 => v183 && arg190.type === v183.q.type);
    const v186 = (v185.length ? v185 : v184)[Math.floor(Math.random() * (v185.length ? v185.length : v184.length))];
    if (!v186) {
      alert("لا توجد أسئلة أخرى من هذا النوع في درس «" + v182.lessonName + "».");
      return;
    }
    v182.ref = v186.ref;
    fn56();
  }
  function fn58() {
    const kindSegEl = fn("kind_seg");
    if (!kindSegEl) {
      return;
    }
    v9 = document.createElement("button");
    v9.type = "button";
    v9.dataset.v = "unit";
    v9.textContent = str3;
    kindSegEl.appendChild(v9);
    v9.addEventListener("click", arg191 => {
      arg191.stopImmediatePropagation();
      arg191.preventDefault();
      fn59(true);
    }, true);
    new MutationObserver(() => {
      if (flag2 || !fn51()) {
        return;
      }
      if ([...kindSegEl.querySelectorAll("button.on")].some(arg192 => arg192 !== v9)) {
        fn59(false, true);
      }
    }).observe(kindSegEl, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    v10 = document.createElement("section");
    v10.id = "iv_unit";
    v10.style.display = "none";
    const el = document.querySelector(".q-layout");
    el.parentNode.insertBefore(v10, el);
    const v187 = SheetEngine.buildDocx;
    SheetEngine.buildDocx = async function () {
      const result5 = await v187.apply(this, arguments);
      if (!fn51() || !result5 || !result5.bytes) {
        return result5;
      }
      try {
        const result6 = await JSZip.loadAsync(result5.bytes);
        const result7 = await result6.file("word/document.xml").async("string");
        result6.file("word/document.xml", result7.replace(/اختبار قصير(\s*\(\s*[0-9٠-٩]+\s*\))?/g, fn49()).replace(/(<w:t(?: [^>]*)?>\s*)الدرس:/g, "$1المحتوى:").replace(/<w:cantSplit\/>/g, ""));
        result5.bytes = await result6.generateAsync({
          type: "uint8array",
          compression: "DEFLATE"
        });
      } catch (v188) {
        console.warn(v188);
      }
      return result5;
    };
    const previewBodyEl = fn("previewBody");
    if (previewBodyEl) {
      new MutationObserver(() => {
        if (!fn51()) {
          return;
        }
        const v189 = document.createTreeWalker(previewBodyEl, NodeFilter.SHOW_TEXT);
        for (let v190; v190 = v189.nextNode();) {
          if (/اختبار قصير/.test(v190.nodeValue)) {
            v190.nodeValue = v190.nodeValue.replace(/اختبار قصير(\s*\(\s*[0-9٠-٩]+\s*\))?/g, fn49());
          }
          if (/^\s*الدرس:/.test(v190.nodeValue)) {
            v190.nodeValue = v190.nodeValue.replace("الدرس:", "المحتوى:");
          }
        }
      }).observe(previewBodyEl, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
    const loadSheet2 = window.loadSheet;
    if (typeof loadSheet2 === "function") {
      window.loadSheet = function () {
        const v191 = loadSheet2.apply(this, arguments);
        setTimeout(() => {
          try {
            fn47();
            if (fn51()) {
              fn59(true);
            } else if (v9) {
              v9.classList.remove("on");
              v10.style.display = "none";
            }
          } catch (v192) {}
        }, 0);
        return v191;
      };
    }
    const sheetFileBase2 = window.sheetFileBase;
    if (typeof sheetFileBase2 === "function") {
      window.sheetFileBase = function () {
        const v193 = sheetFileBase2.apply(this, arguments);
        if (!fn51()) {
          return v193;
        }
        const v194 = fn50();
        return [fn49(), +v194.sem ? obj3[v194.sem] : "", v194.grade || sheet.grade || ""].filter(Boolean).join(" - ");
      };
    }
    if (fn51()) {
      fn59(true);
    }
  }
  function fn59(arg193, arg194) {
    if (!v9) {
      return;
    }
    const kindSegEl2 = fn("kind_seg");
    if (arg193) {
      if (window.AwraqInterview && AwraqInterview.isOn()) {
        AwraqInterview.setOn(false);
      }
      if (sheet.kind !== "quiz") {
        const el2 = kindSegEl2.querySelector("button[data-v=\"quiz\"]");
        if (el2) {
          el2.click();
        }
      }
      fn50().on = true;
      if (!fn50().grade) {
        fn50().grade = sheet.grade || "";
      }
      flag2 = true;
      kindSegEl2.querySelectorAll("button").forEach(arg195 => arg195.classList.toggle("on", arg195 === v9));
      flag2 = false;
      v10.style.display = "";
      fn60();
    } else {
      if (sheet.unitTest) {
        sheet.unitTest.on = false;
      }
      v9.classList.remove("on");
      if (!arg194 && !kindSegEl2.querySelector("button.on")) {
        const v195 = kindSegEl2.querySelector("button[data-v=\"" + sheet.kind + "\"]");
        if (v195) {
          v195.classList.add("on");
        }
      }
      v10.style.display = "none";
    }
    try {
      changed();
    } catch (v196) {}
  }
  function fn60() {
    if (!v10 || !fn51()) {
      return;
    }
    const v197 = fn50();
    const v198 = [...new Set(fn12().map(arg196 => arg196.grade))].sort((arg197, arg198) => fn13(arg197) - fn13(arg198));
    if (!v197.grade && v198.length) {
      v197.grade = v198.includes(sheet.grade) ? sheet.grade : v198[0];
    }
    if (v197.sem === undefined) {
      v197.sem = +sheet.sem || 0;
      v197.bab = 0;
    }
    let v199 = "<div class=\"sec-title\"><h2>" + fn49() + "</h2></div>\n  <p class=\"note\">اختر الدروس وعدد الأسئلة الموضوعية والمقالية لكل درس، فتُسحب عشوائيًا من «بنك الأوراق»: الموضوعية أولًا ثم المقالية. يمكنك «استبدال» أي سؤال، ثم مراجعة الأسئلة وتعديلها في الأسفل.</p>";
    if (!v198.length) {
      v10.innerHTML = v199 + "<p class=\"note\"><b>البنك فارغ.</b> صدّر أوراق الدروس أو ارفع أوراق Word في «بنك الأوراق» أولًا.</p>";
      return;
    }
    v199 += "<div class=\"sb-bar\" style=\"display:flex;gap:14px;align-items:center;flex-wrap:wrap\"><label>الصف <select id=\"uGrade\">" + v198.map(arg199 => "<option" + (arg199 === v197.grade ? " selected" : "") + ">" + fn3(arg199) + "</option>").join("") + "</select></label>\n  <label>الفصل <select id=\"uSem\"><option value=\"0\">الفصلان</option><option value=\"1\"" + (+v197.sem === 1 ? " selected" : "") + ">الفصل الأول</option><option value=\"2\"" + (+v197.sem === 2 ? " selected" : "") + ">الفصل الثاني</option></select></label>\n  <label>الباب <select id=\"uBab\"><option value=\"0\">البابان (اختبار وحدة شامل)</option><option value=\"1\"" + (+v197.bab === 1 ? " selected" : "") + ">الباب الأول</option><option value=\"2\"" + (+v197.bab === 2 ? " selected" : "") + ">الباب الثاني</option></select></label></div>\n  <table class=\"u-t\"><tr><th></th><th>الدرس</th><th>المتوفر: موضوعي</th><th>المتوفر: مقالي</th><th>عدد الموضوعي</th><th>عدد المقالي</th></tr>";
    let str11 = "";
    const v200 = fn14(v197.grade, v197.sem, v197.bab);
    if (!v200.length) {
      v199 += "<tr><td colspan=\"6\" class=\"note\">لا توجد أوراق في البنك لهذا الفصل والباب.</td></tr>";
    }
    for (const v201 of v200) {
      const v202 = (v201.sem ? obj3[v201.sem] : "فصل غير محدد") + " – " + (v201.bab ? obj4[v201.bab] : "باب غير محدد");
      if (v202 !== str11) {
        str11 = v202;
        v199 += "<tr><td colspan=\"6\" class=\"l\" style=\"background:#fbf3f6;font-weight:bold;color:#6b1d35\">" + fn3(v202) + "</td></tr>";
      }
      const v203 = fn4(v201.lesson);
      const v204 = fn52(v197.grade, v203);
      const v205 = v204.filter(arg200 => arg200.cat === "o").length;
      const v206 = v204.filter(arg201 => arg201.cat === "e").length;
      const v207 = v197.cfg[v203] || {
        on: false,
        o: Math.min(v205, 3),
        e: Math.min(v206, 2)
      };
      v197.cfg[v203] = v207;
      v199 += "<tr><td><input type=\"checkbox\" data-uon=\"" + fn3(v203) + "\"" + (v207.on ? " checked" : "") + "></td><td class=\"l\">" + fn3(v201.lesson) + (v201.items.length > 1 ? " <small>(" + v201.items.length + " نسخ)</small>" : "") + "</td><td>" + v205 + "</td><td>" + v206 + "</td>\n              <td><input type=\"number\" min=\"0\" max=\"" + v205 + "\" data-uo=\"" + fn3(v203) + "\" value=\"" + v207.o + "\"></td><td><input type=\"number\" min=\"0\" max=\"" + v206 + "\" data-ue=\"" + fn3(v203) + "\" value=\"" + v207.e + "\"></td></tr>";
    }
    v199 += "</table><div class=\"sb-bar\" style=\"display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:10px\">\n  <label>درجة كل سؤال موضوعي <input type=\"number\" id=\"uMo\" min=\"0.5\" max=\"10\" step=\"0.5\" value=\"" + (+v197.mo || 1) + "\" style=\"width:80px\"></label>\n  <label>درجة كل سؤال مقالي <input type=\"number\" id=\"uMe\" min=\"0.5\" max=\"10\" step=\"0.5\" value=\"" + (+v197.me || 1) + "\" style=\"width:80px\"></label></div>\n  <p><button type=\"button\" class=\"primary\" id=\"uGen\">" + (v197.picks.length ? "إعادة إنشاء الاختبار" : "إنشاء الاختبار") + "</button></p>";
    if (v197.picks.length) {
      v199 += "<table class=\"u-picks\"><tr><th>م</th><th>الدرس</th><th>النوع</th><th>السؤال</th><th></th></tr>";
      v197.picks.forEach((arg202, arg203) => {
        const v208 = fn53(arg202.ref);
        const v209 = v208 ? v208.item ? v208.item[obj[v208.q.type]] || "" : qSummary(v208.q) || "" : "(حُذف من البنك)";
        v199 += "<tr><td>" + (arg203 + 1) + "</td><td>" + fn3(arg202.lessonName) + "</td><td>" + (arg202.cat === "o" ? "موضوعي" : "مقالي") + "</td><td class=\"l\" title=\"" + fn3(v209) + "\">" + fn3(String(v209).replace(/\n/g, " ").slice(0, 110)) + "</td><td><button type=\"button\" class=\"mini soft\" data-urep=\"" + arg203 + "\">استبدال</button></td></tr>";
      });
      v199 += "</table>";
    }
    v10.innerHTML = v199;
    fn("uGrade").addEventListener("change", () => {
      v197.grade = fn("uGrade").value;
      v197.picks = [];
      changed();
      fn60();
    });
    fn("uSem").addEventListener("change", () => {
      v197.sem = +fn("uSem").value || 0;
      changed();
      fn60();
    });
    fn("uBab").addEventListener("change", () => {
      v197.bab = +fn("uBab").value || 0;
      changed();
      fn60();
      try {
        updatePlan();
      } catch (v210) {}
    });
    v10.querySelectorAll("[data-uon]").forEach(arg204 => arg204.addEventListener("change", () => {
      v197.cfg[arg204.dataset.uon].on = arg204.checked;
      changed();
    }));
    v10.querySelectorAll("[data-uo]").forEach(arg205 => arg205.addEventListener("input", () => {
      v197.cfg[arg205.dataset.uo].o = Math.max(0, +arg205.value || 0);
      v197.cfg[arg205.dataset.uo].on = true;
      v10.querySelector("[data-uon=\"" + CSS.escape(arg205.dataset.uo) + "\"]").checked = true;
      changed();
    }));
    v10.querySelectorAll("[data-ue]").forEach(arg206 => arg206.addEventListener("input", () => {
      v197.cfg[arg206.dataset.ue].e = Math.max(0, +arg206.value || 0);
      v197.cfg[arg206.dataset.ue].on = true;
      v10.querySelector("[data-uon=\"" + CSS.escape(arg206.dataset.ue) + "\"]").checked = true;
      changed();
    }));
    const fn73 = (arg207, arg208) => arg208.addEventListener("change", () => {
      v197[arg207] = Math.max(0.5, +arg208.value || 1);
      changed();
      if (v197.picks.length) {
        fn56();
      }
    });
    fn73("mo", fn("uMo"));
    fn73("me", fn("uMe"));
    fn("uGen").addEventListener("click", () => {
      if ((sheet.questions || []).length && v197.picks.length === 0 && !confirm("ستحل أسئلة الاختبار محل أسئلة الورقة الحالية. متابعة؟")) {
        return;
      }
      fn55();
    });
    v10.querySelectorAll("[data-urep]").forEach(arg209 => arg209.addEventListener("click", () => fn57(+arg209.dataset.urep)));
  }
  async function fn61(arg210, arg211) {
    const result8 = await Promise.all(arg210.map(arg212 => JSZip.loadAsync(arg212)));
    const v211 = result8[0];
    const fn74 = async (arg213, arg214) => {
      const v219 = arg213.file(arg214);
      if (v219) {
        return new DOMParser().parseFromString(await v219.async("string"), "application/xml");
      } else {
        return null;
      }
    };
    const v212 = v211.file("[Content_Types].xml");
    let result9 = await v212.async("string");
    const result10 = await fn74(v211, "word/_rels/document.xml.rels");
    const v213 = result10.documentElement;
    const result11 = await v211.file("word/document.xml").async("string");
    const v214 = result11.indexOf("<w:body>") + 8;
    const v215 = result11.lastIndexOf("</w:body>");
    const list16 = [];
    const fn75 = arg215 => {
      const v220 = arg215.indexOf("<w:body>") + 8;
      const v221 = arg215.lastIndexOf("</w:body>");
      return arg215.slice(v220, v221);
    };
    const fn76 = arg216 => {
      const v222 = arg216.lastIndexOf("<w:sectPr");
      if (v222 < 0) {
        return [arg216, ""];
      } else {
        return [arg216.slice(0, v222), arg216.slice(v222)];
      }
    };
    const fn77 = arg217 => arg217.replace(/<w:type [^>]*\/>/, "").replace(/(<w:sectPr[^>]*>)/, "$1").replace(/(<w:footerReference[^>]*\/>)(?![\s\S]*<w:footerReference)/, "$1<w:type w:val=\"" + (arg211 ? "oddPage" : "nextPage") + "\"/>");
    let [v216, v217] = fn76(fn75(result11));
    list16.push([v216, fn77(v217)]);
    const fn78 = arg218 => new RegExp("Extension=\"" + arg218 + "\"", "i").test(result9);
    for (let num7 = 1; num7 < result8.length; num7++) {
      const v223 = result8[num7];
      const v224 = "m" + num7 + "_";
      const result12 = await fn74(v223, "word/_rels/document.xml.rels");
      const obj9 = {};
      for (const v227 of [...result12.getElementsByTagName("Relationship")]) {
        const v228 = v227.getAttribute("Id");
        const v229 = v227.getAttribute("Type");
        const v230 = v227.getAttribute("Target");
        if (/customXml|styles|settings|fontTable|theme|webSettings|numbering/.test(v229)) {
          continue;
        }
        const v231 = v224 + v228;
        obj9[v228] = v231;
        const v232 = v230.replace(/([^/]+)$/, v224 + "$1");
        const v233 = "word/" + v230;
        const v234 = "word/" + v232;
        const v235 = v223.file(v233);
        if (!v235) {
          continue;
        }
        if (/footer|header/.test(v229)) {
          let result14 = await v235.async("string");
          const result15 = await fn74(v223, "word/_rels/" + v230.split("/").pop() + ".rels");
          if (result15) {
            for (const v238 of [...result15.getElementsByTagName("Relationship")]) {
              const v239 = v238.getAttribute("Target");
              const v240 = v223.file("word/" + v239);
              const v241 = v239.replace(/([^/]+)$/, v224 + "$1");
              if (v240) {
                v211.file("word/" + v241, await v240.async("uint8array"), {
                  createFolders: false
                });
              }
              v238.setAttribute("Target", v241);
            }
            v211.file("word/_rels/" + v232.split("/").pop() + ".rels", new XMLSerializer().serializeToString(result15), {
              createFolders: false
            });
          }
          v211.file(v234, result14, {
            createFolders: false
          });
          const v237 = /footer/.test(v229) ? "footer" : "header";
          result9 = result9.replace("</Types>", "<Override PartName=\"/" + v234 + "\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml." + v237 + "+xml\"/></Types>");
        } else {
          v211.file(v234, await v235.async("uint8array"), {
            createFolders: false
          });
          const v242 = (v234.split(".").pop() || "").toLowerCase();
          if (v242 && !fn78(v242)) {
            result9 = result9.replace("</Types>", "<Default Extension=\"" + v242 + "\" ContentType=\"image/" + (v242 === "jpg" ? "jpeg" : v242) + "\"/></Types>");
          }
        }
        const v236 = result10.createElementNS(v213.namespaceURI, "Relationship");
        v236.setAttribute("Id", v231);
        v236.setAttribute("Type", v229);
        v236.setAttribute("Target", v232);
        v213.appendChild(v236);
      }
      let result13 = await v223.file("word/document.xml").async("string");
      result13 = result13.replace(/(r:(?:id|embed|link)=")([^"]+)"/g, (arg219, arg220, arg221) => arg220 + (obj9[arg221] || arg221) + "\"");
      const [v225, v226] = fn76(fn75(result13));
      list16.push([v225, fn77(v226)]);
      if (!v211.file("word/fontTable.xml") && v223.file("word/fontTable.xml")) {
        for (const v244 of Object.keys(v223.files).filter(arg222 => /^word\/(fontTable\.xml|fonts\/|_rels\/fontTable\.xml\.rels)/.test(arg222))) {
          v211.file(v244, await v223.file(v244).async("uint8array"), {
            createFolders: false
          });
        }
        const v243 = [...result12.getElementsByTagName("Relationship")].find(arg223 => /fontTable/.test(arg223.getAttribute("Type")));
        if (v243) {
          const v245 = result10.createElementNS(v213.namespaceURI, "Relationship");
          v245.setAttribute("Id", "mFontTable");
          v245.setAttribute("Type", v243.getAttribute("Type"));
          v245.setAttribute("Target", v243.getAttribute("Target"));
          v213.appendChild(v245);
        }
        if (!/fontTable\.xml/.test(result9)) {
          result9 = result9.replace("</Types>", "<Override PartName=\"/word/fontTable.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml\"/></Types>");
        }
      }
    }
    let str12 = "";
    list16.forEach(([arg224, arg225], arg226) => {
      str12 += arg224 + (arg226 < list16.length - 1 ? "<w:p><w:pPr>" + arg225 + "</w:pPr></w:p>" : arg225);
    });
    let v218 = result11.slice(0, v214) + str12 + result11.slice(v215);
    let num6 = 1;
    v218 = v218.replace(/(<wp:docPr [^>]*?id=")\d+/g, (arg227, arg228) => arg228 + num6++).replace(/(<pic:cNvPr [^>]*?id=")\d+/g, (arg229, arg230) => arg230 + num6++);
    v211.file("word/document.xml", v218);
    v211.file("word/_rels/document.xml.rels", new XMLSerializer().serializeToString(result10));
    v211.remove("customXml");
    v211.file("word/_rels/document.xml.rels", (await v211.file("word/_rels/document.xml.rels").async("string")).replace(/<Relationship [^>]*customXml[^>]*\/>/g, ""));
    result9 = result9.replace(/<Override [^>]*customXml[^>]*\/>/g, "");
    v211.file("[Content_Types].xml", result9);
    return v211.generateAsync({
      type: "uint8array",
      compression: "DEFLATE"
    });
  }
  async function fn62(arg231, arg232, arg233, arg234) {
    const v246 = fn2(sheet);
    let v247;
    try {
      for (const v248 of Object.keys(sheet)) {
        delete sheet[v248];
      }
      Object.assign(sheet, blankSheet(), fn2(arg231), {
        kind: arg232,
        unitTest: undefined
      }, arg234 ? {
        number: arg234
      } : {});
      v247 = engineSheet();
    } finally {
      for (const v249 of Object.keys(sheet)) {
        delete sheet[v249];
      }
      Object.assign(sheet, v246);
    }
    const result16 = await SheetEngine.buildDocx(v247, assets(), {
      duplex: false,
      copies: arg233 ? [{
        student: arg233
      }] : null
    });
    return result16.bytes;
  }
  function fn63() {
    const fn79 = arg235 => {
      const buttonEl2 = document.createElement("button");
      buttonEl2.type = "button";
      buttonEl2.textContent = "بنك الأوراق";
      if (arg235) {
        buttonEl2.className = arg235;
      }
      buttonEl2.addEventListener("click", () => {
        try {
          closeMenu();
        } catch (v250) {}
        fn34();
      });
      return buttonEl2;
    };
    const bankBtnEl = fn("bankBtn");
    if (bankBtnEl) {
      const v251 = fn79("");
      v251.id = "sbBtn";
      bankBtnEl.parentNode.insertBefore(v251, bankBtnEl.nextSibling);
    }
    const previewBtnEl = fn("previewBtn");
    if (previewBtnEl) {
      const softEl = fn79("soft");
      softEl.id = "sbBtnTop";
      previewBtnEl.parentNode.insertBefore(softEl, previewBtnEl);
    }
  }
  window.AwraqBank = {
    open: fn34,
    bank: fn12,
    lessonsOf: fn14,
    lessonList: fn8,
    classify: fn9,
    SEM_AR: obj3,
    BAB_AR: obj4,
    where: fn16,
    verName: fn15,
    counts: fn19,
    addToBank: fn18,
    readWord: fn30,
    mergeDocx: fn61,
    buildFor: fn62,
    unitOn: fn51,
    setUnit: fn59,
    generate: fn55,
    replacePick: fn57,
    U: fn50
  };
  const fn64 = () => {
    try {
      fn20();
      fn63();
      fn58();
      fn45();
    } catch (v252) {
      console.error("bank", v252);
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn64);
  } else {
    fn64();
  }
})();