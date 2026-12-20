/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const SheetEngine2 = window.SheetEngine;
  const v = 1 / 15;
  const fn = arg => String(arg == null ? "" : arg).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fn2 = arg2 => SheetEngine2.scriptPieces(arg2).map(arg3 => arg3.va ? "<" + (arg3.va === "superscript" ? "sup" : "sub") + ">" + fn(arg3.t) + "</" + (arg3.va === "superscript" ? "sup" : "sub") + ">" : fn(arg3.t)).join("");
  const fn3 = arg4 => SheetEngine2.segments(arg4).map(arg5 => arg5.ltr ? "<bdi dir=\"ltr\">" + fn2(arg5.t) + "</bdi>" : fn2(arg5.t)).join("");
  const fn4 = arg6 => SheetEngine2.mathJoin(String(arg6 == null ? "" : arg6)).split(/(\[\[.+?\]\])/).map((arg7, arg8) => arg8 % 2 ? SheetEngine2.mathHtml(arg7.slice(2, -2)) : fn3(arg7)).join("");
  const regExp = new RegExp("([" + SheetEngine2.HON + "])", "g");
  const fn5 = arg9 => String(arg9 == null ? "" : arg9).split(SheetEngine2.QURAN_SPLIT).map(arg10 => !arg10 ? "" : SheetEngine2.isQuran(arg10) ? "<span class=\"xp-sk\">﴿</span><span class=\"xp-qr\">" + fn(arg10.slice(1, -1)) + "</span><span class=\"xp-sk\">﴾</span>" : fn4(arg10).replace(regExp, "<span class=\"xp-hon\">$1</span>")).join("");
  let flag = false;
  const fn6 = arg11 => flag ? "" : arg11 + 1 + ". ";
  function fn7(arg12) {
    if (!arg12) {
      return "";
    }
    if (arg12.url) {
      return arg12.url;
    }
    let str = "";
    const v2 = arg12.bytes;
    for (let num = 0; num < v2.length; num += 32768) {
      str += String.fromCharCode.apply(null, v2.subarray(num, num + 32768));
    }
    return arg12.url = "data:image/png;base64," + btoa(str);
  }
  function fn8(arg13, arg14, arg15) {
    const v3 = SheetEngine2.plan(arg13, arg14, arg15);
    const v4 = v3.sz;
    const v5 = arg13.lang === "en" ? "en" : "ar";
    const v6 = SheetEngine2.texts(v5, arg13.gender === "girls");
    const fn9 = (arg16, arg17) => v5 === "en" || arg17 && arg17.keepText ? arg16 : SheetEngine2.adaptImperative(arg16, arg13.gender === "girls");
    const fn10 = arg18 => SheetEngine2.ordOf(arg18, v5);
    const v7 = SheetEngine2.LABELS[v5].a;
    const v8 = SheetEngine2.marksShown(arg13);
    const fn11 = arg19 => SheetEngine2.lineH(arg19) / 20 + "pt";
    const fn12 = () => {
      const v10 = SheetEngine2.kindTitle(v6, arg13.kind);
      const v11 = arg13.student || {};
      const v12 = v11.name ? "<i class=\"blank filled\">" + fn5(v11.name) + "</i>" : "<i class=\"blank\"></i>";
      const v13 = v11.section ? "<i class=\"blank short filled\">" + fn5(v11.section) + "</i>" : "<i class=\"blank short\"></i>";
      const v14 = arg14.ministryLogo ? "<img src=\"" + fn7(arg14.ministryLogo) + "\" alt=\"\">" : "";
      const v15 = arg13.school && arg13.school.logo ? "<img src=\"" + fn7(arg13.school.logo) + "\" alt=\"\">" : "";
      const v16 = arg13.timeMin && ((arg13.kind || "quiz") === "quiz" || arg13.showTime);
      const list = [[v6.subject, arg13.subject], [v6.lesson, arg13.lesson]];
      if (arg13.grade && arg13.showSeat) {
        list.push([v6.grade, arg13.grade]);
      }
      if (v16) {
        list.push([v6.time, arg13.timeMin + " " + v6.minutes]);
      }
      const v17 = fn5(SheetEngine2.halfStr(arg13.total));
      return "<div class=\"pv-head\"><div class=\"pv-logo\">" + v14 + "</div>\n                <div class=\"pv-title\" style=\"font-size:" + (v4 + 5) + "pt\">" + v10 + (arg13.number ? " (" + fn5(arg13.number) + ")" : "") + (arg13.model ? "<small>" + v6.model.replace("{m}", v6.models[arg13.model === "B" ? 1 : 0]) + "</small>" : "") + "</div>\n                <div class=\"pv-logo\">" + (v15 || "<b class=\"pv-sname\">" + fn5(arg13.school.name) + "</b>") + "</div></div>\n              <div class=\"pv-sub\">" + list.map(([arg20, arg21]) => "<b>" + arg20 + ":</b> " + fn5(arg21)).join("<span class=\"sp\"></span>") + "</div>\n              <div class=\"pv-box\"><div class=\"pv-info\">\n                " + (arg13.showSeat || !arg13.grade ? "<div class=\"r\"><b>" + v6.name + ":</b>" + v12 + "<b class=\"l2\">" + v6.section + ":</b>" + v13 + "</div>\n                       <div class=\"r\"><b>" + v6.date + ":</b><i class=\"blank\"></i>" + (arg13.showSeat ? "<b class=\"l2\">" + v6.seat + ":</b><i class=\"blank short\"></i>" : "") + "</div>" : "<div class=\"r\"><b>" + v6.name + ":</b>" + v12 + "<span class=\"g\"><b>" + v6.grade + ":</b> " + fn5(arg13.grade) + "</span></div>\n                       <div class=\"r\"><b>" + v6.date + ":</b><i class=\"blank\"></i><b class=\"l2\">" + v6.section + ":</b>" + v13 + "</div>") + "\n              </div>" + (v8 ? "<div class=\"pv-frac\"><div></div><b>" + v17 + "</b></div>" : "") + "</div>";
    };
    const fn13 = (arg22, arg23, arg24) => {
      const v18 = arg22.title ? fn9(arg22.title, arg22) : v6.title[arg22.type] || "";
      const v19 = arg24 ? v6.cont.replace("{n}", fn10(arg23)) : v6.question + " " + fn10(arg23) + (v18 ? ": " + v18 : "");
      return "<div class=\"pv-qh\"><b>" + fn5(v19) + "</b>" + (v8 && !arg24 ? "<span class=\"pv-qf\"><i></i><b>" + fn5(SheetEngine2.halfStr(arg22.marks)) + "</b></span>" : "") + "</div>";
    };
    const fn14 = (arg25, arg26) => {
      const v20 = SheetEngine2.branches(arg25);
      if (v8 && arg25.itemMarks && v20 >= 2 && arg25.marks > 0) {
        return fn5(SheetEngine2.itemMarkLabel(SheetEngine2.branchMarks(arg25.marks, v20)[arg26 || 0] || 0));
      } else {
        return "";
      }
    };
    const fn15 = (arg27, arg28, arg29, arg30) => {
      const v21 = fn14(arg27, arg29);
      const v22 = v5 !== "en" && arg30 != null && SheetEngine2.mathOnly(arg30) ? " pv-ltr" : "";
      arg28 = v22 ? "<span dir=\"ltr\">" + arg28 + "</span>" : arg28;
      if (v21) {
        return "<p class=\"pv-stem pv-ms" + v22 + "\"><span>" + arg28 + "</span><em>" + v21 + "</em></p>";
      } else {
        return "<p class=\"pv-stem" + v22 + "\">" + arg28 + "</p>";
      }
    };
    const fn16 = arg31 => String(arg31.bank || "").split(/[،,\n]+/).map(arg32 => arg32.trim()).filter(Boolean);
    const fn17 = arg33 => Array.from({
      length: arg33
    }, () => "<i class=\"pv-line\"></i>").join("");
    const fn18 = (arg34, arg35) => {
      const v23 = arg35.i;
      if (arg34.type === "mcq") {
        const v24 = arg34.items[v23];
        const v25 = (v24.choices || []).slice(0, arg34.choiceCount || 4);
        if (arg35.grid) {
          return fn15(arg34, fn6(v23) + fn5(fn9(v24.stem, arg34)), v23, v24.stem) + "<table class=\"pv-chtab pv-grid\">" + [0, 2].map(arg36 => "<tr>" + [arg36, arg36 + 1].map(arg37 => "<td class=\"ck\"></td><th>" + v7[arg37] + "</th><td>" + fn5(v25[arg37] || "") + "</td>").join("") + "</tr>").join("") + "</table>";
        }
        if (arg35.k === 1) {
          return fn15(arg34, fn6(v23) + fn5(fn9(v24.stem, arg34)), v23, v24.stem) + "<table class=\"pv-chtab\">" + v25.map((arg38, arg39) => "<tr><td class=\"ck\"></td><th>" + v7[arg39] + "</th><td>" + fn5(arg38) + "</td></tr>").join("") + "</table>";
        }
        return fn15(arg34, fn6(v23) + fn5(fn9(v24.stem, arg34)), v23, v24.stem) + "<div class=\"pv-ch\" style=\"grid-template-columns:repeat(" + (arg35.k || v25.length) + ",1fr)\">" + v25.map((arg40, arg41) => "<span>" + v7[arg41] + ") " + fn5(arg40) + "</span>").join("") + "</div>";
      }
      const fn20 = arg42 => arg34.type === "calc" ? "<div style=\"height:" + (arg42.lines || 4) * 1.25 * SheetEngine2.lineH(v4) / 20 + "pt\"></div>" : arg34.type === "fill" ? "" : fn17(arg42.lines || 0);
      if (arg34.type === "passage" && arg35.role === "passage") {
        return "<div class=\"pv-boxed pv-passage\">" + (arg35.texts || []).map(arg43 => "<p>" + fn5(arg43) + "</p>").join("") + "</div>";
      }
      if (arg34.type === "fill" && arg35.item == null) {
        return "<div class=\"pv-boxed\"><b>" + v6.bank + ":</b>&nbsp; " + fn16(arg34).map(fn5).join("&emsp;&emsp;") + "</div>";
      }
      if (["open", "reason", "free", "calc", "fill", "passage"].includes(arg34.type) || arg34.type === "image" && arg35.item != null) {
        const v26 = arg35.item ?? v23;
        const v27 = arg34.items[v26];
        if (arg35.role === "piece") {
          return (arg35.first ? fn15(arg34, fn6(v26) + fn5(arg35.text), v26) : "<p class=\"pv-stem\">" + fn5(arg35.text) + "</p>") + (arg35.last ? fn20(v27) : "");
        }
        const v28 = arg34.type === "fill" ? v27.text : v27.stem;
        return fn15(arg34, fn6(v26) + fn5(arg34.type === "fill" ? SheetEngine2.blanks(v27.text) : fn9(v27.stem, arg34)), v26, v28) + fn20(v27);
      }
      if (arg34.type === "correct" || arg34.type === "term") {
        const v29 = arg34.items[v23];
        const v30 = arg34.type === "correct" ? fn5(v29.text).replace(/\*([^*]+)\*/g, "<u>$1</u>") : fn5(v29.text);
        const v31 = arg34.type === "correct" ? "<i class=\"pv-dl\"></i>" : "(&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;)";
        return "<div class=\"pv-tf\"><span>" + fn6(v23) + v30 + "</span><span class=\"a\">" + v31 + "</span>" + (fn14(arg34, v23) ? "<em>" + fn14(arg34, v23) + "</em>" : "") + "</div>";
      }
      if (arg34.type === "diagram") {
        const v32 = v5 !== "en";
        const fn21 = arg44 => "<div class=\"dg-box\">" + (arg44 ? fn5(arg44) : "&nbsp;") + "</div>";
        const v33 = arg34.nodes || [];
        if ((arg34.shape || "sequence") === "sequence") {
          const v36 = v33.slice(0, 12).map(arg45 => String(arg45 || ""));
          const v37 = Math.max(1, v36.length);
          const v38 = !!arg34.orderMode;
          const v39 = Math.min(v37, !v38 && v37 >= 5 && v36.every(arg46 => arg46.length <= 9) ? 5 : 4);
          let str2 = "";
          if (v38) {
            const v40 = SheetEngine2.shuffledOrder(v36.length, (arg34.seed || "") + "|" + v36.join("|"));
            str2 += "<p class=\"dg-bank\">" + v40.map(arg47 => v36[arg47]).filter(arg48 => arg48.trim()).map(arg49 => "<span>" + fn5(arg49) + "</span>").join(" – ") + "</p>";
          }
          for (let num2 = 0; num2 * v39 < v37; num2++) {
            const v41 = v36.slice(num2 * v39, num2 * v39 + v39);
            const v42 = num2 % 2 === 0;
            const v43 = Array(v39).fill(null);
            v41.forEach((arg50, arg51) => {
              v43[v42 ? arg51 : v39 - 1 - arg51] = arg50;
            });
            str2 += "<div class=\"dg-seq\">" + v43.map((arg52, arg53) => (arg52 == null ? "<span class=\"dg-sp2\"></span>" : fn21(v38 ? "" : SheetEngine2.blanks(arg52))) + (arg53 < v39 - 1 ? "<b class=\"dg-ar\">" + (arg52 != null && v43[arg53 + 1] != null ? v42 === v32 ? "←" : "→" : "") + "</b>" : "")).join("") + "</div>";
            if ((num2 + 1) * v39 < v37) {
              str2 += "<div class=\"dg-seq dg-down\">" + v43.map((arg54, arg55) => "<span class=\"dg-sp2\">" + (arg55 === (v42 ? v39 - 1 : 0) ? "↓" : "") + "</span>" + (arg55 < v39 - 1 ? "<b class=\"dg-ar\"></b>" : "")).join("") + "</div>";
            }
          }
          return "<div class=\"dg\">" + str2 + "</div>";
        }
        if (arg34.shape === "tree") {
          const v44 = SheetEngine2.treeOf(arg34);
          const v45 = SheetEngine2.leaves(v44);
          const fn23 = arg56 => {
            const v46 = arg56.kids || [];
            let v47 = "<div class=\"tn-box\">" + fn21(SheetEngine2.blanks(arg56.text)) + "</div>";
            if (v46.length) {
              const v48 = SheetEngine2.leaves(v46[0]) / 2;
              const v49 = SheetEngine2.leaves(v46[v46.length - 1]) / 2;
              const v50 = SheetEngine2.leaves(arg56);
              v47 += "<div class=\"tn-v\"></div>" + (v46.length > 1 ? "<div class=\"tn-bar\" style=\"margin-inline-start:" + v48 * 100 / v50 + "%;margin-inline-end:" + v49 * 100 / v50 + "%\"></div>" : "") + ("<div class=\"tn-kids\">" + v46.map(arg57 => "<div class=\"tn\" style=\"flex:" + SheetEngine2.leaves(arg57) + "\"><i class=\"tn-v short\"></i><b class=\"tn-ar\">▼</b>" + fn23(arg57).replace(/^<div class="tn"[^>]*>|<\/div>$/g, "") + "</div>").join("") + "</div>");
            }
            return "<div class=\"tn\" style=\"flex:" + SheetEngine2.leaves(arg56) + "\">" + v47 + "</div>";
          };
          return "<div class=\"dg dg-tree2\" style=\"font-size:" + (v45 > 6 ? v4 - 3 : v45 > 4 ? v4 - 2 : v4) + "pt\">" + fn23(v44) + "</div>";
        }
        const fn22 = arg58 => v33[arg58] != null;
        const v34 = v32 ? 1 : 2;
        const v35 = v32 ? 2 : 1;
        return "<div class=\"dg dg-map\">\n                    <div class=\"dg-row\">" + (fn22(0) ? "<div class=\"dg-c\">" + fn21(v33[0]) + "<b>↑</b></div>" : "") + "</div>\n                    <div class=\"dg-row mid\">" + (fn22(v34) ? fn21(v33[v34]) + "<b class=\"dg-ar\">" + (v32 ? "→" : "←") + "</b>" : "<span class=\"dg-sp\"></span>") + fn21(arg34.root) + (fn22(v35) ? "<b class=\"dg-ar\">" + (v32 ? "←" : "→") + "</b>" + fn21(v33[v35]) : "<span class=\"dg-sp\"></span>") + "</div>\n                    <div class=\"dg-row\">" + (fn22(3) ? "<div class=\"dg-c\"><b>↓</b>" + fn21(v33[3]) + "</div>" : "") + "</div></div>";
      }
      if (arg34.type === "define") {
        const v51 = arg34.items[v23];
        const v52 = Math.max(1, v51.lines || 2);
        return "<div class=\"pv-def\"><span>" + fn6(v23) + "<b>" + fn5(v51.term) + ":</b></span><i class=\"pv-dl\"></i>" + (fn14(arg34, v23) ? "<em>" + fn14(arg34, v23) + "</em>" : "") + "</div>" + fn17(v52 - 1);
      }
      if (arg34.type === "match") {
        const v53 = SheetEngine2.MATCH_LETTERS[v5];
        const v54 = arg34.matchMode === "line";
        const fn24 = (arg59, arg60, arg61) => arg61 ? "<span class=\"pv-mimg\">" + (arg59 ? "<span>" + arg59 + "</span>" : "") + "<img src=\"" + fn7(arg61) + "\" alt=\"\">" + (arg60 ? "<small>" + fn5(arg60) + "</small>" : "") + "</span>" : "" + arg59 + fn5(arg60 || "");
        if (v23 === 0) {
          return "<div class=\"pv-match pv-mh" + (v54 ? " line" : "") + "\"><b>" + v6.colA + "</b><span></span><b>" + v6.colB + "</b>" + (fn14(arg34, 0) ? "<em></em>" : "") + "</div>";
        }
        const v55 = v23 - 1;
        const v56 = arg34.pairs[v55] || {};
        const v57 = !!String(v56.a || "").trim() || !!v56.aImg;
        const v58 = SheetEngine2.matchOrder(arg34)[v55];
        const v59 = !!v58 && (!!v58.t || !!v58.img);
        const v60 = v57 ? fn24(fn6(v55), fn9(v56.a || "", arg34), v56.aImg) : "";
        const v61 = v59 ? fn24(v54 ? "" : v53[v55] + ") ", v58.t, v58.img) : "";
        const v62 = fn14(arg34, 0) ? "<em>" + (v57 ? fn14(arg34, v55) : "") + "</em>" : "";
        if (v54) {
          return "<div class=\"pv-match line\"><span class=\"" + (v57 ? "bx" : "") + "\">" + v60 + "</span><i>" + (v57 ? "●" : "") + "</i><span></span><i>" + (v59 ? "●" : "") + "</i><span class=\"" + (v59 ? "bx" : "") + "\">" + v61 + "</span>" + v62 + "</div>";
        }
        return "<div class=\"pv-match\"><span>" + v60 + "</span><span class=\"a\">" + (v57 ? "(&emsp;&emsp;)" : "") + "</span><span>" + v61 + "</span>" + v62 + "</div>";
      }
      if (arg34.type === "order") {
        const v63 = arg34.items || [];
        const v64 = arg34.shuffle === false ? v63.map((arg62, arg63) => arg63) : SheetEngine2.shuffledOrder(v63.length, (arg34.seed || "") + "|" + v63.map(arg64 => arg64.text).join("|"));
        return "<div class=\"pv-tf\"><span>" + fn6(v23) + fn5(v63[v64[v23]].text) + "</span><span class=\"m\">(&emsp;&emsp;)</span>" + (fn14(arg34, v23) ? "<em>" + fn14(arg34, v23) + "</em>" : "") + "</div>";
      }
      if (arg34.type === "classify") {
        const v65 = String(arg34.words || "").split(/[،,\n]+/).map(arg65 => arg65.trim()).filter(Boolean);
        const v66 = (arg34.cats || []).map(arg66 => String(arg66 || "").trim()).filter(Boolean);
        if (v23 === 0 && v65.length) {
          const v68 = arg34.shuffle === false ? v65 : SheetEngine2.shuffledOrder(v65.length, (arg34.seed || "") + "|" + v65.join("|")).map(arg67 => v65[arg67]);
          return "<div class=\"pv-boxed\">" + v68.map(fn5).join("&emsp;&emsp;") + "</div>";
        }
        const v67 = Math.max(1, arg34.rows || Math.ceil(v65.length / Math.max(1, v66.length)) || 3);
        return "<table class=\"pv-cmp\"><tr>" + v66.map(arg68 => "<th>" + fn5(arg68) + "</th>").join("") + "</tr>" + Array.from({
          length: v67
        }, () => "<tr style=\"height:" + SheetEngine2.lineH(v4) * 1.35 / 20 + "pt\">" + v66.map(() => "<td></td>").join("") + "</tr>").join("") + "</table>";
      }
      if (arg34.type === "tf") {
        return "<div class=\"pv-tf\"><span>" + fn6(v23) + fn5(arg34.items[v23].text) + "</span><span class=\"m\">(&emsp;&emsp;&ensp;)</span>" + (fn14(arg34, v23) ? "<em>" + fn14(arg34, v23) + "</em>" : "") + "</div>";
      }
      if (arg34.type === "image") {
        if (arg34.image && arg35.role === "figure") {
          return "<div class=\"pv-img\"><img src=\"" + fn7(arg34.image) + "\" style=\"width:" + arg35.wTw * v + "px\" alt=\"\"></div>";
        } else {
          return "";
        }
      }
      return "";
    };
    const fn19 = (arg69, arg70) => {
      const v69 = arg70.some(arg71 => arg71.role === "compare-stem") ? "<p class=\"pv-stem\">" + fn5(fn9(arg69.stem, arg69)) + "</p>" : "";
      const v70 = arg69.columns.length;
      const num3 = 2600;
      const v71 = Math.floor((SheetEngine2.CONTENT_W - 170 - 200 - num3) / v70);
      const v72 = "<colgroup><col style=\"width:" + num3 * v + "px\">" + arg69.columns.map(() => "<col style=\"width:" + v71 * v + "px\">").join("") + "</colgroup>";
      const v73 = arg70.some(arg72 => arg72.role === "compare-head") ? "<tr><th>" + v6.compareFace + "</th>" + arg69.columns.map(arg73 => "<th>" + fn5(arg73) + "</th>").join("") + "</tr>" : "";
      const v74 = arg70.filter(arg74 => arg74.role === "compare").map(arg75 => "<tr style=\"height:" + (Math.max(1, arg69.lines || 2) * SheetEngine2.lineH(v4) + 80) / 20 + "pt\"><th>" + fn5(arg69.rows[arg75.from]) + "</th>" + arg69.columns.map(() => "<td></td>").join("") + "</tr>").join("");
      return v69 + ("<table class=\"pv-cmp pv-fixed\">" + v72 + v73 + v74 + "</table>");
    };
    const v9 = v3.pages.map((arg76, arg77) => {
      let str3 = "";
      arg76.blocks.forEach((arg78, arg79) => {
        if (arg78.kind === "header") {
          str3 += fn12();
        } else if (arg78.kind === "closing") {
          str3 += "<p class=\"pv-closing\">" + fn5(arg78.text) + "</p>";
        } else {
          const v76 = arg13.questions[arg78.qi];
          if (arg79 !== 0 || !(arg77 > 0)) {
            str3 += "<div style=\"height:" + arg76.gap * v + "px\"></div>";
          }
          flag = SheetEngine2.singleItem(v76);
          str3 += "<div class=\"pv-q\">" + fn13(v76, arg78.qi, arg78.cont) + (v76.type === "compare" ? fn19(v76, arg78.parts) : arg78.parts.map(arg80 => fn18(v76, arg80)).join("")) + "</div>";
        }
      });
      const v75 = arg13.teacher && arg13.teacher.show && arg13.teacher.name ? v6.by + ": " + fn5(arg13.teacher.name) : "";
      return "<div class=\"pv-page\" dir=\"" + (v5 === "en" ? "ltr" : "rtl") + "\" style=\"font-size:" + v4 + "pt;line-height:" + fn11(v4) + "\">\n                <div class=\"pv-frame\"></div><div class=\"pv-body\">" + str3 + "</div>\n                <div class=\"pv-foot\"><span>" + fn5(arg13.school.name) + "</span><span>" + v6.year + " <bdi dir=\"ltr\">" + fn5(arg13.year) + "</bdi></span><span>" + v75 + "</span></div>\n                <div class=\"pv-pnum\">" + (arg77 + 1) + "</div></div>";
    });
    return {
      html: v9.join(""),
      plan: v3
    };
  }
  window.SheetPreview = {
    render: fn8
  };
})();