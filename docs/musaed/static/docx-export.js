/* مساعد التحضير الإلكتروني — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const str = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const str2 = "http://schemas.microsoft.com/office/word/2010/wordml";
  const str3 = "http://www.w3.org/XML/1998/namespace";
  const str4 = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const str5 = "http://schemas.openxmlformats.org/package/2006/relationships";
  const str6 = "Sakkal Majalla";
  const str7 = "MS Gothic";
  const list = ["pStyle", "keepNext", "keepLines", "pageBreakBefore", "framePr", "widowControl", "numPr", "suppressLineNumbers", "pBdr", "shd", "tabs", "suppressAutoHyphens", "kinsoku", "wordWrap", "overflowPunct", "topLinePunct", "autoSpaceDE", "autoSpaceDN", "bidi", "adjustRightInd", "snapToGrid", "spacing", "ind", "contextualSpacing", "mirrorIndents", "suppressOverlap", "jc", "textDirection", "textAlignment", "textboxTightWrap", "outlineLvl", "divId", "cnfStyle", "rPr", "sectPr", "pPrChange"];
  const list2 = ["rStyle", "rFonts", "b", "bCs", "i", "iCs", "caps", "smallCaps", "strike", "dstrike", "outline", "shadow", "emboss", "imprint", "noProof", "snapToGrid", "vanish", "webHidden", "color", "spacing", "w", "kern", "position", "sz", "szCs", "highlight", "u", "effect", "bdr", "shd", "fitText", "vertAlign", "rtl", "cs", "em", "lang", "eastAsianLayout", "specVanish", "oMath"];
  const list3 = ["cnfStyle", "tcW", "gridSpan", "hMerge", "vMerge", "tcBorders", "shd", "noWrap", "tcMar", "textDirection", "tcFitText", "vAlign", "hideMark", "headers", "cellIns", "cellDel", "cellMerge", "tcPrChange"];
  const fn = (arg, arg2) => arg && arg.nodeType === 1 && arg.namespaceURI === str && (!arg2 || arg.localName === arg2);
  const fn2 = (arg3, arg4) => [...arg3.childNodes].filter(arg5 => fn(arg5, arg4));
  const fn3 = (arg6, arg7) => fn2(arg6, arg7)[0] || null;
  const fn4 = arg8 => [...arg8.childNodes].filter(arg9 => arg9.nodeType === 1);
  const fn5 = (arg10, arg11) => [...arg10.getElementsByTagNameNS(str, arg11)];
  const fn6 = (arg12, arg13) => [...arg12.getElementsByTagName("*")].filter(arg14 => arg14.localName === arg13);
  const fn7 = (arg15, arg16) => arg15.createElementNS(str, "w:" + arg16);
  const fn8 = (arg17, arg18) => arg17.getAttributeNS(str, arg18);
  const fn9 = (arg19, arg20, arg21) => arg19.setAttributeNS(str, "w:" + arg20, String(arg21));
  const fn10 = (arg22, arg23) => arg22.removeAttributeNS(str, arg23);
  const fn11 = arg24 => arg24 && arg24.parentNode && arg24.parentNode.removeChild(arg24);
  const fn12 = (arg25, arg26) => arg25.parentNode.insertBefore(arg26, arg25.nextSibling);
  const fn13 = (arg27, arg28) => arg27.parentNode.insertBefore(arg28, arg27);
  function fn14(arg29, arg30, arg31) {
    const v4 = arg31.slice(arg31.indexOf(arg30.localName) + 1);
    const v5 = fn4(arg29).find(arg32 => arg32.namespaceURI === str && v4.includes(arg32.localName));
    arg29.insertBefore(arg30, v5 || null);
    return arg30;
  }
  function fn15(arg33, arg34, arg35) {
    return fn3(arg33, arg34) || fn14(arg33, fn7(arg33.ownerDocument, arg34), arg35);
  }
  function fn16(arg36, arg37) {
    let v6 = fn3(arg36, arg37);
    if (!v6) {
      v6 = fn7(arg36.ownerDocument, arg37);
      arg36.insertBefore(v6, arg36.firstChild);
    }
    return v6;
  }
  const fn17 = arg38 => fn16(arg38, "pPr");
  const fn18 = arg39 => fn16(arg39, "rPr");
  const fn19 = arg40 => fn16(arg40, "tcPr");
  function fn20(arg41) {
    let v7 = fn3(arg41, "trPr");
    if (!v7) {
      v7 = fn7(arg41.ownerDocument, "trPr");
      const v8 = fn3(arg41, "tblPrEx");
      if (v8) {
        fn12(v8, v7);
      } else {
        arg41.insertBefore(v7, arg41.firstChild);
      }
    }
    return v7;
  }
  function fn21(arg42) {
    let str8 = "";
    for (const v9 of fn2(arg42)) {
      switch (v9.localName) {
        case "t":
          str8 += v9.textContent;
          break;
        case "tab":
        case "ptab":
          str8 += "\t";
          break;
        case "cr":
          str8 += "\n";
          break;
        case "noBreakHyphen":
          str8 += "-";
          break;
        case "br":
          {
            const v10 = fn8(v9, "type");
            str8 += !v10 || v10 === "textWrapping" ? "\n" : "";
            break;
          }
      }
    }
    return str8;
  }
  function fn22(arg43) {
    return fn2(arg43).filter(arg44 => arg44.localName === "r" || arg44.localName === "hyperlink").map(arg45 => arg45.localName === "r" ? fn21(arg45) : fn2(arg45, "r").map(fn21).join("")).join("");
  }
  const fn23 = arg46 => fn2(arg46, "r");
  const fn24 = arg47 => fn2(arg47, "p");
  const fn25 = arg48 => fn24(arg48).map(fn22).join("\n");
  const fn26 = arg49 => String(arg49).replace(/^\s+|\s+$/g, "");
  function fn27(arg50, arg51) {
    fn2(arg50).forEach(arg52 => {
      if (arg52.localName !== "rPr") {
        arg50.removeChild(arg52);
      }
    });
    [...arg50.childNodes].forEach(arg53 => {
      if (arg53.nodeType !== 1) {
        arg50.removeChild(arg53);
      }
    });
    const v11 = arg50.ownerDocument;
    let str9 = "";
    const fn87 = () => {
      if (!str9) {
        return;
      }
      const v12 = fn7(v11, "t");
      v12.textContent = str9;
      if (fn26(str9).length < str9.length) {
        v12.setAttributeNS(str3, "xml:space", "preserve");
      }
      arg50.appendChild(v12);
      str9 = "";
    };
    for (const v13 of String(arg51)) {
      if (v13 === "\t") {
        fn87();
        arg50.appendChild(fn7(v11, "tab"));
      } else if (v13 === "\n" || v13 === "\r") {
        fn87();
        arg50.appendChild(fn7(v11, "br"));
      } else {
        str9 += v13;
      }
    }
    fn87();
  }
  function fn28(arg54, arg55) {
    const v14 = fn7(arg54.ownerDocument, "r");
    arg54.appendChild(v14);
    if (arg55) {
      fn27(v14, arg55);
    }
    return v14;
  }
  function fn29(arg56) {
    const v15 = fn7(arg56.ownerDocument, "p");
    arg56.appendChild(v15);
    return v15;
  }
  function fn30(arg57) {
    fn4(arg57).forEach(arg58 => {
      if (!fn(arg58, "pPr")) {
        arg57.removeChild(arg58);
      }
    });
  }
  function fn31(arg59) {
    const v16 = fn3(arg59, "pPr");
    const v17 = v16 && fn3(v16, "jc");
    if (v17) {
      return fn8(v17, "val");
    } else {
      return null;
    }
  }
  function fn32(arg60, arg61) {
    fn9(fn15(fn17(arg60), "jc", list), "val", arg61);
  }
  function fn33(arg62, arg63) {
    const v18 = fn15(fn17(arg62), "spacing", list);
    Object.entries(arg63).forEach(([arg64, arg65]) => fn9(v18, arg64, arg65));
  }
  function fn34(arg66) {
    fn9(fn15(fn19(arg66), "vAlign", list3), "val", "center");
  }
  function fn35(arg67, arg68, arg69) {
    if (arg69 === null || arg69 === undefined) {
      fn11(fn3(arg67, arg68));
      return;
    }
    const v19 = fn15(arg67, arg68, list2);
    if (arg69) {
      fn10(v19, "val");
    } else {
      fn9(v19, "val", "0");
    }
  }
  function fn36(arg70, arg71) {
    if (arg71 === null || arg71 === undefined) {
      fn11(fn3(arg70, "u"));
      return;
    }
    fn11(fn3(arg70, "u"));
    fn9(fn14(arg70, fn7(arg70.ownerDocument, "u"), list2), "val", arg71 ? "single" : "none");
  }
  function fn37(arg72, arg73) {
    const v20 = fn18(arg72);
    fn11(fn3(v20, "color"));
    fn9(fn14(v20, fn7(v20.ownerDocument, "color"), list2), "val", arg73);
  }
  function fn38(arg74, arg75) {
    const v21 = fn15(fn18(arg74), "rFonts", list2);
    fn9(v21, "ascii", arg75);
    fn9(v21, "hAnsi", arg75);
  }
  function fn39(arg76, arg77 = null, arg78 = null, arg79 = null) {
    const v22 = fn26(fn21(arg76));
    const v23 = v22 && [...v22].every(arg80 => arg80 === "☐" || arg80 === "☒") ? str7 : str6;
    fn38(arg76, v23);
    const v24 = fn15(fn18(arg76), "rFonts", list2);
    fn9(v24, "eastAsia", v23);
    fn9(v24, "cs", v23);
    if (arg77 !== null) {
      fn9(fn15(fn18(arg76), "sz", list2), "val", Math.round(arg77 * 2));
    }
    if (arg78 !== null) {
      fn35(fn18(arg76), "b", arg78);
    }
    if (arg79 !== null) {
      fn36(fn18(arg76), arg79);
    }
    return arg76;
  }
  function fn40(arg81, arg82, arg83 = 14, arg84 = false, arg85 = false) {
    return fn39(fn28(arg81, String(arg82)), arg83, arg84, arg85);
  }
  function fn41(arg86) {
    if (fn31(arg86) !== "center") {
      fn32(arg86, "left");
    }
    const v25 = fn17(arg86);
    let v26 = fn3(v25, "bidi");
    if (!v26) {
      v26 = fn7(arg86.ownerDocument, "bidi");
      v25.appendChild(v26);
    }
    fn9(v26, "val", "1");
  }
  function fn42(arg87) {
    fn41(arg87);
    fn23(arg87).forEach(arg88 => {
      if (!fn21(arg88)) {
        return;
      }
      fn39(arg88);
      const v27 = fn18(arg88);
      let v28 = fn3(v27, "rtl");
      if (!v28) {
        v28 = fn7(arg88.ownerDocument, "rtl");
        v27.appendChild(v28);
      }
      fn9(v28, "val", "1");
    });
  }
  const fn43 = arg89 => fn2(arg89, "tr");
  const fn44 = arg90 => {
    const v29 = fn3(arg90, "tcPr");
    const v30 = v29 && fn3(v29, "gridSpan");
    if (v30) {
      return parseInt(fn8(v30, "val"), 10) || 1;
    } else {
      return 1;
    }
  };
  function fn45(arg91) {
    const v31 = fn3(arg91, "tcPr");
    const v32 = v31 && fn3(v31, "vMerge");
    if (!v32) {
      return null;
    }
    return fn8(v32, "val") || "continue";
  }
  function fn46(arg92) {
    const v33 = fn3(arg92, "trPr");
    const v34 = v33 && fn3(v33, "gridBefore");
    if (v34) {
      return parseInt(fn8(v34, "val"), 10) || 0;
    } else {
      return 0;
    }
  }
  function fn47(arg93) {
    const v35 = arg93.parentNode;
    let v36 = fn46(v35);
    for (const v37 of fn2(v35, "tc")) {
      if (v37 === arg93) {
        break;
      }
      v36 += fn44(v37);
    }
    return v36;
  }
  function fn48(arg94) {
    const v38 = arg94.parentNode;
    const v39 = fn43(v38.parentNode);
    const v40 = v39[v39.indexOf(v38) - 1];
    const v41 = fn47(arg94);
    let v42 = fn46(v40);
    for (const v43 of fn2(v40, "tc")) {
      if (v42 === v41) {
        return v43;
      }
      v42 += fn44(v43);
    }
    throw Error("vMerge");
  }
  function fn49(arg95) {
    const list7 = [];
    const fn88 = arg96 => {
      if (fn45(arg96) === "continue") {
        return fn88(fn48(arg96));
      }
      const v44 = fn44(arg96);
      for (let num3 = 0; num3 < v44; num3++) {
        list7.push(arg96);
      }
    };
    fn2(arg95, "tc").forEach(arg97 => fn88(arg97));
    return list7;
  }
  const fn50 = (arg98, arg99, arg100) => fn49(fn43(arg98)[arg99])[arg100];
  function fn51(arg101, arg102, arg103 = 14, arg104 = false, arg105 = false) {
    fn4(arg101).forEach(arg106 => {
      if (!fn(arg106, "tcPr")) {
        arg101.removeChild(arg106);
      }
    });
    const v45 = fn29(arg101);
    fn28(v45, "");
    fn34(arg101);
    const v46 = fn24(arg101)[0];
    fn32(v46, arg105 ? "center" : "right");
    String(arg102 ? arg102 : "").split("\n").forEach((arg107, arg108) => {
      if (arg108) {
        fn28(v46).appendChild(fn7(v46.ownerDocument, "br"));
      }
      fn40(v46, arg107, arg103, arg104);
    });
  }
  function fn52(arg109, arg110, arg111, arg112 = false, arg113 = 14, arg114 = false) {
    if (!arg111 && !arg110) {
      return;
    }
    const v47 = arg112 ? fn24(arg109)[0] : fn29(arg109);
    fn32(v47, arg114 ? "center" : "right");
    fn33(v47, {
      after: "0"
    });
    if (arg110) {
      fn40(v47, arg110, arg113, true, true);
    }
    if (arg111) {
      fn40(v47, (arg110 && !arg114 ? " " : "") + String(arg111), arg113, arg114, arg114);
    }
  }
  function fn53(arg115, arg116, arg117) {
    fn4(arg115).forEach(arg118 => {
      if (!fn(arg118, "tcPr")) {
        arg115.removeChild(arg118);
      }
    });
    fn28(fn29(arg115), "");
    fn34(arg115);
    const v48 = fn24(arg115)[0];
    fn41(v48);
    fn33(v48, {
      before: "0"
    });
    fn33(v48, {
      after: "0"
    });
    fn33(v48, {
      line: "240",
      lineRule: "auto"
    });
    let v49 = fn26(arg116.competency || "").replace(/\.+$/, "");
    let v50 = fn26(arg116.strategy || "").replace(/\.+$/, "");
    if (v49) {
      v49 = "الكفاية: " + v49 + ".";
    }
    if (v50 && !v50.startsWith("استراتيجية")) {
      v50 = "استراتيجية " + v50;
    }
    if (v50) {
      v50 += ".";
    }
    [v49, v50, "الإجراءات:"].filter(Boolean).forEach((arg119, arg120) => {
      if (arg120) {
        fn40(v48, "   ", 14);
      }
      fn40(v48, arg119, 14, true, true);
    });
    const fn89 = (arg121, arg122) => {
      const v56 = fn29(arg115);
      fn41(v56);
      fn33(v56, {
        before: "0"
      });
      fn33(v56, {
        after: "0"
      });
      fn33(v56, {
        line: "240",
        lineRule: "auto"
      });
      if (arg121) {
        fn40(v56, arg121, 14, true, true);
        if (arg122) {
          fn40(v56, " ", 14);
        }
      }
      if (arg122) {
        fn40(v56, arg122, 14);
      }
    };
    fn26(arg116.procedures || "").split(/\r\n|[\n\r\v\f\x1c-\x1e\x85\u2028\u2029]/).forEach(arg123 => {
      const v57 = fn26(fn26(arg123).replace(/^[-–• ]+/, ""));
      if (v57) {
        fn89("", "- " + v57);
      }
    });
    const v51 = fn26(arg116.gifted_activity || "").replace(/[ .،؛]+$/, "");
    const v52 = fn26(arg116.struggling_activity || "").replace(/[ .،؛]+$/, "");
    const v53 = arg117 ? "الطالبة الفائقة" : "الطالب الفائق";
    const v54 = arg117 ? "الطالبة الضعيفة" : "الطالب الضعيف";
    let v55;
    if (v51 && v52) {
      v55 = v53 + " " + v51 + "، بينما " + v54 + " " + v52 + ".";
    } else if (v51) {
      v55 = v53 + " " + v51 + ".";
    } else if (v52) {
      v55 = v54 + " " + v52 + ".";
    } else {
      v55 = fn26(arg116.differentiation || "");
    }
    if (v55) {
      fn89("التمايز:", v55);
    }
    if (arg116.value_enabled === true && fn26(arg116.educational_value || "")) {
      fn89("القيمة التربوية:", fn26(arg116.educational_value));
    }
    if (arg116.integration_enabled === true && fn26(arg116.integration || "")) {
      fn89("التكامل:", fn26(arg116.integration));
    }
  }
  const fn54 = arg124 => fn26(String(arg124 === null || arg124 === undefined ? "" : arg124).replace(/[٠-٩]/g, arg125 => arg125.charCodeAt(0) - 1632).replace(/[۰-۹]/g, arg126 => arg126.charCodeAt(0) - 1776));
  const v = /[\x00-\x08\x0e-\x1f\x7f\ufffe\uffff\ud800-\udfff]/gu;
  function fn55(arg127) {
    if (typeof arg127 === "string") {
      return arg127.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\x0b/g, "\n").replace(/\x0c/g, "\n").replace(v, "");
    }
    if (Array.isArray(arg127)) {
      return arg127.map(fn55);
    }
    if (arg127 && typeof arg127 === "object") {
      const obj = {};
      Object.entries(arg127).forEach(([arg128, arg129]) => {
        obj[arg128] = fn55(arg129);
      });
      return obj;
    }
    return arg127;
  }
  function fn56(arg130) {
    const v58 = fn54(arg130).match(/^\s*(20\d{2})\s*[/\-–]\s*(20\d{2})\s*$/);
    if (!v58) {
      throw new Cls("العام الدراسي يجب أن يكون بصيغة 2026 / 2027.");
    }
    if (+v58[2] !== +v58[1] + 1) {
      throw new Cls("يجب أن تكون السنة الثانية تالية للأولى مباشرة.");
    }
    return [v58[1], v58[2]];
  }
  function fn57(arg131) {
    const v59 = String(arg131 === null || arg131 === undefined ? "" : arg131);
    if (!/^\s*[+-]?\d+\s*$/.test(v59)) {
      return null;
    }
    return parseInt(v59, 10);
  }
  function fn58(arg132, arg133, arg134) {
    const v60 = fn5(arg132, "t").filter(arg135 => {
      let v66 = arg135.parentNode;
      while (v66 && !fn(v66, "p")) {
        v66 = v66.parentNode;
      }
      return v66 === arg132;
    });
    const v61 = v60.map(arg136 => arg136.textContent).join("");
    const v62 = new RegExp(arg133.source, arg133.flags.replace("g", "")).exec(v61);
    if (!v62) {
      return false;
    }
    const v63 = v62.index;
    const v64 = v62.index + v62[0].length;
    const v65 = arg134(v62);
    let num4 = 0;
    let flag = false;
    for (const v67 of v60) {
      const v68 = v67.textContent;
      const v69 = num4;
      const v70 = num4 + v68.length;
      num4 = v70;
      if (v70 <= v63 || v69 >= v64) {
        continue;
      }
      const v71 = v68.slice(0, Math.max(0, v63 - v69));
      const v72 = v64 < v70 ? v68.slice(Math.max(0, v64 - v69)) : "";
      v67.textContent = v71 + (flag ? "" : v65) + v72;
      v67.setAttributeNS(str3, "xml:space", "preserve");
      flag = true;
    }
    return true;
  }
  const list4 = ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];
  function fn59(arg137) {
    const list8 = [];
    fn54(arg137).split(/[,،؛;]+/).forEach(arg138 => {
      arg138 = fn26(arg138);
      if (arg138 && !list8.includes(arg138)) {
        list8.push(arg138);
      }
    });
    return list8;
  }
  function fn60(arg139) {
    if (!Array.isArray(arg139)) {
      return [];
    }
    const list9 = [];
    for (const v73 of arg139) {
      if (!v73 || typeof v73 !== "object" || Array.isArray(v73)) {
        continue;
      }
      const v74 = fn54(v73.date);
      if (!v74) {
        continue;
      }
      const v75 = v74.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const v76 = v75 && new Date(Date.UTC(+v75[1], +v75[2] - 1, +v75[3]));
      if (!v75 || v76.getUTCFullYear() !== +v75[1] || v76.getUTCMonth() !== +v75[2] - 1 || v76.getUTCDate() !== +v75[3]) {
        throw new Cls("تاريخ غير صحيح، اختر التاريخ من التقويم.");
      }
      const v77 = (v73.sections || []).map(arg140 => fn26(String(arg140))).filter(Boolean);
      list9.push([v77, list4[(v76.getUTCDay() + 6) % 7], +v75[3] + "/" + +v75[2] + "/" + +v75[1], v73.periods && typeof v73.periods === "object" ? v73.periods : {}, v74]);
    }
    return list9.sort((arg141, arg142) => arg141[4] < arg142[4] ? -1 : arg141[4] > arg142[4] ? 1 : 0).map(arg143 => arg143.slice(0, 4));
  }
  function fn61(arg144, arg145) {
    return arg144.map(([arg146, arg147, arg148]) => {
      let v78 = arg147 + " " + arg148;
      if (arg145 && arg146.length) {
        v78 += (arg146.length === 1 ? " – الشعبة " : " – الشعب ") + arg146.join("، ");
      }
      return v78;
    }).join("\n");
  }
  function fn62(arg149, arg150) {
    const v79 = arg150.replace(/\s+/g, "");
    return fn43(arg149).find(arg151 => fn2(arg151, "tc").map(arg152 => arg152.textContent).join("").replace(/\s+/g, "").includes(v79)) || null;
  }
  const list5 = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
  function fn63(arg153, arg154) {
    const v80 = fn62(arg153, "التأمل الذاتي للمعلم");
    if (!v80 || !arg154.length) {
      return;
    }
    let v81 = v80.nextSibling;
    while (v81 && v81.nodeType !== 1) {
      v81 = v81.nextSibling;
    }
    if (!fn(v81, "tr")) {
      return;
    }
    const list10 = [];
    arg154.forEach(([arg155, arg156, arg157, arg158 = {}]) => (arg155.length ? arg155 : [""]).forEach(arg159 => list10.push([arg159, arg156, arg157, arg158[arg159] || (arg155.length ? "" : Object.values(arg158)[0] || "")])));
    const fn90 = arg160 => {
      const v85 = String(arg160).match(/(\d+)\/(\d+)\/(\d+)/);
      if (v85) {
        return +v85[3] * 10000 + +v85[2] * 100 + +v85[1];
      } else {
        return 0;
      }
    };
    const fn91 = arg161 => {
      const v86 = list5.indexOf(arg161);
      if (v86 < 0) {
        return 99;
      } else {
        return v86;
      }
    };
    const fn92 = arg162 => {
      const v87 = parseFloat(String(arg162).replace(/[^\d.]/g, ""));
      if (Number.isFinite(v87)) {
        return v87;
      } else {
        return 1000000000;
      }
    };
    list10.sort((arg163, arg164) => fn90(arg163[2]) - fn90(arg164[2]) || fn91(arg163[3]) - fn91(arg164[3]) || fn92(arg163[0]) - fn92(arg164[0]) || String(arg163[0]).localeCompare(String(arg164[0]), "ar"));
    const v82 = v81.cloneNode(true);
    let v83 = v81;
    list10.forEach((arg165, arg166) => {
      if (arg166) {
        const v89 = v82.cloneNode(true);
        fn12(v83, v89);
        v83 = v89;
      }
      const v88 = fn2(v83, "tc");
      [[13, arg165[0]], [13, arg165[1]], [11, arg165[2]], [13, arg165[3]]].forEach(([arg167, arg168], arg169) => {
        const v90 = v88[arg169];
        if (!v90) {
          return;
        }
        fn51(v90, arg168, arg167, false, true);
        fn24(v90).forEach(arg170 => fn23(arg170).forEach(arg171 => {
          const v91 = fn18(arg171);
          fn2(v91, "szCs").forEach(fn11);
          const v92 = fn7(arg171.ownerDocument, "szCs");
          fn9(v92, "val", arg167 * 2);
          const v93 = fn3(v91, "sz");
          if (v93) {
            fn12(v93, v92);
          } else {
            v91.appendChild(v92);
          }
        }));
      });
    });
    const v84 = list10.length >= 3;
    [v80, ...Array.from({
      length: list10.length
    }, (arg172, arg173) => arg173)].reduce((arg174, arg175) => {
      const v94 = arg175 === v80 ? v80 : fn64(arg174);
      if (!v94) {
        return arg174;
      }
      fn65(v94, v94 !== v80 && v84 ? 264 : 0);
      return v94;
    }, null);
  }
  function fn64(arg176) {
    let v95 = arg176 && arg176.nextSibling;
    while (v95 && v95.nodeType !== 1) {
      v95 = v95.nextSibling;
    }
    if (fn(v95, "tr")) {
      return v95;
    } else {
      return null;
    }
  }
  function fn65(arg177, arg178) {
    const v96 = arg177.ownerDocument;
    let v97 = fn3(arg177, "trPr");
    if (!v97) {
      v97 = fn7(v96, "trPr");
      const v98 = fn3(arg177, "tblPrEx");
      if (v98) {
        fn12(v98, v97);
      } else {
        arg177.insertBefore(v97, arg177.firstChild);
      }
    }
    if (!fn3(v97, "cantSplit")) {
      const v99 = fn7(v96, "cantSplit");
      const v100 = fn3(v97, "trHeight");
      if (v100) {
        v97.insertBefore(v99, v100);
      } else {
        v97.appendChild(v99);
      }
    }
    fn2(arg177, "tc").forEach(arg179 => fn24(arg179).forEach(arg180 => {
      let v101 = fn3(arg180, "pPr");
      if (!v101) {
        v101 = fn7(v96, "pPr");
        arg180.insertBefore(v101, arg180.firstChild);
      }
      if (!fn3(v101, "keepNext")) {
        const v103 = fn7(v96, "keepNext");
        const v104 = fn3(v101, "pStyle");
        if (v104) {
          fn12(v104, v103);
        } else {
          v101.insertBefore(v103, v101.firstChild);
        }
      }
      const v102 = fn3(v101, "spacing");
      if (arg178 && v102) {
        fn9(v102, "line", arg178);
        fn9(v102, "lineRule", "auto");
      }
    }));
  }
  function fn66(arg181, arg182, arg183, arg184) {
    const v105 = fn62(arg181, "توقيع المنسق بالاعتماد");
    if (!v105 || !arg182 && !arg183) {
      return;
    }
    const v106 = fn2(v105, "tc");
    if (v106.length < 2) {
      return;
    }
    fn51(v106[1], arg182, 14, false, true);
    if (!arg183) {
      return;
    }
    const v107 = arg184.width > 0 && arg184.height > 0 ? arg184.width / arg184.height : 2;
    let num5 = 330000;
    let v108 = Math.round(num5 * v107);
    if (v108 > 1500000) {
      v108 = 1500000;
      num5 = Math.round(v108 / v107);
    }
    const v109 = fn24(v106[1])[0];
    fn40(v109, arg182 ? "   " : "", 14);
    v109.appendChild(fn82(v109.ownerDocument, "<w:r><w:rPr><w:noProof/><w:position w:val=\"-8\"/></w:rPr><w:drawing>" + ("<wp:inline distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\"><wp:extent cx=\"" + v108 + "\" cy=\"" + num5 + "\"/><wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/>") + "<wp:docPr id=\"900003\" name=\"Coordinator Signature\" descr=\"توقيع المنسق\"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect=\"1\"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/picture\"><pic:pic><pic:nvPicPr><pic:cNvPr id=\"0\" name=\"coordinator_sign.png\"/><pic:cNvPicPr><a:picLocks noChangeAspect=\"1\"/></pic:cNvPicPr></pic:nvPicPr>" + ("<pic:blipFill><a:blip r:embed=\"" + arg183 + "\"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>") + ("<pic:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + v108 + "\" cy=\"" + num5 + "\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></pic:spPr>") + "</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>"));
  }
  async function fn67(arg185, arg186, arg187, arg188) {
    const str10 = "word/_rels/document.xml.rels";
    const v110 = new DOMParser().parseFromString(await arg185.file(str10).async("string"), "application/xml");
    const v111 = v110.createElementNS(str5, "Relationship");
    v111.setAttribute("Id", arg188);
    v111.setAttribute("Type", str4 + "/image");
    v111.setAttribute("Target", "media/" + arg187);
    v110.documentElement.appendChild(v111);
    arg185.file("word/media/" + arg187, arg186, {
      createFolders: false
    });
    arg185.file(str10, fn85(v110), {
      createFolders: false
    });
    await fn68(arg185);
    return arg188;
  }
  async function fn68(arg189) {
    const v112 = new DOMParser().parseFromString(await arg189.file("[Content_Types].xml").async("string"), "application/xml");
    const v113 = v112.documentElement;
    if (![...v113.getElementsByTagName("Default")].some(arg190 => (arg190.getAttribute("Extension") || "").toLowerCase() === "png")) {
      const v114 = v112.createElementNS(v113.namespaceURI, "Default");
      v114.setAttribute("Extension", "png");
      v114.setAttribute("ContentType", "image/png");
      v113.insertBefore(v114, v113.firstChild);
      arg189.file("[Content_Types].xml", fn85(v112), {
        createFolders: false
      });
    }
  }
  function fn69(arg191, arg192, arg193, arg194) {
    fn5(arg191.documentElement, "p").forEach(arg195 => {
      fn58(arg195, /20\d{2}\s*[-–/]\s*20\d{2}/, () => arg192 + "-" + arg193);
      if (arg194) {
        const v115 = arg194.replace(/\\/g, "");
        fn58(arg195, /(لمادة\s*:\s*)(.*?)(\s*العام)/, arg196 => arg196[1] + v115 + arg196[3]);
      }
    });
  }
  const list6 = [[/ا\s+لقيم الإسلامية/, "القيم الإسلامية"], [/لتطويرأداء/, "لتطوير أداء"], [/الاستكشاف\s+و\s+الاستقصاء/, "الاستكشاف والاستقصاء"]];
  function fn70(arg197) {
    fn5(arg197, "p").forEach(arg198 => list6.forEach(([arg199, arg200]) => fn58(arg198, arg199, () => arg200)));
  }
  function fn71(arg201) {
    fn43(arg201).forEach(arg202 => {
      fn2(arg202, "sdt").forEach(arg203 => {
        const v116 = fn3(arg203, "sdtContent");
        (v116 ? fn2(v116, "tc") : []).forEach(arg204 => fn13(arg203, arg204));
        arg202.removeChild(arg203);
      });
    });
  }
  function fn72(arg205, arg206) {
    const v117 = arg205.ownerDocument;
    const v118 = fn4(arg205).find(arg207 => arg207.localName === "sdtPr");
    const v119 = v118 && fn4(v118).find(arg208 => arg208.localName === "checkbox");
    if (v119) {
      const v121 = fn4(v119).find(arg209 => arg209.localName === "checked");
      if (v121) {
        v121.setAttributeNS(str2, "w14:val", arg206 ? "1" : "0");
      }
      const v122 = fn4(v119).find(arg210 => arg210.localName === "checkedState");
      if (v122) {
        v122.setAttributeNS(str2, "w14:val", "2612");
        v122.setAttributeNS(str2, "w14:font", "MS Gothic");
      }
    }
    const v120 = fn4(arg205).find(arg211 => arg211.localName === "sdtContent");
    if (v120) {
      const v123 = fn6(v120, "t");
      if (v123.length) {
        v123[0].textContent = arg206 ? "☒" : "☐";
      }
      fn6(v120, "color").forEach(fn11);
    }
    fn6(arg205, "sym").forEach(arg212 => {
      const v124 = fn7(v117, "t");
      v124.textContent = arg206 ? "☒" : "☐";
      arg212.parentNode.replaceChild(v124, arg212);
    });
  }
  function fn73(arg213) {
    return String(arg213 || "").replace(/[ً-ٰٟ]/g, "").replace(/[☐☒☑□✓✔\s.،:؛ـ]+/g, "").replace(/أ/g, "ا").replace(/إ/g, "ا").replace(/آ/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  }
  function fn74(arg214, arg215, arg216) {
    const set = new Set([...arg216].map(fn73));
    const v125 = arg215.map(fn73);
    fn24(arg214).forEach(arg217 => {
      const v126 = fn73(fn22(arg217));
      if (!v126) {
        return;
      }
      const v127 = v125.includes(v126) ? v126 : v125.find(arg218 => arg218.includes(v126) || v126.includes(arg218)) ?? null;
      if (v127 === null) {
        return;
      }
      const v128 = set.has(v127);
      fn32(arg217, "right");
      fn2(arg217, "sdt").forEach(arg219 => fn72(arg219, v128));
      fn23(arg217).forEach(arg220 => {
        const v129 = v128 && !!fn26(fn21(arg220));
        fn39(arg220, null, v129, v129);
        fn37(arg220, "000000");
      });
    });
  }
  function fn75(arg221, arg222) {
    fn24(arg221).forEach(arg223 => {
      fn32(arg223, "right");
      fn23(arg223).forEach(arg224 => {
        const v130 = arg222 && !!fn26(fn21(arg224));
        fn39(arg224, null, v130, v130);
        fn37(arg224, "000000");
      });
    });
    ["drawing", "pict"].forEach(arg225 => fn5(arg221, arg225).forEach(fn11));
  }
  const fn76 = arg226 => fn73(arg226).replace(/استراتيجيه/g, "").replace(/استراتيجية/g, "");
  function fn77(arg227, arg228) {
    fn24(arg227).forEach(arg229 => {
      const v131 = fn26(fn22(arg229));
      if (!v131) {
        return;
      }
      const v132 = arg228.has(fn76(v131));
      const v133 = fn17(arg229);
      fn2(v133, "numPr").forEach(fn11);
      fn11(fn3(v133, "ind"));
      const v134 = fn3(v133, "rPr");
      if (v134) {
        fn2(v134, "color").forEach(fn11);
      }
      fn32(arg229, "right");
      fn23(arg229).forEach(arg230 => {
        const v136 = v132 && !!fn26(fn21(arg230));
        fn39(arg230, null, v136, v136);
        fn37(arg230, "000000");
      });
      const v135 = fn7(arg229.ownerDocument, "r");
      fn12(v133, v135);
      fn27(v135, (v132 ? "☒" : "☐") + " ");
      fn39(v135, 14);
      fn38(v135, "MS Gothic");
      fn37(v135, "000000");
    });
  }
  function fn78(arg231, arg232, arg233) {
    const v137 = fn50(arg231, 0, 0);
    const v138 = fn24(v137);
    v138.slice(0, 2).forEach(arg234 => {
      fn32(arg234, "center");
      fn33(arg234, {
        before: "0"
      });
      fn33(arg234, {
        after: "0"
      });
    });
    fn30(v138[0]);
    fn39(fn28(v138[0], "خـطة التحضير اليومـية"), 17, true);
    fn30(v138[1]);
    const v139 = fn39(fn28(v138[1], "العام الدراسي " + arg232 + " – الفصل الدراسي " + arg233), 16, true);
    fn37(v139, "A00000");
  }
  function fn79(arg235) {
    fn11(fn3(fn19(arg235), "shd"));
  }
  function fn80(arg236) {
    const v140 = fn2(arg236, "tbl");
    if (v140.length !== 1) {
      throw new Cls("تغيّرت بنية قالب Word: يجب وجود جدول التحضير الأصلي.");
    }
    const v141 = v140[0];
    const v142 = fn43(v141);
    if (v142.length !== 30) {
      throw new Cls("تغيّر عدد صفوف قالب Word؛ استخدم القالب المعتمد.");
    }
    const obj2 = {
      1: ["المادة الدراسية", "اسم المعلم"],
      2: ["الوحدة", "عنوان الدرس"],
      3: ["الصف", "اليوم"],
      9: ["التهيئة", "الزمن"],
      11: ["أهداف التعلم", "أنشطة التعليم والتعلم", "التقويم البنائي"],
      20: ["التعلم المقترحة"]
    };
    Object.entries(obj2).forEach(([arg237, arg238]) => {
      const v143 = fn49(v142[arg237]).map(fn25).join("").replace(/\s+/g, "");
      if (!arg238.every(arg239 => v143.includes(arg239.replace(/\s+/g, "")))) {
        throw new Cls("تغيّرت مواضع الحقول في قالب Word عند الصف " + (+arg237 + 1) + ".");
      }
    });
    for (let num6 = 0; num6 < 30; num6++) {
      const v144 = [10, 12, 13, 14, 15].includes(num6) ? 17 : 18;
      if (fn49(v142[num6]).length < v144) {
        throw new Cls("تغيّرت خلايا قالب Word عند الصف " + (num6 + 1) + ".");
      }
    }
    return v141;
  }
  class Cls extends Error {}
  const v2 = "xmlns:w=\"" + str + "\" xmlns:wp=\"http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing\" xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:pic=\"http://schemas.openxmlformats.org/drawingml/2006/picture\" xmlns:r=\"" + str4 + "\" xmlns:wps=\"http://schemas.microsoft.com/office/word/2010/wordprocessingShape\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"";
  const fn81 = arg240 => String(arg240).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function fn82(arg241, arg242) {
    const v145 = new DOMParser().parseFromString("<root " + v2 + ">" + arg242 + "</root>", "application/xml");
    if (v145.getElementsByTagName("parsererror").length) {
      throw Error("fragment");
    }
    return arg241.importNode(v145.documentElement.firstElementChild, true);
  }
  const v3 = -410210;
  const num = 618513;
  const num2 = 2750177;
  async function fn83(arg243, arg244) {
    const str11 = "word/header1.xml";
    const str12 = "word/_rels/header1.xml.rels";
    const v146 = new DOMParser().parseFromString(await arg243.file(str11).async("string"), "application/xml");
    const v147 = new DOMParser().parseFromString(await arg243.file(str12).async("string"), "application/xml");
    const v148 = arg244.width > 0 && arg244.height > 0 ? arg244.width / arg244.height : 1;
    let v149 = num;
    let v150 = Math.round(v149 * v148);
    if (v150 > num2) {
      v150 = num2;
      v149 = Math.round(v150 / v148);
    }
    const v151 = v3 + Math.round((num - v149) / 2);
    const str13 = "rIdSchoolLogo";
    const v152 = v147.createElementNS(str5, "Relationship");
    v152.setAttribute("Id", str13);
    v152.setAttribute("Type", str4 + "/image");
    v152.setAttribute("Target", "media/school_logo.png");
    v147.documentElement.appendChild(v152);
    arg243.file("word/media/school_logo.png", arg244.bytes, {
      createFolders: false
    });
    const v153 = fn82(v146, "<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:anchor distT=\"0\" distB=\"0\" distL=\"114300\" distR=\"114300\" simplePos=\"0\" relativeHeight=\"251664384\" behindDoc=\"0\" locked=\"0\" layoutInCell=\"1\" allowOverlap=\"1\"><wp:simplePos x=\"0\" y=\"0\"/><wp:positionH relativeFrom=\"margin\"><wp:posOffset>0</wp:posOffset></wp:positionH>" + ("<wp:positionV relativeFrom=\"paragraph\"><wp:posOffset>" + v151 + "</wp:posOffset></wp:positionV>") + ("<wp:extent cx=\"" + v150 + "\" cy=\"" + v149 + "\"/><wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/><wp:wrapNone/>") + "<wp:docPr id=\"900001\" name=\"School Logo\" descr=\"شعار المدرسة\"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect=\"1\"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri=\"http://schemas.openxmlformats.org/drawingml/2006/picture\"><pic:pic><pic:nvPicPr><pic:cNvPr id=\"0\" name=\"school_logo.png\"/><pic:cNvPicPr><a:picLocks noChangeAspect=\"1\"/></pic:cNvPicPr></pic:nvPicPr>" + ("<pic:blipFill><a:blip r:embed=\"" + str13 + "\"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>") + ("<pic:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + v150 + "\" cy=\"" + v149 + "\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></pic:spPr>") + "</pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>");
    const v154 = fn5(v146.documentElement, "drawing")[0];
    let v155 = v154;
    while (v155 && !fn(v155, "p")) {
      v155 = v155.parentNode;
    }
    (v155 || fn5(v146.documentElement, "p")[0]).appendChild(v153);
    arg243.file(str11, fn85(v146), {
      createFolders: false
    });
    arg243.file(str12, fn85(v147), {
      createFolders: false
    });
    const v156 = new DOMParser().parseFromString(await arg243.file("[Content_Types].xml").async("string"), "application/xml");
    const v157 = v156.documentElement;
    if (![...v157.getElementsByTagName("Default")].some(arg245 => (arg245.getAttribute("Extension") || "").toLowerCase() === "png")) {
      const v158 = v156.createElementNS(v157.namespaceURI, "Default");
      v158.setAttribute("Extension", "png");
      v158.setAttribute("ContentType", "image/png");
      v157.insertBefore(v158, v157.firstChild);
      arg243.file("[Content_Types].xml", fn85(v156), {
        createFolders: false
      });
    }
  }
  function fn84(arg246, arg247) {
    const v159 = fn5(arg246.documentElement, "p")[0];
    if (!v159) {
      return;
    }
    const num7 = 3600000;
    const num8 = 320040;
    const str14 = "<w:rPr><w:rFonts w:ascii=\"Sakkal Majalla\" w:hAnsi=\"Sakkal Majalla\" w:eastAsia=\"Sakkal Majalla\" w:cs=\"Sakkal Majalla\"/><w:b/><w:bCs/><w:color w:val=\"7F7F7F\"/><w:rtl/></w:rPr>";
    const v160 = fn82(arg246, "<w:r><w:rPr><w:noProof/></w:rPr><mc:AlternateContent><mc:Choice Requires=\"wps\"><w:drawing><wp:anchor distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\" simplePos=\"0\" relativeHeight=\"251668480\" behindDoc=\"0\" locked=\"0\" layoutInCell=\"1\" allowOverlap=\"1\"><wp:simplePos x=\"0\" y=\"0\"/><wp:positionH relativeFrom=\"margin\"><wp:align>left</wp:align></wp:positionH><wp:positionV relativeFrom=\"page\"><wp:posOffset>7195185</wp:posOffset></wp:positionV>" + ("<wp:extent cx=\"" + num7 + "\" cy=\"" + num8 + "\"/><wp:effectExtent l=\"0\" t=\"0\" r=\"0\" b=\"0\"/><wp:wrapNone/>") + "<wp:docPr id=\"900002\" name=\"School Name\"/><wp:cNvGraphicFramePr/><a:graphic><a:graphicData uri=\"http://schemas.microsoft.com/office/word/2010/wordprocessingShape\"><wps:wsp>" + ("<wps:cNvSpPr txBox=\"1\"/><wps:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"" + num7 + "\" cy=\"" + num8 + "\"/></a:xfrm>") + "<a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></wps:spPr><wps:txbx><w:txbxContent><w:p><w:pPr><w:pBdr><w:top w:val=\"single\" w:sz=\"12\" w:space=\"1\" w:color=\"A6A6A6\"/></w:pBdr>" + ("<w:jc w:val=\"left\"/>" + str14 + "</w:pPr><w:r>" + str14 + "<w:t xml:space=\"preserve\">" + fn81(arg247) + "</w:t></w:r></w:p></w:txbxContent></wps:txbx>") + "<wps:bodyPr rot=\"0\" vert=\"horz\" wrap=\"square\" lIns=\"0\" tIns=\"0\" rIns=\"0\" bIns=\"0\" anchor=\"t\" anchorCtr=\"0\" upright=\"1\"><a:noAutofit/></wps:bodyPr></wps:wsp></a:graphicData></a:graphic></wp:anchor></w:drawing></mc:Choice></mc:AlternateContent></w:r>");
    v159.appendChild(v160);
  }
  function fn85(arg248) {
    let v161 = new XMLSerializer().serializeToString(arg248);
    v161 = v161.replace(/^<\?xml[^>]*\?>\s*/, "");
    return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n" + v161;
  }
  async function fn86(arg249, arg250) {
    const v162 = arg250.lists;
    const v163 = v162.competencies;
    const v164 = v162.values;
    const v165 = v162.tools;
    const obj3 = {};
    (arg250.lessons || []).forEach(arg251 => {
      obj3[arg251.id] = arg251;
    });
    const result = await JSZip.loadAsync(arg250.template);
    const v166 = new DOMParser().parseFromString(await result.file("word/document.xml").async("string"), "application/xml");
    const str15 = "word/footer1.xml";
    const v167 = new DOMParser().parseFromString(await result.file(str15).async("string"), "application/xml");
    const v168 = fn3(v166.documentElement, "body");
    const v169 = fn80(v168);
    fn71(v169);
    fn70(v169);
    arg249 = fn55({
      ...arg249
    });
    ["sessions_total", "session_number", "verses_from", "verses_to", "warmup_time", "closure_time", "school_year"].forEach(arg252 => {
      arg249[arg252] = fn54(arg249[arg252]);
    });
    (arg249.objectives || []).forEach(arg253 => {
      if (arg253 && typeof arg253 === "object") {
        arg253.time = fn54(arg253.time);
      }
    });
    const v170 = String(arg249.school_type || "").trim() === "بنات";
    const v171 = obj3[String(arg249.lesson_id ?? "")];
    if (!v171) {
      throw new Cls("اختر درسًا من القائمة.");
    }
    if (v171.grade !== fn26(arg249.grade ?? "") || v171.semester !== fn26(arg249.semester ?? "") || v171.area !== fn26(arg249.unit ?? "")) {
      throw new Cls("الدرس المختار لا يتوافق مع الصف أو الفصل أو المجال.");
    }
    const v172 = fn57(arg249.sessions_total);
    const v173 = fn57(arg249.session_number);
    if (v172 === null || v173 === null) {
      throw new Cls("أدخل عدد الحصص ورقم الحصة بأرقام صحيحة.");
    }
    if (!(v173 >= 1) || !(v173 <= v172) || !(v172 <= 20)) {
      throw new Cls("رقم الحصة يجب أن يكون بين 1 وعدد الحصص، بحد أقصى 20.");
    }
    arg249.chapter = v171.chapter;
    const fn93 = (arg254, arg255) => {
      const v194 = fn57(arg254);
      if (v194 === null) {
        throw new Cls(arg255 + ": أدخل عددًا صحيحًا من 1 إلى 180 دقيقة.");
      }
      if (!(v194 >= 1) || !(v194 <= 180)) {
        throw new Cls(arg255 + ": يجب أن يكون الزمن بين 1 و180 دقيقة.");
      }
      return v194;
    };
    arg249.warmup_time = String(fn93(arg249.warmup_time, "زمن التهيئة"));
    arg249.closure_time = String(fn93(arg249.closure_time || "5", "زمن الغلق الختامي"));
    let v174 = v171.title;
    if (v171.verse_input && (fn26(arg249.verses_from ?? "") || fn26(arg249.verses_to ?? ""))) {
      const v195 = fn57(arg249.verses_from);
      const v196 = fn57(arg249.verses_to);
      if (v195 === null || v196 === null) {
        throw new Cls("أدخل رقمي الآيات من وإلى.");
      }
      if (!(v195 >= 1) || !(v195 <= v196) || !(v196 <= 1000)) {
        throw new Cls("يجب أن يكون نطاق الآيات صحيحًا.");
      }
      v174 = fn26(v174.replace(/\s*\[\s*\d+\s*[-–]\s*\d+\s*\]\s*/g, " ")).replace(/\s+/g, " ");
      v174 += " – الآيات (" + v195 + "–" + v196 + ")";
    }
    arg249.lesson_title = v174 + " " + v173 + "/" + v172;
    const v175 = fn26(arg249.grade || "");
    const v176 = fn59(arg249.grade_section);
    if (v176.length && v175) {
      arg249.grade = v175 + " - " + (v176.length === 1 ? "الشعبة" : "الشعب") + ": " + v176.join("، ");
    }
    const v177 = fn60(arg249.date_groups);
    if (v177.length) {
      arg249.day_date = fn61(v177, v176.length > 1);
    }
    const v178 = fn26(arg249.chapter || "الأول");
    if (!["الأول", "الثاني"].includes(v178)) {
      throw new Cls("اختر الباب الأول أو الثاني.");
    }
    const v179 = fn26(arg249.unit || "");
    arg249.unit = "الباب " + v178 + (v179 ? " - " + v179 : "");
    const [v180, v181] = fn56(arg249.school_year);
    const v182 = fn26(arg249.semester || "الأول");
    if (!["الأول", "الثاني"].includes(v182)) {
      throw new Cls("اختر الفصل الدراسي الأول أو الثاني.");
    }
    fn78(v169, v180 + " / " + v181, v182);
    fn69(v167, v180, v181, fn26(arg249.subject || ""));
    const v183 = fn2(fn43(v169)[15], "tc");
    if (v183.length >= 3) {
      fn51(v183[v183.length - 1], arg249.closure_time, 14, false, true);
    }
    if (typeof arg249.closure_text === "string") {
      arg249.closure = arg249.closure_text;
    }
    [[1, 3, "subject"], [1, 13, "teacher_name"], [2, 3, "unit"], [2, 13, "lesson_title"], [3, 3, "grade"], [3, 13, "day_date"], [7, 3, "terms"], [8, 3, "main_sources"], [8, 13, "support_sources"], [15, 3, "closure"], [16, 3, "homework"]].forEach(([arg256, arg257, arg258]) => fn51(fn50(v169, arg256, arg257), arg249[arg258] ?? "", 15, false, false));
    const v184 = fn43(v169)[9].cloneNode(true);
    const v185 = fn43(v169)[10];
    fn13(v185, v184);
    v169.removeChild(v185);
    fn51(fn50(v169, 10, 0), arg249.warmup || "", 15, false, true);
    fn51(fn50(v169, 10, 17), String(arg249.warmup_time || "5"), 14, false, true);
    [fn50(v169, 10, 0), fn50(v169, 10, 17)].forEach(fn79);
    const set2 = new Set(arg249.selected_competencies || []);
    const set3 = new Set(arg249.selected_values || []);
    const set4 = new Set(arg249.selected_tools || []);
    const set5 = new Set(arg249.selected_strategies || []);
    (arg249.objectives || []).forEach(arg259 => {
      if (!arg259 || typeof arg259 !== "object") {
        return;
      }
      const v197 = fn26(arg259.strategy || "");
      if (!v197) {
        return;
      }
      const v198 = arg250.bank && arg250.bank[v197];
      const v199 = v198 && typeof v198 === "object" && Array.isArray(v198.cells) ? v198.cells.map(String) : [v197];
      v199.forEach(arg260 => set5.add(arg260));
    });
    const set6 = new Set((arg249.selected_standards || []).map(String));
    fn74(fn50(v169, 4, 3), v163.slice(0, 4), set2);
    fn74(fn50(v169, 4, 8), v163.slice(4), set2);
    [[4, 13, v164[0]], [4, 16, v164[3]], [5, 13, v164[1]], [5, 16, v164[4]], [6, 13, v164[2]]].forEach(([arg261, arg262, arg263]) => fn74(fn50(v169, arg261, arg262), [arg263], set3));
    fn74(fn50(v169, 7, 13), v165.slice(0, 4), set4);
    fn74(fn50(v169, 7, 16), v165.slice(4), set4);
    [[18, 1], [18, 9], [18, 14], [19, 1], [19, 9], [19, 14]].forEach(([arg264, arg265], arg266) => fn75(fn50(v169, arg264, arg265), set6.has(String(arg266 + 1))));
    const set7 = new Set([...set5].map(fn76));
    for (let num9 = 21; num9 < 26; num9++) {
      const set8 = new Set();
      fn49(fn43(v169)[num9]).forEach(arg267 => {
        if (set8.has(arg267)) {
          return;
        }
        set8.add(arg267);
        if (fn26(fn25(arg267))) {
          fn77(arg267, set7);
        }
      });
    }
    const v186 = (Array.isArray(arg249.other_list) ? arg249.other_list : []).map(arg268 => fn26(String(arg268))).filter(Boolean);
    const v187 = fn49(fn43(v169)[25]).filter((arg269, arg270, arg271) => arg271.indexOf(arg269) === arg270)[1];
    if (v187 && v186.length && !fn26(fn25(v187))) {
      fn51(v187, "", 14);
      const v200 = fn24(v187)[0];
      fn32(v200, "right");
      const v201 = fn28(v200, "☒ ");
      fn39(v201, 14);
      fn38(v201, "MS Gothic");
      fn40(v200, "أخرى: ", 14, true, true);
      fn40(v200, v186.join("، ") + ".", 14, true, false);
    }
    const v188 = fn43(v169)[11].cloneNode(true);
    for (let num10 = 0; num10 < 3; num10++) {
      v169.removeChild(fn43(v169)[12]);
    }
    const v189 = arg249.objectives || [];
    if (!Array.isArray(v189) || !(v189.length >= 1) || !(v189.length <= 15)) {
      throw new Cls("يجب إدخال هدف واحد على الأقل، وبحد أقصى 15 هدفًا.");
    }
    v189.forEach((arg272, arg273) => {
      if (!arg272 || typeof arg272 !== "object" || !fn26(arg272.title || "")) {
        throw new Cls("اكتب نص كل هدف تعليمي.");
      }
      arg272.time = String(fn93(arg272.time, "زمن الهدف " + (arg273 + 1)));
      fn13(fn43(v169)[12 + arg273], v188.cloneNode(true));
      const v202 = fn43(v169)[12 + arg273];
      const v203 = fn20(v202);
      if (!fn3(v203, "cantSplit")) {
        v203.appendChild(fn7(v166, "cantSplit"));
      }
      const v204 = fn49(v202);
      [0, 3, 13, 17].forEach(arg274 => fn79(v204[arg274]));
      fn51(v204[0], arg272.title, 15, true);
      fn53(v204[3], arg272, v170);
      fn51(v204[13], "", 14);
      const v205 = fn26(arg272.assessment || "");
      const v206 = fn26(arg272.assessment_details || "");
      if (v205 === "أخرى" && v206) {
        fn52(v204[13], "", v206, true, 15);
      } else {
        if (v205) {
          fn52(v204[13], "", v205, true, 15);
        }
        if (v206) {
          fn52(v204[13], "التفاصيل:", v206, !v205, 14);
        }
      }
      fn51(v204[17], String(arg272.time || "10"), 14, false, true);
    });
    const v190 = arg250.coordinatorSign && arg250.coordinatorSign.bytes ? arg250.coordinatorSign : null;
    const v191 = v190 ? await fn67(result, v190.bytes, "coordinator_sign.png", "rIdCoordSign") : null;
    fn66(v169, fn26(arg249.coordinator_name || ""), v191, v190);
    fn63(v169, v177);
    fn2(v168, "tbl").forEach(arg275 => fn43(arg275).forEach(arg276 => fn49(arg276).forEach(arg277 => fn24(arg277).forEach(arg278 => fn23(arg278).forEach(arg279 => {
      if (fn21(arg279)) {
        fn39(arg279);
      }
    })))));
    fn2(v168, "p").forEach(fn42);
    fn2(v168, "tbl").forEach(arg280 => fn43(arg280).forEach(arg281 => fn49(arg281).forEach(arg282 => fn24(arg282).forEach(fn42))));
    if (v170) {
      const list11 = [[/اسم المعلم(?!ة)/, "اسم المعلمة"], [/يتوقع من الطالب(?!ة)/, "يتوقع من الطالبة"], [/التأمل الذاتي للمعلم(?!ة|ين)/, "التأمل الذاتي للمعلمة"]];
      fn5(v169, "p").forEach(arg283 => list11.forEach(([arg284, arg285]) => fn58(arg283, arg284, () => arg285)));
    }
    const v192 = fn26(arg249.school_name || "");
    if (v192) {
      fn84(v167, v192);
    }
    if (arg250.schoolLogo && arg250.schoolLogo.bytes) {
      await fn83(result, arg250.schoolLogo);
    }
    const v193 = fn2(v168, "p").pop();
    if (v193 && !fn26(fn22(v193))) {
      fn23(v193).forEach(fn11);
      fn33(v193, {
        before: "0",
        after: "0",
        line: "20",
        lineRule: "exact"
      });
      const v207 = fn15(fn17(v193), "rPr", list);
      fn9(fn15(v207, "sz", list2), "val", "2");
    }
    result.file("word/document.xml", fn85(v166), {
      createFolders: false
    });
    result.file(str15, fn85(v167), {
      createFolders: false
    });
    return result.generateAsync({
      type: "blob",
      compression: "DEFLATE",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    });
  }
  window.DocxExport = {
    buildDocx: fn86,
    UserError: Cls
  };
})();