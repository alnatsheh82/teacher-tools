/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const fn = arg => document.getElementById(arg);
  const str = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const str2 = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const str3 = "urn:rm";
  const num = 0.9;
  const num2 = 0.7;
  const num3 = 0.5;
  const list = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
  const obj = {
    "منتصف الفصل الدراسي الأول": 1,
    "نهاية الفصل الدراسي الأول": 2,
    "التقييم الرئيسي لنهاية الفصل الأول": 2,
    "منتصف الفصل الدراسي الثاني": 3,
    "نهاية الفصل الدراسي الثاني": 4,
    "التقييم الرئيسي لنهاية الفصل الثاني": 4,
    "الدور الأول": 5,
    "نهاية العام بعد الدور الثاني": 6
  };
  const obj2 = {
    1: "نهاية الفصل الدراسي الأول",
    2: "منتصف الفصل الدراسي الثاني",
    3: "نهاية الفصل الدراسي الثاني",
    4: "الدور الأول"
  };
  function fn2() {
    if (!profile.remedial || typeof profile.remedial !== "object") {
      profile.remedial = {};
    }
    const v4 = profile.remedial;
    if (!Array.isArray(v4.tests)) {
      v4.tests = [];
    }
    if (v4.p31 !== "AB") {
      v4.p31 = "B";
    }
    if (typeof v4.deputy !== "string") {
      v4.deputy = "";
    }
    return v4;
  }
  function fn3() {
    return profile.interview && profile.interview.coord || "";
  }
  function fn4(arg2) {
    if (!profile.interview || typeof profile.interview !== "object") {
      profile.interview = {};
    }
    profile.interview.coord = arg2;
  }
  const fn5 = () => {
    try {
      saveNow();
    } catch (v5) {
      console.warn(v5);
    }
  };
  const fn6 = arg3 => String(arg3 || "").replace(/[​-‏‪-‮ـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
  const fn7 = arg4 => String(arg4 == null ? "" : arg4).replace(/[​-‍⁠﻿]/g, "").trim();
  const fn8 = arg5 => new DOMParser().parseFromString(arg5, "application/xml");
  function fn9(arg6) {
    const v6 = /^([A-Z]+)(\d+)$/.exec(arg6);
    if (v6) {
      return [v6[1], +v6[2]];
    } else {
      return [null, 0];
    }
  }
  async function fn10(arg7, arg8, arg9) {
    const v7 = arg7.file(arg8);
    if (!v7) {
      return {};
    }
    const v8 = fn8(await v7.async("string"));
    const obj3 = {};
    for (const v9 of v8.getElementsByTagName("c")) {
      const v10 = v9.getAttribute("r");
      const v11 = v9.getAttribute("t");
      const v12 = v9.getElementsByTagName("v")[0];
      let v13 = null;
      if (v11 === "s") {
        v13 = v12 ? arg9[+v12.textContent] : null;
      } else if (v11 === "inlineStr") {
        v13 = [...v9.getElementsByTagName("t")].map(arg10 => arg10.textContent).join("");
      } else if (v11 === "str" || v11 === "e") {
        v13 = v12 ? v12.textContent : null;
      } else if (v11 === "b") {
        v13 = v12 ? v12.textContent === "1" : null;
      } else if (v12) {
        const v14 = parseFloat(v12.textContent);
        v13 = isNaN(v14) ? v12.textContent : v14;
      }
      if (v13 !== null && v13 !== "") {
        obj3[v10] = v13;
      }
    }
    return obj3;
  }
  async function fn11(arg11) {
    const result = await JSZip.loadAsync(await arg11.arrayBuffer());
    const v15 = fn8(await result.file("xl/workbook.xml").async("string"));
    const v16 = result.file("xl/_rels/workbook.xml.rels");
    const v17 = v16 ? fn8(await v16.async("string")) : null;
    const obj4 = {};
    if (v17) {
      for (const v27 of v17.getElementsByTagName("Relationship")) {
        obj4[v27.getAttribute("Id")] = v27.getAttribute("Target");
      }
    }
    const obj5 = {};
    for (const v28 of v15.getElementsByTagName("sheet")) {
      const v29 = v28.getAttribute("r:id") || v28.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      let v30 = obj4[v29] || "";
      v30 = v30.replace(/^\/?xl\//, "").replace(/^\//, "");
      obj5[v28.getAttribute("name")] = "xl/" + v30;
    }
    const list3 = [];
    const v18 = result.file("xl/sharedStrings.xml");
    if (v18) {
      const v31 = fn8(await v18.async("string"));
      for (const v32 of v31.getElementsByTagName("si")) {
        let str7 = "";
        for (const v33 of v32.getElementsByTagName("t")) {
          if (!v33.closest || !v33.closest("rPh")) {
            str7 += v33.textContent;
          }
        }
        list3.push(str7);
      }
    }
    const v19 = Object.keys(obj5).find(arg12 => arg12.trim() === "تصنيف الأداء");
    if (!v19) {
      throw new Error("الملف «" + arg11.name + "» ليس كشف «تصنيف الأداء» (لا توجد فيه ورقة بهذا الاسم).");
    }
    const result2 = await fn10(result, obj5[v19], list3);
    const v20 = Object.keys(obj5).find(arg13 => arg13.trim() === "الإعدادات");
    const v21 = v20 ? await fn10(result, obj5[v20], list3) : {};
    const v22 = fn7(result2.B6);
    const v23 = fn7(result2.E6);
    let v24 = typeof result2.E13 === "number" ? result2.E13 : 0;
    if (!v24) {
      for (let num5 = 9; num5 <= 16; num5++) {
        if (fn7(v21["B" + num5]) === v22 && typeof v21["C" + num5] === "number") {
          v24 = v21["C" + num5];
        }
      }
    }
    const list4 = [];
    let num4 = 14;
    for (const v34 in result2) {
      const [, v35] = fn9(v34);
      if (v35 > num4) {
        num4 = v35;
      }
    }
    for (let num6 = 14; num6 <= num4; num6++) {
      const v36 = fn7(result2["D" + num6]);
      if (!v36) {
        continue;
      }
      const v37 = result2["E" + num6];
      list4.push({
        n: v36,
        s: typeof v37 === "number" ? v37 : null
      });
    }
    const v25 = fn7(result2.E8);
    const v26 = parseInt(v25, 10);
    if (!v22) {
      throw new Error("الكشف «" + arg11.name + "»: لم تُختر الفترة.");
    }
    if (!v23) {
      throw new Error("الكشف «" + arg11.name + "»: لم تُختر المادة.");
    }
    if (!v24) {
      throw new Error("الكشف «" + arg11.name + "»: لم أجد الدرجة الكاملة للفترة.");
    }
    if (!list4.length) {
      throw new Error("الكشف «" + arg11.name + "»: لا توجد فيه أسماء طلاب.");
    }
    return {
      file: arg11.name,
      period: v22,
      subject: v23,
      max: v24,
      students: list4,
      teacher: fn7(result2.B8),
      section: fn7(result2.G8),
      grade: v26 >= 1 && v26 <= 12 ? list[v26] : v25,
      year: fn7(v21.C5)
    };
  }
  const fn12 = arg14 => arg14.subject + "|" + arg14.period + "|" + arg14.year;
  const fn13 = arg15 => obj[arg15.period] || 9;
  function fn14(arg16) {
    return fn2().tests.filter(arg17 => !arg16 || arg17.subject === arg16).sort((arg18, arg19) => (arg18.year || "").localeCompare(arg19.year || "") || fn13(arg18) - fn13(arg19) || arg18.at - arg19.at);
  }
  function fn15(arg20) {
    const v38 = fn14(arg20.subject);
    const v39 = v38.indexOf(arg20);
    if (v39 > 0) {
      return v38[v39 - 1];
    } else {
      return null;
    }
  }
  function fn16(arg21) {
    const v40 = fn14(arg21.subject);
    const v41 = v40.indexOf(arg21);
    if (v41 >= 0 && v41 < v40.length - 1) {
      return v40[v41 + 1];
    } else {
      return null;
    }
  }
  const fn17 = (arg22, arg23) => arg22 == null ? null : Math.round(arg22 / arg23 * 1000000) / 1000000;
  function fn18(arg24) {
    if (arg24 == null) {
      return "";
    } else if (arg24 >= num) {
      return "A";
    } else if (arg24 >= num2) {
      return "B";
    } else {
      return "C";
    }
  }
  function fn19(arg25, arg26) {
    const v42 = arg25.map(arg27 => fn17(arg27.s, arg26)).filter(arg28 => arg28 != null);
    const v43 = v42.length;
    const fn64 = arg29 => v42.filter(arg29).length;
    const v44 = fn64(arg30 => arg30 >= num);
    const v45 = fn64(arg31 => arg31 >= num2 && arg31 < num);
    const v46 = fn64(arg32 => arg32 < num2);
    return {
      total: arg25.length,
      n: v43,
      A: v44,
      B: v45,
      C: v46,
      pass: v43 ? fn64(arg33 => arg33 >= num3) / v43 : null,
      ach: v43 ? v42.reduce((arg34, arg35) => arg34 + arg35, 0) / v43 : null,
      pA: v43 ? v44 / v43 : null,
      pB: v43 ? v45 / v43 : null,
      pC: v43 ? v46 / v43 : null,
      pAB: v43 ? (v44 + v45) / v43 : null
    };
  }
  function fn20(arg36) {
    return arg36.sections.flatMap(arg37 => arg37.students);
  }
  const fn21 = arg38 => {
    if (arg38 == null) {
      return "";
    }
    const v47 = arg38 * 100;
    const v48 = Math.round(v47 * 2) / 2;
    return (Math.abs(v47 - v48) < 0.000001 && v48 % 1 ? String(v48) : String(Math.round(v47))) + "%";
  };
  const fn22 = arg39 => arg39 == null ? "" : "‪" + (fn21(Math.abs(arg39)) === "0%" ? "" : arg39 > 0 ? "+" : "−") + fn21(Math.abs(arg39)) + "‬";
  const fn23 = arg40 => arg40 == null ? "" : Math.round(arg40 * 100) + "%";
  const fn24 = arg41 => {
    const v49 = String(arg41 || "").split("/");
    return (v49.length > 1 ? v49.slice(1).join("/") : v49[0]).replace(/-/g, "\\");
  };
  const fn25 = arg42 => "‪" + arg42 + "‬";
  const list2 = [];
  async function fn26(arg43) {
    list2.length = 0;
    const list5 = [];
    for (const v51 of arg43) {
      try {
        list5.push(await fn11(v51));
      } catch (v52) {
        console.warn(v52);
        list2.push(v52.message || String(v52));
      }
    }
    if (!list5.length) {
      fn34();
      return;
    }
    const obj6 = {};
    for (const v53 of list5) {
      (obj6[v53.section] = obj6[v53.section] || []).push(v53);
    }
    for (const v54 in obj6) {
      if (obj6[v54].length < 2) {
        continue;
      }
      for (const v55 of obj6[v54]) {
        const v56 = /G\d+-\d+/i.exec(v55.file);
        const v57 = (v55.section.split("/")[0] || "").trim();
        const v58 = v56 ? (v57 ? v57 + "/" : "") + v56[0].toUpperCase() : "";
        if (v58 && v58 !== v55.section && !list5.some(arg44 => arg44 !== v55 && arg44.section === v58)) {
          list2.push("الكشف «" + v55.file + "» مكتوب فيه الشعبة " + fn25(v55.section) + " وهي مكررة، فاعتمدتُ " + fn25(v58) + " حسب اسم الملف. تأكد منها.");
          v55.section = v58;
        }
      }
    }
    const obj7 = {};
    for (const v59 of list5) {
      (obj7[v59.section] = obj7[v59.section] || []).push(v59);
    }
    for (const v60 in obj7) {
      if (obj7[v60].length > 1) {
        list2.push("الشعبة " + fn25(v60) + " مكررة في أكثر من كشف: " + obj7[v60].map(arg45 => "«" + arg45.file + "»").join(" و") + ". صحّح اسم الشعبة في الكشف ثم ارفعه مرة أخرى.");
      }
    }
    let v50 = null;
    for (const v61 of list5) {
      const v62 = fn12(v61);
      let v63 = fn2().tests.find(arg46 => fn12(arg46) === v62);
      if (!v63) {
        v63 = {
          id: "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          subject: v61.subject,
          period: v61.period,
          year: v61.year,
          max: v61.max,
          grade: v61.grade,
          teacher: v61.teacher,
          at: Date.now(),
          sections: []
        };
        fn2().tests.push(v63);
      }
      v63.max = v61.max;
      v63.grade = v61.grade || v63.grade;
      v63.teacher = v61.teacher || v63.teacher;
      const obj8 = {
        name: v61.section || v61.file,
        file: v61.file,
        students: v61.students
      };
      const v64 = v63.sections.findIndex(arg47 => arg47.name === obj8.name);
      if (v64 >= 0) {
        v63.sections[v64] = obj8;
      } else {
        v63.sections.push(obj8);
      }
      v63.sections.sort((arg48, arg49) => arg48.name.localeCompare(arg49.name, "ar", {
        numeric: true
      }));
      v50 = v63;
    }
    fn2().cur = v50.id;
    fn5();
    fn29(v50);
    fn34();
    setStatus("تم رفع " + list5.length + (list5.length === 1 ? " كشف" : list5.length === 2 ? " كشفين" : " كشوف") + ": " + v50.period + " – " + v50.subject, "ok");
  }
  function fn27() {
    const v65 = fn2();
    return v65.tests.find(arg50 => arg50.id === v65.cur) || fn14()[fn14().length - 1] || null;
  }
  const fn28 = arg51 => "نتائج " + arg51.period + " – " + arg51.subject + (arg51.year ? " (" + arg51.year + ")" : "");
  function fn29(arg52) {
    try {
      const v66 = fn28(arg52);
      for (let v68 = rosters.length - 1; v68 >= 0; v68--) {
        if (rosters[v68].name === v66) {
          rosters.splice(v68, 1);
        }
      }
      const list6 = [["الاسم", "الصف", "الشعبة", "الدرجة"]];
      for (const v69 of arg52.sections) {
        for (const v70 of v69.students) {
          list6.push([v70.n, arg52.grade || "", v69.name, v70.s == null ? "" : String(Math.round(v70.s / arg52.max * 10000) / 100)]);
        }
      }
      addRoster(v66, list6);
      const v67 = rosters.find(arg53 => arg53.name === v66);
      if (v67) {
        v67.full = 100;
        v67.lo = 70;
        v67.hi = 90;
        v67.cols.score = 3;
        v67.cols.section = 2;
        v67.cols.grade = 1;
        v67.cols.name = 0;
        saveRosters();
      }
      return v67;
    } catch (v71) {
      console.warn("roster", v71);
      return null;
    }
  }
  function fn30(arg54) {
    const v72 = fn27();
    if (!v72) {
      return;
    }
    let v73 = rosters.find(arg55 => arg55.name === fn28(v72)) || fn29(v72);
    if (!v73) {
      return;
    }
    fn32("sheets");
    {
      const v74 = document.querySelector("#kind_seg button[data-v=\"" + arg54 + "\"]");
      if (v74) {
        v74.click();
      }
    }
    rosterId = v73.id;
    fn("rosterBtn").click();
    setTimeout(() => {
      try {
        const rosterSavedEl = fn("rosterSaved");
        if (rosterSavedEl) {
          rosterSavedEl.value = v73.id;
        }
        v73.sel = {};
        autoSelect(v73);
        renderRoster();
        saveRosters();
      } catch (v75) {
        console.warn(v75);
      }
    }, 60);
  }
  let str4 = "sheets";
  let v = null;
  const str5 = "\n.rm-tabs { display: flex; gap: 6px; margin: 0 0 14px; }\n.rm-tabs button { flex: 0 0 auto; padding: 9px 22px; border-radius: 10px; border: 1px solid #d9c4cc; background: #fff; font: inherit; font-weight: bold; cursor: pointer; color: #6b1d35; }\n.rm-tabs button.on { background: #7a1f3d; color: #fff; border-color: #7a1f3d; }\nbody.rm-on main > *:not(.rm-tabs):not(#error):not(#rm_section):not(.bottom-bar), body.rm-on .bottom-bar > *:not(#status),\nbody.rm-on #previewBtn, body.rm-on #exportBtn, body.rm-on #marks_badge { display: none !important; }\n#rm_section .rm-step { border: 1px solid #ead9df; border-radius: 12px; padding: 14px 16px; margin: 12px 0; background: #fff; }\n#rm_section .rm-step h3 { margin: 0 0 8px; font-size: 18px; color: #6b1d35; }\n#rm_section .rm-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }\n#rm_section .rm-row label { display: flex; flex-direction: column; gap: 4px; min-width: 220px; flex: 1; }\n#rm_section table.rm-t { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 14px; }\n#rm_section table.rm-t th, #rm_section table.rm-t td { border: 1px solid #e3d3d9; padding: 5px 6px; text-align: center; }\n#rm_section table.rm-t th { background: #f6eef1; }\n#rm_section table.rm-t tr.tot td { font-weight: bold; background: #faf6f7; }\n#rm_section .lvA { color: #1d7a3a; font-weight: bold; } #rm_section .lvB { color: #9a7300; font-weight: bold; } #rm_section .lvC { color: #b3261e; font-weight: bold; }\n#rm_section .rm-warn { background: #fff4e5; border: 1px solid #f0c27b; border-radius: 8px; padding: 8px 10px; margin: 6px 0; font-size: 14px; }\n#rm_section details { margin: 4px 0; } #rm_section details summary { cursor: pointer; font-weight: bold; }\n#rm_section textarea { width: 100%; min-height: 150px; font: inherit; padding: 8px; box-sizing: border-box; }\n#rm_section .rm-acts button { min-width: 170px; }\n#rm_section .pk-tabs { display: flex; gap: 0; border: 1px solid #d9c4cc; border-radius: 10px; overflow: hidden; width: fit-content; max-width: 100%; margin: 4px 0 0; }\n#rm_section .pk-tabs button { border: 0; border-radius: 0; background: #fff; color: #6b1d35; padding: 9px 18px; font: inherit; font-weight: bold; cursor: pointer; margin: 0; }\n#rm_section .pk-tabs button + button { border-inline-start: 1px solid #d9c4cc; }\n#rm_section .pk-tabs button.on { background: #7a1f3d; color: #fff; }\n#rm_section .pk-n { display: inline-block; min-width: 22px; padding: 0 6px; margin-inline-start: 4px; border-radius: 11px; background: #f3e6eb; color: #6b1d35; font-size: 13px; }\n#rm_section .pk-tabs button.on .pk-n { background: #fff; }\n#rm_section .pk-pane { border: 1px solid #ead9df; border-radius: 10px 0 10px 10px; padding: 8px 12px 10px; margin: -1px 0 12px; background: #fffafc; }\n#rm_section .pk-grp { margin: 6px 0 10px; }\n#rm_section .pk-gh { display: flex; align-items: center; gap: 14px; border-bottom: 1px solid #ead9df; padding: 4px 0; margin-bottom: 4px; }\n#rm_section .pk-gh b { color: #6b1d35; font-size: 16px; }\n#rm_section .pk-all { display: flex; flex-direction: row; align-items: center; gap: 6px; font-weight: normal; font-size: 14px; min-width: 0; color: #555; }\n#rm_section .pk-item { display: flex; flex-direction: row; align-items: center; gap: 8px; font-weight: normal; padding: 4px 4px; min-width: 0; border-radius: 6px; cursor: pointer; }\n#rm_section .pk-item:hover { background: #f8eef2; }\n#rm_section .pk-item input, #rm_section .pk-all input { width: auto; margin: 0; }\n#rm_section .pk-foot { margin-top: 4px; }\n#rm_section .rm-empty { color: #777; padding: 8px 0; }\n";
  function fn31() {
    const el = document.querySelector("main");
    if (!el) {
      return;
    }
    const styleEl = document.createElement("style");
    styleEl.textContent = str5;
    document.head.appendChild(styleEl);
    const divEl = document.createElement("div");
    divEl.className = "rm-tabs";
    divEl.innerHTML = "<button type=\"button\" data-t=\"sheets\" class=\"on\">الأوراق</button><button type=\"button\" data-t=\"plan\">الخطة العلاجية</button>";
    el.insertBefore(divEl, el.firstChild);
    divEl.addEventListener("click", arg56 => {
      const v76 = arg56.target.closest("button");
      if (v76) {
        fn32(v76.dataset.t);
      }
    });
    v = document.createElement("section");
    v.id = "rm_section";
    v.hidden = true;
    v.innerHTML = "\n  <div class=\"sec-title\"><span class=\"sec-ico\" data-icon=\"list\"></span><h2>الخطة العلاجية</h2></div>\n  <p class=\"note\">ارفع كشوف «تصنيف الأداء» بعد كل اختبار، فتُخرج الأداة التقرير الكمي الوصفي وإجراءات رفع التحصيل، ويُحدَّد طلاب الدعم (أقل من 70%) والإثراء (90% فأكثر) في «كشف الأسماء» تلقائيًا.</p>\n  <div class=\"rm-step\">\n    <h3>١. رصد الدرجات وتحليلها</h3>\n    <div class=\"rm-row\">\n      <button type=\"button\" class=\"primary\" id=\"rm_upload\">رفع كشوف الدرجات (Excel)</button>\n      <input type=\"file\" id=\"rm_file\" accept=\".xlsx\" multiple hidden>\n      <label style=\"flex:2\">الاختبار<select id=\"rm_test\"></select></label>\n      <button type=\"button\" class=\"mini danger-mini\" id=\"rm_del\">حذف نتائج هذا الاختبار</button>\n    </div>\n    <div id=\"rm_warn\"></div>\n    <div id=\"rm_summary\"></div>\n  </div>\n  <div class=\"rm-step\">\n    <h3>٢. التقرير الكمي والوصفي</h3>\n    <div class=\"rm-row\">\n      <label>اسم منسق المادة<input id=\"rm_coord\"></label>\n      <label>سطر «3.1 أكثر من 70%»<select id=\"rm_p31\"><option value=\"B\">من 70% إلى أقل من 90% (المستوى B)</option><option value=\"AB\">70% فأكثر (المستويان A و B)</option></select></label>\n    </div>\n    <p class=\"note\" id=\"rm_cmp\"></p>\n    <label class=\"field-label\" for=\"rm_explain\">تفسير النتائج (الأسباب / التحديات / الحلول) — كل سطر فقرة، ويُحفظ لك</label>\n    <textarea id=\"rm_explain\"></textarea>\n    <div class=\"rm-row\"><button type=\"button\" class=\"mini soft\" id=\"rm_explainReset\">استعادة النص الأصلي</button>\n      <span style=\"flex:1\"></span><button type=\"button\" class=\"primary\" id=\"rm_report\">تصدير التقرير إلى Word</button></div>\n  </div>\n  <div class=\"rm-step\">\n    <h3>٣. إجراءات رفع التحصيل</h3>\n    <div class=\"rm-row\">\n      <label>اسم النائب الأكاديمي<input id=\"rm_deputy\"></label>\n    </div>\n    <p class=\"note\" id=\"rm_next\"></p>\n    <div class=\"rm-row\"><span style=\"flex:1\"></span><button type=\"button\" class=\"primary\" id=\"rm_plan\">تصدير الخطة إلى Word</button></div>\n    <div class=\"rm-row rm-acts\">\n      <button type=\"button\" class=\"soft\" id=\"rm_goSupport\">أوراق الدعم</button>\n      <button type=\"button\" class=\"soft\" id=\"rm_goEnrich\">أوراق الإثراء</button>\n    </div>\n    <p class=\"note\">تنقلك هذه الأزرار إلى «الأوراق» وكشف الأسماء مفتوح والطلاب محددون. اكتب الورقة ثم اضغط «تصدير النسخ إلى Word»، فيخرج ملف «(بالأسماء)» وملف «(بدون اسم)».</p>\n  </div>\n  <div class=\"rm-step\">\n    <h3>٤. المقابلات الفردية</h3>\n    <p class=\"note\">نموذج مقابلة فردية مع طالب الدعم لمناقشة أسباب وعلاج تدنّي التحصيل. المربعات تُطبع فارغة، واسم المنسق من الخطوة ٢. تُحفظ في مجلد «إجراءات الخطة العلاجية».</p>\n    <div id=\"rm_ivBox\"></div>\n    <div class=\"rm-row rm-acts\"><span style=\"flex:1\"></span>\n      <button type=\"button\" class=\"primary\" id=\"rm_ivNamed\">بالأسماء</button>\n      <button type=\"button\" class=\"soft\" id=\"rm_ivBlank\">بدون اسم</button>\n    </div>\n  </div>\n  <div class=\"rm-step\">\n    <h3>٥. ملفات الطلاب</h3>\n    <p class=\"note\">لكل طالب ملف Word باسمه فيه أوراقه من «بنك الأوراق» (كل ورقة تبدأ في صفحة جديدة وترويستها باسمه)، ومعها ورقة المقابلة الفردية لطلاب الدعم. تُحفظ في مجلد «إجراءات الخطة العلاجية».</p>\n    <div id=\"rm_pk\"></div>\n  </div>";
    const errorEl = fn("error");
    errorEl.parentNode.insertBefore(v, errorEl.nextSibling);
    try {
      paintIcons(v);
    } catch (v77) {
      try {
        paintIcons();
      } catch (v78) {}
    }
    fn("rm_upload").addEventListener("click", () => fn("rm_file").click());
    fn("rm_file").addEventListener("change", async arg57 => {
      const list7 = [...arg57.target.files];
      arg57.target.value = "";
      if (list7.length) {
        setStatus("جارٍ قراءة الكشوف…");
        await fn26(list7);
      }
    });
    fn("rm_test").addEventListener("change", () => {
      fn2().cur = fn("rm_test").value;
      fn5();
      list2.length = 0;
      const v79 = fn27();
      if (v79) {
        fn29(v79);
      }
      fn34();
    });
    fn("rm_del").addEventListener("click", () => {
      const v80 = fn27();
      if (!v80) {
        return;
      }
      if (!confirm("حذف نتائج «" + v80.period + " – " + v80.subject + "» من الأداة؟ (لا يُحذف شيء من ملفات Excel)")) {
        return;
      }
      const v81 = fn2();
      v81.tests = v81.tests.filter(arg58 => arg58 !== v80);
      v81.cur = (fn14().slice(-1)[0] || {}).id;
      fn5();
      fn34();
    });
    fn("rm_coord").addEventListener("input", () => {
      fn4(fn("rm_coord").value);
      fn5();
    });
    fn("rm_deputy").addEventListener("input", () => {
      fn2().deputy = fn("rm_deputy").value;
      fn5();
    });
    fn("rm_p31").addEventListener("change", () => {
      fn2().p31 = fn("rm_p31").value;
      fn5();
      fn34();
    });
    fn("rm_explain").addEventListener("input", () => {
      fn2().explain = fn("rm_explain").value;
      fn5();
    });
    fn("rm_explainReset").addEventListener("click", async () => {
      delete fn2().explain;
      fn5();
      fn("rm_explain").value = await fn48();
    });
    fn("rm_report").addEventListener("click", () => fn62("report"));
    fn("rm_plan").addEventListener("click", () => fn62("plan"));
    fn("rm_goSupport").addEventListener("click", () => fn30("support"));
    fn("rm_goEnrich").addEventListener("click", () => fn30("enrichment"));
    if (window.AwraqInterview && AwraqInterview.mount) {
      AwraqInterview.mount(fn("rm_ivBox"));
    }
    fn("rm_ivNamed").addEventListener("click", () => {
      const v82 = fn27();
      if (!v82) {
        return;
      }
      const v83 = fn37(v82).filter(arg59 => arg59.kind === "support").map(arg60 => ({
        name: arg60.name,
        grade: v82.grade,
        section: arg60.section
      }));
      if (!v83.length) {
        showError("لا يوجد طلاب دعم (أقل من 70%) في هذا الاختبار.");
        return;
      }
      AwraqInterview.exportIV(v83, v82.grade);
    });
    fn("rm_ivBlank").addEventListener("click", () => {
      const v84 = fn27();
      AwraqInterview.exportIV(null, v84 ? v84.grade : "");
    });
    if (fn2().tab === "plan") {
      fn32("plan");
    }
  }
  function fn32(arg61) {
    str4 = arg61;
    document.body.classList.toggle("rm-on", arg61 === "plan");
    v.hidden = arg61 !== "plan";
    document.querySelectorAll(".rm-tabs button").forEach(arg62 => arg62.classList.toggle("on", arg62.dataset.t === arg61));
    if (fn2().tab !== arg61) {
      fn2().tab = arg61;
      fn5();
    }
    try {
      showError("");
    } catch (v85) {}
    if (arg61 === "plan") {
      fn34();
    }
  }
  function fn33(arg63) {
    return String(arg63 == null ? "" : arg63).replace(/[&<>"]/g, arg64 => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;"
    })[arg64]);
  }
  async function fn34() {
    if (!v || v.hidden) {
      return;
    }
    const v86 = fn2();
    fn("rm_coord").value = fn3();
    fn("rm_deputy").value = v86.deputy;
    fn("rm_p31").value = v86.p31;
    if (document.activeElement !== fn("rm_explain")) {
      fn("rm_explain").value = v86.explain ?? (await fn48());
    }
    const v87 = fn14();
    const v88 = fn27();
    fn("rm_test").innerHTML = v87.length ? v87.map(arg65 => "<option value=\"" + arg65.id + "\"" + (v88 && arg65.id === v88.id ? " selected" : "") + ">" + fn33(arg65.period) + " – " + fn33(arg65.subject) + (arg65.year ? " (" + fn33(arg65.year) + ")" : "") + " — " + arg65.sections.length + " " + (arg65.sections.length > 2 ? "شعب" : arg65.sections.length === 2 ? "شعبتان" : "شعبة") + "</option>").join("") : "<option value=\"\">لم تُرفع كشوف بعد</option>";
    fn("rm_del").hidden = !v88;
    fn("rm_warn").innerHTML = list2.map(arg66 => "<div class=\"rm-warn\">⚠ " + fn33(arg66) + "</div>").join("");
    ["rm_report", "rm_plan", "rm_goSupport", "rm_goEnrich", "rm_ivNamed"].forEach(arg67 => fn(arg67).disabled = !v88);
    if (!v88) {
      fn("rm_summary").innerHTML = "<p class=\"rm-empty\">ارفع كشوف الشعب (ملفات Excel «تصنيف الأداء») — يمكنك اختيارها كلها معًا.</p>";
      fn("rm_cmp").textContent = "";
      fn("rm_next").textContent = "";
      ["rm_goSupport", "rm_goEnrich", "rm_ivNamed"].forEach(arg68 => fn(arg68).textContent = fn(arg68).textContent.replace(/ \(\d+\)$/, ""));
      return;
    }
    const v89 = fn15(v88);
    const v90 = fn16(v88);
    const fn65 = (arg69, arg70, arg71) => "<td>" + fn33(arg69) + "</td><td>" + arg70.total + "</td><td>" + arg70.n + "</td><td>" + fn21(arg70.pass) + "</td><td>" + fn21(arg70.ach) + "</td><td>" + arg71 + "</td><td class=\"lvA\">" + arg70.A + " (" + fn21(arg70.pA) + ")</td><td class=\"lvB\">" + arg70.B + " (" + fn21(arg70.pB) + ")</td><td class=\"lvC\">" + arg70.C + " (" + fn21(arg70.pC) + ")</td>";
    const fn66 = (arg72, arg73) => {
      if (!v89) {
        return "";
      }
      const v94 = arg73 ? v89.sections.find(arg74 => arg74.name === arg73) : null;
      const v95 = arg73 ? v94 ? fn19(v94.students, v89.max) : null : fn19(fn20(v89), v89.max);
      if (v95 && v95.ach != null && arg72.ach != null) {
        return fn22(arg72.ach - v95.ach);
      } else {
        return "";
      }
    };
    let str8 = "<table class=\"rm-t\"><tr><th>الشعبة</th><th>الطلاب</th><th>المقيَّمون</th><th>النجاح</th><th>التحصيل</th><th>القيمة المضافة</th><th>فائق A<br>(90% فأكثر)</th><th>متوسط B<br>(70% – أقل من 90%)</th><th>متدني C<br>(أقل من 70%)</th></tr>";
    for (const v96 of v88.sections) {
      const v97 = fn19(v96.students, v88.max);
      str8 += "<tr>" + fn65(fn25(v96.name), v97, fn66(v97, v96.name)) + "</tr>";
    }
    const v91 = fn19(fn20(v88), v88.max);
    str8 += "<tr class=\"tot\">" + fn65("الإجمالي", v91, fn66(v91, null)) + "</tr></table>";
    str8 += "<p class=\"note\">الدرجة الكاملة: " + v88.max + " — الصف " + fn33(v88.grade || "") + " — حد النجاح 50%.</p>";
    for (const v98 of v88.sections) {
      str8 += "<details><summary>طلاب الشعبة " + fn33(fn25(v98.name)) + " (" + v98.students.length + ")</summary><table class=\"rm-t\"><tr><th>م</th><th>اسم الطالب</th><th>الدرجة</th><th>النسبة</th><th>المستوى</th></tr>";
      v98.students.forEach((arg75, arg76) => {
        const v99 = fn17(arg75.s, v88.max);
        const v100 = fn18(v99);
        str8 += "<tr><td>" + (arg76 + 1) + "</td><td style=\"text-align:right\">" + fn33(arg75.n) + "</td><td>" + (arg75.s == null ? "—" : arg75.s) + "</td><td>" + (v99 == null ? "لم يُقيَّم" : fn21(v99)) + "</td><td class=\"lv" + v100 + "\">" + (v100 ? v100 + (v100 === "A" ? " – إثراء" : v100 === "C" ? " – دعم" : "") : "") + "</td></tr>";
      });
      str8 += "</table></details>";
    }
    fn("rm_summary").innerHTML = str8;
    fn("rm_cmp").textContent = v89 ? "القيمة المضافة = نسبة التحصيل الآن − نسبتها في «" + v89.period + "»." : "لا يوجد اختبار سابق محفوظ لهذه المادة، فتبقى «القيمة المضافة» فارغة في التقرير.";
    fn("rm_next").textContent = v90 ? "أعمدة «مستوى الأداء» و«درجة اختبار " + v90.period + "» و«مستوى التقدم» تُملأ من نتائج «" + v90.period + "» المحفوظة." : "أعمدة «مستوى الأداء» والدرجة التالية و«مستوى التقدم» تبقى فارغة، وتُملأ عندما ترفع كشوف الاختبار القادم ثم تعود إلى هذا الاختبار وتصدّر الخطة.";
    const v92 = v91.C;
    const v93 = v91.A;
    fn("rm_goSupport").textContent = "أوراق الدعم (" + v92 + ")";
    fn("rm_goEnrich").textContent = "أوراق الإثراء (" + v93 + ")";
    fn("rm_ivNamed").textContent = "بالأسماء (" + v92 + ")";
    try {
      AwraqInterview.refresh();
    } catch (v101) {}
    fn44(v88);
  }
  const fn35 = (arg77, arg78) => arg77 + "|" + arg78;
  function fn36(arg79) {
    const v102 = fn2();
    if (!v102.packets || typeof v102.packets !== "object") {
      v102.packets = {};
    }
    if (!v102.packets[arg79.id]) {
      v102.packets[arg79.id] = {
        sup: [],
        enr: [],
        per: {},
        iv: {},
        duplex: false
      };
    }
    return v102.packets[arg79.id];
  }
  function fn37(arg80) {
    const list8 = [];
    for (const v103 of arg80.sections) {
      for (const v104 of v103.students) {
        const v105 = fn17(v104.s, arg80.max);
        if (v105 == null) {
          continue;
        }
        const v106 = fn18(v105);
        if (v106 === "C" || v106 === "A") {
          list8.push({
            name: v104.n,
            section: v103.name,
            p: v105,
            kind: v106 === "C" ? "support" : "enrichment",
            key: fn35(v103.name, v104.n)
          });
        }
      }
    }
    return list8.sort((arg81, arg82) => (arg81.kind === arg82.kind ? 0 : arg81.kind === "support" ? -1 : 1) || arg81.section.localeCompare(arg82.section, "ar", {
      numeric: true
    }) || arg81.name.localeCompare(arg82.name, "ar"));
  }
  const fn38 = arg83 => /الثاني/.test(arg83.period) ? 2 : /الأول/.test(arg83.period) ? 1 : 0;
  const fn39 = arg84 => {
    if (!window.AwraqBank) {
      return [];
    }
    const v107 = fn38(arg84);
    const v108 = AwraqBank.lessonList(arg84.grade).map(arg85 => arg85.lesson);
    return AwraqBank.bank().filter(arg86 => arg86.grade === arg84.grade && (!v107 || !arg86.sem || +arg86.sem === v107)).sort((arg87, arg88) => (arg87.bab || 9) - (arg88.bab || 9) || v108.indexOf(arg87.lesson) - v108.indexOf(arg88.lesson) || arg87.ver - arg88.ver);
  };
  function fn40(arg89, arg90) {
    const v109 = fn36(arg89);
    const v110 = v109.per[arg90.key] || (arg90.kind === "support" ? v109.sup : v109.enr);
    const set = new Set(fn39(arg89).map(arg91 => arg91.id));
    return v110.filter(arg92 => set.has(arg92));
  }
  const fn41 = (arg93, arg94) => arg94.kind === "support" && fn36(arg93).iv[arg94.key] !== false;
  let v2 = null;
  function fn42(arg95, arg96, arg97) {
    const v111 = fn39(arg95);
    if (!v111.length) {
      return "<p class=\"note\">لا توجد أوراق للصف " + fn33(arg95.grade) + (fn38(arg95) ? " (" + AwraqBank.SEM_AR[fn38(arg95)] + ")" : "") + " في «بنك الأوراق» بعد. صدّر أوراق الدروس أو ارفعها في البنك.</p>";
    }
    let str9 = "<div class=\"pk-list\">";
    let v112 = null;
    let num7 = 0;
    for (const v113 of v111) {
      const v114 = v113.bab ? AwraqBank.BAB_AR[v113.bab] : "غير مصنفة";
      if (v114 !== v112) {
        if (v112 !== null) {
          str9 += "</div>";
        }
        num7++;
        str9 += "<div class=\"pk-grp\" data-pkg=\"" + num7 + "\"><div class=\"pk-gh\"><b>" + fn33(v114) + "</b><label class=\"pk-all\"><input type=\"checkbox\" data-pkall=\"" + num7 + "\"> اختيار الكل</label></div>";
        v112 = v114;
      }
      str9 += "<label class=\"pk-item\"><input type=\"checkbox\" " + arg97 + "=\"" + v113.id + "\"" + (arg96.includes(v113.id) ? " checked" : "") + "> " + fn33(AwraqBank.verName(v113)) + "</label>";
    }
    return str9 + (v112 !== null ? "</div>" : "") + "</div>";
  }
  function fn43(arg98) {
    const fn67 = arg99 => {
      const list9 = [...arg99.querySelectorAll(".pk-item input")];
      const el2 = arg99.querySelector("[data-pkall]");
      if (el2) {
        el2.checked = list9.length > 0 && list9.every(arg100 => arg100.checked);
      }
    };
    arg98.querySelectorAll(".pk-grp").forEach(arg101 => {
      fn67(arg101);
      arg101.querySelectorAll(".pk-item input").forEach(arg102 => arg102.addEventListener("change", () => fn67(arg101)));
      const el3 = arg101.querySelector("[data-pkall]");
      if (el3) {
        el3.addEventListener("change", () => {
          const list10 = [...arg101.querySelectorAll(".pk-item input")];
          list10.forEach(arg103 => arg103.checked = el3.checked);
          if (list10.length) {
            list10[0].dispatchEvent(new Event("change"));
          }
        });
      }
    });
  }
  let str6 = "sup";
  function fn44(arg104) {
    const rmPkEl = fn("rm_pk");
    if (!rmPkEl) {
      return;
    }
    if (!window.AwraqBank) {
      rmPkEl.innerHTML = "";
      return;
    }
    const v115 = fn36(arg104);
    const v116 = fn37(arg104);
    const fn68 = arg105 => {
      const v121 = AwraqBank.bank().find(arg106 => arg106.id === arg105);
      if (v121) {
        return AwraqBank.verName(v121);
      } else {
        return "";
      }
    };
    const set2 = new Set(fn39(arg104).map(arg107 => arg107.id));
    const v117 = v115.sup.filter(arg108 => set2.has(arg108)).length;
    const v118 = v115.enr.filter(arg109 => set2.has(arg109)).length;
    const v119 = str6 === "sup";
    let v120 = "<div class=\"pk-tabs\"><button type=\"button\" data-pkt=\"sup\"" + (v119 ? " class=\"on\"" : "") + ">أوراق الدعم (أقل من 70%) <span class=\"pk-n\">" + v117 + "</span></button><button type=\"button\" data-pkt=\"enr\"" + (!v119 ? " class=\"on\"" : "") + ">أوراق الإثراء (90% فأكثر) <span class=\"pk-n\">" + v118 + "</span></button></div>\n  <div class=\"pk-pane\">" + (v119 ? fn42(arg104, v115.sup, "data-pksup") : fn42(arg104, v115.enr, "data-pkenr")) + "\n  <div class=\"rm-row pk-foot\"><span class=\"note\" id=\"rm_pkCount\">المختار: " + (v119 ? v117 : v118) + "</span><span style=\"flex:1\"></span>" + (v119 ? "<button type=\"button\" class=\"mini soft\" id=\"rm_pkSupAll\">تطبيق على كل طلاب الدعم</button>" : "<button type=\"button\" class=\"mini soft\" id=\"rm_pkEnrAll\">تطبيق على كل طلاب الإثراء</button>") + "</div></div>\n  <table class=\"rm-t\"><tr><th>م</th><th>الطالب</th><th>الشعبة</th><th>النسبة</th><th>المستوى</th><th>الأوراق</th><th>المقابلة</th><th></th></tr>";
    const fn69 = arg110 => (fn40(arg104, arg110).map(fn68).map(fn33).join("، ") || "<span style=\"color:#999\">—</span>") + (v115.per[arg110.key] ? " <small>(خاص)</small>" : "");
    const fn70 = () => rmPkEl.querySelectorAll("[data-pkrow]").forEach(arg111 => {
      const v122 = v116.find(arg112 => arg112.key === arg111.dataset.pkrow);
      if (v122) {
        arg111.innerHTML = fn69(v122);
      }
    });
    v116.forEach((arg113, arg114) => {
      const v123 = fn40(arg104, arg113);
      v120 += "<tr><td>" + (arg114 + 1) + "</td><td style=\"text-align:right\">" + fn33(arg113.name) + "</td><td>" + fn33(fn25(arg113.section)) + "</td><td>" + fn23(arg113.p) + "</td><td class=\"lv" + (arg113.kind === "support" ? "C" : "A") + "\">" + (arg113.kind === "support" ? "دعم" : "إثراء") + "</td>\n              <td style=\"text-align:right\" data-pkrow=\"" + fn33(arg113.key) + "\">" + fn69(arg113) + "</td>\n              <td>" + (arg113.kind === "support" ? "<input type=\"checkbox\" data-pkiv=\"" + fn33(arg113.key) + "\"" + (fn41(arg104, arg113) ? " checked" : "") + ">" : "—") + "</td>\n              <td><button type=\"button\" class=\"mini soft\" data-pked=\"" + fn33(arg113.key) + "\">تعديل</button></td></tr>";
      if (v2 === arg113.key) {
        v120 += "<tr><td colspan=\"8\" style=\"text-align:right;background:#fbf7f8\">أوراق " + fn33(arg113.name) + ": " + fn42(arg104, v123, "data-pkone") + "<button type=\"button\" class=\"mini primary\" id=\"rm_pkOneOk\">تم</button> <button type=\"button\" class=\"mini soft\" id=\"rm_pkOneReset\">كما لطلاب " + (arg113.kind === "support" ? "الدعم" : "الإثراء") + "</button></td></tr>";
      }
    });
    v120 += "</table><div class=\"rm-row\"><label style=\"flex-direction:row;align-items:center;gap:6px;min-width:0;flex:0 0 auto\"><input type=\"checkbox\" id=\"rm_pkDuplex\"" + (v115.duplex ? " checked" : "") + "> تجهيز للطباعة على الوجهين (كل ورقة تبدأ على وجه جديد)</label><span style=\"flex:1\"></span>\n          <button type=\"button\" class=\"primary\" id=\"rm_pkExport\">تصدير ملفات الطلاب</button></div>";
    rmPkEl.innerHTML = v120;
    const fn71 = () => {
      fn5();
      fn44(arg104);
    };
    const fn72 = () => {
      const v124 = v115.sup.filter(arg115 => set2.has(arg115)).length;
      const v125 = v115.enr.filter(arg116 => set2.has(arg116)).length;
      const v126 = rmPkEl.querySelectorAll(".pk-tabs .pk-n");
      if (v126[0]) {
        v126[0].textContent = v124;
      }
      if (v126[1]) {
        v126[1].textContent = v125;
      }
      const rmPkCountEl = fn("rm_pkCount");
      if (rmPkCountEl) {
        rmPkCountEl.textContent = "المختار: " + (str6 === "sup" ? v124 : v125);
      }
    };
    rmPkEl.querySelectorAll("[data-pksup]").forEach(arg117 => arg117.addEventListener("change", () => {
      v115.sup = [...rmPkEl.querySelectorAll("[data-pksup]:checked")].map(arg118 => arg118.dataset.pksup);
      fn5();
      fn72();
      fn70();
    }));
    rmPkEl.querySelectorAll("[data-pkenr]").forEach(arg119 => arg119.addEventListener("change", () => {
      v115.enr = [...rmPkEl.querySelectorAll("[data-pkenr]:checked")].map(arg120 => arg120.dataset.pkenr);
      fn5();
      fn72();
      fn70();
    }));
    rmPkEl.querySelectorAll("[data-pkt]").forEach(arg121 => arg121.addEventListener("click", () => {
      str6 = arg121.dataset.pkt;
      fn44(arg104);
    }));
    fn43(rmPkEl);
    const fn73 = arg122 => {
      for (const v127 of v116) {
        if (v127.kind === arg122) {
          delete v115.per[v127.key];
        }
      }
      fn71();
    };
    const rmPkSupAllEl = fn("rm_pkSupAll");
    if (rmPkSupAllEl) {
      rmPkSupAllEl.addEventListener("click", () => fn73("support"));
    }
    const rmPkEnrAllEl = fn("rm_pkEnrAll");
    if (rmPkEnrAllEl) {
      rmPkEnrAllEl.addEventListener("click", () => fn73("enrichment"));
    }
    rmPkEl.querySelectorAll("[data-pkiv]").forEach(arg123 => arg123.addEventListener("change", () => {
      v115.iv[arg123.dataset.pkiv] = arg123.checked;
      fn5();
    }));
    rmPkEl.querySelectorAll("[data-pked]").forEach(arg124 => arg124.addEventListener("click", () => {
      v2 = v2 === arg124.dataset.pked ? null : arg124.dataset.pked;
      fn44(arg104);
    }));
    const rmPkOneOkEl = fn("rm_pkOneOk");
    if (rmPkOneOkEl) {
      rmPkOneOkEl.addEventListener("click", () => {
        v115.per[v2] = [...rmPkEl.querySelectorAll("[data-pkone]:checked")].map(arg125 => arg125.dataset.pkone);
        v2 = null;
        fn71();
      });
    }
    const rmPkOneResetEl = fn("rm_pkOneReset");
    if (rmPkOneResetEl) {
      rmPkOneResetEl.addEventListener("click", () => {
        delete v115.per[v2];
        v2 = null;
        fn71();
      });
    }
    fn("rm_pkDuplex").addEventListener("change", arg126 => {
      v115.duplex = arg126.target.checked;
      fn5();
    });
    fn("rm_pkExport").addEventListener("click", () => fn45(arg104));
  }
  async function fn45(arg127) {
    const v128 = fn37(arg127);
    const v129 = fn36(arg127);
    const v130 = v128.filter(arg128 => fn40(arg127, arg128).length || fn41(arg127, arg128));
    if (!v130.length) {
      showError("اختر أوراقًا لطلاب الدعم أو الإثراء أولًا.");
      return;
    }
    showError("");
    const list11 = [];
    let str10 = "";
    try {
      for (let num8 = 0; num8 < v130.length; num8++) {
        const v131 = v130[num8];
        setStatus("جارٍ إنشاء ملفات الطلاب… " + (num8 + 1) + " / " + v130.length);
        const obj9 = {
          name: v131.name,
          section: fn25(v131.section)
        };
        const list12 = [];
        let num9 = 0;
        for (const v134 of fn40(arg127, v131)) {
          const v135 = AwraqBank.bank().find(arg129 => arg129.id === v134);
          if (v135) {
            list12.push(await AwraqBank.buildFor(v135.sheet, v131.kind, obj9, ++num9));
          }
        }
        if (fn41(arg127, v131) && window.AwraqInterview) {
          list12.push(await AwraqInterview.build([{
            name: v131.name,
            grade: arg127.grade,
            section: v131.section
          }]));
        }
        if (!list12.length) {
          continue;
        }
        const v132 = list12.length > 1 || v129.duplex ? await AwraqBank.mergeDocx(list12, v129.duplex) : list12[0];
        const v133 = safeName(v131.name + " - " + v131.section.replace(/\//g, "-")) + ".docx";
        const result3 = await fn61(v132, v133, "إجراءات الخطة العلاجية");
        if (result3 && !str10) {
          str10 = result3;
        }
        list11.push(v133);
      }
      setStatus("تم إنشاء " + list11.length + (list11.length === 1 ? " ملف" : list11.length === 2 ? " ملفين" : list11.length <= 10 ? " ملفات" : " ملفًا") + " للطلاب في «إجراءات الخطة العلاجية».", "ok");
      if (str10) {
        const buttonEl = document.createElement("button");
        buttonEl.type = "button";
        buttonEl.className = "mini ok-folder";
        buttonEl.textContent = "فتح المجلد";
        buttonEl.addEventListener("click", () => AwraqLocal.open(str10));
        fn("status").append(" ", buttonEl);
        try {
          if (AwraqLocal.exported) {
            AwraqLocal.exported(list11, str10);
          }
        } catch (v136) {
          console.warn(v136);
        }
      }
    } catch (v137) {
      console.error(v137);
      showError("تعذّر إنشاء ملفات الطلاب: " + (v137 && v137.message || v137));
    }
  }
  const fn46 = arg130 => Uint8Array.from(atob(arg130), arg131 => arg131.charCodeAt(0));
  async function fn47(arg132) {
    return JSZip.loadAsync(fn46(window.RM_TPL[arg132]));
  }
  let v3 = null;
  async function fn48() {
    if (v3 != null) {
      return v3;
    }
    try {
      const result4 = await fn47("report");
      const v138 = fn8(await result4.file("word/document.xml").async("string"));
      const v139 = [...v138.getElementsByTagNameNS(str2, "tr")].find(arg133 => arg133.getAttributeNS(str3, "row") === "explain");
      const v140 = v139.getElementsByTagNameNS(str2, "tc")[1];
      v3 = [...v140.getElementsByTagNameNS(str2, "p")].map(arg134 => [...arg134.getElementsByTagNameNS(str2, "t")].map(arg135 => arg135.textContent).join("").trim()).filter(Boolean).join("\n");
    } catch (v141) {
      console.warn(v141);
      v3 = "";
    }
    return v3;
  }
  function fn49(arg136, arg137) {
    for (const v142 of arg136.getElementsByTagNameNS(str2, "t")) {
      if (v142.textContent.indexOf("{{") < 0) {
        continue;
      }
      v142.textContent = v142.textContent.replace(/\{\{(\w+)\}\}/g, (arg138, arg139) => arg139 in arg137 ? arg137[arg139] : arg138);
      v142.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve");
    }
  }
  const fn50 = (arg140, arg141) => [...arg140.childNodes].filter(arg142 => arg142.nodeType === 1 && arg142.localName === arg141 && arg142.namespaceURI === str2);
  function fn51(arg143, arg144) {
    return arg143.createElementNS(str2, "w:" + arg144);
  }
  function fn52(arg145, arg146, arg147, arg148) {
    const v143 = fn50(arg146, "tcPr")[0];
    fn50(v143, "gridSpan").forEach(arg149 => v143.removeChild(arg149));
    const v144 = fn50(v143, "tcW")[0];
    if (v144) {
      v144.setAttributeNS(str2, "w:w", String(arg148));
      v144.setAttributeNS(str2, "w:type", "dxa");
    }
    if (arg147 > 1) {
      const v145 = fn51(arg145, "gridSpan");
      v145.setAttributeNS(str2, "w:val", String(arg147));
      if (v144 && v144.nextSibling) {
        v143.insertBefore(v145, v144.nextSibling);
      } else {
        v143.appendChild(v145);
      }
    }
  }
  function fn53(arg150, arg151) {
    const v146 = fn50(arg150, "p");
    v146.slice(1).forEach(arg152 => arg150.removeChild(arg152));
    const list13 = [...v146[0].getElementsByTagNameNS(str2, "t")];
    if (list13.length) {
      list13[0].textContent = arg151;
      list13.slice(1).forEach(arg153 => arg153.textContent = "");
    }
  }
  function fn54(arg154) {
    for (const v147 of arg154.getElementsByTagName("*")) {
      for (const v148 of [...v147.attributes]) {
        if (v148.namespaceURI === str3 || v148.name.startsWith("xmlns:") && v148.value === str3) {
          v147.removeAttributeNode(v148);
        }
      }
    }
    return new XMLSerializer().serializeToString(arg154).replace(/\s+xmlns:\w+="urn:rm"/g, "");
  }
  function fn55(arg155) {
    const v149 = /(\d{4})\D+(\d{4})/.exec(arg155 || "");
    if (v149) {
      return v149[2] + "-" + v149[1] + "م";
    } else {
      return arg155 || "";
    }
  }
  function fn56(arg156) {
    const v150 = /(\d{4})\D+(\d{4})/.exec(arg156 || "");
    if (v150) {
      return v150[1] + "م—" + v150[2] + "م";
    } else {
      return arg156 || "";
    }
  }
  const fn57 = arg157 => profile.teacher && profile.teacher.name || arg157.teacher || "";
  function fn58(arg158) {
    const v151 = fn16(arg158);
    if (v151) {
      return v151.period;
    } else {
      return obj2[fn13(arg158)] || "الاختبار التالي";
    }
  }
  async function fn59(arg159) {
    const result5 = await fn47("report");
    const v152 = fn8(await result5.file("word/document.xml").async("string"));
    const v153 = fn15(arg159);
    const v154 = arg159.sections;
    const v155 = v154.length;
    const v156 = fn19(fn20(arg159), arg159.max);
    const v157 = v154.map(arg160 => fn19(arg160.students, arg159.max));
    const v158 = v154.map(arg161 => {
      if (!v153) {
        return null;
      }
      const v164 = v153.sections.find(arg162 => arg162.name === arg161.name);
      if (v164) {
        return fn19(v164.students, v153.max);
      } else {
        return null;
      }
    });
    const v159 = v153 ? fn19(fn20(v153), v153.max) : null;
    const v160 = fn2().p31 === "AB" ? "pAB" : "pB";
    const obj10 = {
      pass: arg163 => fn21(arg163.pass),
      ach: arg164 => fn21(arg164.ach),
      p31: arg165 => fn21(arg165[v160]),
      p52: arg166 => fn21(arg166.pA),
      lvlA: arg167 => arg167.n ? fn25(arg167.A + " (" + fn21(arg167.pA) + ")") : "",
      lvlB: arg168 => arg168.n ? fn25(arg168.B + " (" + fn21(arg168.pB) + ")") : "",
      lvlC: arg169 => arg169.n ? fn25(arg169.C + " (" + fn21(arg169.pC) + ")") : ""
    };
    const v161 = v152.getElementsByTagNameNS(str2, "tbl")[0];
    const v162 = fn50(v161, "tblGrid")[0];
    const num10 = 5021;
    const v163 = Math.floor(num10 / v155);
    while (v162.firstChild) {
      v162.removeChild(v162.firstChild);
    }
    [3580, ...v154.map((arg170, arg171) => arg171 === v155 - 1 ? num10 - v163 * (v155 - 1) : v163), 1459, 1530].forEach(arg172 => {
      const v165 = fn51(v152, "gridCol");
      v165.setAttributeNS(str2, "w:w", String(arg172));
      v162.appendChild(v165);
    });
    for (const v166 of fn50(v161, "tr")) {
      const v167 = v166.getAttributeNS(str3, "row");
      const v168 = fn50(v166, "tc");
      if (v167 === "head" || obj10[v167] || v167 === "va") {
        const v169 = v168[1];
        v154.forEach((arg173, arg174) => {
          const v171 = v169.cloneNode(true);
          fn52(v152, v171, 1, arg174 === v155 - 1 ? num10 - v163 * (v155 - 1) : v163);
          let v172;
          if (v167 === "head") {
            v172 = fn24(arg173.name);
          } else if (v167 === "va") {
            v172 = v158[arg174] && v158[arg174].ach != null && v157[arg174].ach != null ? fn22(v157[arg174].ach - v158[arg174].ach) : "";
          } else {
            v172 = obj10[v167](v157[arg174]);
          }
          fn49(v171, {
            H: v172,
            V: v172
          });
          v166.insertBefore(v171, v169);
        });
        v166.removeChild(v169);
        const v170 = v167 === "head" ? "" : v167 === "va" ? v159 && v159.ach != null && v156.ach != null ? fn22(v156.ach - v159.ach) : "" : obj10[v167](v156);
        fn49(v166, {
          T: v170
        });
      } else if (v167 === "explain" || v167 === "feedback") {
        fn52(v152, v168[1], v155 + 2, num10 + 1459 + 1530);
        if (v167 === "explain" && fn2().explain != null && fn2().explain.trim() !== (await fn48()).trim()) {
          const v173 = fn50(v168[1], "p");
          const v174 = v173[0];
          const v175 = v173[1] || v173[0];
          const v176 = fn2().explain.split("\n").map(arg175 => arg175.trim()).filter(Boolean);
          const v177 = v176.map(arg176 => {
            const v178 = (/^بالنظر/.test(arg176) ? v174 : v175).cloneNode(true);
            const v179 = fn50(v178, "r");
            v179.slice(1).forEach(arg177 => v178.removeChild(arg177));
            const v180 = v179[0] ? [...v179[0].getElementsByTagNameNS(str2, "t")] : [];
            if (v180[0]) {
              v180[0].textContent = arg176;
              v180[0].setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve");
            }
            return v178;
          });
          v173.forEach(arg178 => v168[1].removeChild(arg178));
          v177.forEach(arg179 => v168[1].appendChild(arg179));
        }
      } else if (v167 === "sign") {
        const [v181, v182, v183] = v155 === 1 ? [1, 1, 1] : [Math.ceil(v155 / 2), v155 - Math.ceil(v155 / 2), 2];
        const fn74 = (arg180, arg181) => {
          const list14 = [...v154.map((arg182, arg183) => arg183 === v155 - 1 ? num10 - v163 * (v155 - 1) : v163), 1459, 1530];
          return list14.slice(arg180, arg180 + arg181).reduce((arg184, arg185) => arg184 + arg185, 0);
        };
        fn52(v152, v168[1], v181, fn74(0, v181));
        fn52(v152, v168[2], v182, fn74(v181, v182));
        fn52(v152, v168[3], v183, fn74(v181 + v182, v183));
      }
    }
    fn49(v152.documentElement, {
      PERIOD: arg159.period,
      SUBJ: arg159.subject,
      YEAR: fn56(arg159.year),
      COORD: fn3() || "……………………",
      TEACHER: fn57(arg159)
    });
    result5.file("word/document.xml", fn54(v152));
    return result5.generateAsync({
      type: "uint8array",
      compression: "DEFLATE"
    });
  }
  async function fn60(arg186) {
    const result6 = await fn47("plan");
    const v184 = fn8(await result6.file("word/document.xml").async("string"));
    const v185 = v184.getElementsByTagNameNS(str2, "body")[0];
    const fn75 = arg187 => [...v185.childNodes].find(arg188 => arg188.nodeType === 1 && arg188.getAttributeNS && arg188.getAttributeNS(str3, "role") === arg187);
    const secHeadEl = fn75("sec-head");
    const secSpacerEl = fn75("sec-spacer");
    const secTableEl = fn75("sec-table");
    const v186 = fn16(arg186);
    const obj11 = {};
    if (v186) {
      for (const v188 of v186.sections) {
        for (const v189 of v188.students) {
          obj11[fn6(v189.n)] = fn17(v189.s, v186.max);
        }
      }
    }
    const v187 = "درجة اختبار " + fn58(arg186);
    for (const v190 of arg186.sections) {
      const v191 = secHeadEl.cloneNode(true);
      const v192 = secSpacerEl.cloneNode(true);
      const v193 = secTableEl.cloneNode(true);
      fn49(v191, {
        SEC: fn25(v190.name)
      });
      const v194 = fn50(v193, "tr");
      fn49(v194[0], {
        P1: "درجة اختبار " + arg186.period,
        P2: v187
      });
      const v195 = v194[1];
      const v196 = v194[2];
      const v197 = v190.students.map(arg189 => ({
        st: arg189,
        p: fn17(arg189.s, arg186.max)
      })).filter(arg190 => arg190.p != null && arg190.p < num2);
      if (!v197.length) {
        v197.push(null);
      }
      v197.forEach((arg191, arg192) => {
        const v198 = (arg192 === 0 ? v195 : v196).cloneNode(true);
        let str11 = "";
        let str12 = "";
        let str13 = "";
        if (arg191 && v186) {
          const v199 = fn6(arg191.st.n);
          if (v199 in obj11) {
            const v200 = obj11[v199];
            if (v200 == null) {
              str12 = "لم يُقيَّم";
            } else {
              str11 = fn18(v200);
              str12 = fn25(fn23(v200));
              const v201 = Math.round(v200 * 100) - Math.round(arg191.p * 100);
              str13 = fn25((v201 > 0 ? "+" : v201 < 0 ? "−" : "") + Math.abs(v201) + "%");
            }
          }
        }
        fn49(v198, {
          N: arg191 ? String(arg192 + 1) : "",
          NAME: arg191 ? arg191.st.n : "لا يوجد طلاب متدنو الأداء في هذه الشعبة",
          PCT: arg191 ? fn25(fn23(arg191.p)) : "",
          LVL: str11,
          PCT2: str12,
          PROG: str13
        });
        v193.insertBefore(v198, v195);
      });
      v193.removeChild(v195);
      v193.removeChild(v196);
      v185.insertBefore(v191, secHeadEl);
      v185.insertBefore(v192, secHeadEl);
      v185.insertBefore(v193, secHeadEl);
    }
    v185.removeChild(secHeadEl);
    v185.removeChild(secSpacerEl);
    v185.removeChild(secTableEl);
    fn49(v184.documentElement, {
      SUBJ: arg186.subject,
      PERIOD: arg186.period,
      YEAR_R: fn55(arg186.year),
      GRADE: arg186.grade || "",
      NEXTP: fn58(arg186),
      TEACHER: fn57(arg186),
      COORD: fn3(),
      DEPUTY: fn2().deputy
    });
    result6.file("word/document.xml", fn54(v184));
    return result6.generateAsync({
      type: "uint8array",
      compression: "DEFLATE"
    });
  }
  async function fn61(arg193, arg194, arg195) {
    if (window.AwraqLocal && AwraqLocal.on) {
      try {
        const result7 = await AwraqLocal.exportDocx(arg193, arg194, arg195);
        return result7 && result7.path || "";
      } catch (v202) {
        console.warn(v202);
      }
    }
    download(arg193, arg194, str);
    return "";
  }
  async function fn62(arg196) {
    const v203 = fn27();
    if (!v203) {
      return;
    }
    showError("");
    setStatus("جارٍ إنشاء الملف…");
    try {
      const v204 = arg196 === "report" ? await fn59(v203) : await fn60(v203);
      const v205 = safeName((arg196 === "report" ? "التقرير الكمي الوصفي" : "إجراءات رفع التحصيل") + " - " + v203.period + " - " + v203.subject) + ".docx";
      const result8 = await fn61(v204, v205, profile.subject || v203.subject || "أوراق عامة");
      setStatus("تم إنشاء الملف: " + v205, "ok");
      if (result8) {
        const buttonEl2 = document.createElement("button");
        buttonEl2.type = "button";
        buttonEl2.className = "mini ok-folder";
        buttonEl2.textContent = "فتح المجلد";
        buttonEl2.addEventListener("click", () => AwraqLocal.open(result8));
        fn("status").append(" ", buttonEl2);
        try {
          if (AwraqLocal.exported) {
            AwraqLocal.exported([v205], result8);
          }
        } catch (v206) {
          console.warn(v206);
        }
      }
    } catch (v207) {
      console.error(v207);
      showError("تعذّر إنشاء الملف: " + (v207 && v207.message || v207));
      setStatus("");
    }
  }
  window.AwraqRemedial = {
    upload: fn26,
    buildReport: fn59,
    buildPlan: fn60,
    current: fn27,
    setTab: fn32,
    stats: fn19,
    R: fn2,
    exportPackets: fn45,
    packetStudents: fn37
  };
  const fn63 = () => {
    try {
      fn31();
    } catch (v208) {
      console.error("remedial", v208);
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn63);
  } else {
    fn63();
  }
})();