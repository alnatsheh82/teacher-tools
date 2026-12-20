/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg) {
  'use strict';

  const fn = () => arg.ExamEngine;
  const fn2 = () => fn().DOMAINS;
  const fn3 = () => fn().ORDINALS;
  const list = ["أ", "ب", "ج", "د"];
  const list2 = ["أ", "ب", "ج", "د", "هـ", "و"];
  const v2 = 96 / 25.4;
  const v3 = v2 * 210;
  const v4 = v2 * 297;
  const v5 = v2 * 12.7;
  const v6 = v4 - v5 - v2 * 19.2;
  const fn4 = arg2 => String(arg2 == null ? "" : arg2).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fn5 = arg3 => String(arg3 == null ? "" : arg3).replace(/[٠-٩]/g, arg4 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg4)).replace(/[٫,]/g, ".");
  const fn6 = arg5 => {
    const v8 = parseFloat(fn5(arg5));
    if (Number.isFinite(v8)) {
      return v8;
    } else {
      return 0;
    }
  };
  const fn7 = arg6 => String(Math.round(fn6(arg6) * 2) / 2);
  const fn8 = arg7 => String(arg7 || "").replace(/\r/g, "").split("\n").map(arg8 => arg8.replace(/\s+$/, "")).filter((arg9, arg10, arg11) => arg9.trim() || arg10 > 0 && arg10 < arg11.length - 1);
  function fn9(arg12, arg13) {
    return String(arg12).split(/(\.{3,}|…+)/).map((arg14, arg15) => {
      if (arg15 % 2) {
        if (arg13) {
          return "<span class=\"xp-gap\">" + ".".repeat(Math.max(25, arg14.length * 8)) + "</span>";
        } else {
          return fn4(arg14);
        }
      }
      return fn4(arg14).replace(new RegExp("([" + fn().HON + "])", "g"), "<span class=\"xp-hon\">$1</span>").replace(/([﴿﴾])/g, "<span class=\"xp-sk\">$1</span>");
    }).join("");
  }
  function fn10(arg16, arg17) {
    return String(arg16 || "").split(/(﴿[^﴿﴾]*﴾)/).map(arg18 => {
      if (!arg18) {
        return "";
      }
      if (/^﴿[^﴿﴾]*﴾$/.test(arg18) && fn().UTHMANI_RE.test(arg18)) {
        return "<span class=\"xp-sk\">﴿</span><span class=\"xp-qr\">" + fn4(arg18.slice(1, -1)) + "</span><span class=\"xp-sk\">﴾</span>";
      }
      return arg18.split(/(\*[^*\n]+\*)/).map(arg19 => {
        if (!arg19) {
          return "";
        }
        const v9 = /^\*[^*]+\*$/.test(arg19);
        const v10 = fn9(v9 ? arg19.slice(1, -1) : arg19, arg17);
        if (v9) {
          return "<u>" + v10 + "</u>";
        } else {
          return v10;
        }
      }).join("");
    }).join("");
  }
  const fn11 = (arg20, arg21 = "", arg22) => fn8(arg20).map(arg23 => "<div class=\"" + arg21 + "\">" + (fn10(arg23, arg22) || "&nbsp;") + "</div>").join("");
  const fn12 = (arg24, arg25 = "") => {
    const divEl = document.createElement("div");
    if (arg25) {
      divEl.className = arg25;
    }
    divEl.innerHTML = arg24;
    return divEl;
  };
  const fn13 = (arg26, arg27) => String(arg26 || "").trim() ? fn4(arg26) : "<span class=\"xp-ph\">" + arg27 + "</span>";
  let v7 = null;
  async function fn14() {
    if (v7) {
      return v7;
    }
    v7 = {};
    try {
      const result = await arg.JSZip.loadAsync(arg.ExamTemplate.pkg, {
        base64: true
      });
      const v11 = arg.ExamFonts;
      if (v11 && !document.getElementById("xp-fonts")) {
        const fn40 = arg28 => URL.createObjectURL(new Blob([Uint8Array.from(atob(arg28), arg29 => arg29.charCodeAt(0))], {
          type: "font/ttf"
        }));
        const styleEl = document.createElement("style");
        styleEl.id = "xp-fonts";
        styleEl.textContent = "@font-face{font-family:\"XP Quran\";src:url(" + fn40(v11.quran.b64) + ")}@font-face{font-family:\"XP Sym\";src:url(" + fn40(v11.sym.b64) + ")}@font-face{font-family:\"XP Brk\";src:url(" + fn40(v11.brk.b64) + ")}";
        document.head.append(styleEl);
        if (document.fonts) {
          await Promise.all(["XP Quran", "XP Sym", "XP Brk"].map(arg30 => document.fonts.load("16px \"" + arg30 + "\"").catch(() => null)));
        }
      }
      for (const [v12, v13, v14] of [["logo", "word/media/image1.jpeg", "image/jpeg"], ["cross", "word/media/image2.png", "image/png"], ["boxes", "word/media/image3.png", "image/png"]]) {
        const v15 = result.file(v13);
        if (v15) {
          v7[v12] = URL.createObjectURL(new Blob([await v15.async("uint8array")], {
            type: v14
          }));
        }
      }
    } catch (v16) {
      console.warn(v16);
    }
    return v7;
  }
  function fn15(arg31, arg32, arg33, arg34) {
    const list5 = ["الأسئلة الموضوعية", ...fn2()];
    const list6 = [arg33.mcqSum, ...arg33.essayByDomain];
    const v17 = list5.map((arg35, arg36) => ({
      n: arg35,
      v: list6[arg36],
      c: arg36 === 0 ? "g" : ""
    })).filter((arg37, arg38) => arg38 === 0 || arg37.v > 0);
    if (arg31.oral && arg31.oral.on) {
      v17.push({
        n: "الشفوي",
        v: arg33.oral,
        c: "g"
      });
    }
    v17.push({
      n: "المجموع",
      v: arg33.total,
      c: "total"
    });
    const v18 = v17.map((arg39, arg40) => "<tr class=\"" + arg39.c + "\"><th>" + fn4(arg39.n) + "</th><td class=\"xp-tot\">" + fn7(arg39.v) + "</td>" + (arg32 ? arg40 === 0 ? "<td colspan=\"4\" rowspan=\"" + v17.length + "\" class=\"xp-keybox\"><span>نموذج الإجابة</span></td>" : "" : "<td></td><td></td><td></td><td></td>") + "</tr>").join("");
    const v19 = fn().fullName(arg31);
    return "\n            <div class=\"xp-tri\"></div>\n            <div class=\"xp-student\">\n              <div>اسـم الطالـب: ..................................................</div>\n              <div>الـشـعــبـــــة: (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) رقم الجلوس: .............</div>\n            </div>\n            " + (arg34.logo ? "<img class=\"xp-logo\" src=\"" + arg34.logo + "\" alt=\"\">" : "") + "\n            <table class=\"xp-info\">\n              <tr><td colspan=\"2\" class=\"xp-iname\">" + (v19 ? fn4(v19) : "<span class=\"xp-ph\">اسم الاختبار</span>") + "</td></tr>\n              <tr><th>العام الأكاديمي</th><td>" + fn13(fn().yearOf(arg31), "العام") + "</td></tr>\n              <tr><th>المدرسة</th><td>" + fn13(arg31.school, "اسم المدرسة") + "</td></tr>\n              <tr><th>الصف</th><td>" + fn13(arg31.grade, "الصف") + "<span class=\"xp-subj\"><b>المادة</b> التربية الإسلامية</span></td></tr>\n            </table>\n            <div class=\"xp-gwrap\">\n              <table class=\"xp-grade\">\n                <tr><th rowspan=\"2\" class=\"xp-qcol\">السؤال</th><th rowspan=\"2\" class=\"xp-tcol\">الدرجة الكلية</th><th colspan=\"2\">درجة الطالب</th><th rowspan=\"2\" class=\"xp-scol\">المصحح</th><th rowspan=\"2\" class=\"xp-scol\">المراجع</th></tr>\n                <tr><th class=\"xp-ncol\">بالأرقام</th><th class=\"xp-wcol\">بالحروف</th></tr>\n                " + v18 + "\n              </table>\n              <table class=\"xp-appr\"><tr><th>اعتماد المنسق</th><th>اعتماد الموجه التربوي</th></tr><tr><td></td><td></td></tr></table>\n            </div>";
  }
  const list3 = ["يجب استخدام القلم الحبر في الإجابة عن الأسئلة الموضوعية والمقالية.", "بعض أسئلة الاختبار هي أسئلة اختيار من متعدد، وبعضها الآخر يتطلب منك إجابة قصيرة.", "أسئلة الاختيار من متعدد تتضمن أربع اختيارات للإجابة، قم بتحديد إجابتك في المربع المقابل للاختيار الصحيح. §CROSS§", "قم بتحديد إجابة واحدة فقط بالنسبة لكل سؤال اختيار من متعدد.", "إذا رغبت في تغيير إجابتك قم بتظليل مربع الإجابة التي لا تريدها بشكل تام <span class=\"xp-blk\"></span>.", "إذا قمت بتحديد أكثر من إجابة واحدة، أو إذا لم تكن إجابتك محددة بشكل واضح، فلن تحصل على أي درجة، وفي المثال الآتي سيتم اعتبار الاختيار الثالث هو إجابة الطالب. §BOXES§", "إذا رغبت في تغيير أي من إجاباتك القصيرة فعليك التأكد من أن الإجابة المقدمة واضحة وفي حال وجود إجابتين أو إجابة غير واضحة لسؤال معين فلن تحصل على أي درجة.", "لا تضِع وقتاً طويلاً في الإجابة على سؤال واحد.", "إذا وجدت سؤالاً صعباً، انتقل للإجابة عن الأسئلة الأخرى في الاختبار، ثم عد إلى السؤال الصعب فيما بعد.", "أجب عن جميع الأسئلة حتى إذا كنت غير متأكدٍ منها، حيث إنه لا يتم خصم درجات على الإجابات غير الصحيحة."];
  function fn16(arg41, arg42, arg43) {
    let v20 = String(arg41.duration || "").trim();
    if (v20 && !/[.!؟]$/.test(v20)) {
      v20 += ".";
    }
    const v21 = list3.map(arg44 => "<div class=\"xp-li\">" + arg44.replace("§CROSS§", arg43.cross ? "<img class=\"xp-cross\" src=\"" + arg43.cross + "\" alt=\"\">" : "☒").replace("§BOXES§", arg43.boxes ? "<img class=\"xp-boxes\" src=\"" + arg43.boxes + "\" alt=\"\">" : "") + "</div>").join("");
    const v22 = fn12("<div class=\"xp-c\">بسم الله الرحمن الرحيم</div><div>مدة الاختبار: " + (v20 ? fn4(v20) : "..........") + "</div>\n            <div>عدد أسئلة اختبار مادة التربية الإسلامية: ( " + arg42.nQuestions + " سؤالاً)</div><div class=\"xp-c xp-u xp-ititle\">الإرشادات العامة</div>" + v21, "xp-ibox xp-top xp-bot xp-ipage");
    return [{
      el: v22,
      breakBefore: true
    }];
  }
  const fn17 = (arg45, arg46) => fn().isGirls(arg45) ? fn().FEM.reduce((arg47, [arg48, arg49]) => arg47.split(arg48).join(arg49), arg46) : arg46;
  const fn18 = arg50 => fn12("<span>" + fn4(arg50) + "</span>", "xp-sec");
  const fn19 = (arg51, arg52, arg53 = arg51) => {
    const v23 = fn12(fn3()[arg53] + ": " + fn4(fn2()[arg51]) + ":", "xp-dom");
    if (arg52) {
      v23.dataset.dom = arg52 + "-" + arg51;
    }
    return v23;
  };
  function fn20(arg54, arg55) {
    return fn12("<div class=\"xp-tbox\"><span class=\"xp-num\">" + (arg55 ? fn7(arg54) : "") + "</span><span class=\"xp-den\">" + fn7(arg54) + "</span></div>", "xp-circ-wrap");
  }
  function fn21(arg56, arg57, arg58) {
    const {
      order: v24,
      texts: v25
    } = fn().shownChoices(arg56);
    const v26 = v24.map((arg59, arg60) => "<tr class=\"xp-opt\"><td class=\"xp-l\">" + list[arg60] + "</td><td class=\"xp-bx\"><span class=\"" + (arg58 && arg59 === +arg56.correct ? "on" : "") + "\"></span></td><td class=\"xp-ot\">" + (fn10(v25[arg60]) || "<span class=\"xp-ph\">البديل</span>") + "</td></tr>").join("");
    return fn12("<span class=\"xp-mbox\"></span><table class=\"xp-mcq\"><tr class=\"xp-mh\"><td class=\"xp-l\"><span class=\"xp-no\">" + arg57 + "</span></td><td colspan=\"2\" class=\"xp-stem\">" + (fn11(arg56.stem, "", true) || "<span class=\"xp-ph\">نص السؤال</span>") + "</td></tr>" + v26 + "</table>", "xp-q xp-qm");
  }
  function fn22(arg61) {
    let str = "";
    for (let num = 0; num < arg61; num++) {
      str += "<div class=\"xp-dots\"></div>";
    }
    return str;
  }
  function fn23(arg62) {
    return fn8(arg62).map(arg63 => "<div class=\"xp-ans\">" + fn10(arg63) + "</div>").join("");
  }
  function fn24(arg64, arg65, arg66) {
    const v27 = arg65 ? arg65 + "- " : "";
    const v28 = arg64.type === "hadith" ? arg64.prompt || fn().HADITH_PROMPT : arg64.text;
    const v29 = fn8(v28);
    const v30 = arg66 && arg64.onePoint && arg64.type !== "hadith" ? "<span class=\"xp-one\">[يكتفى بنقطة واحدة]</span>" : "";
    if (v29.length) {
      return v29.map((arg67, arg68) => "<div>" + (arg68 === v29.length - 1 ? v30 : "") + (arg68 === 0 ? v27 : "") + fn10(arg67, true) + "</div>").join("");
    } else {
      return "<div>" + v30 + v27 + "<span class=\"xp-ph\">نص السؤال</span></div>";
    }
  }
  function fn25(arg69, arg70) {
    if (arg69.type === "hadith") {
      return "<div class=\"xp-hd\">" + fn27(arg69, arg70) + "</div>";
    }
    if (arg69.type === "compare") {
      const v31 = arg69.cols || [];
      const v32 = arg69.aspects || [];
      const v33 = "<tr><th class=\"xp-asp\">وجه المقارنة</th>" + v31.map(arg71 => "<th>" + fn10(arg71) + "</th>").join("") + "</tr>";
      const v34 = v32.map((arg72, arg73) => "<tr><th class=\"xp-asp\">" + fn10(arg72) + "</th>" + v31.map((arg74, arg75) => "<td>" + (arg70 ? "<span class=\"xp-ans\">" + fn10(((arg69.cells || [])[arg73] || [])[arg75] || "") + "</span>" : "") + "</td>").join("") + "</tr>").join("");
      return "<table class=\"xp-cmp\">" + v33 + v34 + "</table>";
    }
    if (arg70) {
      const v35 = +arg69.lines || 2;
      const v36 = fn8(arg69.answer);
      return fn23(arg69.answer) + "<div class=\"xp-blank\"></div>".repeat(Math.max(v36.length ? 0 : 1, v35 - v36.length));
    }
    return fn22(+arg69.lines || 2);
  }
  function fn26(arg76) {
    const v37 = String(arg76).replace(/[ً-ٰٟۖ-ۭـ]/g, "").length;
    return Math.max(1, Math.round(v37 * 2 / 110));
  }
  function fn27(arg77, arg78) {
    const v38 = String(arg77.text || "").replace(/\s*\n\s*/g, " ").trim();
    if (/\*[^*\n]+\*/.test(v38)) {
      const v44 = fn().hadithPlan(arg77);
      const fn41 = arg79 => (".".repeat(arg79).match(/.{1,6}/g) || []).join("​");
      let str2 = "";
      const v45 = v44.items.map(arg80 => {
        if (arg80.t === "text") {
          if (arg80.tail) {
            str2 = "<span class=\"xp-tail\">" + fn10(arg80.s) + "</span>";
            return "";
          }
          return fn10(arg80.s);
        }
        if (arg80.free) {
          return "<span class=\"xp-gdots\" data-gap=\"" + arg80.idx + "\">" + fn41(arg80.dots) + "</span>";
        }
        if (arg78) {
          return "<span class=\"xp-red-t\">" + fn10(arg80.m) + "</span>" + (arg80.fill ? "<span class=\"xp-wfill\">" + fn41(arg80.fill) + "</span>" : "");
        } else {
          return "<span class=\"xp-gdots\" data-gap=\"" + arg80.idx + "\">" + fn41(arg80.dots) + "</span>";
        }
      }).filter(Boolean).join(" ");
      return "<div class=\"xp-b xp-hflow" + (arg78 ? " xp-hk" : "") + (v44.end === "text" ? " xp-nolead" : "") + "\"><span class=\"xp-hbg\">" + v45 + "</span>" + (str2 ? " " + str2 : "") + "</div>" + (arg78 ? "<div class=\"xp-blank xp-hb\"></div>".repeat(v44.keyEmpty) : "");
    }
    const v39 = v38.split(/(\.{3,}|…+)/).filter((arg81, arg82) => arg82 % 2 === 0);
    const v40 = v39.length - 1;
    let v41 = String(arg77.answer || "").trim();
    if (!v40) {
      if (v41 && v38 && v41.startsWith(v38)) {
        v41 = v41.slice(v38.length).trim();
      }
      if (arg78) {
        return "<div class=\"xp-b xp-l15\">" + fn10(v38) + (v41 ? " <span class=\"xp-ans xp-inl\">" + fn10(v41) + "</span>" : "") + "</div>" + "<div class=\"xp-blank xp-hb\"></div>".repeat(Math.max(0, (+arg77.lines || 2) - 1));
      } else {
        return "<div class=\"xp-b xp-l15\">" + (fn10(v38) || "<span class=\"xp-ph\">بداية الحديث</span>") + "</div>" + fn22(+arg77.lines || 2);
      }
    }
    let v42 = fn8(v41);
    if (v40 === 1) {
      let v46 = v41.replace(/\s*\n\s*/g, " ");
      const v47 = v39[0].trim();
      const v48 = v39[1].trim();
      if (v47 && v46.startsWith(v47)) {
        v46 = v46.slice(v47.length);
      }
      if (v48 && v46.trim().endsWith(v48)) {
        v46 = v46.trim().slice(0, -v48.length);
      }
      v42 = [v46.trim()];
    }
    const v43 = Math.max(25, Math.round(((+arg77.lines || 2) * 131 - v39.join("").length * 1.7) / v40));
    return "<div class=\"xp-b xp-l15\">" + v39.map((arg83, arg84) => fn10(arg83) + (arg84 < v40 ? arg78 ? " <span class=\"xp-ans xp-inl\">" + fn10(v42[arg84] || "…") + "</span> " : " <span class=\"xp-gap\">" + ".".repeat(v43) + "</span> " : "")).join("") + "</div>";
  }
  function fn28(arg85, arg86, arg87) {
    const v49 = arg85.branches.length > 1;
    const v50 = arg85.branches.map((arg88, arg89) => "<tr class=\"xp-br\"><td class=\"xp-btext\">" + fn24(arg88, v49 ? list2[arg89] : "", arg87) + "</td><td class=\"xp-mkc\"><span class=\"xp-mn\">" + (arg87 ? fn7(arg88.marks) : "") + "</span><span class=\"xp-md\">" + fn7(arg88.marks) + "</span></td></tr>\n            <tr class=\"xp-bd\" data-br=\"" + fn4(arg88.id || "") + "\"><td colspan=\"2\">" + fn25(arg88, arg87) + "</td></tr>").join("");
    const v51 = fn8(arg85.stem).length ? fn8(arg85.stem).map(arg90 => fn10(arg90, true)).join("<br>") : "";
    return fn12("<table class=\"xp-ess\"><tr class=\"xp-eh\"><td class=\"xp-estem\" colspan=\"1\">" + v51 + "</td><td class=\"xp-eno\"><span class=\"xp-no\">" + arg86 + "</span></td></tr>" + v50 + "</table>", "xp-q");
  }
  function fn29(arg91, arg92, arg93) {
    const divEl2 = document.createElement("div");
    divEl2.className = "xp-page" + (arg93 ? " xp-cover" : "");
    const divEl3 = document.createElement("div");
    divEl3.className = "xp-content";
    const divEl4 = document.createElement("div");
    divEl4.className = "xp-foot";
    divEl2.append(divEl3, divEl4);
    arg91.append(divEl2);
    return {
      page: divEl2,
      content: divEl3,
      foot: divEl4
    };
  }
  const fn30 = arg94 => arg94.content.scrollHeight <= v6 + 1;
  function fn31(arg95, arg96, arg97, arg98) {
    let v52 = arg98[arg98.length - 1];
    let num2 = 0;
    while (num2 < arg97.length) {
      let v53 = num2;
      while (v53 < arg97.length - 1 && arg97[v53].keepNext) {
        v53++;
      }
      const v54 = arg97.slice(num2, v53 + 1);
      if (v54[0].breakBefore && v52.content.childElementCount) {
        v52 = fn29(arg95, arg96);
        arg98.push(v52);
      }
      v54.forEach(arg99 => v52.content.append(arg99.el));
      if (!fn30(v52) && v52.content.firstChild !== v54[0].el) {
        v54.forEach(arg100 => arg100.el.remove());
        v52 = fn29(arg95, arg96);
        arg98.push(v52);
        v54.forEach(arg101 => v52.content.append(arg101.el));
      }
      if (!fn30(v52) && v54.length > 1) {
        fn32(arg95, arg96, v54, arg98);
      }
      v52 = arg98[arg98.length - 1];
      num2 = v53 + 1;
    }
    return arg98;
  }
  function fn32(arg102, arg103, arg104, arg105) {
    let v55 = arg105[arg105.length - 1];
    arg104 = arg104.map(arg106 => arg106.el || arg106);
    arg104.forEach(arg107 => arg107.remove());
    for (const v56 of arg104) {
      v55.content.append(v56);
      if (!fn30(v55) && v55.content.firstChild !== v56) {
        const v57 = v56.classList.contains("xp-circ-wrap") || v56.classList.contains("xp-end") ? v56.previousElementSibling : null;
        v56.remove();
        if (v57 && v57 !== v55.content.firstChild) {
          v57.remove();
        }
        v55 = fn29(arg102, arg103);
        arg105.push(v55);
        if (v57 && !v57.parentNode) {
          v55.content.append(v57);
        }
        v55.content.append(v56);
      }
    }
  }
  const list4 = ["", "xp-t1", "xp-t2", "xp-t3"];
  function fn33(arg108, arg109) {
    arg108.forEach(arg110 => {
      list4.forEach(arg111 => arg111 && arg110.classList.remove(arg111));
      if (arg109) {
        arg110.classList.add(list4[arg109]);
      }
    });
  }
  function fn34(arg112, arg113, arg114, arg115, arg116) {
    const list7 = [];
    let v58 = arg115[arg115.length - 1];
    const num3 = 3;
    for (const v59 of arg114) {
      const v60 = (arg116.dom || {})[v59.d] || {};
      const v61 = v60.level != null && v60.level !== "auto" ? [+v60.level] : [0, 1, 2, 3].slice(0, num3 + 1);
      const fn42 = () => {
        for (const v66 of v61) {
          fn33(v59.els, v66);
          if (fn30(v58)) {
            return v66;
          }
        }
        return -1;
      };
      let v62 = -1;
      let flag = false;
      const v63 = v60.start === "new" && !v59.first;
      const v64 = v58.content.childElementCount && !v63 && !v59.first;
      if (v59.first) {
        if (v58.content.childElementCount) {
          v58 = fn29(arg112, arg113);
          arg115.push(v58);
        }
        v59.els.forEach(arg117 => v58.content.append(arg117));
        v62 = fn42();
      } else if (v64) {
        v59.els.forEach(arg118 => v58.content.append(arg118));
        v62 = fn42();
        if (v62 < 0) {
          v59.need = (v58.content.scrollHeight - v6) / v2;
        }
        if (v62 < 0 && v60.start === "same") {
          v62 = -2;
        }
        if (v62 < 0) {
          v59.els.forEach(arg119 => arg119.remove());
        }
      }
      if (v62 === -1 && !v59.first) {
        v58 = fn29(arg112, arg113);
        arg115.push(v58);
        flag = true;
        v59.els.forEach(arg120 => v58.content.append(arg120));
        v62 = fn42();
      }
      let flag2 = false;
      if (v62 < 0) {
        v62 = v61[v61.length - 1];
        fn33(v59.els, v62);
        flag2 = true;
        fn32(arg112, arg113, v59.els, arg115);
      }
      const v65 = arg115.indexOf(arg115.find(arg121 => arg121.content.contains(v59.els[0])));
      list7.push({
        d: v59.d,
        level: v62,
        brk: flag,
        overflow: flag2,
        page: v65,
        need: flag ? v59.need : null,
        auto: v60.level == null || v60.level === "auto",
        start: v60.start || "auto"
      });
      v58 = arg115[arg115.length - 1];
    }
    return list7;
  }
  function fn35(arg122) {
    for (const v67 of arg122) {
      const list8 = [...v67.content.querySelectorAll(":scope > .xp-ibox")];
      list8.forEach((arg123, arg124) => {
        arg123.classList.toggle("xp-top", arg124 === 0);
        arg123.classList.toggle("xp-bot", arg124 === list8.length - 1);
      });
    }
  }
  async function fn36(arg125, arg126, arg127 = {}) {
    const v68 = !!arg127.key;
    const result2 = await fn14();
    const v69 = fn().totals(arg126);
    arg125.replaceChildren();
    const divEl5 = document.createElement("div");
    divEl5.className = "xp-measure";
    document.body.append(divEl5);
    const v70 = fn29(divEl5, arg126, true);
    v70.content.innerHTML = fn17(arg126, fn15(arg126, v68, v69, result2));
    const v71 = fn16(arg126, v69, result2);
    v71.forEach(arg128 => {
      arg128.el.innerHTML = fn17(arg126, arg128.el.innerHTML);
    });
    let num4 = 1;
    v71.push({
      el: fn12("<span class=\"xp-secbox\">الأسئلة الموضوعية</span> اختر الإجابة الصحيحة فيما يأتي:", "xp-sec xp-sec-m"),
      keepNext: true,
      breakBefore: true
    });
    const v72 = arg126.mcq.map(arg129 => arg129.length > 0).lastIndexOf(true);
    let num5 = 0;
    arg126.mcq.forEach((arg130, arg131) => {
      if (!arg130.length) {
        return;
      }
      v71.push({
        el: fn19(arg131, "mcq", num5++),
        keepNext: true
      });
      arg130.forEach((arg132, arg133) => {
        const v82 = fn21(arg132, num4++, v68);
        v82.dataset.q = "mcq-" + arg131 + "-" + arg133;
        v71.push({
          el: v82,
          keepNext: arg131 === v72 && arg133 === arg130.length - 1
        });
      });
      if (arg131 === v72) {
        v71.push({
          el: fn20(v69.mcqSum, v68)
        });
      }
    });
    const list9 = [v70];
    list9.push(fn29(divEl5, arg126));
    fn31(divEl5, arg126, v71, list9);
    const v73 = arg126.layout && arg126.layout[v68 ? "key" : "exam"] || {};
    const v74 = arg126.essay.map(arg134 => arg134.length > 0).lastIndexOf(true);
    const list10 = [];
    let num6 = 0;
    arg126.essay.forEach((arg135, arg136) => {
      if (!arg135.length) {
        return;
      }
      const v83 = num4;
      num4 += arg135.length;
      const list15 = [fn19(arg136, "essay", num6++), ...arg135.map((arg137, arg138) => {
        const v84 = fn28(arg137, v83 + arg138, v68);
        v84.dataset.q = "essay-" + arg136 + "-" + arg138;
        return v84;
      }), fn20(v69.essayByDomain[arg136], v68)];
      if (!list10.length) {
        list15.unshift(fn18("الأسئلة المقالية"));
      }
      if (arg136 === v74) {
        list15.push(fn12("<div class=\"xp-closing\">" + fn17(arg126, "انتهى الاختبار ... راجين اللهَ لكم دوام التوفيق والنجاح") + "</div>", "xp-end"));
      }
      list10.push({
        d: arg136,
        els: list15,
        first: !list10.length
      });
    });
    if (!list10.length) {
      const v85 = fn29(divEl5, arg126);
      list9.push(v85);
      v85.content.append(fn18("الأسئلة المقالية"), fn12("<div class=\"xp-closing\">انتهى الاختبار ... راجين اللهَ لكم دوام التوفيق والنجاح</div>", "xp-end"));
    }
    const v75 = fn34(divEl5, arg126, list10, list9, v73);
    const v76 = list9.map(arg139 => Math.max(0, (v6 - arg139.content.scrollHeight) / v2));
    const v77 = list9.map(arg140 => [...arg140.content.querySelectorAll("[data-br]")].map(arg141 => arg141.dataset.br));
    fn35(list9);
    const v78 = fn().fullName(arg126).replace(/^اختبار\s*/, "").replace(/[.]\s*$/, "");
    const v79 = fn().yearOf(arg126);
    list9.forEach((arg142, arg143) => {
      arg142.foot.innerHTML = "<div>الصفحة " + (arg143 + 1) + " من " + list9.length + "</div><div>اختبار مادة التربية الإسلامية – " + fn4(v78) + " – العام الدراسي " + fn4(v79) + "</div>";
    });
    for (const v86 of list9) {
      arg125.append(v86.page);
    }
    divEl5.remove();
    const obj = {};
    let v80 = 1 + arg126.mcq.reduce((arg144, arg145) => arg144 + arg145.length, 0);
    arg126.essay.forEach((arg146, arg147) => arg146.forEach(arg148 => {
      const v87 = v80++;
      arg148.branches.forEach((arg149, arg150) => {
        const v88 = arg149.type === "free" || arg149.type === "hadith" && !/\*[^*\n]+\*/.test(arg149.text || "");
        obj[arg149.id] = {
          d: arg147,
          id: arg149.id,
          label: "" + v87 + (arg148.branches.length > 1 ? " (" + list2[arg150] + ")" : ""),
          lines: +arg149.lines || 2,
          adjustable: v88,
          len: String(arg149.answer || "").length
        };
      });
    }));
    const list11 = [];
    v75.filter(arg151 => arg151.level > 0).forEach(arg152 => Object.values(obj).forEach(arg153 => {
      if (arg153.d === arg152.d && arg153.adjustable && arg153.lines >= 2) {
        list11.push(arg153);
      }
    }));
    const list12 = [];
    v75.forEach(arg154 => {
      if (!arg154.brk || arg154.need == null || arg154.need > 45) {
        return;
      }
      const v89 = Math.ceil((arg154.need + 1) / 5.7);
      const v90 = v75.filter(arg155 => list10.find(arg156 => arg156.d === arg155.d).els.some(arg157 => list9[arg154.page - 1] && list9[arg154.page - 1].content.contains(arg157))).map(arg158 => arg158.d);
      const v91 = Object.values(obj).filter(arg159 => arg159.adjustable && arg159.lines >= 3 && (arg159.d === arg154.d || v90.includes(arg159.d))).sort((arg160, arg161) => arg161.lines - arg160.lines || arg160.len - arg161.len);
      if (v91.length < v89) {
        return;
      }
      list12.push({
        d: arg154.d,
        page: arg154.page + 1,
        remove: v91.slice(0, v89).map(arg162 => ({
          id: arg162.id,
          label: arg162.label
        }))
      });
    });
    const num7 = 8.6;
    const list13 = [];
    const list14 = [];
    list9.forEach((arg163, arg164) => {
      if (arg164 === 0) {
        return;
      }
      if (arg164 < list9.length - 1 && v76[arg164] > v6 / v2 * 0.45) {
        list14.push(arg164 + 1);
      }
      const v92 = v77[arg164].filter(arg165 => obj[arg165] && obj[arg165].adjustable);
      const v93 = v75.filter(arg166 => list10.find(arg167 => arg167.d === arg166.d).els.some(arg168 => list9[arg164].content.contains(arg168)));
      if (!v92.length || v93.some(arg169 => arg169.level > 0 || list12.some(arg170 => arg170.d === arg169.d)) || list12.some(arg171 => arg171.page - 1 === arg164 + 1)) {
        return;
      }
      let v94 = Math.floor((v76[arg164] - 3) / num7);
      if (v94 < 1 || v76[arg164] > 75) {
        return;
      }
      const v95 = v92.map(arg172 => obj[arg172]).sort((arg173, arg174) => arg174.len - arg173.len || arg173.lines - arg174.lines);
      const list16 = [];
      for (let num8 = 0; v94 > 0 && num8 < v95.length * 2; num8++) {
        list16.push(v95[num8 % v95.length]);
        v94--;
      }
      if (list16.length) {
        list13.push({
          page: arg164 + 1,
          add: list16.map(arg175 => ({
            id: arg175.id,
            label: arg175.label
          }))
        });
      }
    });
    const v81 = fn2();
    const obj2 = {
      dom: {}
    };
    v75.forEach(arg176 => {
      obj2.dom[arg176.d] = {
        level: arg176.level,
        brk: arg176.brk,
        overflow: !!arg176.overflow
      };
    });
    return {
      pages: list9.length,
      info: v75.map(arg177 => ({
        ...arg177,
        name: v81[arg177.d],
        page: arg177.page + 1
      })),
      overflow: v75.filter(arg178 => arg178.overflow).map(arg179 => v81[arg179.d]),
      plan: obj2,
      tightDomains: v75.filter(arg180 => arg180.level > 0).map(arg181 => v81[arg181.d]),
      suggest: list11,
      fill: list13,
      empty: list14,
      join: list12.map(arg182 => ({
        ...arg182,
        name: v81[arg182.d]
      })),
      free: v76.map(arg183 => Math.round(arg183))
    };
  }
  function fn37(arg184) {
    const divEl6 = document.createElement("div");
    divEl6.className = "xp-page xp-probe";
    const divEl7 = document.createElement("div");
    divEl7.className = "xp-content";
    divEl6.append(divEl7);
    document.querySelector(".xp-measure").append(divEl6);
    arg184.forEach(arg185 => divEl7.append(arg185));
    const v96 = divEl7.scrollHeight <= v6;
    arg184.forEach(arg186 => arg186.remove());
    divEl6.remove();
    return v96;
  }
  function fn38(arg187) {
    return fn27(arg187 && typeof arg187 === "object" ? arg187 : {
      text: arg187,
      lines: 0
    }, false);
  }
  function fn39(arg188) {
    return fn27(arg188 && typeof arg188 === "object" ? arg188 : {
      text: arg188,
      lines: 0
    }, true);
  }
  arg.ExamPreview = {
    render: fn36,
    rich: fn10,
    hadithStudent: fn38,
    hadithKey: fn39,
    gapLines: fn26,
    PAGE_W: v3,
    PAGE_H: v4
  };
})(typeof window !== "undefined" ? window : globalThis);