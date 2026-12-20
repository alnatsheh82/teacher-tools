/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg) {
  'use strict';

  const fn = () => arg.ExamTemplate;
  const fn2 = () => fn().frag;
  const list = ["القرآن الكريم وعلومه", "الحديث الشريف", "العقيدة الإسلامية", "الفقه الإسلامي وأصوله", "السيرة والبحوث الإسلامية", "الآداب والأخلاق الإسلامية"];
  const list2 = ["أولاً", "ثانياً", "ثالثاً", "رابعاً", "خامساً", "سادساً"];
  const list3 = ["أ", "ب", "ج", "د"];
  const list4 = ["أ", "ب", "ج", "د", "هـ", "و"];
  const str = "C00000";
  const str2 = "A40136";
  const str3 = "urn:muead-ikhtibarat:exam";
  const str4 = "أكمل كتابة الحديث النبوي الشريف من حفظك:";
  const fn3 = arg2 => String(arg2 == null ? "" : arg2).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fn4 = arg3 => String(arg3 == null ? "" : arg3).replace(/[٠-٩]/g, arg4 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg4)).replace(/[٫,]/g, ".");
  const fn5 = arg5 => {
    const v12 = parseFloat(fn4(arg5));
    if (Number.isFinite(v12)) {
      return v12;
    } else {
      return 0;
    }
  };
  const fn6 = arg6 => {
    const v13 = Math.round(fn5(arg6) * 2) / 2;
    if (Number.isInteger(v13)) {
      return String(v13);
    } else {
      return String(v13);
    }
  };
  const fn7 = arg7 => String(arg7 || "").replace(/\r/g, "").split("\n").map(arg8 => arg8.replace(/\s+$/, "")).filter((arg9, arg10, arg11) => arg9.trim() || arg10 > 0 && arg10 < arg11.length - 1);
  const v2 = ".".repeat(131);
  const v3 = /([﴿﴾])/;
  const str5 = "ﷺﷻ﷾﷿﵀-﵏";
  const regExp = new RegExp("([" + str5 + "])");
  const v4 = /[ٱۡۥۦࣰۭٗٞ۟ۢۜ-ࣲ]/;
  const str6 = "kfgqpc_hafs_uthmanic_script";
  const str7 = "Noto Naskh Arabic";
  const str8 = "KFGQPC Uthman Taha Naskh";
  const v5 = /(\.{3,}|…+)/;
  let obj = {
    quran: false,
    sym: false,
    brk: false
  };
  const str9 = "<w:rFonts w:ascii=\"Traditional Arabic\" w:hAnsi=\"Traditional Arabic\" w:cs=\"Traditional Arabic\" w:hint=\"cs\"/>";
  const obj2 = {
    txt: 7.2,
    sym: 8.4,
    qur: 8.6,
    dot: [8.5, 7.8, 7.1, 6.5],
    head: [9, 8.5, 7.9, 7.4],
    boxN: [5.5, 5.5, 5, 5],
    boxD: [5, 5, 4.6, 4.6],
    gap: [5, 3.9, 2.9, 1.5],
    pad: [1.8, 1.8, 1.8, 1.1],
    had: 8.5,
    mcqGap: 4,
    mcqStemPad: 1.1,
    mcqBox: 6,
    mcqBoxTop: 18,
    domBefore: 1,
    domAfter: 2,
    closing: 8,
    footLine: 5.3,
    apprGap: 4,
    apprHead: 8.5,
    apprBody: 20,
    gradeRow: 12.4,
    gradeLine: 6.2
  };
  const fn8 = arg12 => Math.round(arg12 * 1440 / 25.4);
  const fn9 = (arg13 = 4) => "<w:r><w:rPr><w:sz w:val=\"" + arg13 + "\"/><w:szCs w:val=\"" + arg13 + "\"/></w:rPr><w:t xml:space=\"preserve\"> </w:t></w:r>";
  function fn10(arg14, arg15 = 0) {
    const v14 = /kfgqpc_hafs_uthmanic_script|KFGQPC Uthman Taha Naskh/.test(arg14) ? obj2.qur : arg14.includes("Noto Naskh Arabic") ? obj2.sym : obj2.txt;
    return Math.max(fn8(v14), arg15);
  }
  function fn11(arg16) {
    let str17 = "";
    let num11 = 0;
    let num12 = 0;
    let v15 = -1;
    const v16 = /<w:p>|<w:p\s[^>]*>|<\/w:p>/g;
    let v17;
    while (v17 = v16.exec(arg16)) {
      if (v17[0] === "</w:p>") {
        num12--;
        if (num12 === 0) {
          const v18 = v17.index + 6;
          str17 += arg16.slice(num11, v15) + fn12(arg16.slice(v15, v18));
          num11 = v18;
        }
      } else {
        if (num12 === 0) {
          v15 = v17.index;
        }
        num12++;
      }
    }
    return str17 + arg16.slice(num11);
  }
  function fn12(arg17) {
    if (!/<w:t[ >]/.test(arg17.replace(/<w:txbxContent>[\s\S]*?<\/w:txbxContent>/g, ""))) {
      arg17 = arg17.replace(/<\/w:p>$/, fn9(2) + "</w:p>");
    }
    const v19 = arg17.match(/^<w:p(?:\s[^>]*)?>/)[0];
    let v20 = arg17.slice(v19.length);
    let str18 = "";
    if (v20.startsWith("<w:pPr>")) {
      const v24 = v20.indexOf("</w:pPr>") + 8;
      str18 = v20.slice(0, v24);
      v20 = v20.slice(v24);
    } else {
      str18 = "<w:pPr></w:pPr>";
    }
    if (/w:lineRule="exact"/.test(str18)) {
      return v19 + str18 + v20;
    }
    const v21 = v20.replace(/<w:txbxContent>[\s\S]*?<\/w:txbxContent>/g, "");
    const v22 = str18.match(/<w:spacing\b[^>]*\/>/);
    const fn85 = (arg18, arg19) => {
      const v25 = v22 && v22[0].match(new RegExp("w:" + arg18 + "=\"(\\d+)\""));
      if (v25) {
        return v25[1];
      } else {
        return arg19;
      }
    };
    const v23 = "<w:spacing w:before=\"" + fn85("before", 0) + "\" w:after=\"" + fn85("after", 0) + "\" w:line=\"" + fn10(v21) + "\" w:lineRule=\"exact\"/>";
    if (v22) {
      str18 = str18.replace(v22[0], v23);
    } else {
      const v26 = str18.search(/<w:ind\b|<w:jc\b|<w:rPr>|<w:cnfStyle\b|<\/w:pPr>/);
      str18 = str18.slice(0, v26) + v23 + str18.slice(v26);
    }
    return v19 + str18 + v20;
  }
  function fn13({
    b = false,
    color = "",
    u = false,
    font = "",
    sz: arg20 = 0
  } = {}) {
    const obj5 = {
      sakkal: "<w:rFonts w:ascii=\"Sakkal Majalla\" w:hAnsi=\"Sakkal Majalla\" w:cs=\"Sakkal Majalla\" w:hint=\"cs\"/>",
      quran: "<w:rFonts w:ascii=\"" + str6 + "\" w:hAnsi=\"" + str6 + "\" w:cs=\"" + str6 + "\" w:hint=\"cs\"/>",
      sym: "<w:rFonts w:ascii=\"" + str7 + "\" w:hAnsi=\"" + str7 + "\" w:cs=\"" + str7 + "\" w:hint=\"cs\"/>",
      brk: "<w:rFonts w:ascii=\"" + str8 + "\" w:hAnsi=\"" + str8 + "\" w:cs=\"" + str8 + "\" w:hint=\"cs\"/>"
    };
    if (font === "quran") {
      obj.quran = true;
    }
    if (font === "sym") {
      obj.sym = true;
    }
    if (font === "brk") {
      obj.brk = true;
    }
    const v27 = font === "quran" || font === "brk";
    const v28 = (v27 ? "<w:b w:val=\"0\"/><w:bCs w:val=\"0\"/>" : b ? "<w:b/><w:bCs/>" : "") + (font === "sym" || font === "brk" ? "<w:noProof/>" : "");
    const v29 = arg20 || (v27 ? 26 : 28);
    return "<w:rPr>" + (obj5[font] || str9) + v28 + (color ? "<w:color w:val=\"" + color + "\"/>" : "") + ("<w:sz w:val=\"" + v29 + "\"/><w:szCs w:val=\"" + v29 + "\"/>") + (u ? "<w:u w:val=\"single\"/>" : "") + "<w:rtl/><w:lang w:bidi=\"ar-QA\"/></w:rPr>";
  }
  const fn14 = (arg21, arg22) => arg21 ? "<w:r>" + fn13(arg22) + "<w:t xml:space=\"preserve\">" + fn3(arg21) + "</w:t></w:r>" : "";
  function fn15(arg23, arg24) {
    let str19 = "";
    String(arg23).split(v5).forEach(arg25 => {
      if (!arg25) {
        return;
      }
      if (arg24.gaps && v5.test(arg25)) {
        str19 += fn14(".".repeat(Math.max(25, arg25.length * 8)), {
          ...arg24,
          u: false,
          font: ""
        });
        return;
      }
      arg25.split(regExp).forEach(arg26 => {
        if (!arg26) {
          return;
        }
        if (regExp.test(arg26) && arg26.length === 1) {
          str19 += fn14(arg26, {
            ...arg24,
            font: "sym"
          });
          return;
        }
        arg26.split(v3).forEach(arg27 => {
          if (arg27) {
            str19 += fn14(arg27, {
              ...arg24,
              font: v3.test(arg27) && arg27.length === 1 ? "brk" : ""
            });
          }
        });
      });
    });
    return str19;
  }
  function fn16(arg28, arg29 = {}) {
    let str20 = "";
    String(arg28 || "").split(/(﴿[^﴿﴾]*﴾)/).forEach(arg30 => {
      if (!arg30) {
        return;
      }
      if (/^﴿[^﴿﴾]*﴾$/.test(arg30) && v4.test(arg30)) {
        str20 += fn14("﴿", {
          ...arg29,
          font: "brk"
        }) + fn14(arg30.slice(1, -1), {
          ...arg29,
          font: "quran"
        }) + fn14("﴾", {
          ...arg29,
          font: "brk"
        });
        return;
      }
      arg30.split(/(\*[^*\n]+\*)/).forEach(arg31 => {
        if (!arg31) {
          return;
        }
        const v30 = /^\*[^*]+\*$/.test(arg31);
        str20 += fn15(v30 ? arg31.slice(1, -1) : arg31, {
          ...arg29,
          u: arg29.u || v30
        });
      });
    });
    return str20;
  }
  function fn17(arg32, {
    b = false,
    jc = "",
    before = null,
    after = null,
    line = null,
    exact = false,
    keep = false,
    tabs = false,
    pageBreak = false
  } = {}) {
    if (exact) {
      line = fn10(arg32, line || 0);
      if (before == null) {
        before = 0;
      }
      if (after == null) {
        after = 0;
      }
    }
    const v31 = before != null || after != null || line != null ? "<w:spacing" + (before != null ? " w:before=\"" + before + "\"" : "") + (after != null ? " w:after=\"" + after + "\"" : "") + (line != null ? " w:line=\"" + line + "\" w:lineRule=\"" + (exact ? "exact" : "auto") + "\"" : "") + "/>" : "";
    return "<w:p><w:pPr>" + (keep ? "<w:keepNext/>" : "") + (pageBreak ? "<w:pageBreakBefore/>" : "") + (tabs ? "<w:tabs><w:tab w:val=\"left\" w:pos=\"2380\"/></w:tabs>" : "") + "<w:bidi/>" + v31 + (jc ? "<w:jc w:val=\"" + jc + "\"/>" : "") + "<w:rPr>" + str9 + (b ? "<w:b/><w:bCs/>" : "") + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/><w:lang w:bidi=\"ar-QA\"/></w:rPr></w:pPr>" + arg32 + "</w:p>";
  }
  const fn18 = arg33 => fn17("", arg33 ? {
    before: 0,
    after: 0,
    line: arg33
  } : {});
  const fn19 = arg34 => "<w:p><w:pPr><w:bidi/><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + Math.max(20, fn8(arg34)) + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"4\"/><w:szCs w:val=\"4\"/></w:rPr></w:pPr>" + fn9(4) + "</w:p>";
  function fn20(arg35) {
    return arg35.replace(/<w:pPr>(?!<w:keepNext\/>)(<w:pStyle [^>]*\/>)?/g, (arg36, arg37) => "<w:pPr>" + (arg37 || "") + "<w:keepNext/>").replace(/<w:p>(?=<w:r|<\/w:p>)/g, "<w:p><w:pPr><w:keepNext/></w:pPr>");
  }
  function fn21(arg38) {
    return arg38.replace(/<w:trPr>(?!<w:cantSplit\/>)/g, "<w:trPr><w:cantSplit/>").replace(/<w:tr>(?!<w:trPr>)/g, "<w:tr><w:trPr><w:cantSplit/></w:trPr>");
  }
  function fn22(arg39, arg40, arg41) {
    return fn21(arg39 + arg40.map((arg42, arg43) => arg43 < arg40.length - 1 || arg41 ? fn20(arg42) : arg42).join("") + "</w:tbl>");
  }
  const str10 = "28px \"Traditional Arabic\", \"Sakkal Majalla\", Arial, sans-serif";
  const str11 = "26px \"XP Quran\", \"KFGQPC HAFS Uthmanic Script\", serif";
  let v6 = null;
  function fn23(arg44, arg45) {
    arg44 = String(arg44 || "").replace(/\*/g, "");
    if (!arg45) {
      arg44 = arg44.replace(/ـ/g, "");
    }
    arg44 = arg44.replace(/[ً-ْٰ]/g, "").replace(/\s+/g, " ").trim();
    try {
      if (!v6 && arg.document) {
        v6 = arg.document.createElement("canvas").getContext("2d");
      }
      if (v6) {
        let num13 = 0;
        arg44.split(/(﴿[^﴿﴾]*﴾)/).forEach(arg46 => {
          if (!arg46) {
            return;
          }
          if (/^﴿[^﴿﴾]*﴾$/.test(arg46) && v4.test(arg46)) {
            v6.font = str11;
            num13 += v6.measureText(arg46.slice(1, -1)).width;
            v6.font = str10;
            num13 += v6.measureText("﴿﴾").width;
          } else {
            v6.font = str10;
            num13 += v6.measureText(arg46).width;
          }
        });
        return num13;
      }
    } catch (v32) {}
    return arg44.length * 14;
  }
  const fn24 = arg47 => fn23(arg47, false);
  function fn25(arg48) {
    return arg48.map((arg49, arg50) => ({
      i: arg50,
      w: fn24(arg49)
    })).sort((arg51, arg52) => arg51.w - arg52.w || arg51.i - arg52.i).map(arg53 => arg53.i);
  }
  function fn26(arg54) {
    const v33 = (arg54.choices || []).length;
    const v34 = arg54.order;
    return Array.isArray(v34) && v34.length === v33 && v34.slice().sort((arg55, arg56) => arg55 - arg56).every((arg57, arg58) => arg57 === arg58);
  }
  function fn27(arg59, arg60) {
    if (arg59.noSort) {
      return (arg59.choices || []).map((arg61, arg62) => arg62);
    }
    if (fn26(arg59)) {
      return arg59.order.slice();
    }
    return (arg60 || fn25)(arg59.choices);
  }
  const fn28 = arg63 => arg63.noSort ? arg63.stretch !== false : fn26(arg63);
  function fn29(arg64) {
    const v35 = String(arg64 || "").replace(/\s+$/, "");
    if (!v35.trim() || /[.\u06D4؟?!»﴾\]\)\}…:؛"]$/.test(v35)) {
      return v35;
    }
    return v35 + ".";
  }
  function fn30(arg65, arg66) {
    const v36 = fn27(arg65, arg66);
    const v37 = v36.map(arg67 => fn29(arg65.choices[arg67]));
    return {
      order: v36,
      ...(fn28(arg65) ? fn36(v37) : {
        texts: v37,
        failed: []
      })
    };
  }
  function fn31(arg68) {
    return arg68.gender === "girls" || arg68.gender !== "boys" && /بنات/.test(String(arg68.school || ""));
  }
  const list5 = [["اسـم الطالـب: ", "اسـم الطالبـة: "], ["درجة الطالب", "درجة الطالبة"], ["يتطلب منك إجابة", "يتطلب منكِ إجابة"], ["قم بتحديد إجابتك", "قومي بتحديد إجابتك"], ["قم بتحديد إجابة واحدة", "قومي بتحديد إجابة واحدة"], ["إجابتك قم بتظليل", "إجابتك قومي بتظليل"], ["التي لا تريدها", "التي لا تريدينها"], ["فلن تحصل على أي درجة", "فلن تحصلي على أي درجة"], ["إجابة الطالب.", "إجابة الطالبة."], ["لا تضِع وقتاً", "لا تضيعي وقتاً"], [" انتقل للإجابة", " انتقلي للإجابة"], [" ثم عد ", " ثم عودي "], ["أجب عن جميع الأسئلة حتى إذا كنت غير متأكدٍ منها", "أجيبي عن جميع الأسئلة حتى إذا كنتِ غير متأكدةٍ منها"], ["راجين اللهَ لكم", "راجين اللهَ لكنّ"]];
  function fn32(arg69) {
    for (const [v38, v39] of list5) {
      arg69 = arg69.split(v38).join(v39);
    }
    return arg69;
  }
  const str12 = "بتثجحخسشصضطظعغفقكلمنهيئ";
  const str13 = "اأإآ";
  const fn33 = arg70 => fn23(arg70, true);
  function fn34(arg71) {
    const list6 = [];
    String(arg71).replace(/[ء-يً-ْٰـ]+/g, (arg72, arg73) => {
      const list7 = [];
      for (let num14 = 0; num14 < arg72.length; num14++) {
        if (/[ء-ي]/.test(arg72[num14])) {
          list7.push(num14);
        }
      }
      let v40 = null;
      for (let num15 = 0; num15 < list7.length - 1; num15++) {
        const v41 = arg72[list7[num15]];
        const v42 = arg72[list7[num15 + 1]];
        if (!str12.includes(v41) || v41 === "ل" && str13.includes(v42)) {
          continue;
        }
        let v43 = list7[num15] + 1;
        while (v43 < arg72.length && /[ً-ْٰ]/.test(arg72[v43])) {
          v43++;
        }
        const v44 = Math.abs(num15 - (list7.length - 2) / 2);
        if (!v40 || v44 < v40.mid) {
          v40 = {
            at: arg73 + v43,
            len: list7.length,
            mid: v44
          };
        }
      }
      if (v40) {
        list6.push(v40);
      }
      return arg72;
    });
    return list6.sort((arg74, arg75) => arg75.len - arg74.len || arg74.at - arg75.at);
  }
  const num2 = 4;
  function fn35(arg76, arg77) {
    const v45 = fn34(arg76);
    if (!v45.length) {
      return null;
    }
    const v46 = new Array(v45.length).fill(0);
    const fn86 = () => {
      const v48 = v45.map((arg78, arg79) => [arg78.at, v46[arg79]]).sort((arg80, arg81) => arg81[0] - arg80[0]);
      let v49 = arg76;
      v48.forEach(([arg82, arg83]) => {
        if (arg83) {
          v49 = v49.slice(0, arg82) + "ـ".repeat(arg83) + v49.slice(arg82);
        }
      });
      return v49;
    };
    let v47 = arg76;
    let num16 = 0;
    while (fn33(v47) < arg77) {
      if (num16 >= v45.length * num2) {
        return null;
      }
      v46[num16 % v45.length]++;
      num16++;
      v47 = fn86();
    }
    return v47;
  }
  function fn36(arg84) {
    const v50 = arg84.map(String);
    const list8 = [];
    let v51 = fn33(v50[0]);
    for (let num17 = 1; num17 < v50.length; num17++) {
      const v52 = v50[num17];
      const v53 = fn33(v52);
      if (v53 >= v51 || !v52.trim()) {
        v51 = Math.max(v51, v53);
        continue;
      }
      const v54 = /[﴿*]/.test(v52) ? null : fn35(v52, v51 + 3);
      if (v54) {
        v50[num17] = v54;
        v51 = fn33(v54);
      } else {
        list8.push(num17);
        v51 = Math.max(v51, v53);
      }
    }
    return {
      texts: v50,
      failed: list8
    };
  }
  function fn37(arg85) {
    const v55 = arg85.map(arg86 => fn24(arg86));
    return v55.every((arg87, arg88) => arg88 === 0 || arg87 >= v55[arg88 - 1] - 0.5);
  }
  function fn38(arg89) {
    const v56 = fn27(arg89).indexOf(+arg89.correct);
    if (v56 >= 0) {
      return v56;
    } else {
      return -1;
    }
  }
  const obj3 = {
    change: 100,
    pair: 300,
    triple: 1000000
  };
  function fn39(arg90) {
    const v57 = (arg90.choices || []).length === 4 && arg90.choices.every(arg91 => String(arg91).trim()) && +arg90.correct >= 0 && +arg90.correct < 4;
    if (!v57 || arg90.noSort) {
      return [{
        k: v57 ? fn38(arg90) : -1,
        cost: 0,
        order: undefined,
        keep: true
      }];
    }
    const v58 = fn25(arg90.choices);
    const v59 = +arg90.correct;
    const v60 = v58.indexOf(v59);
    const list9 = [{
      k: v60,
      cost: 0,
      order: null
    }];
    const v61 = v58.filter(arg92 => arg92 !== v59);
    for (let num18 = 0; num18 < 4; num18++) {
      if (num18 === v60) {
        continue;
      }
      const v62 = v61.slice();
      v62.splice(num18, 0, v59);
      const v63 = v62.map(arg93 => fn29(arg90.choices[arg93]));
      if (v63.some(arg94 => /[﴿*]/.test(arg94)) && v63.some((arg95, arg96) => arg96 > 0 && fn33(arg95) < fn33(v63[arg96 - 1]))) {
        continue;
      }
      const v64 = fn36(v63);
      if (v64.failed.length) {
        continue;
      }
      const v65 = v64.texts.reduce((arg97, arg98, arg99) => arg97 + fn33(arg98) - fn33(v63[arg99]), 0);
      list9.push({
        k: num18,
        cost: obj3.change + v65,
        order: v62
      });
    }
    return list9;
  }
  function fn40(arg100) {
    const v66 = arg100.map(fn39);
    const list10 = [0, 0, 0, 0];
    v66.forEach(arg101 => {
      if (arg101[0].k >= 0) {
        list10[arg101[0].k]++;
      }
    });
    v66.forEach(arg102 => arg102.forEach((arg103, arg104) => {
      if (arg104 > 0) {
        arg103.cost += list10[arg103.k] * 25;
      }
    }));
    let map2 = new Map([["-1|0", {
      cost: 0,
      path: []
    }]]);
    v66.forEach(arg105 => {
      const map3 = new Map();
      map2.forEach((arg106, arg107) => {
        const [v69, v70] = arg107.split("|").map(Number);
        arg105.forEach((arg108, arg109) => {
          let v71 = arg108.k >= 0 && arg108.k === v69 ? v70 + 1 : arg108.k >= 0 ? 1 : 0;
          let v72 = arg106.cost + arg108.cost + (v71 === 2 ? obj3.pair : 0) + (v71 >= 3 ? obj3.triple : 0);
          if (v71 > 3) {
            v71 = 3;
          }
          const v73 = arg108.k + "|" + v71;
          const v74 = map3.get(v73);
          if (!v74 || v72 < v74.cost) {
            map3.set(v73, {
              cost: v72,
              path: arg106.path.concat(arg109)
            });
          }
        });
      });
      map2 = map3;
    });
    let v67 = null;
    map2.forEach(arg110 => {
      if (!v67 || arg110.cost < v67.cost) {
        v67 = arg110;
      }
    });
    const v68 = (v67 ? v67.path : []).map((arg111, arg112) => v66[arg112][arg111]);
    fn41(v66, v68);
    return {
      picks: v68,
      ...fn42(v68.map(arg113 => arg113.k))
    };
  }
  function fn41(arg114, arg115) {
    const v75 = arg115.filter(arg116 => arg116.k >= 0).length;
    if (v75 < 5) {
      return;
    }
    const v76 = Math.floor(v75 * 0.4 + 1e-9);
    for (let num19 = 0; num19 < v75 * 2; num19++) {
      const list11 = [0, 0, 0, 0];
      arg115.forEach(arg117 => {
        if (arg117.k >= 0) {
          list11[arg117.k]++;
        }
      });
      const v77 = list11.findIndex(arg118 => arg118 > v76);
      if (v77 < 0) {
        return;
      }
      let v78 = null;
      arg115.forEach((arg119, arg120) => {
        if (arg119.k !== v77) {
          return;
        }
        arg114[arg120].forEach(arg121 => {
          if (arg121.k < 0 || arg121.k === v77 || list11[arg121.k] + 1 > v76) {
            return;
          }
          if (arg115[arg120 - 1] && arg115[arg120 - 1].k === arg121.k || arg115[arg120 + 1] && arg115[arg120 + 1].k === arg121.k) {
            return;
          }
          const v79 = arg121.cost - arg119.cost;
          if (!v78 || v79 < v78.d) {
            v78 = {
              i: arg120,
              o: arg121,
              d: v79
            };
          }
        });
      });
      if (!v78) {
        return;
      }
      arg115[v78.i] = v78.o;
    }
  }
  function fn42(arg122) {
    let num20 = 0;
    let num21 = 0;
    for (let num22 = 1; num22 < arg122.length; num22++) {
      if (arg122[num22] < 0 || arg122[num22] !== arg122[num22 - 1]) {
        continue;
      }
      num20++;
      if (num22 >= 2 && arg122[num22 - 2] === arg122[num22]) {
        num21++;
      }
    }
    return {
      pairs: num20,
      triples: num21
    };
  }
  const num3 = 330;
  const num4 = 14600;
  const fn43 = (arg123, arg124) => fn7(arg123).reduce((arg125, arg126) => arg125 + Math.max(1, Math.ceil(arg126.length / arg124)), 0) || 1;
  function fn44(arg127) {
    return Math.max(700, fn43(arg127.stem, 62) * num3 + 140) + arg127.choices.reduce((arg128, arg129) => arg128 + Math.max(510, fn43(arg129, 60) * num3 + 180), 0) + num3;
  }
  function fn45(arg130, arg131) {
    const v80 = arg131 ? 330 : 500;
    const v81 = arg131 ? 470 : 607;
    let v82 = (arg131 ? 470 : 564) + (arg131 ? 120 : num3) + (fn7(arg130.stem).length ? fn43(arg130.stem, 70) * num3 - num3 : 0);
    for (const v83 of arg130.branches) {
      v82 += v81;
      if (v83.type === "hadith") {
        const v84 = /(\.{3,}|…|\*[^*]+\*)/.test(v83.text || "");
        const v85 = /\*[^*\n]+\*/.test(v83.text || "");
        v82 += fn43(v83.prompt || str4, 75) * num3 + (v85 ? fn68(v83).lines * 1.15 : v84 ? (+v83.lines || 2) + fn43(v83.text, 130) : fn43(v83.text, 75) * 1.1 + (+v83.lines || 2)) * v80;
      } else if (v83.type === "compare") {
        v82 += fn43(v83.text, 75) * num3 + 520 + (v83.aspects || []).length * 900 + num3;
      } else {
        v82 += fn43(v83.text, 75) * num3 + (+v83.lines || 2) * v80;
      }
    }
    return v82;
  }
  function fn46(arg132, arg133) {
    const v86 = num3 + 1750 + (arg133 ? 900 : 0);
    if (v86 + arg132.reduce((arg134, arg135) => arg134 + fn45(arg135, false), 0) <= num4) {
      return "ok";
    }
    if (v86 + arg132.reduce((arg136, arg137) => arg136 + fn45(arg137, true), 0) <= num4) {
      return "tight";
    }
    return "over";
  }
  const fn47 = (arg138, arg139, arg140) => arg141 => arg141.split("<w:r><w:t>" + arg138 + "</w:t></w:r>").join(fn14(arg139, arg140));
  function fn48(arg142) {
    let v87 = arg142 === "mcq" ? fn2().secMcq : fn2().secEss;
    v87 = v87.replace(/<w:pPr>/, "<w:pPr><w:keepNext/><w:pageBreakBefore/>");
    return v87;
  }
  function fn49(arg143, arg144 = arg143) {
    return fn20(fn2().dom.replace("§DOM§", fn3(list2[arg144] + ": " + list[arg143] + ":")).replace("<w:spacing w:line=\"240\" w:lineRule=\"auto\"/>", "<w:spacing w:before=\"" + fn8(obj2.domBefore) + "\" w:after=\"" + fn8(obj2.domAfter) + "\" w:line=\"" + fn8(obj2.txt) + "\" w:lineRule=\"exact\"/>"));
  }
  function fn50(arg145) {
    const v88 = arg145.indexOf("§GRADES§");
    if (v88 < 0) {
      return arg145;
    }
    let v89 = arg145.slice(v88 + 8);
    const v90 = v89.indexOf("<w:tbl>");
    if (v90 < 0) {
      return arg145;
    }
    const v91 = v89.slice(0, v90).replace(/<w:p>(<w:pPr>[\s\S]*?<\/w:pPr>)?<\/w:p>/, "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.apprGap) + "\" w:lineRule=\"exact\"/></w:pPr>" + fn9(2) + "</w:p>");
    let v92 = v89.slice(v90);
    const v93 = v92.indexOf("</w:tbl>") + 8;
    let v94 = v92.slice(v93);
    v92 = v92.slice(0, v93);
    let num23 = 0;
    v92 = v92.replace(/<w:tr>([\s\S]*?)<\/w:tr>/g, (arg146, arg147) => {
      num23++;
      arg147 = arg147.replace(/<w:trHeight w:val="\d+"\/>/, "<w:trHeight w:val=\"" + fn8(num23 === 1 ? obj2.apprHead : obj2.apprBody) + "\" w:hRule=\"exact\"/>");
      if (num23 === 1) {
        return "<w:tr>" + arg147.replace(/<w:spacing w:before="160" w:line="276" w:lineRule="auto"\/>/g, "<w:spacing w:before=\"40\" w:after=\"0\" w:line=\"" + fn8(obj2.txt) + "\" w:lineRule=\"exact\"/>") + "</w:tr>";
      }
      arg147 = arg147.replace(/(<\/w:tcPr>)((?:<w:p>(?:<w:pPr>[\s\S]*?<\/w:pPr>)?<\/w:p>)+)/g, (arg148, arg149) => arg149 + ("<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.txt) + "\" w:lineRule=\"exact\"/></w:pPr>" + fn9(2) + "</w:p>"));
      return "<w:tr>" + arg147 + "</w:tr>";
    });
    return arg145.slice(0, v88 + 8) + v91 + v92 + v94;
  }
  function fn51(arg150) {
    let num24 = 0;
    return arg150.replace(/<w:tr>([\s\S]*?)<\/w:tr>/g, (arg151, arg152) => {
      num24++;
      arg152 = arg152.replace(/<w:p>([\s\S]*?)<\/w:p>/g, (arg153, arg154) => {
        const v95 = Math.max(28, ...[...arg154.matchAll(/<w:sz w:val="(\d+)"/g)].map(arg155 => +arg155[1]));
        if (v95 > 32) {
          return arg153;
        }
        const v96 = fn8(v95 > 28 ? 7 : obj2.gradeLine);
        return "<w:p>" + arg154.replace(/<w:spacing\b[^>]*\/>/, "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + v96 + "\" w:lineRule=\"exact\"/>") + "</w:p>";
      });
      if (num24 > 2) {
        const v97 = "<w:trHeight w:val=\"" + fn8(obj2.gradeRow) + "\"/>";
        arg152 = /<w:trHeight\b[^>]*\/>/.test(arg152) ? arg152.replace(/<w:trHeight\b[^>]*\/>/, v97) : /<w:trPr>/.test(arg152) ? arg152.replace("<w:trPr>", "<w:trPr>" + v97) : "<w:trPr>" + v97 + "</w:trPr>" + arg152;
      }
      return "<w:tr>" + arg152 + "</w:tr>";
    });
  }
  function fn52() {
    return fn2().mbox.replace("<w:spacing w:after=\"200\" w:line=\"240\" w:lineRule=\"auto\"/>", "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"20\" w:lineRule=\"exact\"/>").replace(/<\/w:p>$/, fn9(2) + "</w:p>").replace(/(<wp:positionV relativeFrom="paragraph"><wp:posOffset>)\d+(<\/wp:posOffset>)/, "$1" + Math.round(obj2.mcqBoxTop * 36000) + "$2");
  }
  function fn53(arg156, arg157) {
    let v98 = fn2().tbox;
    v98 = fn47("§NUM§", arg157 ? fn6(arg156) : "", {
      b: true,
      color: str,
      font: "sakkal",
      sz: 24
    })(v98);
    v98 = fn47("§DEN§", fn6(arg156), {
      b: true,
      font: "sakkal",
      sz: 24
    })(v98);
    v98 = v98.replace(/tIns="\d+"/, "tIns=\"0\"").replace(/bIns="\d+"/, "bIns=\"0\"");
    v98 = v98.replace(/<w:txbxContent>([\s\S]*?)<\/w:txbxContent>/, (arg158, arg159) => "<w:txbxContent>" + arg159.replace(/<w:pPr>/g, "<w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"240\" w:lineRule=\"auto\"/>") + "</w:txbxContent>");
    v98 = v98.replace(/<w:p><w:pPr>/, "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"1020\" w:lineRule=\"exact\"/>").replace(/(<wp:positionV relativeFrom="paragraph"><wp:posOffset>)-?\d+(<\/wp:posOffset>)/, "$160000$2");
    return v98;
  }
  function fn54(arg160, arg161, arg162, arg163) {
    const v99 = fn2();
    const v100 = fn7(arg160.stem);
    const v101 = fn8(obj2.mcqStemPad);
    const v102 = v100.map((arg164, arg165) => fn17(fn16(arg164, {
      gaps: true
    }), {
      before: arg165 === 0 ? v101 : 0,
      after: arg165 === v100.length - 1 ? v101 : 0,
      exact: true
    })).join("") || fn17("", {
      exact: true
    });
    const v103 = v99.mcqHead.replace("§QNO§", arg161).replace("§QPARAS§", v102);
    const {
      order: v104,
      texts: v105
    } = fn30(arg160, arg163);
    const list12 = [v103];
    v104.forEach((arg166, arg167) => {
      const v106 = arg162 && arg166 === +arg160.correct ? "<w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"000000\"/>" : "";
      let num25 = 0;
      const v107 = v99.mcqOpt.replace(/<w:spacing w:line="240" w:lineRule="auto"\/>/g, arg168 => {
        num25++;
        if (num25 === 2) {
          return "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.mcqBox) + "\" w:lineRule=\"exact\"/>";
        } else if (num25 === 3) {
          return "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"20\" w:lineRule=\"exact\"/>";
        } else {
          return arg168;
        }
      });
      list12.push(v107.split("</w:pPr></w:p>").join("</w:pPr>" + fn9(2) + "</w:p>").replace("§LTR§", list3[arg167]).replace("§BOX§", v106).replace("§OPT§", fn16(String(v105[arg167] || ""))));
    });
    return {
      rows: list12,
      order: v104
    };
  }
  let v7 = fn8(obj2.dot[0]);
  const v8 = fn8(obj2.had);
  const num5 = 9500;
  function fn55(arg169) {
    return "<w:p><w:pPr><w:tabs><w:tab w:val=\"left\" w:leader=\"dot\" w:pos=\"" + num5 + "\"/></w:tabs><w:bidi/>" + ("<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + arg169 + "\" w:lineRule=\"exact\"/>") + "<w:rPr>" + str9 + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr></w:pPr><w:r><w:rPr>" + str9 + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr><w:t xml:space=\"preserve\"> </w:t><w:tab/></w:r></w:p>";
  }
  function fn56(arg170, arg171) {
    let str21 = "";
    for (let num26 = 0; num26 < arg170; num26++) {
      str21 += fn55(arg171 || v7);
    }
    return str21;
  }
  function fn57(arg172) {
    return fn7(arg172).map(arg173 => fn17(fn16(arg173, {
      color: str
    }), {
      line: v7,
      exact: true
    })).join("");
  }
  const fn58 = () => "<w:r><w:rPr><w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr><w:ptab w:relativeTo=\"margin\" w:alignment=\"left\" w:leader=\"none\"/></w:r>" + fn14("[يكتفى بنقطة واحدة]", {
    b: true
  });
  function fn59(arg174) {
    const v108 = String(arg174).replace(/[ً-ٰٟۖ-ۭـ]/g, "").length;
    return Math.max(1, Math.round(v108 * 2 / 110));
  }
  const num6 = 950;
  const num7 = 85;
  const num8 = 12;
  const str14 = "‏";
  const str15 = "​";
  const fn60 = arg175 => Math.max(1, Math.ceil(arg175 / num6 - 0.02));
  const fn61 = arg176 => arg176 <= 4 ? arg176 / 8 : 1 + (arg176 - 5) / 2;
  function fn62(arg177) {
    const v109 = fn24(arg177) * 2 / num6;
    if (v109 <= 0.5) {
      return Math.min(4, Math.max(1, Math.ceil(v109 * 8)));
    } else {
      return Math.min(num8, 5 + Math.max(0, Math.round((v109 - 1) * 2)));
    }
  }
  function fn63(arg178, arg179, arg180) {
    const v110 = arg178 && arg178.gapSize ? Math.round(+arg178.gapSize[String(arg179).trim()]) : NaN;
    if (v110 >= 1 && v110 <= num8) {
      return v110;
    } else {
      return arg180 || fn62(arg179);
    }
  }
  const fn64 = (arg181, arg182) => !arg181 || !arg181.gapSize || !(+arg181.gapSize[String(arg182).trim()] >= 1);
  function fn65(arg183) {
    if (arg183 <= 4) {
      return ["", "ثُمن سطر", "ربع سطر", "ثلاثة أثمان سطر", "نصف سطر"][arg183];
    }
    const v111 = fn61(arg183);
    const v112 = Math.floor(v111);
    const v113 = v111 > v112;
    const v114 = ["", "سطر", "سطران", "ثلاثة أسطر", "أربعة أسطر", "خمسة أسطر"][v112] || v112 + " أسطر";
    if (v112 === 1 && !v113) {
      return "سطر كامل";
    } else {
      return v114 + (v113 ? " ونصف" : "");
    }
  }
  let num9 = 0;
  const fn66 = arg184 => Math.max(3, Math.round(arg184 / (num9 ||= fn23(".", true) || 7)));
  const fn67 = arg185 => arg185 > 0 ? str14 + (".".repeat(arg185).match(/.{1,6}/g) || []).join(str15) + str14 : "";
  function fn68(arg186) {
    const v115 = String(arg186.text || "").replace(/\s*\n\s*/g, " ").trim();
    const v116 = v115.split(v9).filter(arg187 => arg187.trim());
    const list13 = [];
    let num27 = 0;
    let num28 = 0;
    let num29 = 0;
    let num30 = 0;
    const fn87 = (arg188, arg189, arg190, arg191) => {
      const v120 = fn63(arg186, arg189, arg190);
      const v121 = arg191 ? 0 : fn24(arg188);
      const v122 = fn61(v120) * num6;
      const v123 = fn66(v122);
      list13.push({
        t: "gap",
        m: arg188,
        key: arg189,
        auto: arg190,
        free: arg191,
        v: v120,
        idx: num29++,
        dots: v123,
        fill: arg191 ? v123 : Math.max(0, Math.round((v123 - fn66(v121)) * 0.85))
      });
      num27 += v122 + 12;
      num28 += Math.max(v122, v121) + 12;
    };
    v116.forEach(arg192 => {
      if (/^\*[^*]+\*$/.test(arg192)) {
        const v124 = arg192.slice(1, -1).trim();
        fn87(v124, v124, 0, false);
        return;
      }
      String(arg192).replace(/\*/g, " ").split(/((?:\.{3,}|…)(?:\s*(?:\.{3,}|…))*)/).forEach((arg193, arg194) => {
        if (arg194 % 2) {
          const v126 = (arg193.match(/\.{3,}|…/g) || []).length;
          fn87("", "#" + num30++, Math.min(num8, Math.max(1, v126)), true);
          return;
        }
        const v125 = arg193.replace(/\s+/g, " ").trim();
        if (v125) {
          const v127 = fn24(v125) + 6;
          list13.push({
            t: "text",
            s: v125
          });
          num27 += v127;
          num28 += v127;
        }
      });
    });
    const v117 = list13[list13.length - 1];
    let str22 = "gap";
    if (v117 && v117.t === "text") {
      const v128 = list13[list13.length - 2];
      str22 = v128 && v128.t === "gap" && fn24(v117.s) <= num6 * 0.7 ? "tail" : "text";
      if (str22 === "tail") {
        v117.tail = true;
      }
    }
    const v118 = fn60(num27 + (str22 === "text" ? 0 : num7));
    const v119 = fn60(num28 + (str22 === "text" ? 0 : num7));
    return {
      items: list13,
      lines: v118,
      end: str22,
      keyEmpty: Math.max(0, v118 - v119)
    };
  }
  function fn69(arg195) {
    return "<w:p><w:pPr><w:tabs><w:tab w:val=\"left\" w:leader=\"dot\" w:pos=\"" + num5 + "\"/></w:tabs><w:bidi/>" + ("<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn10(arg195, v8) + "\" w:lineRule=\"exact\"/>") + "<w:rPr>" + str9 + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr></w:pPr>" + arg195 + "<w:r><w:rPr>" + str9 + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr><w:tab/></w:r></w:p>";
  }
  const v9 = /(\*[^*\n]+\*)/;
  let str16 = "right";
  function fn70(arg196, arg197) {
    const v129 = String(arg196.text || "").replace(/\s*\n\s*/g, " ").trim();
    const v130 = v8;
    if (v9.test(v129)) {
      const v137 = fn68(arg196);
      const v138 = fn14(" ", {});
      const v139 = "<w:r><w:rPr>" + str9 + (arg197 ? "<w:color w:val=\"FFFFFF\"/>" : "") + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr><w:tab/></w:r>";
      const v140 = v137.items.map(arg198 => {
        if (arg198.t === "text") {
          return (arg198.tail ? v139 : "") + fn16(arg198.s);
        }
        if (arg198.free) {
          return fn14(fn67(arg198.dots), {});
        }
        if (arg197) {
          return fn16(arg198.m, {
            color: str
          }) + fn14(fn67(arg198.fill), {
            color: "FFFFFF"
          });
        } else {
          return fn14(fn67(arg198.dots), {});
        }
      }).filter(Boolean).join(v138);
      const v141 = v137.end === "tail" ? "<w:tab w:val=\"" + str16 + "\" w:leader=\"dot\" w:pos=\"" + num5 + "\"/>" : "<w:tab w:val=\"left\" w:leader=\"dot\" w:pos=\"" + num5 + "\"/>";
      return "<w:p><w:pPr><w:tabs>" + v141 + "</w:tabs><w:bidi/>" + ("<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn10(v140, v130) + "\" w:lineRule=\"exact\"/><w:jc w:val=\"both\"/>") + "<w:rPr>" + str9 + "<w:sz w:val=\"28\"/><w:szCs w:val=\"28\"/><w:rtl/></w:rPr></w:pPr>" + v140 + (v137.end === "gap" ? v138 + v139 : "") + "</w:p>" + (arg197 ? fn71(v137.keyEmpty, v130) : "");
    }
    const v131 = v129.split(v5).filter((arg199, arg200) => arg200 % 2 === 0);
    const v132 = v131.length - 1;
    let v133 = String(arg196.answer || "").trim();
    if (!v132) {
      const v142 = v129;
      if (v133 && v142 && v133.startsWith(v142)) {
        v133 = v133.slice(v142.length).trim();
      }
      if (arg197) {
        return fn17(fn16(v142) + (v133 ? fn14(" ", {}) + fn16(v133, {
          color: str
        }) : ""), {
          line: v130,
          exact: true
        }) + fn71(Math.max(0, (+arg196.lines || 2) - 1), v130);
      }
      return fn17(fn16(v142), {
        line: v130,
        exact: true
      }) + fn56(+arg196.lines || 2, v130);
    }
    let v134 = fn7(v133);
    if (v132 === 1) {
      let v143 = v133.replace(/\s*\n\s*/g, " ");
      const v144 = v131[0].trim();
      const v145 = v131[1].trim();
      if (v144 && v143.startsWith(v144)) {
        v143 = v143.slice(v144.length);
      }
      if (v145 && v143.trim().endsWith(v145)) {
        v143 = v143.trim().slice(0, -v145.length);
      }
      v134 = [v143.trim()];
    }
    const v135 = v131.join("").length;
    const v136 = Math.max(25, Math.round(((+arg196.lines || 2) * 131 - v135 * 1.7) / v132));
    let str23 = "";
    v131.forEach((arg201, arg202) => {
      str23 += fn16(arg201);
      if (arg202 < v132) {
        str23 += arg197 ? v134[arg202] ? fn14(" ", {}) + fn16(v134[arg202], {
          color: str
        }) + fn14(" ", {}) : fn14(" … ", {}) : fn14(" " + ".".repeat(v136) + " ", {});
      }
    });
    return fn17(str23, {
      line: v130,
      exact: true
    });
  }
  function fn71(arg203, arg204) {
    let str24 = "";
    for (let num31 = 0; num31 < arg203; num31++) {
      str24 += fn17(fn9(28), {
        line: arg204,
        exact: true
      });
    }
    return str24;
  }
  function fn72(arg205, arg206) {
    const v146 = (arg205.cols || []).map(arg207 => String(arg207 || ""));
    const v147 = (arg205.aspects || []).map(arg208 => String(arg208 || ""));
    const num32 = 9500;
    const num33 = 2200;
    const v148 = Math.floor((num32 - num33) / Math.max(1, v146.length));
    const list14 = [num33, ...v146.map(() => v148)];
    const fn88 = (arg209, arg210, {
      fill = ""
    } = {}) => "<w:tc><w:tcPr><w:tcW w:w=\"" + arg209 + "\" w:type=\"dxa\"/>" + (fill ? "<w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"" + fill + "\"/>" : "") + "<w:vAlign w:val=\"center\"/></w:tcPr>" + arg210 + "</w:tc>";
    const fn89 = (arg211, arg212) => "<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val=\"" + arg211 + "\"/><w:jc w:val=\"center\"/></w:trPr>" + arg212 + "</w:tr>";
    let v149 = "<w:tbl><w:tblPr><w:tblStyle w:val=\"aa\"/><w:bidiVisual/><w:tblW w:w=\"" + num32 + "\" w:type=\"dxa\"/><w:jc w:val=\"center\"/><w:tblBorders><w:top w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/><w:left w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/><w:bottom w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/><w:right w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/><w:insideH w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/><w:insideV w:val=\"single\" w:sz=\"4\" w:space=\"0\" w:color=\"auto\"/></w:tblBorders><w:tblLook w:val=\"04A0\" w:firstRow=\"1\" w:lastRow=\"0\" w:firstColumn=\"1\" w:lastColumn=\"0\" w:noHBand=\"0\" w:noVBand=\"1\"/></w:tblPr><w:tblGrid>" + list14.map(arg213 => "<w:gridCol w:w=\"" + arg213 + "\"/>").join("") + "</w:tblGrid>";
    v149 += fn89(520, fn88(num33, fn17(fn14("وجه المقارنة", {
      b: true
    }), {
      jc: "center",
      exact: true
    }), {
      fill: "F2F2F2"
    }) + v146.map(arg214 => fn88(v148, fn17(fn16(arg214, {
      b: true
    }), {
      jc: "center",
      exact: true
    }), {
      fill: "F2F2F2"
    })).join(""));
    v147.forEach((arg215, arg216) => {
      const v150 = v146.map((arg217, arg218) => {
        const v151 = arg206 ? String(((arg205.cells || [])[arg216] || [])[arg218] || "") : "";
        const v152 = arg206 && v151.trim() ? fn7(v151).map(arg219 => fn17(fn16(arg219, {
          color: str
        }), {
          jc: "center",
          exact: true
        })).join("") : fn17("", {
          jc: "center",
          exact: true
        });
        return fn88(v148, v152);
      }).join("");
      v149 += fn89(900, fn88(num33, fn17(fn16(arg215, {
        b: true
      }), {
        jc: "center",
        exact: true
      })) + v150);
    });
    return v149 + "</w:tbl>" + fn19(1);
  }
  function fn73(arg220, arg221, arg222) {
    const v153 = arg221 ? arg221 + "- " : "";
    const v154 = arg220.type === "hadith" ? arg220.prompt || str4 : arg220.text;
    const v155 = arg222 && arg220.onePoint && arg220.type !== "hadith";
    const v156 = fn7(v154);
    if (!v156.length) {
      return fn17(fn14(v153, {}) + (v155 ? fn58() : ""), {
        exact: true,
        before: 40
      });
    }
    return v156.map((arg223, arg224) => fn17((arg224 === 0 ? fn14(v153, {}) : "") + fn16(arg223, {
      gaps: true
    }) + (v155 && arg224 === v156.length - 1 ? fn58() : ""), {
      exact: true,
      before: arg224 === 0 ? 40 : 0
    })).join("");
  }
  function fn74(arg225, arg226) {
    if (arg225.type === "hadith") {
      return fn70(arg225, arg226);
    }
    if (arg225.type === "compare") {
      return fn72(arg225, arg226);
    }
    if (arg226) {
      const v157 = +arg225.lines || 2;
      const v158 = fn7(arg225.answer);
      return (v158.length ? fn57(arg225.answer) : "") + fn71(Math.max(v158.length ? 0 : 1, v157 - v158.length), v7);
    }
    return fn56(+arg225.lines || 2);
  }
  const v10 = [0, 1, 2, 3].map(arg227 => ({
    head: fn8(obj2.head[arg227]),
    num: fn8(obj2.boxN[arg227]),
    den: fn8(obj2.boxD[arg227]),
    br: fn8(obj2.boxN[arg227] + obj2.boxD[arg227] + 0.9),
    ans: fn8(obj2.dot[arg227]),
    gap: obj2.gap[arg227],
    pad: fn8(obj2.pad[arg227])
  }));
  let num10 = 0;
  function fn75(arg228, arg229, arg230) {
    const v159 = fn2();
    const v160 = v10[num10];
    const v161 = fn7(arg228.stem);
    const v162 = v161.length ? v161.map(arg231 => fn17(fn16(arg231, {
      gaps: true
    }), {
      exact: true
    })).join("") : fn17("", {
      exact: true
    });
    const v163 = v159.essHead.replace("§QNO§", arg229).replace("§STEM§", v162).replace("w:trHeight w:val=\"512\"", "w:trHeight w:val=\"" + v160.head + "\"").replace("<w:spacing w:line=\"480\" w:lineRule=\"auto\"/>", "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.txt) + "\" w:lineRule=\"exact\"/>");
    const list15 = [v163];
    const v164 = arg228.branches.length > 1;
    arg228.branches.forEach((arg232, arg233) => {
      let v165 = v159.essBranch.replace(/w:trHeight w:val="\d+"/, "w:trHeight w:val=\"" + v160.br + "\"").replace("§BTEXT§", fn73(arg232, v164 ? list4[arg233] : "", arg230));
      let num34 = 0;
      v165 = v165.replace(/<w:spacing w:line="480" w:lineRule="auto"\/>/g, () => "<w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + (num34++ ? v160.den : v160.num) + "\" w:lineRule=\"exact\"/>");
      v165 = fn47("§BNUM§", arg230 ? fn6(arg232.marks) : "", {
        b: true,
        color: str,
        font: "sakkal",
        sz: 24
      })(v165);
      v165 = fn47("§BDEN§", fn6(arg232.marks), {
        b: true,
        font: "sakkal",
        sz: 24
      })(v165);
      list15.push(v165);
      const v166 = "<w:p><w:pPr><w:bidi/><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + v160.pad + "\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"8\"/><w:szCs w:val=\"8\"/></w:rPr></w:pPr>" + fn9(8) + "</w:p>";
      list15.push(v159.essAns.replace(/w:trHeight w:val="\d+"/, "w:trHeight w:val=\"300\"").replace("§ANS§", fn74(arg232, arg230) + v166));
    });
    return list15;
  }
  function fn76(arg234) {
    const v167 = arg234.mcq.reduce((arg235, arg236) => arg235 + arg236.reduce((arg237, arg238) => arg237 + fn5(arg238.marks), 0), 0);
    const v168 = arg234.essay.map(arg239 => arg239.reduce((arg240, arg241) => arg240 + arg241.branches.reduce((arg242, arg243) => arg242 + fn5(arg243.marks), 0), 0));
    const v169 = v168.reduce((arg244, arg245) => arg244 + arg245, 0);
    const v170 = arg234.oral && arg234.oral.on ? fn5(arg234.oral.marks) : 0;
    const v171 = arg234.mcq.reduce((arg246, arg247) => arg246 + arg247.length, 0);
    const v172 = arg234.essay.reduce((arg248, arg249) => arg248 + arg249.length, 0);
    return {
      mcqSum: v167,
      essayByDomain: v168,
      essaySum: v169,
      oral: v170,
      total: v167 + v169 + v170,
      nMcq: v171,
      nEssay: v172,
      nQuestions: v171 + v172
    };
  }
  function fn77(arg250) {
    const v173 = String(arg250.examName || "").replace(/["“”]/g, "").replace(/\s+/g, " ").trim();
    if (!v173) {
      return "";
    }
    if (/^اختبار/.test(v173)) {
      return v173;
    } else {
      return "اختبار " + v173;
    }
  }
  const fn78 = arg251 => String(arg251.year || "").replace(/\s*[\/\\]\s*/g, "-").trim();
  let v11 = null;
  const obj4 = {
    line: 320,
    line2: 260,
    height: 14300
  };
  function fn79(arg252, arg253, arg254) {
    const v174 = fn2();
    const v175 = fn76(arg252);
    let v176 = v174.docOpen + "<w:body>";
    let v177 = fn50(v174.cover).replace("§GRADES§", fn51(arg253 ? v174.gradesKey : v174.gradesExam));
    let v178 = String(arg252.duration || "").trim();
    if (v178 && !/[.!؟]$/.test(v178)) {
      v178 += ".";
    }
    const obj6 = {
      EXAM: fn77(arg252),
      YEAR: fn78(arg252),
      SCHOOL: arg252.school,
      GRADE: arg252.grade
    };
    v177 = v177.replace(/§(EXAM|YEAR|SCHOOL|GRADE)§/g, (arg255, arg256) => fn3(obj6[arg256] || ""));
    const list16 = [v175.mcqSum, ...v175.essayByDomain, v175.oral, v175.total];
    if (!arg252.oral || !arg252.oral.on) {
      v177 = v177.replace(/<w:tr>(?:(?!<w:tr>).)*?<\/w:tr>/gs, arg257 => arg257.includes("§M7§") ? "" : arg257);
    }
    v175.essayByDomain.forEach((arg258, arg259) => {
      if (!(arg258 > 0)) {
        v177 = v177.replace(/<w:tr>(?:(?!<w:tr>).)*?<\/w:tr>/gs, arg260 => arg260.includes("§M" + (arg259 + 1) + "§") ? "" : arg260);
      }
    });
    v177 = v177.replace(/§M(\d)§/g, (arg261, arg262) => fn6(list16[+arg262]));
    let v179 = v174.instr.replace("§DUR§", fn3(v178 || "..........")).replace("§QN§", fn3(String(v175.nQuestions))).replace("§IH§", obj4.height).split("§IL§").join(obj4.line).split("§IL2§").join(obj4.line2);
    const str25 = "<w:p><w:pPr><w:pageBreakBefore/><w:bidi/><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"20\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/><w:szCs w:val=\"2\"/></w:rPr></w:pPr></w:p>";
    let v180 = v177 + str25 + v179;
    if (fn31(arg252)) {
      v180 = fn32(v180);
    }
    v176 += v180;
    let num35 = 1;
    const v181 = v176.length;
    v176 += fn48("mcq");
    const v182 = arg252.mcq.map(arg263 => arg263.length > 0).lastIndexOf(true);
    let num36 = 0;
    arg252.mcq.forEach((arg264, arg265) => {
      if (!arg264.length) {
        return;
      }
      v176 += fn49(arg265, num36++);
      arg264.forEach((arg266, arg267) => {
        const {
          rows: v184
        } = fn54(arg266, String(num35++), arg253, arg254);
        const v185 = arg265 === v182 && arg267 === arg264.length - 1;
        v176 += fn20(fn52()) + fn22(v174.mcqOpen, v184, v185) + (v185 ? "" : fn19(obj2.mcqGap));
      });
      if (arg265 === v182) {
        v176 += fn53(v175.mcqSum, arg253);
      }
    });
    v176 += fn48("essay");
    const v183 = arg252.essay.map(arg268 => arg268.length > 0).lastIndexOf(true);
    let num37 = 0;
    arg252.essay.forEach((arg269, arg270) => {
      if (!arg269.length) {
        return;
      }
      const v186 = v11 && v11[arg270];
      num10 = v186 ? Math.max(0, Math.min(3, +v186.level || 0)) : fn46(arg269, arg270 === arg252.essay.findIndex(arg271 => arg271.length)) === "ok" ? 0 : 2;
      v7 = v10[num10].ans;
      let v187 = fn49(arg270, num37++);
      if (v186 && v186.brk) {
        v187 = v187.replace("<w:pPr><w:keepNext/>", "<w:pPr><w:keepNext/><w:pageBreakBefore/>");
      }
      const v188 = !!v186 && !!v186.overflow;
      arg269.forEach((arg272, arg273) => {
        const v190 = fn75(arg272, String(num35++), arg253);
        const v191 = fn19(v10[num10].gap);
        const v192 = arg273 === arg269.length - 1;
        v187 += v188 && !v192 ? fn22(v174.essOpen, v190, false) + v191 : fn22(v174.essOpen, v190, true) + fn20(v191);
      });
      num10 = 0;
      v7 = v10[0].ans;
      const v189 = fn53(v175.essayByDomain[arg270], arg253);
      v176 += v187 + (arg270 === v183 ? fn20(v189) : v189);
    });
    v176 += (fn31(arg252) ? fn32(v174.closing) : v174.closing).replace("<w:pPr>", "<w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.closing) + "\" w:lineRule=\"exact\"/>");
    v176 = v176.slice(0, v181) + fn11(v176.slice(v181));
    v176 += v174.sect + "</w:body></w:document>";
    let num38 = 100;
    v176 = v176.replace(/<wp:docPr id="\d+"/g, () => "<wp:docPr id=\"" + ++num38 + "\"").replace(/<(wps|pic):cNvPr id="\d+"/g, (arg274, arg275) => "<" + arg275 + ":cNvPr id=\"" + ++num38 + "\"");
    v176 = v176.replace(/<w:id w:val="-?\d+"\/>/g, () => "<w:id w:val=\"" + ++num38 + "\"/>");
    return v176;
  }
  function fn80(arg276) {
    const v193 = fn77(arg276).replace(/^اختبار\s*/, "").replace(/[.]\s*$/, "");
    return fn2().footer.split("<w:pStyle w:val=\"ad\"/>").join("<w:pStyle w:val=\"ad\"/><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"" + fn8(obj2.footLine) + "\" w:lineRule=\"exact\"/>").replace("§FEXAM§", fn3(" " + (v193 || "الفصل الدراسي") + " ")).replace("§FYEAR§", fn3(fn78(arg276)));
  }
  async function fn81(arg277) {
    const v194 = arg.ExamFonts;
    const list17 = [];
    if (obj.quran && v194 && v194.quran) {
      list17.push(v194.quran);
    }
    if (obj.sym && v194 && v194.sym) {
      list17.push(v194.sym);
    }
    if (obj.brk && v194 && v194.brk) {
      list17.push(v194.brk);
    }
    if (!list17.length) {
      return;
    }
    const fn90 = arg278 => Array.from({
      length: arg278
    }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join("");
    let result = await arg277.file("word/fontTable.xml").async("string");
    let str26 = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">";
    list17.forEach((arg279, arg280) => {
      const v195 = fn90(8) + "-" + fn90(4) + "-" + fn90(4) + "-" + fn90(4) + "-" + fn90(12);
      const v196 = v195.replace(/-/g, "");
      const list18 = [];
      for (let num39 = 15; num39 >= 0; num39--) {
        list18.push(parseInt(v196.substr(num39 * 2, 2), 16));
      }
      const v197 = fn82(arg279.b64);
      for (let num40 = 0; num40 < 32; num40++) {
        v197[num40] ^= list18[num40 % 16];
      }
      const v198 = "font" + (arg280 + 1) + ".odttf";
      arg277.file("word/fonts/" + v198, v197);
      str26 += "<Relationship Id=\"rIdEmb" + (arg280 + 1) + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/font\" Target=\"fonts/" + v198 + "\"/>";
      result = result.replace("</w:fonts>", "<w:font w:name=\"" + arg279.name + "\"><w:charset w:val=\"B2\"/><w:family w:val=\"auto\"/><w:pitch w:val=\"variable\"/>" + ("<w:embedRegular r:id=\"rIdEmb" + (arg280 + 1) + "\" w:fontKey=\"{" + v195 + "}\"/></w:font></w:fonts>"));
    });
    arg277.file("word/fontTable.xml", result);
    arg277.file("word/_rels/fontTable.xml.rels", str26 + "</Relationships>");
    let result2 = await arg277.file("[Content_Types].xml").async("string");
    if (!result2.includes("Extension=\"odttf\"")) {
      result2 = result2.replace("<Default ", "<Default Extension=\"odttf\" ContentType=\"application/vnd.openxmlformats-officedocument.obfuscatedFont\"/><Default ");
    }
    arg277.file("[Content_Types].xml", result2);
    let result3 = await arg277.file("word/settings.xml").async("string");
    if (!result3.includes("<w:embedTrueTypeFonts")) {
      result3 = result3.replace(/(<w:zoom [^>]*\/>)/, "$1<w:embedTrueTypeFonts/>");
    }
    arg277.file("word/settings.xml", result3);
  }
  function fn82(arg281) {
    if (typeof atob === "function") {
      const v199 = atob(arg281);
      const uint8Array = new Uint8Array(v199.length);
      for (let num41 = 0; num41 < v199.length; num41++) {
        uint8Array[num41] = v199.charCodeAt(num41);
      }
      return uint8Array;
    }
    return new Uint8Array(Buffer.from(arg281, "base64"));
  }
  async function fn83(arg282, arg283 = {}) {
    const v200 = arg.JSZip || (typeof require === "function" ? require("jszip") : null);
    const result4 = await v200.loadAsync(fn().pkg, {
      base64: true
    });
    const v201 = !!arg283.key;
    obj = {
      quran: false,
      sym: false,
      brk: false
    };
    v11 = arg283.plan && arg283.plan.dom ? arg283.plan.dom : arg283.plan && Array.isArray(arg283.plan.tight) ? Object.fromEntries(arg282.essay.map((arg284, arg285) => [arg285, {
      level: arg283.plan.tight.includes(arg285) ? 2 : 0
    }])) : null;
    result4.file("word/document.xml", fn79(arg282, v201, arg283.sort || fn25));
    v11 = null;
    result4.file("word/footer1.xml", fn80(arg282));
    await fn81(result4);
    const v202 = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    result4.file("docProps/core.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" + ("<dc:title>" + fn3((v201 ? "نموذج إجابة " : "") + fn77(arg282).replace(/[.]\s*$/, "")) + "</dc:title><dc:creator>معد الاختبارات المدرسية</dc:creator>") + ("<dcterms:created xsi:type=\"dcterms:W3CDTF\">" + v202 + "</dcterms:created><dcterms:modified xsi:type=\"dcterms:W3CDTF\">" + v202 + "</dcterms:modified></cp:coreProperties>"));
    result4.file("docProps/app.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\"><Application>معد الاختبارات المدرسية</Application></Properties>");
    let result5 = await result4.file("[Content_Types].xml").async("string");
    result5 = result5.replace("</Types>", "<Override PartName=\"/customXml/itemProps1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.customXmlProperties+xml\"/>" + (result5.includes("/docProps/core.xml") ? "" : "<Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/>") + (result5.includes("/docProps/app.xml") ? "" : "<Override PartName=\"/docProps/app.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\"/>") + "</Types>");
    result4.file("[Content_Types].xml", result5);
    let result6 = await result4.file("_rels/.rels").async("string");
    if (!result6.includes("docProps/core.xml")) {
      result6 = result6.replace("</Relationships>", "<Relationship Id=\"rIdCore\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\"/></Relationships>");
    }
    if (!result6.includes("docProps/app.xml")) {
      result6 = result6.replace("</Relationships>", "<Relationship Id=\"rIdApp\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\" Target=\"docProps/app.xml\"/></Relationships>");
    }
    result4.file("_rels/.rels", result6);
    let result7 = await result4.file("word/_rels/document.xml.rels").async("string");
    result7 = result7.replace("</Relationships>", "<Relationship Id=\"rIdData\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml\" Target=\"../customXml/item1.xml\"/></Relationships>");
    result4.file("word/_rels/document.xml.rels", result7);
    const obj7 = {
      app: "ikhtibarat",
      v: 1,
      key: v201,
      exam: arg282
    };
    result4.file("customXml/item1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<exam xmlns=\"" + str3 + "\" version=\"1\">" + fn3(JSON.stringify(obj7)) + "</exam>");
    result4.file("customXml/itemProps1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\r\n<ds:datastoreItem ds:itemID=\"{7C2A3D1F-8B62-4F7D-9D3C-1B2C3D4E5F60}\" xmlns:ds=\"http://schemas.openxmlformats.org/officeDocument/2006/customXml\"><ds:schemaRefs><ds:schemaRef ds:uri=\"" + str3 + "\"/></ds:schemaRefs></ds:datastoreItem>");
    result4.file("customXml/_rels/item1.xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps\" Target=\"itemProps1.xml\"/></Relationships>");
    return result4.generateAsync({
      type: "uint8array",
      compression: "DEFLATE",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
  }
  async function fn84(arg286) {
    const v203 = arg.JSZip || (typeof require === "function" ? require("jszip") : null);
    const result8 = await v203.loadAsync(arg286);
    for (const v204 of Object.keys(result8.files).filter(arg287 => /^customXml\/item\d+\.xml$/.test(arg287))) {
      const result9 = await result8.file(v204).async("string");
      if (!result9.includes(str3)) {
        continue;
      }
      const v205 = result9.match(/<exam[^>]*>([\s\S]*)<\/exam>/);
      if (!v205) {
        continue;
      }
      const v206 = v205[1].replace(/&quot;/g, "\"").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
      const v207 = JSON.parse(v206);
      if (v207 && v207.exam) {
        return v207.exam;
      }
    }
    throw Error("هذا الملف لم يُصدَّر من معد الاختبارات المدرسية.");
  }
  arg.ExamEngine = {
    EXAM_NAMES: () => arg.ExamTemplate && fn2().examNames || [],
    fullName: fn77,
    yearOf: fn78,
    build: fn83,
    read: fn84,
    totals: fn76,
    sortOrder: fn25,
    orderOf: fn27,
    shownChoices: fn30,
    distribute: fn40,
    runs: fn42,
    hadithPlan: fn68,
    gapOf: fn63,
    gapAuto: fn62,
    gapLabel: fn65,
    gapFrac: fn61,
    isAutoGap: fn64,
    GAP_MAX: num8,
    setTailTab: arg288 => {
      str16 = arg288;
    },
    textWidth: fn24,
    essayFit: fn46,
    isGirls: fn31,
    FEM: list5,
    stretchChoices: fn36,
    isAscending: fn37,
    correctLetter: fn38,
    UTHMANI_RE: v4,
    HON: str5,
    DOMAINS: list,
    ORDINALS: list2,
    LETTERS: list3,
    BRANCH_LETTERS: list4,
    HADITH_PROMPT: str4,
    GEO: obj2
  };
  if (typeof module !== "undefined") {
    module.exports = arg.ExamEngine;
  }
})(typeof window !== "undefined" ? window : globalThis);