/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const fn = arg => document.getElementById(arg);
  const str = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const list2 = ["كثرة الغياب.", "عدم التركيز أثناء الحصة.", "النوم أثناء الحصة.", "عدم استذكار الدروس.", "عدم إحضار الأدوات ومصدر التعلم.", "عدم متابعة الواجبات والتطبيقات."];
  const list3 = ["متابعة حل الواجبات على منصة قطر للتعلم.", "متابعة إحضار الأدوات ومصدر التعلم.", "متابعة تنظيم المراجعة اليومية للدروس.", "الالتزام بالحضور وعدم التغيب.", "التركيز أثناء الحصة وعدم النوم إطلاقًا."];
  const str2 = "……………………………";
  function fn2() {
    if (!profile.interview || typeof profile.interview !== "object") {
      profile.interview = {};
    }
    const v2 = profile.interview;
    if (!Array.isArray(v2.reasons)) {
      v2.reasons = list2.slice();
    }
    if (!Array.isArray(v2.agree)) {
      v2.agree = list3.slice();
    }
    if (typeof v2.coord !== "string") {
      v2.coord = "";
    }
    return v2;
  }
  const fn3 = () => {
    try {
      saveNow();
    } catch (v3) {
      console.warn(v3);
    }
  };
  let str3 = "";
  function fn4() {
    const el = document.querySelector("input[name=\"school_type\"]:checked");
    return (el ? el.value : profile.school && profile.school.type) === "girls";
  }
  function fn5() {
    const v4 = fn4();
    return {
      title: "مقابلة فردية مع " + (v4 ? "طالبة" : "طالب") + " لمناقشة أسباب وعلاج تدنّي نسبة التحصيل",
      student: v4 ? "الطالبة:" : "الطالب:",
      reasons: "أولًا: الأسباب:",
      agree: "ثانيًا: ما تم الاتفاق عليه خلال المقابلة و" + (v4 ? "تعهّدت به الطالبة" : "تعهّد به الطالب") + " لعلاج تدنّي التحصيل:",
      sign: v4 ? "توقيع الطالبة:" : "توقيع الطالب:",
      teacher: v4 ? "معلمة الفصل:" : "معلم الفصل:",
      coord: "منسق المادة:"
    };
  }
  const fn6 = () => (fn("subject").value || profile.subject || "").trim();
  const fn7 = () => fn6() ? "قسم " + fn6().replace(/^(?:ال)?قسم\s+/, "") : "";
  const fn8 = arg2 => {
    arg2 = (arg2 || "").trim();
    if (!arg2) {
      return "";
    } else if (/^(أ|أ\.|أ\/|الأستاذ|الأستاذة|د\.)\s*/.test(arg2)) {
      return arg2;
    } else {
      return "أ. " + arg2;
    }
  };
  function fn9() {
    if (!str3) {
      return null;
    }
    const date2 = new Date(str3 + "T12:00:00");
    if (isNaN(date2)) {
      return null;
    }
    let str7 = "";
    try {
      str7 = date2.toLocaleDateString("ar", {
        weekday: "long"
      });
    } catch (v5) {}
    return {
      day: str7,
      date: date2.getDate() + " / " + (date2.getMonth() + 1) + " / " + date2.getFullYear() + "م"
    };
  }
  let str4 = "";
  function fn10(arg3) {
    const v6 = arg3 && arg3.grade || str4 || fn("grade").value || "";
    const v7 = arg3 && arg3.section ? String(arg3.section).trim() : "";
    if (v7.includes("/")) {
      return (arg3 && arg3.grade ? arg3.grade + " " : "") + "‪" + v7 + "‬";
    }
    if (v6 && v7) {
      return v6 + " / " + v7;
    } else {
      return v6 || v7;
    }
  }
  let v = null;
  const str5 = "\nbody.iv-on .q-layout, body.iv-on #marks_badge, body.iv-on #counter, body.iv-on #kbdBtn, body.iv-on #fill { display: none !important; }\nbody.iv-on .iv-sheet-sec > .grid > *:not(.iv-keep), body.iv-on .closing-box { display: none !important; }\n#iv_section .iv-list { display: grid; gap: 6px; margin: 6px 0 10px; }\n#iv_section .iv-row { display: flex; gap: 6px; align-items: center; }\n#iv_section .iv-row .iv-box { font-size: 20px; line-height: 1; color: #666; }\n#iv_section .iv-row input { flex: 1; }\n#iv_section .iv-head { display: flex; gap: 8px; align-items: center; justify-content: space-between; flex-wrap: wrap; margin-top: 12px; }\n#iv_section .iv-head h3 { margin: 0; font-size: 16px; }\n#iv_section .iv-day { font-weight: bold; margin-inline-start: 6px; }\n#iv_section .iv-dept { font-weight: bold; }\n.iv-page { background: #fff; color: #000; width: 794px; min-height: 1123px; box-sizing: border-box; padding: 40px 48px; margin: 0 auto 16px; font-family: 'Sakkal Majalla', 'Traditional Arabic', serif; font-size: 21px; border: 1px solid #ccc; direction: rtl; }\n.iv-page .h { display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; border-bottom: 1px solid #000; padding-bottom: 6px; text-align: center; }\n.iv-page .h img { max-width: 190px; max-height: 70px; }\n.iv-page .h b { font-size: 26px; }\n.iv-page .t { text-align: center; font-weight: bold; font-size: 23px; margin: 14px 0 10px; }\n.iv-page .ln { display: flex; justify-content: space-between; margin: 6px 0; }\n.iv-page .ln span { white-space: pre; }\n.iv-page h4 { font-size: 22px; margin: 18px 0 8px; }\n.iv-page .rs { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px 12px; }\n.iv-page .bx { font-family: 'Segoe UI Symbol', sans-serif; font-size: 22px; margin-inline-end: 6px; }\n.iv-page .ag div { margin: 6px 0; }\n.iv-page .sg { display: grid; grid-template-columns: 1fr 1fr; margin-top: 34px; gap: 10px; }\n.iv-page .sg b { display: block; }\n.iv-page .ft { border-top: 1px solid #000; margin-top: 40px; padding-top: 4px; display: flex; justify-content: space-between; font-size: 17px; }\n";
  function fn11(arg4) {
    if (v) {
      if (v.parentNode !== arg4) {
        arg4.appendChild(v);
      }
      return v;
    }
    const styleEl = document.createElement("style");
    styleEl.textContent = str5;
    document.head.appendChild(styleEl);
    if (fn2().on) {
      fn2().on = false;
      fn3();
    }
    v = document.createElement("div");
    v.id = "iv_section";
    v.innerHTML = "\n  <div class=\"grid\">\n    <label>التاريخ <span class=\"hint-inline\">(اختياري — إن تركته يُطبع فارغًا)</span><input id=\"iv_date\" type=\"date\"></label>\n    <div class=\"field\"><span class=\"field-label\">في أعلى الورقة</span><span id=\"iv_deptView\" class=\"iv-dept\"></span><span id=\"iv_dayView\" class=\"iv-day\"></span></div>\n  </div>\n  <details class=\"iv-items\"><summary>بنود المقابلة (الأسباب وما تم الاتفاق عليه)</summary>\n  <div class=\"iv-head\"><h3>أولًا: الأسباب</h3><span><button type=\"button\" class=\"mini soft\" data-add=\"reasons\">+ إضافة بند</button></span></div>\n  <div class=\"iv-list\" id=\"iv_reasons\"></div>\n  <div class=\"iv-head\"><h3>ثانيًا: ما تم الاتفاق عليه</h3><span><button type=\"button\" class=\"mini soft\" data-add=\"agree\">+ إضافة بند</button></span></div>\n  <div class=\"iv-list\" id=\"iv_agree\"></div>\n  <p><button type=\"button\" class=\"mini danger-mini\" id=\"iv_reset\">استعادة البنود الأصلية</button></p></details>";
    arg4.appendChild(v);
    fn("iv_date").addEventListener("input", () => {
      str3 = fn("iv_date").value;
      fn13();
    });
    fn("subject").addEventListener("input", fn13);
    v.querySelectorAll("[data-add]").forEach(arg5 => arg5.addEventListener("click", () => {
      fn2()[arg5.dataset.add].push("");
      fn3();
      fn12(arg5.dataset.add);
    }));
    fn("iv_reset").addEventListener("click", () => {
      if (!confirm("استعادة بنود «الأسباب» و«ما تم الاتفاق عليه» الأصلية؟ ستُحذف التعديلات التي أجريتها عليها.")) {
        return;
      }
      const v8 = fn2();
      v8.reasons = list2.slice();
      v8.agree = list3.slice();
      fn3();
      fn12();
    });
    fn12();
    fn13();
    return v;
  }
  function fn12(arg6) {
    for (const v9 of arg6 ? [arg6] : ["reasons", "agree"]) {
      const v10 = fn(v9 === "reasons" ? "iv_reasons" : "iv_agree");
      v10.textContent = "";
      fn2()[v9].forEach((arg7, arg8) => {
        const divEl = document.createElement("div");
        divEl.className = "iv-row";
        const spanEl = document.createElement("span");
        spanEl.className = "iv-box";
        spanEl.textContent = "☐";
        const inputEl = document.createElement("input");
        inputEl.value = arg7;
        inputEl.addEventListener("input", () => {
          fn2()[v9][arg8] = inputEl.value;
          fn3();
        });
        const buttonEl = document.createElement("button");
        buttonEl.type = "button";
        buttonEl.className = "mini soft";
        buttonEl.textContent = "▲";
        buttonEl.title = "إلى أعلى";
        buttonEl.disabled = arg8 === 0;
        buttonEl.addEventListener("click", () => {
          const v11 = fn2()[v9];
          [v11[arg8 - 1], v11[arg8]] = [v11[arg8], v11[arg8 - 1]];
          fn3();
          fn12(v9);
        });
        const buttonEl2 = document.createElement("button");
        buttonEl2.type = "button";
        buttonEl2.className = "mini danger-mini";
        buttonEl2.textContent = "حذف";
        buttonEl2.addEventListener("click", () => {
          fn2()[v9].splice(arg8, 1);
          fn3();
          fn12(v9);
        });
        divEl.append(spanEl, inputEl, buttonEl, buttonEl2);
        v10.appendChild(divEl);
      });
    }
  }
  function fn13() {
    if (!v) {
      return;
    }
    fn("iv_deptView").textContent = fn7() || "(اكتب اسم المادة في بيانات المعلم)";
    const v12 = fn9();
    fn("iv_dayView").textContent = v12 ? "— " + v12.day + " " + v12.date : "";
  }
  function fn14() {
    const list4 = [];
    if (!fn6()) {
      list4.push("اكتب اسم المادة (يظهر في أعلى الورقة: «قسم …»).");
    }
    const v13 = fn2();
    if (!v13.reasons.some(arg9 => arg9.trim())) {
      list4.push("أضف بندًا واحدًا على الأقل في «أولًا: الأسباب».");
    }
    if (!v13.agree.some(arg10 => arg10.trim())) {
      list4.push("أضف بندًا واحدًا على الأقل في «ثانيًا: ما تم الاتفاق عليه».");
    }
    return list4;
  }
  const fn15 = arg11 => String(arg11).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const str6 = "Sakkal Majalla";
  const fn16 = (arg12 = {}) => {
    const v14 = arg12.font || str6;
    const v15 = arg12.sz || 32;
    return "<w:rPr><w:rFonts w:ascii=\"" + v14 + "\" w:hAnsi=\"" + v14 + "\" w:eastAsia=\"" + v14 + "\" w:cs=\"" + v14 + "\"/>" + (arg12.b ? "<w:b/><w:bCs/>" : "") + (arg12.u ? "<w:u w:val=\"single\"/>" : "") + "<w:sz w:val=\"" + v15 + "\"/><w:szCs w:val=\"" + v15 + "\"/><w:rtl/><w:lang w:val=\"en-US\" w:bidi=\"ar-QA\"/></w:rPr>";
  };
  const fn17 = (arg13, arg14) => "<w:r>" + fn16(arg14) + "<w:t xml:space=\"preserve\">" + fn15(arg13) + "</w:t></w:r>";
  const fn18 = () => fn17("☐", {
    font: "Segoe UI Symbol",
    sz: 34
  }) + fn17(" ");
  const fn19 = (arg15, arg16 = {}) => "<w:p><w:pPr>" + (arg16.keep ? "<w:keepNext/>" : "") + "<w:keepLines/><w:widowControl w:val=\"0\"/><w:bidi/><w:spacing w:before=\"" + (arg16.before || 0) + "\" w:after=\"" + (arg16.after || 0) + "\" w:line=\"" + (arg16.line || 480) + "\" w:lineRule=\"atLeast\"/>" + (arg16.jc ? "<w:jc w:val=\"" + arg16.jc + "\"/>" : "") + fn16(arg16) + "</w:pPr>" + arg15 + "</w:p>";
  const fn20 = arg17 => "<w:tblPr><w:bidiVisual/><w:tblW w:w=\"" + arg17 + "\" w:type=\"dxa\"/><w:jc w:val=\"center\"/><w:tblBorders><w:top w:val=\"nil\"/><w:left w:val=\"nil\"/><w:bottom w:val=\"nil\"/><w:right w:val=\"nil\"/><w:insideH w:val=\"nil\"/><w:insideV w:val=\"nil\"/></w:tblBorders><w:tblLayout w:type=\"fixed\"/><w:tblCellMar><w:top w:w=\"0\" w:type=\"dxa\"/><w:left w:w=\"60\" w:type=\"dxa\"/><w:bottom w:w=\"0\" w:type=\"dxa\"/><w:right w:w=\"60\" w:type=\"dxa\"/></w:tblCellMar><w:tblLook w:val=\"0000\" w:firstRow=\"0\" w:lastRow=\"0\" w:firstColumn=\"0\" w:lastColumn=\"0\" w:noHBand=\"1\" w:noVBand=\"1\"/></w:tblPr>";
  function fn21(arg18, arg19) {
    const v16 = arg19.reduce((arg20, arg21) => arg20 + arg21, 0);
    return "<w:tbl>" + fn20(v16) + "<w:tblGrid>" + arg19.map(arg22 => "<w:gridCol w:w=\"" + arg22 + "\"/>").join("") + "</w:tblGrid>" + arg18.map(arg23 => "<w:tr><w:trPr><w:cantSplit/><w:jc w:val=\"center\"/></w:trPr>" + arg23.map((arg24, arg25) => "<w:tc><w:tcPr><w:tcW w:w=\"" + arg19[arg25] + "\" w:type=\"dxa\"/><w:vAlign w:val=\"top\"/></w:tcPr>" + (arg24 || fn19("")) + "</w:tc>").join("") + "</w:tr>").join("") + "</w:tbl>";
  }
  const num = 10206;
  function fn22(arg26, arg27, arg28) {
    const v17 = fn2();
    const v18 = fn9();
    const v19 = arg26 && arg26.name ? arg26.name : "";
    const v20 = fn10(arg26);
    const v21 = profile.teacher && profile.teacher.name ? fn8(profile.teacher.name) : "";
    const v22 = fn8(v17.coord);
    let v23 = arg28;
    v23 += fn19(fn17(arg27.title, {
      b: true,
      sz: 34
    }), {
      jc: "center",
      before: 160,
      after: 120,
      sz: 34
    });
    v23 += fn21([[fn19(fn17("اليوم: ", {
      b: true
    }) + fn17(v18 && v18.day ? v18.day : str2)), fn19(fn17("التاريخ: ", {
      b: true
    }) + fn17(v18 ? v18.date : "      /       / 20      م"))], [fn19(fn17(arg27.student + " ", {
      b: true
    }) + fn17(v19 || str2)), fn19(fn17("الصف: ", {
      b: true
    }) + fn17(v20 || str2))]], [6206, 4000]);
    v23 += fn19(fn17(arg27.reasons, {
      b: true,
      sz: 34
    }), {
      before: 280,
      after: 80,
      sz: 34,
      keep: true
    });
    const v24 = v17.reasons.filter(arg29 => arg29.trim());
    const list5 = [];
    for (let num2 = 0; num2 < v24.length; num2 += 3) {
      list5.push([0, 1, 2].map(arg30 => v24[num2 + arg30] ? fn19(fn18() + fn17(v24[num2 + arg30].trim()), {
        after: 60
      }) : ""));
    }
    v23 += fn21(list5, [3402, 3402, 3402]);
    v23 += fn19(fn17(arg27.agree, {
      b: true,
      sz: 34
    }), {
      before: 300,
      after: 80,
      sz: 34,
      keep: true
    });
    for (const v25 of v17.agree.filter(arg31 => arg31.trim())) {
      v23 += fn19(fn18() + fn17(v25.trim()), {
        after: 40
      });
    }
    v23 += fn19("", {
      line: 300
    });
    v23 += fn21([["", fn19(fn17(arg27.sign + " ", {
      b: true
    }) + fn17("…………………………"), {
      before: 120
    })]], [5103, 5103]);
    v23 += fn21([[fn19(fn17(arg27.teacher + " ", {
      b: true
    }) + fn17(v21 || str2, {
      b: !!v21
    }), {
      before: 360
    }) + fn19(fn17("التوقيع: ", {
      b: true
    }) + fn17("…………………………"), {
      before: 120
    }), fn19(fn17(arg27.coord + " ", {
      b: true
    }) + fn17(v22 || str2, {
      b: !!v22
    }), {
      before: 360
    }) + fn19(fn17("التوقيع: ", {
      b: true
    }) + fn17("…………………………"), {
      before: 120
    })]], [5103, 5103]);
    return v23;
  }
  function fn23(arg32) {
    const v26 = profile.school && profile.school.name || "";
    let str8 = "";
    try {
      str8 = schoolYear();
    } catch (v27) {}
    const fn29 = (arg33, arg34) => "<w:tc><w:tcPr><w:tcW w:w=\"5103\" w:type=\"dxa\"/></w:tcPr>" + fn19(arg33 ? fn17(arg33, {
      sz: 26
    }) : "", {
      jc: arg34,
      line: 300,
      sz: 26
    }) + "</w:tc>";
    return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<w:ftr xmlns:w=\"http://schemas.openxmlformats.org/wordprocessingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"><w:tbl><w:tblPr><w:bidiVisual/><w:tblW w:w=\"" + num + "\" w:type=\"dxa\"/><w:jc w:val=\"center\"/><w:tblBorders><w:top w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"000000\"/><w:left w:val=\"nil\"/><w:bottom w:val=\"nil\"/><w:right w:val=\"nil\"/><w:insideH w:val=\"nil\"/><w:insideV w:val=\"nil\"/></w:tblBorders><w:tblLayout w:type=\"fixed\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"5103\"/><w:gridCol w:w=\"5103\"/></w:tblGrid><w:tr>" + fn29(v26, "center") + fn29(str8 ? "العام الدراسي ‎" + str8 + "‎" : "", "center") + "</w:tr></w:tbl><w:p/></w:ftr>";
  }
  async function fn24(arg35) {
    const v28 = fn5();
    const v29 = engineSheet();
    v29.questions = [];
    const result = await SheetEngine.buildDocx(v29, assets());
    const result2 = await JSZip.loadAsync(result.bytes);
    const result3 = await result2.file("word/document.xml").async("string");
    const v30 = new DOMParser().parseFromString(result3, "application/xml");
    const str9 = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
    const v31 = v30.getElementsByTagNameNS(str9, "body")[0];
    const v32 = [...v31.children].find(arg36 => arg36.localName === "tbl");
    const v33 = [...v31.children].find(arg37 => arg37.localName === "sectPr");
    const v34 = [...v32.getElementsByTagNameNS(str9, "tr")[0].children].filter(arg38 => arg38.localName === "tc");
    const v35 = v34[1];
    [...v35.children].filter(arg39 => arg39.localName === "p").forEach(arg40 => v35.removeChild(arg40));
    const v36 = new DOMParser().parseFromString("<w:root xmlns:w=\"" + str9 + "\">" + fn19(fn17(fn7(), {
      b: true,
      sz: 36
    }), {
      jc: "center",
      sz: 36
    }) + "</w:root>", "application/xml").documentElement.firstChild;
    v35.appendChild(v30.importNode(v36, true));
    const xMLSerializer = new XMLSerializer();
    const v37 = xMLSerializer.serializeToString(v32).replace(/ xmlns:\w+="[^"]*"/g, "");
    const v38 = xMLSerializer.serializeToString(v33).replace(/ xmlns:\w+="[^"]*"/g, "");
    const v39 = arg35 && arg35.length ? arg35 : [null];
    let num3 = 1;
    const v40 = v39.map((arg41, arg42) => {
      const v42 = v37.replace(/(<wp:docPr id=")\d+/g, (arg43, arg44) => arg44 + num3++).replace(/(<pic:cNvPr id=")\d+/g, (arg45, arg46) => arg46 + num3++);
      return (arg42 ? "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"20\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/></w:rPr></w:pPr><w:r><w:rPr><w:sz w:val=\"2\"/></w:rPr><w:br w:type=\"page\"/></w:r></w:p>" : "") + fn22(arg41, v28, v42);
    });
    const v41 = result3.slice(0, result3.indexOf("<w:body>") + "<w:body>".length);
    result2.file("word/document.xml", v41 + v40.join("") + v38 + "</w:body></w:document>");
    result2.file("word/footer1.xml", fn23());
    result2.remove("customXml");
    const result4 = await result2.file("word/_rels/document.xml.rels").async("string");
    result2.file("word/_rels/document.xml.rels", result4.replace(/<Relationship [^>]*customXml[^>]*\/>/g, ""));
    const result5 = await result2.file("[Content_Types].xml").async("string");
    result2.file("[Content_Types].xml", result5.replace(/<Override [^>]*customXml[^>]*\/>/g, ""));
    return result2.generateAsync({
      type: "uint8array",
      compression: "DEFLATE"
    });
  }
  function fn25(arg47) {
    arg47 = arg47 || str4 || fn("grade").value;
    return "مقابلة فردية" + (fn6() ? " - " + fn6() : "") + (arg47 ? " - " + arg47 : "");
  }
  async function fn26(arg48, arg49) {
    if (AwraqLocal && AwraqLocal.on) {
      try {
        const result6 = await AwraqLocal.exportDocx(arg48, arg49, "إجراءات الخطة العلاجية");
        return result6 && result6.path || "";
      } catch (v43) {
        console.warn(v43);
      }
    }
    download(arg48, arg49, str);
    return "";
  }
  const fn27 = arg50 => arg50 === 1 ? "نسخة واحدة" : arg50 === 2 ? "نسختان" : arg50 <= 10 ? arg50 + " نسخ" : arg50 + " نسخة";
  async function fn28(arg51, arg52) {
    showError("");
    const v44 = fn14();
    if (v44.length) {
      showError(v44.join("\n"));
      return false;
    }
    str4 = arg52 || "";
    setStatus("جارٍ إنشاء ملف المقابلة…");
    try {
      const v45 = arg51 && arg51.length ? [{
        list: arg51,
        suffix: " (بالأسماء)"
      }] : [{
        list: null,
        suffix: " (بدون اسم)"
      }];
      const list6 = [];
      let str10 = "";
      for (const v46 of v45) {
        const result7 = await fn24(v46.list);
        const v47 = safeName(fn25(arg52) + v46.suffix) + ".docx";
        const result8 = await fn26(result7, v47);
        if (result8 && !str10) {
          str10 = result8;
        }
        list6.push(v47);
      }
      setStatus("تم إنشاء الملف: " + list6[0] + (arg51 && arg51.length ? " (" + fn27(arg51.length) + ")" : ""), "ok");
      if (str10) {
        const buttonEl3 = document.createElement("button");
        buttonEl3.type = "button";
        buttonEl3.className = "mini ok-folder";
        buttonEl3.textContent = "فتح المجلد";
        buttonEl3.addEventListener("click", () => AwraqLocal.open(str10));
        fn("status").append(" ", buttonEl3);
        try {
          if (AwraqLocal.exported) {
            AwraqLocal.exported(list6, str10);
          }
        } catch (v48) {
          console.warn(v48);
        }
      }
      return true;
    } catch (v49) {
      console.error(v49);
      showError("تعذّر إنشاء ملف المقابلة: " + (v49 && v49.message || v49));
      setStatus("");
      return false;
    }
  }
  window.AwraqInterview = {
    isOn: () => false,
    setOn: () => {},
    build: fn24,
    mount: fn11,
    exportIV: fn28,
    refresh: () => fn13()
  };
})();