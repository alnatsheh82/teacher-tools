/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg) {
  'use strict';

  const str = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const fn = () => arg.ExamEngine;
  const num = 131;
  const list = ["القرآن", "الحديث", "العقيدة", "الفقه", "السيرة", "الآداب"];
  const obj = {
    F072: "ﷺ",
    F074: "﵁",
    F029: "﴿",
    F028: "﴾",
    F073: "﵂",
    F075: "﵄",
    F076: "﵃"
  };
  const v = /^(C00000|FF0000|C0504D|E00000|CC0000)$/i;
  const fn2 = (arg2, arg3) => [...arg2.childNodes].filter(arg4 => arg4.nodeType === 1 && arg4.namespaceURI === str && arg4.localName === arg3);
  function fn3(arg5, arg6) {
    for (let v5 = arg5.parentNode; v5 && v5 !== arg6; v5 = v5.parentNode) {
      if (v5.localName === "txbxContent" || v5.localName === "Fallback" || v5.localName === "pict" || v5.localName === "drawing") {
        return true;
      }
    }
    return false;
  }
  function fn4(arg7) {
    const list2 = [];
    for (const v6 of arg7.getElementsByTagNameNS(str, "r")) {
      if (fn3(v6, arg7)) {
        continue;
      }
      const v7 = v6.getElementsByTagNameNS(str, "color")[0];
      const v8 = !!v7 && !!v.test(v7.getAttributeNS(str, "val") || v7.getAttribute("w:val") || "");
      let str2 = "";
      for (const v9 of v6.childNodes) {
        if (v9.nodeType !== 1) {
          continue;
        }
        if (v9.localName === "t") {
          str2 += v9.textContent;
        } else if (v9.localName === "tab") {
          str2 += " ";
        } else if (v9.localName === "sym") {
          const v10 = (v9.getAttributeNS(str, "char") || v9.getAttribute("w:char") || "").toUpperCase();
          str2 += obj[v10] || "";
        }
      }
      if (str2) {
        list2.push({
          t: str2,
          red: v8
        });
      }
    }
    return list2;
  }
  const fn5 = arg8 => fn4(arg8).map(arg9 => arg9.t).join("");
  const fn6 = arg10 => fn8(arg10.textContent.replace(/\u200f/g, ""));
  const fn7 = arg11 => fn2(arg11, "p").map(fn5).join("\n").trim();
  const fn8 = arg12 => String(arg12).replace(/‏|‎/g, "").replace(/[ \t ]+/g, " ").replace(/ *\n */g, "\n").trim();
  const v2 = /[.…]{4,}/g;
  const fn9 = arg13 => fn8(String(arg13).replace(v2, " "));
  const fn10 = arg14 => (String(arg14).match(v2) || []).reduce((arg15, arg16) => arg15 + arg16.length, 0);
  const fn11 = arg17 => /^\s*[\d٠-٩]+([.,٫][\d٠-٩]+)?\s*$/.test(arg17);
  const fn12 = arg18 => parseFloat(String(arg18).replace(/[٠-٩]/g, arg19 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg19)).replace(/[,٫]/, "."));
  const v3 = /^\s*\(\s*[أابجدهـو]\s*\)\s*/;
  const v4 = /[\["“”']*\s*يكتفى\s+بنقطة\s+واحدة\s*[\]"“”']*/;
  const fn13 = arg20 => [...arg20.getElementsByTagNameNS(str, "shd")].some(arg21 => /^000000$/i.test(arg21.getAttributeNS(str, "fill") || arg21.getAttribute("w:fill") || ""));
  function fn14(arg22) {
    const v11 = list.findIndex(arg23 => arg22.includes(arg23));
    return v11;
  }
  function fn15(arg24) {
    const v12 = fn2(arg24, "tr");
    const v13 = fn2(v12[0], "tc");
    const v14 = fn8(fn7(v13[v13.length - 1]));
    const list3 = [];
    const obj2 = {
      stem: v14,
      choices: list3,
      correct: -1
    };
    v12.slice(1, 5).forEach((arg25, arg26) => {
      const v15 = fn2(arg25, "tc");
      list3.push(fn8(fn7(v15[v15.length - 1])).replace(/[.。]\s*$/, ""));
      if (v15.length > 2 && fn13(v15[1])) {
        obj2.correct = arg26;
      }
    });
    return obj2;
  }
  function fn16(arg27, arg28) {
    const v16 = fn2(arg27, "p");
    const obj3 = {
      type: "free",
      text: "",
      marks: arg28 || 1,
      lines: 2,
      answer: "",
      onePoint: false
    };
    const list4 = [];
    const list5 = [];
    let num2 = 0;
    let v17 = null;
    for (const v18 of v16) {
      let v19 = fn4(v18);
      const v20 = v19.map(arg29 => arg29.t).join("");
      if (!v20.trim()) {
        continue;
      }
      if (/^[\s\d٠-٩]+$/.test(v20)) {
        continue;
      }
      if (v4.test(v20)) {
        obj3.onePoint = true;
        v19 = v19.map(arg30 => ({
          ...arg30,
          t: arg30.t.replace(v4, "")
        }));
      }
      const v21 = v19.filter(arg31 => arg31.t.replace(/[\s\d٠-٩.…\-–]/g, ""));
      const v22 = v21.length && v21.every(arg32 => arg32.red);
      num2 += fn10(v20);
      if (v17) {
        v17.push(...v19, {
          t: " ",
          red: false
        });
        continue;
      }
      if (/أكمل\s+(كتابة\s+)?الحديث/.test(v20) && !v22) {
        obj3.type = "hadith";
        obj3.prompt = fn8(v20.replace(v3, "").replace(v4, "")) || fn().HADITH_PROMPT;
        v17 = [];
        continue;
      }
      if (v22) {
        list5.push(fn8(v19.map(arg33 => arg33.t).join("").replace(/\s{3,}/g, "\n")));
      } else {
        list4.push(fn9(v19.filter(arg34 => !arg34.red).map(arg35 => arg35.t).join("")));
      }
    }
    if (v17) {
      const v23 = v17.some(arg36 => arg36.red && arg36.t.trim());
      let str3 = "";
      let str4 = "";
      const fn23 = () => {
        if (str4.trim()) {
          str3 += " *" + str4.trim() + "* ";
        }
        str4 = "";
      };
      for (const v24 of v17) {
        if (v24.red && v24.t.trim()) {
          str4 += v24.t;
        } else if (str4 && !v24.t.trim()) {
          str4 += v24.t;
        } else {
          fn23();
          str3 += v24.t;
        }
      }
      fn23();
      obj3.text = v23 ? fn8(str3) : fn8(str3.replace(v2, " ... "));
      obj3.lines = Math.max(1, Math.round(num2 / num)) || 2;
      if (list4.length) {
        obj3.text = fn8(list4.join("\n") + "\n" + obj3.text);
      }
      return obj3;
    }
    obj3.text = fn8(list4.join("\n").replace(v3, ""));
    obj3.answer = list5.join("\n");
    obj3.lines = Math.min(12, Math.max(1, Math.ceil(num2 / num))) || 2;
    if (!num2) {
      obj3.lines = 0;
    }
    return obj3;
  }
  function fn17(arg37, arg38, arg39) {
    let v25 = null;
    let num3 = 0;
    for (const v26 of fn2(arg37, "tr")) {
      const v27 = fn2(v26, "tc");
      const v28 = v27.map(arg40 => fn8(arg40.textContent.replace(/‏/g, "")));
      if (v27.length >= 2 && fn11(fn6(v27[0]))) {
        v25 = {
          stem: fn8(v27.slice(1).map(fn7).join(" ")),
          branches: []
        };
        if (fn11(v25.stem)) {
          v25.stem = "";
        }
        arg38.push({
          d: arg39,
          q: v25
        });
        continue;
      }
      if (!v25) {
        continue;
      }
      const v29 = v28.join("").trim();
      if (!v29 || fn11(v29)) {
        if (fn11(v29)) {
          num3 = fn12(v29);
        }
        continue;
      }
      if (v27.length === 1) {
        const v30 = fn16(v27[0], num3);
        if (v30.text || v30.answer) {
          v25.branches.push(v30);
        }
        num3 = 0;
      }
    }
  }
  function fn18(arg41) {
    const v31 = new DOMParser().parseFromString(arg41, "application/xml");
    const v32 = v31.getElementsByTagNameNS(str, "body")[0];
    const obj4 = {
      mcq: [],
      essay: []
    };
    let v33 = null;
    let v34 = -1;
    for (const v36 of v32.childNodes) {
      if (v36.nodeType !== 1) {
        continue;
      }
      if (v36.localName === "p") {
        const v38 = fn5(v36).replace(/[\d٠-٩]/g, "").trim();
        const v39 = v36.textContent;
        if (v39.includes("الأسئلة الموضوعية")) {
          v33 = "mcq";
          v34 = -1;
          continue;
        }
        if (v39.includes("الأسئلة المقالية")) {
          v33 = "essay";
          v34 = -1;
          continue;
        }
        if (v33 && v38.length < 70 && /^(أولا|ثانيا|ثالثا|رابعا|خامسا|سادسا|سابعا)/.test(v38.replace(/[ًٌٍَُِّْ]/g, ""))) {
          const v40 = fn14(v38);
          if (v40 >= 0) {
            v34 = v40;
          }
        }
        continue;
      }
      if (v36.localName !== "tbl" || !v33) {
        continue;
      }
      const v37 = fn2(v36, "tr");
      if (v33 === "mcq") {
        if (v37.length >= 5 && fn2(v37[0], "tc").length && fn11(fn6(fn2(v37[0], "tc")[0]))) {
          obj4.mcq.push({
            d: Math.max(0, v34),
            q: fn15(v36)
          });
        }
      } else {
        fn17(v36, obj4.essay, Math.max(0, v34));
      }
    }
    const v35 = obj4.mcq.some(arg42 => arg42.q.correct >= 0) || obj4.essay.some(arg43 => arg43.q.branches.some(arg44 => arg44.answer || /\*/.test(arg44.text)));
    return {
      res: obj4,
      isKey: v35
    };
  }
  const fn19 = arg45 => String(arg45).replace(/[ً-ٰٟ\s.:؟?،,"«»]/g, "");
  function fn20(arg46, arg47) {
    arg46.essay.forEach((arg48, arg49) => {
      const v41 = arg47.essay[arg49];
      if (!v41) {
        return;
      }
      arg48.q.branches.forEach((arg50, arg51) => {
        const v42 = v41.q.branches[arg51];
        if (!v42) {
          return;
        }
        if (!arg50.lines && v42.lines) {
          arg50.lines = v42.lines;
        }
      });
    });
  }
  const fn21 = (arg52, arg53) => arg52.mcq.length === arg53.mcq.length && arg52.essay.length === arg53.essay.length && (!arg52.mcq.length || fn19(arg52.mcq[0].q.stem) === fn19(arg53.mcq[0].q.stem)) && (!arg52.essay.length || fn19((arg52.essay[0].q.branches[0] || {}).text || "").slice(0, 30) === fn19((arg53.essay[0].q.branches[0] || {}).text || "").slice(0, 30));
  async function fn22(arg54) {
    const list6 = [];
    for (const v43 of arg54) {
      try {
        try {
          const result2 = await fn().read(v43.bytes);
          const list8 = [];
          (result2.mcq || []).forEach((arg55, arg56) => arg55.forEach(arg57 => list8.push({
            kind: "mcq",
            d: arg56,
            q: arg57
          })));
          (result2.essay || []).forEach((arg58, arg59) => arg58.forEach(arg60 => list8.push({
            kind: "essay",
            d: arg59,
            q: arg60
          })));
          list6.push({
            name: v43.name,
            tool: true,
            isKey: true,
            items: list8
          });
          continue;
        } catch (v47) {}
        const result = await arg.JSZip.loadAsync(v43.bytes);
        const v44 = result.file("word/document.xml");
        if (!v44) {
          throw Error("ليس ملف Word صالحًا.");
        }
        const {
          res: v45,
          isKey: v46
        } = fn18(await v44.async("string"));
        list6.push({
          name: v43.name,
          isKey: v46,
          res: v45
        });
      } catch (v48) {
        list6.push({
          name: v43.name,
          error: v48.message || String(v48)
        });
      }
    }
    const set = new Set();
    for (const v49 of list6.filter(arg61 => arg61.res && arg61.isKey)) {
      const v50 = list6.find(arg62 => arg62.res && !arg62.isKey && !set.has(arg62) && fn21(v49.res, arg62.res));
      if (v50) {
        fn20(v49.res, v50.res);
        set.add(v50);
        v49.pair = v50.name;
      }
    }
    const list7 = [];
    for (const v51 of list6) {
      if (set.has(v51)) {
        continue;
      }
      if (v51.error || v51.tool) {
        list7.push(v51);
        continue;
      }
      const list9 = [];
      v51.res.mcq.forEach(({
        d: arg63,
        q: arg64
      }) => list9.push({
        kind: "mcq",
        d: arg63,
        q: arg64
      }));
      v51.res.essay.forEach(({
        d: arg65,
        q: arg66
      }) => {
        arg66.branches.forEach(arg67 => {
          if (!arg67.lines) {
            arg67.lines = 2;
          }
        });
        if (arg66.branches.length) {
          list9.push({
            kind: "essay",
            d: arg65,
            q: arg66
          });
        }
      });
      list7.push({
        name: v51.name,
        pair: v51.pair,
        isKey: v51.isKey,
        items: list9
      });
    }
    return list7;
  }
  arg.ExamImporter = {
    parseFiles: fn22,
    parseMinistry: fn18
  };
})(typeof window !== "undefined" ? window : globalThis);