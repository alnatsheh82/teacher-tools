/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg, arg2) {
  if (typeof module === "object" && module.exports) {
    module.exports = arg2();
  } else {
    arg.Roster = arg2();
  }
})(typeof self !== "undefined" ? self : this, function () {
  'use strict';

  const fn = arg3 => String(arg3).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&#(\d+);/g, (arg4, arg5) => String.fromCodePoint(+arg5)).replace(/&amp;/g, "&");
  const fn2 = arg6 => String(arg6 == null ? "" : arg6).replace(/[‎‏‪-‮ ]/g, " ").replace(/\s+/g, " ").trim();
  const fn3 = arg7 => String(arg7).replace(/[٠-٩]/g, arg8 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg8)).replace(/[۰-۹]/g, arg9 => "۰۱۲۳۴۵۶۷۸۹".indexOf(arg9));
  const fn4 = arg10 => {
    const v = fn3(fn2(arg10)).replace("٫", ".").replace(/%$/, "");
    if (/^-?\d+(\.\d+)?$/.test(v)) {
      return parseFloat(v);
    } else {
      return null;
    }
  };
  async function fn5(arg11, arg12) {
    const result = await arg12.loadAsync(arg11);
    const fn15 = async arg13 => result.file(arg13) ? result.file(arg13).async("string") : "";
    const list2 = [];
    const result2 = await fn15("xl/sharedStrings.xml");
    for (const v3 of result2.matchAll(/<si>([\s\S]*?)<\/si>/g)) {
      list2.push(fn([...v3[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(arg14 => arg14[1]).join("")));
    }
    let str = "xl/worksheets/sheet1.xml";
    const result3 = await fn15("xl/workbook.xml");
    const result4 = await fn15("xl/_rels/workbook.xml.rels");
    const v2 = result3.match(/<sheet\b[^>]*r:id="([^"]+)"/);
    if (v2) {
      const v4 = result4.match(new RegExp("<Relationship\\b[^>]*Id=\"" + v2[1] + "\"[^>]*Target=\"([^\"]+)\"")) || result4.match(new RegExp("<Relationship\\b[^>]*Target=\"([^\"]+)\"[^>]*Id=\"" + v2[1] + "\""));
      if (v4) {
        str = v4[1].startsWith("/") ? v4[1].slice(1) : "xl/" + v4[1].replace(/^\.\//, "");
      }
    }
    const result5 = await fn15(str);
    const list3 = [];
    const fn16 = arg15 => {
      let num2 = 0;
      for (const v5 of arg15.replace(/\d+/g, "")) {
        num2 = num2 * 26 + v5.charCodeAt(0) - 64;
      }
      return num2 - 1;
    };
    for (const v6 of result5.matchAll(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
      const list4 = [];
      for (const v7 of (v6[1] || "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const v8 = v7[1];
        const v9 = v7[2] || "";
        const v10 = (v8.match(/\br="([A-Z]+)\d+"/) || [])[1];
        const v11 = (v8.match(/\bt="(\w+)"/) || [])[1];
        let v12 = (v9.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
        if (v11 === "s") {
          v12 = list2[+v12];
        } else if (v11 === "inlineStr") {
          v12 = [...v9.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(arg16 => arg16[1]).join("");
        }
        v12 = v12 == null ? "" : fn(v12);
        if (v11 !== "s" && v11 !== "inlineStr" && v11 !== "str" && /^-?\d+\.\d{6,}$/.test(v12)) {
          v12 = String(Math.round(parseFloat(v12) * 100) / 100);
        }
        list4[v10 ? fn16(v10) : list4.length] = v12;
      }
      list3.push(Array.from(list4, arg17 => arg17 == null ? "" : arg17));
    }
    return list3;
  }
  async function fn6(arg18, arg19) {
    const result6 = await arg19.loadAsync(arg18);
    const result7 = await result6.file("word/document.xml").async("string");
    const list5 = [];
    let num3 = 0;
    let v13 = -1;
    const v14 = /<w:tbl>|<\/w:tbl>/g;
    let v15;
    while (v15 = v14.exec(result7)) {
      if (v15[0] === "<w:tbl>") {
        if (num3++ === 0) {
          v13 = v15.index;
        }
      } else if (--num3 === 0) {
        list5.push(result7.slice(v13, v15.index));
      }
    }
    const v16 = list5.map(arg20 => [...arg20.matchAll(/<w:tr\b[\s\S]*?<\/w:tr>/g)].map(arg21 => [...arg21[0].matchAll(/<w:tc>[\s\S]*?<\/w:tc>/g)].map(arg22 => fn2(fn([...arg22[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(arg23 => arg23[1]).join(""))))));
    if (!v16.length) {
      return [...result7.matchAll(/<w:p\b[\s\S]*?<\/w:p>/g)].map(arg24 => [fn2(fn([...arg24[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map(arg25 => arg25[1]).join("")))]).filter(arg26 => arg26[0]);
    }
    let v17 = v16[0];
    let v18 = -1;
    for (const v19 of v16) {
      const v20 = v19.filter(arg27 => arg27.some(fn10)).length;
      if (v20 > v18) {
        v17 = v19;
        v18 = v20;
      }
    }
    return v17;
  }
  function fn7(arg28) {
    const v21 = String(arg28 || "").replace(/\r/g, "").split("\n").filter(arg29 => arg29.trim());
    if (!v21.length) {
      return [];
    }
    const v22 = ["\t", ";", ",", "،"].find(arg30 => v21.filter(arg31 => arg31.includes(arg30)).length >= Math.max(1, v21.length * 0.6));
    return v21.map(arg32 => v22 ? arg32.split(v22) : [arg32]).map(arg33 => arg33.map(arg34 => fn2(arg34.replace(/^"|"$/g, ""))));
  }
  async function fn8(arg35, arg36, arg37) {
    const v23 = String(arg35).toLowerCase().split(".").pop();
    if (v23 === "xlsx") {
      return fn5(arg36, arg37);
    }
    if (v23 === "docx") {
      return fn6(arg36, arg37);
    }
    if (v23 === "csv" || v23 === "txt") {
      let v24 = new TextDecoder("utf-8").decode(arg36);
      if (v24.includes("�")) {
        try {
          v24 = new TextDecoder("windows-1256").decode(arg36);
        } catch (v25) {}
      }
      return fn7(v24.replace(/^﻿/, ""));
    }
    throw new Error("نوع الملف غير مدعوم. استخدم Excel ‎(.xlsx)‎ أو Word ‎(.docx)‎.");
  }
  const list = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  const fn9 = arg38 => fn2(arg38).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  const regExp = new RegExp("^(الصف\\s*)?(" + list.map(fn9).join("|") + ")$");
  function fn10(arg39) {
    const v26 = fn2(arg39);
    if (!v26 || fn4(v26) != null) {
      return false;
    }
    const v27 = v26.split(" ").filter(arg40 => /[ء-يa-zA-Z]{2,}/.test(arg40));
    return v27.length >= 2 && !/^(الصف|الشعبه|الشعبة)/.test(v26);
  }
  function fn11(arg41) {
    const v28 = fn2(arg41);
    const v29 = v28.match(/^(.+?)\s*[\/\\\-–]\s*(\S{1,3})$/) || v28.match(/^(.*\S)\s+(\d{1,2}|[أ-ي])$/);
    if (!v29) {
      return null;
    }
    const v30 = v29[1].replace(/^الصف\s*/, "");
    if ((fn4(v30) == null || !(fn4(v30) >= 1) || !(fn4(v30) <= 12)) && !regExp.test(fn9(v30))) {
      return null;
    }
    return {
      grade: v30,
      section: v29[2]
    };
  }
  const obj = {
    num: /^(م|ر|ت|رقم|الرقم|مسلسل|الرقم التسلسلي|no\.?|n|#|serial|s\.?n\.?)$/i,
    name: /اسم|الاسم|name|student|الطالب|الطالبه/i,
    gs: /(صف|grade|class).*(شعب|section)|(شعب|section).*(صف|grade|class)/i,
    section: /شعب|section|فصل/i,
    grade: /صف|grade|class|المستوي/i,
    score: /درج|مجموع|نتيج|علام|score|mark|total|result|%|نسب|تحصيل/i,
    skip: /جلوس|seat|هويه|id|رقم شخصي|هاتف|phone|ملاحظ|note/i
  };
  function fn12(arg42) {
    const v31 = arg42.map(arg43 => arg43.map(fn2)).filter(arg44 => arg44.some(Boolean));
    const v32 = Math.max(0, ...v31.map(arg45 => arg45.length));
    v31.forEach(arg46 => {
      while (arg46.length < v32) {
        arg46.push("");
      }
    });
    const obj2 = {
      name: -1,
      grade: -1,
      section: -1,
      gs: -1,
      score: -1
    };
    let v33 = -1;
    for (let num4 = 0; num4 < Math.min(6, v31.length); num4++) {
      if (v31[num4].some(arg47 => obj.name.test(fn9(arg47)) && arg47.length <= 20)) {
        v33 = num4;
        break;
      }
    }
    const set = new Set();
    if (v33 >= 0) {
      v31[v33].forEach((arg48, arg49) => {
        const v35 = fn9(arg48);
        if (!v35) {
          return;
        }
        if (obj.skip.test(v35) && !obj.score.test(v35)) {
          set.add(arg49);
          return;
        }
        if (obj.num.test(v35)) {
          set.add(arg49);
          return;
        }
        for (const v36 of ["gs", "name", "section", "grade", "score"]) {
          if (obj2[v36] < 0 && obj[v36].test(v35)) {
            obj2[v36] = arg49;
            set.add(arg49);
            return;
          }
        }
      });
    }
    const v34 = v31.slice(v33 + 1);
    const fn17 = arg50 => v34.map(arg51 => arg51[arg50]).filter(Boolean);
    const fn18 = (arg52, arg53) => {
      const v37 = fn17(arg52);
      if (v37.length) {
        return v37.filter(arg53).length / v37.length;
      } else {
        return 0;
      }
    };
    const fn19 = () => [...Array(v32).keys()].filter(arg54 => !set.has(arg54) && fn17(arg54).length);
    if (obj2.name < 0) {
      let v38 = -1;
      let num5 = 0;
      for (const v39 of fn19()) {
        const v40 = fn18(v39, fn10) + fn17(v39).reduce((arg55, arg56) => arg55 + arg56.split(" ").length, 0) / Math.max(1, fn17(v39).length) * 0.05;
        if (v40 > num5 && fn18(v39, fn10) >= 0.5) {
          num5 = v40;
          v38 = v39;
        }
      }
      obj2.name = v38;
      if (v38 >= 0) {
        set.add(v38);
      }
    }
    if (obj2.gs < 0 && obj2.grade < 0 && obj2.section < 0) {
      for (const v41 of fn19()) {
        if (fn18(v41, arg57 => !!fn11(arg57)) >= 0.8) {
          obj2.gs = v41;
          set.add(v41);
          break;
        }
      }
    }
    if (obj2.grade >= 0 && obj2.section < 0 && fn18(obj2.grade, arg58 => !!fn11(arg58)) >= 0.8) {
      obj2.gs = obj2.grade;
      obj2.grade = -1;
    }
    if (obj2.grade < 0 && obj2.gs < 0) {
      for (const v42 of fn19()) {
        if (fn18(v42, arg59 => regExp.test(fn9(arg59))) >= 0.8) {
          obj2.grade = v42;
          set.add(v42);
          break;
        }
      }
    }
    for (const v43 of fn19()) {
      const v44 = fn17(v43).map(fn4);
      if (v44.some(arg60 => arg60 == null)) {
        continue;
      }
      const v45 = v44.every((arg61, arg62) => arg62 === 0 || arg61 === v44[arg62 - 1] + 1);
      if (v45 && v44.length > 2) {
        set.add(v43);
        continue;
      }
      const v46 = new Set(v44).size;
      if (obj2.score < 0 && v46 > Math.min(4, v44.length / 2) && Math.max(...v44) <= 1000) {
        obj2.score = v43;
        set.add(v43);
        continue;
      }
      if (obj2.section < 0 && obj2.gs < 0 && v46 <= 12 && Math.max(...v44) <= 20) {
        obj2.section = v43;
        set.add(v43);
      }
    }
    return {
      headerRow: v33,
      width: v32,
      cols: obj2,
      header: v33 >= 0 ? v31[v33] : null,
      rows: v34
    };
  }
  function fn13(arg63, arg64 = arg63.cols) {
    const list6 = [];
    arg63.rows.forEach((arg65, arg66) => {
      const v47 = arg64.name >= 0 ? fn2(arg65[arg64.name]) : "";
      if (!v47 || arg64.name >= 0 && !fn10(v47) && v47.split(" ").length < 2 && fn4(v47) != null) {
        return;
      }
      let v48 = arg64.grade >= 0 ? fn2(arg65[arg64.grade]) : "";
      let v49 = arg64.section >= 0 ? fn2(arg65[arg64.section]) : "";
      if (arg64.gs >= 0) {
        const v51 = fn11(arg65[arg64.gs]);
        if (v51) {
          v48 = v48 || v51.grade;
          v49 = v49 || v51.section;
        } else {
          v48 = v48 || fn2(arg65[arg64.gs]);
        }
      }
      const v50 = arg64.score >= 0 ? fn4(arg65[arg64.score]) : null;
      list6.push({
        id: "s" + arg66,
        name: v47,
        grade: v48,
        section: v49,
        score: v50
      });
    });
    return list6;
  }
  function fn14(arg67) {
    const v52 = Math.max(0, ...arg67.map(arg68 => arg68.score).filter(arg69 => arg69 != null));
    return [5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100].find(arg70 => arg70 >= v52) || Math.ceil(v52);
  }
  return {
    readFile: fn8,
    readXlsx: fn5,
    readDocxTables: fn6,
    parseText: fn7,
    detect: fn12,
    students: fn13,
    fullMark: fn14,
    splitGS: fn11,
    isNameLike: fn10
  };
});