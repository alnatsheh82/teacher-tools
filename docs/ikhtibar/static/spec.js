/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function (arg) {
  'use strict';

  const fn = () => arg.ExamEngine;
  const list = ["القرآن", "الحديث", "العقيدة", "الفقه", "السيرة", "الآداب"];
  const list2 = [["r", "تذكر"], ["u", "فهم"], ["h", "مهارات عليا"]];
  let v2 = null;
  const fn2 = () => v2 ||= new Set(String(arg.SpecWords || "").split(/\s+/));
  const list3 = [["ال", "لا"], ["أل", "لأ"], ["إل", "لإ"], ["آل", "لآ"]];
  function fn3(arg2) {
    if (!/[ء-ي]/.test(arg2)) {
      return arg2;
    }
    arg2 = arg2.replace(/ـ+/g, "");
    arg2 = arg2.replace(/^([وفبك]?)ا([مأإآا])ل/, "$1ال$2");
    arg2 = arg2.replace(/^لال(?=[ء-ي]{2})/, "للا");
    if (arg2 === "ال") {
      return "لا";
    }
    if (arg2 === "إال") {
      return "إلا";
    }
    const fn25 = arg3 => fn2().has(arg3) || /^[وفبكل]/.test(arg3) && fn2().has(arg3.slice(1));
    if (fn25(arg2)) {
      return arg2;
    }
    const list6 = [];
    list3.forEach(([arg4, arg5]) => {
      let v5 = -1;
      while ((v5 = arg2.indexOf(arg4, v5 + 1)) >= 0) {
        list6.push([v5, arg4, arg5]);
      }
    });
    if (!list6.length || list6.length > 5) {
      return arg2;
    }
    for (let num = 1; num < 1 << list6.length; num++) {
      let v6 = arg2.split("");
      let flag = true;
      list6.forEach(([arg6, arg7, arg8], arg9) => {
        if (num & 1 << arg9) {
          if (v6[arg6] + v6[arg6 + 1] !== arg7) {
            flag = false;
          } else {
            v6[arg6] = arg8[0];
            v6[arg6 + 1] = arg8[1];
          }
        }
      });
      if (!flag) {
        continue;
      }
      v6 = v6.join("");
      if (fn25(v6)) {
        return v6;
      }
    }
    return arg2;
  }
  const fn4 = arg10 => String(arg10 || "").normalize("NFKC").replace(/ملسو\s*هيلع\s*هللا\s*ىلص/g, "ﷺ").replace(/هلالج\s*لج/g, "جل جلاله").replace(/هللا/g, "الله").replace(/(^|\s)باهلل(?=\s|$)/g, "$1بالله").replace(/(^|\s)هلل(?=\s|$)/g, "$1لله").replace(/[ء-يـ]+/g, fn3).replace(/([ء-ي])\s([يى])(?![ء-ي])/g, "$1$2").replace(/\s+/g, " ").trim();
  const fn5 = arg11 => String(arg11 || "").normalize("NFKC").replace(/[\sـالمأإآً-ٟ]/g, "");
  const list4 = ["عرّف", "علّل", "استنبط", "فسّر", "قارن", "عدّد", "اذكر", "دلّل", "بيّن", "وضّح", "استخرج", "استدل", "صنّف", "رتّب", "ما الحكم؟", "ماذا يُستفاد؟", "علامَ يدل؟", "أكمل كتابة الحديث", "ما المقصود؟", "اشرح", "لخّص", "حلّل", "ميّز", "ناقش", "استشهد", "اكتب", "هات مثالًا"];
  const fn6 = arg12 => String(arg12).normalize("NFKC").replace(/[ً-ْـ\s؟?]/g, "").replace(/ت/g, "");
  const map2 = new Map(list4.map(arg13 => [fn6(arg13), arg13]));
  [["ماالح", "ما الحكم؟"], ["ماذاسساد", "ماذا يُستفاد؟"], ["ماذاساد", "ماذا يُستفاد؟"], ["ماذاسفاد", "ماذا يُستفاد؟"], ["عالميدل", "علامَ يدل؟"], ["علاميدل", "علامَ يدل؟"], ["أكلمكابةالحديث", "أكمل كتابة الحديث"]].forEach(([arg14, arg15]) => map2.set(arg14, arg15));
  function fn7(arg16) {
    const list7 = [];
    const fn26 = arg17 => {
      if (arg17 && !list7.includes(arg17)) {
        list7.push(arg17);
      }
    };
    String(arg16 || "").split(/\s*[–\-،,]\s*/).map(arg18 => arg18.trim()).filter(Boolean).forEach(arg19 => {
      const v7 = map2.get(fn6(arg19));
      if (v7) {
        fn26(v7);
        return;
      }
      const v8 = arg19.split(/\s+/);
      for (let num2 = 0; num2 < v8.length;) {
        let v9 = null;
        let num3 = 0;
        for (let v10 = Math.min(4, v8.length - num2); v10 >= 1 && !v9; v10--) {
          const v11 = map2.get(fn6(v8.slice(num2, num2 + v10).join(" ")));
          if (v11) {
            v9 = v11;
            num3 = v10;
          }
        }
        if (v9) {
          fn26(v9);
          num2 += num3;
        } else {
          fn26(v8[num2]);
          num2++;
        }
      }
    });
    return list7.join(" – ");
  }
  function fn8(arg20, arg21) {
    const fn27 = arg22 => /^\s*\d+(\.\d+)?\s*$/.test(arg22);
    const fn28 = (arg23, arg24) => arg20.filter(arg25 => fn5(arg25.s) === arg23 && (!arg24 || arg24(arg25)));
    const v12 = fn28("وضوعت")[0];
    if (!v12) {
      return null;
    }
    const v13 = v12.cy;
    const fn29 = (arg26, arg27) => Math.abs(arg26.cy - v13) <= arg27;
    const v14 = arg20.find(arg28 => fn5(arg28.s) === "ج" && fn29(arg28, 40)) || arg20.find(arg29 => /مجـ*ال|جــ/.test(arg29.s) && fn29(arg29, 40));
    const v15 = fn28("درجة", arg30 => fn29(arg30, 40) && arg20.some(arg31 => fn5(arg31.s) === "كية" && Math.abs(arg31.cx - arg30.cx) < 15));
    if (!v15.length) {
      return null;
    }
    const v16 = fn28("عدد", arg32 => fn29(arg32, 28) && arg32.cx < v15[0].cx).sort((arg33, arg34) => arg34.cx - arg33.cx).slice(0, 2);
    const v17 = fn28("درجة", arg35 => fn29(arg35, 28) && !v15.includes(arg35) && arg35.cx < v15[0].cx).sort((arg36, arg37) => arg37.cx - arg36.cx).slice(0, 2);
    if (!v15.length || v16.length < 2 || v17.length < 2) {
      return null;
    }
    const obj = {
      total: v15[0].cx,
      mcqN: v16[0].cx,
      mcqM: v17[0].cx,
      essN: v16[1].cx,
      essM: v17[1].cx
    };
    const obj2 = {
      domain: v14 ? v14.cx : v12.cx + 170,
      topics: v12.cx
    };
    const v18 = arg20.find(arg38 => /صياغة|صي/.test(fn4(arg38.s)) && fn29(arg38, 40));
    if (v18) {
      obj2.forms = v18.cx;
    }
    const v19 = Math.max(...v16.concat(v17).map(arg39 => arg39.cy)) + 18;
    const v20 = arg20.find(arg40 => fn5(arg40.s).includes("جوع") && arg40.cy > v19);
    const v21 = v20 ? v20.cy - 12 : Infinity;
    const v22 = arg20.filter(arg41 => arg41.cy > v19 && arg41.cy < v21);
    const list8 = [];
    const list9 = [];
    for (const v30 of v22) {
      if (fn27(v30.s)) {
        const [v32, v33] = Object.entries(obj).map(([arg42, arg43]) => [arg42, Math.abs(arg43 - v30.cx)]).sort((arg44, arg45) => arg44[1] - arg45[1])[0];
        if (v33 <= 22) {
          list8.push({
            k: v32,
            v: parseFloat(v30.s),
            cy: v30.cy
          });
          continue;
        }
      }
      const [v31] = Object.entries(obj2).map(([arg46, arg47]) => [arg46, Math.abs(arg47 - v30.cx)]).sort((arg48, arg49) => arg48[1] - arg49[1])[0];
      list9.push({
        k: v31,
        s: v30.s,
        cx: v30.cx,
        cy: v30.cy
      });
    }
    const fn30 = arg50 => {
      const list11 = [];
      arg50.sort((arg51, arg52) => arg51 - arg52).forEach(arg53 => {
        if (!list11.length || arg53 - list11[list11.length - 1] > 5) {
          list11.push(arg53);
        }
      });
      return list11;
    };
    let v23 = fn30(list8.filter(arg54 => arg54.k === "essM" || arg54.k === "mcqM").map(arg55 => arg55.cy));
    const fn31 = arg56 => v23.reduce((arg57, arg58, arg59) => Math.abs(arg58 - arg56) < Math.abs(v23[arg57] - arg56) ? arg59 : arg57, 0);
    const v24 = v23.map(arg60 => ({
      y: arg60,
      name: "",
      mcqN: 0,
      mcqM: 0,
      essM: 0
    }));
    for (const v34 of list8) {
      if (v34.k === "mcqN" || v34.k === "mcqM" || v34.k === "essM") {
        const v35 = v24[fn31(v34.cy)];
        if (Math.abs(v35.y - v34.cy) <= 6) {
          v35[v34.k] = v34.v;
        }
      }
    }
    const obj3 = {};
    list9.filter(arg61 => arg61.k === "topics").forEach(arg62 => {
      const v36 = fn31(arg62.cy);
      (obj3[v36] = obj3[v36] || []).push(arg62);
    });
    Object.entries(obj3).forEach(([arg63, arg64]) => {
      const obj4 = {};
      arg64.forEach(arg65 => {
        const v37 = Math.round(arg65.cy / 4);
        (obj4[v37] = obj4[v37] || []).push(arg65);
      });
      v24[arg63].name = Object.keys(obj4).sort((arg66, arg67) => arg66 - arg67).map(arg68 => obj4[arg68].sort((arg69, arg70) => arg70.cx - arg69.cx).map(arg71 => fn4(arg71.s)).join(" ")).join(" ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s+([،,])/g, "$1").replace(/[\s+]+$/, "").trim();
      v24[arg63].memorize = /حفظ|استظهار/.test(v24[arg63].name);
    });
    const v25 = list8.filter(arg72 => arg72.k === "total").sort((arg73, arg74) => arg73.cy - arg74.cy);
    const list10 = [];
    let num4 = 0;
    for (const v38 of v25) {
      const obj5 = {
        total: v38.v,
        topics: [],
        cy: v38.cy
      };
      let num5 = 0;
      while (num4 < v24.length && num5 < v38.v - 1e-9) {
        const v39 = v24[num4++];
        obj5.topics.push(v39);
        num5 += v39.mcqM + v39.essM;
      }
      list10.push(obj5);
    }
    if (num4 < v24.length && list10.length) {
      list10[list10.length - 1].topics.push(...v24.slice(num4));
    }
    for (let v40 = list10.length - 1; v40 >= 0; v40--) {
      if (!list10[v40].topics.length) {
        list10.splice(v40, 1);
      }
    }
    list10.forEach((arg75, arg76) => {
      const v41 = arg75.topics.map(arg77 => arg77.y);
      const v42 = Math.min(...v41) - 12;
      const v43 = Math.max(...v41) + 12;
      const fn32 = arg78 => arg78.cy >= v42 && arg78.cy <= v43;
      const v44 = list9.filter(arg79 => arg79.k === "domain" && fn32(arg79)).sort((arg80, arg81) => arg80.cy - arg81.cy || arg81.cx - arg80.cx).map(arg82 => fn4(arg82.s)).join(" ");
      const v45 = list.findIndex(arg83 => v44.includes(arg83));
      arg75.d = v45 >= 0 ? v45 : Math.min(arg76, 5);
      const v46 = list8.find(arg84 => arg84.k === "essN" && arg84.cy >= v42 && arg84.cy <= v43);
      arg75.essayCount = v46 ? v46.v : arg75.topics.filter(arg85 => arg85.essM > 0).length;
      arg75.forms = fn7(list9.filter(arg86 => arg86.k === "forms" && fn32(arg86)).sort((arg87, arg88) => arg87.cy - arg88.cy || arg88.cx - arg87.cx).map(arg89 => fn4(arg89.s)).join(" "));
      arg75.topics = arg75.topics.map(arg90 => ({
        name: arg90.name || "موضوع",
        mcqN: arg90.mcqN,
        mcqM: arg90.mcqM,
        essM: arg90.essM,
        memorize: !!arg90.memorize
      }));
      delete arg75.cy;
    });
    if (!list10.length) {
      return null;
    }
    const v26 = fn4(arg21 || "");
    const v27 = (v26.match(/الصف\s+(ال[ء-ي]+(?:\s+عشر)?)/) || [])[1] || "";
    let v28 = (v26.match(/اختبار\s*([^-–]+?)\s*[-–]/) || [])[1] || "";
    v28 = v28.replace(/^ات?\s*/, "").trim();
    const v29 = fn14();
    Object.assign(v29, {
      grade: v27.replace(/^ال/, "ال"),
      examName: v28,
      domains: list10
    });
    v29.total = list10.reduce((arg91, arg92) => arg91 + arg92.total, 0) + v29.oral;
    v29.name = [v27 ? "الصف " + v27 : "", v28].filter(Boolean).join(" – ") || "جدول مواصفات";
    return v29;
  }
  const list5 = ["الحادي عشر", "الثاني عشر", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"];
  const v3 = /^\s*(\d+(?:\.\d+)?|[-–—])\s*$/;
  function fn9(arg93) {
    const list12 = [];
    arg93.slice().sort((arg94, arg95) => arg94.cy - arg95.cy).forEach(arg96 => {
      const v47 = list12.find(arg97 => Math.abs(arg97.cy - arg96.cy) < 4);
      if (v47) {
        v47.items.push(arg96);
      } else {
        list12.push({
          cy: arg96.cy,
          items: [arg96]
        });
      }
    });
    return list12.map(arg98 => {
      const v48 = arg98.items.slice().sort((arg99, arg100) => arg100.cx - arg99.cx);
      for (let num6 = 0; num6 < v48.length;) {
        let v49 = num6;
        while (v49 < v48.length && /^\d$/.test(v48[v49].s.trim())) {
          v49++;
        }
        if (v49 - num6 > 1) {
          const v50 = v48.slice(num6, v49).reverse();
          const v51 = v50.map(arg101 => arg101.s.trim()).join("");
          v48.splice(num6, v49 - num6, {
            ...v50[0],
            s: v51,
            cx: (v48[num6].cx + v48[v49 - 1].cx) / 2,
            w: Math.abs(v48[num6].cx - v48[v49 - 1].cx) + 6
          });
          num6++;
        } else {
          num6 = Math.max(v49, num6 + 1);
        }
      }
      return fn16(v48);
    });
  }
  function fn10(arg102) {
    let num7 = 0;
    let str3 = "";
    for (const v52 of arg102) {
      if (v52 === "(") {
        if (num7 > 0) {
          str3 += ")";
          num7--;
        } else {
          str3 += "(";
          num7++;
        }
      } else if (v52 === ")") {
        str3 += ")";
        num7 = Math.max(0, num7 - 1);
      } else {
        str3 += v52;
      }
    }
    return str3;
  }
  const fn11 = arg103 => fn10(fn4(arg103)).replace(/\uF072/g, "ﷺ").replace(/[\uE000-\uF8FF]/g, "").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s+([،,:])/g, "$1").replace(/\s*-\s*/g, " - ").replace(/\s+/g, " ").trim();
  function fn12(arg104, arg105) {
    const v53 = arg104.filter(arg106 => arg106.s.trim() === "الرقم").sort((arg107, arg108) => arg107.cy - arg108.cy)[0];
    if (!v53) {
      return null;
    }
    const v54 = arg104.filter(arg109 => arg109.cy > v53.cy - 40 && arg109.cy < v53.cy + 32);
    const v55 = v54.find(arg110 => fn5(arg110.s).includes("كية"));
    if (!v55) {
      return null;
    }
    const v56 = v54.filter(arg111 => fn5(arg111.s).startsWith("عدد") && arg111.cx < v55.cx - 10).sort((arg112, arg113) => arg113.cx - arg112.cx);
    const v57 = v54.filter(arg114 => fn5(arg114.s) === "درجة" && Math.abs(arg114.cx - v55.cx) > 10 && arg114.cx < v55.cx).sort((arg115, arg116) => arg116.cx - arg115.cx);
    if (v56.length < 2 || v57.length < 2) {
      return null;
    }
    const obj6 = {
      total: v55.cx,
      mcqN: v56[0].cx,
      mcqM: v57[0].cx,
      essN: v56[1].cx,
      essM: v57[1].cx
    };
    const v58 = v54.find(arg117 => fn5(arg117.s) === "وضوعت");
    const v59 = v54.find(arg118 => ["سج", "ج"].includes(fn5(arg118.s)));
    const v60 = v58 ? v58.cx : (v53.cx + v55.cx) / 2;
    const v61 = v59 ? v59.cx : (v53.cx + v60) / 2;
    const v62 = Math.max(...v54.filter(arg119 => arg119.cx < v53.cx - 5 && arg119.cx > obj6.essM - 30).map(arg120 => arg120.cy)) + 6;
    const v63 = arg104.filter(arg121 => arg121.cy > v62 && fn5(arg121.s).includes("جوع")).sort((arg122, arg123) => arg122.cy - arg123.cy)[0];
    const v64 = arg104.filter(arg124 => arg124.cy > v62 && /[+=]/.test(arg124.s) && Math.abs(arg124.cx - v55.cx) < 40).sort((arg125, arg126) => arg125.cy - arg126.cy)[0];
    const v65 = Math.min(v63 ? v63.cy - 10 : Infinity, v64 ? v64.cy - 4 : Infinity);
    const v66 = arg104.filter(arg127 => arg127.cy > v62 && arg127.cy < v65).sort((arg128, arg129) => arg128.cy - arg129.cy || arg128.cx - arg129.cx);
    const list13 = [];
    for (const v76 of v66) {
      const v77 = list13[list13.length - 1];
      const fn35 = arg130 => Object.values(obj6).some(arg131 => Math.abs(arg131 - arg130) < 16);
      if (v77 && /^\d$/.test(v77.s.trim()) && /^\d$/.test(v76.s.trim()) && Math.abs(v77.cy - v76.cy) < 1.5 && Math.abs(v76.cx - v76.w / 2 - (v77.cx + v77.w / 2)) < 2.5 && fn35(v77.cx) && fn35(v76.cx)) {
        const v78 = v77.cx - v77.w / 2;
        const v79 = v76.cx + v76.w / 2;
        Object.assign(v77, {
          s: v77.s.trim() + v76.s.trim(),
          cx: (v78 + v79) / 2,
          w: v79 - v78
        });
      } else {
        list13.push({
          ...v76
        });
      }
    }
    const list14 = [];
    const list15 = [];
    for (const v80 of list13) {
      if (v3.test(v80.s)) {
        const [v81, v82] = Object.entries(obj6).map(([arg132, arg133]) => [arg132, Math.abs(arg133 - v80.cx)]).sort((arg134, arg135) => arg134[1] - arg135[1])[0];
        if (v82 <= 18) {
          list14.push({
            k: v81,
            v: /\d/.test(v80.s) ? parseFloat(v80.s) : 0,
            dash: !/\d/.test(v80.s),
            cy: v80.cy
          });
          continue;
        }
      }
      if (Math.abs(v80.cx - v53.cx) < 22 && /^\s*0?\d\s*$/.test(v80.s)) {
        list14.push({
          k: "no",
          v: parseInt(v80.s, 10),
          cy: v80.cy
        });
        continue;
      }
      list15.push(v80);
    }
    const v67 = list14.filter(arg136 => arg136.k === "no" && arg136.v >= 1 && arg136.v <= 6).sort((arg137, arg138) => arg137.cy - arg138.cy);
    if (!v67.length) {
      return null;
    }
    const list16 = [];
    list14.filter(arg139 => arg139.k === "mcqM" || arg139.k === "essM").map(arg140 => arg140.cy).sort((arg141, arg142) => arg141 - arg142).forEach(arg143 => {
      if (!list16.length || arg143 - list16[list16.length - 1] > 9) {
        list16.push(arg143);
      }
    });
    const fn33 = (arg144, arg145, arg146 = arg147 => arg147) => arg145.reduce((arg148, arg149) => Math.abs(arg146(arg149) - arg144) < Math.abs(arg146(arg148) - arg144) ? arg149 : arg148, arg145[0]);
    const v68 = v67.map(arg150 => ({
      d: arg150.v - 1,
      cy: arg150.cy,
      rows: []
    }));
    list16.forEach(arg151 => fn33(arg151, v68, arg152 => arg152.cy).rows.push({
      y: arg151,
      mcqN: null,
      mcqM: 0,
      essM: 0,
      lines: []
    }));
    v68.forEach((arg153, arg154) => {
      const v83 = arg153.rows.map(arg155 => arg155.y).concat(arg153.cy);
      arg153.y0 = Math.min(...v83);
      arg153.y1 = Math.max(...v83);
    });
    v68.forEach((arg156, arg157) => {
      const v84 = v68[arg157 - 1];
      const v85 = v68[arg157 + 1];
      arg156.top = v84 ? (v84.y1 + arg156.y0) / 2 : v62;
      arg156.bot = v85 ? (arg156.y1 + v85.y0) / 2 : v65;
    });
    const fn34 = arg158 => v68.find(arg159 => arg158 >= arg159.top && arg158 < arg159.bot) || fn33(arg158, v68, arg160 => arg160.cy);
    for (const v86 of list14) {
      if (v86.k === "no") {
        continue;
      }
      const v87 = fn34(v86.cy);
      if (v86.k === "total") {
        if (v87.total == null || Math.abs(v86.cy - v87.cy) < Math.abs(v87.totalY - v87.cy)) {
          v87.total = v86.v;
          v87.totalY = v86.cy;
        }
        continue;
      }
      if (v86.k === "essN") {
        v87.essN = (v87.essN || 0) + v86.v;
        continue;
      }
      if (v86.k === "mcqN") {
        (v87.mcqNs = v87.mcqNs || []).push(v86);
        continue;
      }
      if (!v87.rows.length) {
        continue;
      }
      const v88 = fn33(v86.cy, v87.rows, arg161 => arg161.y);
      v88[v86.k] = v86.v;
    }
    v68.forEach(arg162 => {
      const v89 = arg162.mcqNs || [];
      const v90 = v89.length === arg162.rows.length && v89.every(arg163 => Math.abs(fn33(arg163.cy, arg162.rows, arg164 => arg164.y).y - arg163.cy) <= 6);
      if (v90) {
        v89.forEach(arg165 => {
          fn33(arg165.cy, arg162.rows, arg166 => arg166.y).mcqN = arg165.v;
        });
      } else {
        const v91 = v89.reduce((arg167, arg168) => arg167 + arg168.v, 0);
        const v92 = arg162.rows.reduce((arg169, arg170) => arg169 + arg170.mcqM, 0);
        arg162.rows.forEach(arg171 => {
          arg171.mcqN = v92 ? Math.round(v91 * arg171.mcqM / v92) : 0;
        });
      }
    });
    const v69 = obj6.essM - 22;
    list15.forEach(arg172 => {
      const v93 = fn34(arg172.cy);
      if (arg172.cx < v69) {
        (v93.forms = v93.forms || []).push(arg172);
        return;
      }
      const v94 = Math.max((v61 + v60) / 2, v61 - 40);
      if (arg172.cx > v94 && arg172.cx < v53.cx - 15) {
        (v93.names = v93.names || []).push(arg172);
        return;
      }
      if (arg172.cx >= obj6.total + 8 && arg172.cx <= v94) {
        if (!v93.rows.length) {
          return;
        }
        fn33(arg172.cy, v93.rows, arg173 => arg173.y).lines.push(arg172);
      }
    });
    v68.forEach(arg174 => {
      const v95 = arg174.rows.filter(arg175 => arg175.lines.length);
      if (!v95.length || v95.length === arg174.rows.length) {
        return;
      }
      arg174.rows.filter(arg176 => !arg176.lines.length).forEach(arg177 => {
        const v96 = fn33(arg177.y, v95, arg178 => arg178.y);
        v96.mcqN = (v96.mcqN || 0) + (arg177.mcqN || 0);
        v96.mcqM += arg177.mcqM;
        v96.essM += arg177.essM;
      });
      arg174.rows = v95;
    });
    const v70 = v68.filter(arg179 => arg179.rows.length).map(arg180 => {
      const v97 = arg180.rows.map(arg181 => {
        const v101 = fn11(fn9(arg181.lines).join(" ")).replace(/^[:\s]+|[\s:+-]+$/g, "");
        return {
          name: v101 || "موضوع",
          mcqN: arg181.mcqN || 0,
          mcqM: arg181.mcqM || 0,
          essM: arg181.essM || 0,
          memorize: /حفظ|استظهار/.test(v101)
        };
      });
      const v98 = arg180.total || v97.reduce((arg182, arg183) => arg182 + arg183.mcqM + arg183.essM, 0);
      const v99 = fn11(fn9(arg180.names || []).join(" "));
      const v100 = list.findIndex(arg184 => v99.includes(arg184));
      return {
        d: v100 >= 0 ? v100 : arg180.d,
        no: arg180.d + 1,
        total: v98,
        essayCount: arg180.essN || v97.filter(arg185 => arg185.essM > 0).length,
        forms: fn7(fn9(arg180.forms || []).map(fn4).join(" ")),
        topics: v97,
        name: v99
      };
    });
    if (!v70.length) {
      return null;
    }
    let v71 = null;
    let v72 = null;
    if (v63) {
      const v102 = arg104.filter(arg186 => arg186.cy >= v65 - 2 && arg186.cy < v63.cy + 16 && Math.abs(arg186.cx - obj6.total) < 40).sort((arg187, arg188) => Math.abs(arg187.cy - arg188.cy) > 3 ? arg187.cy - arg188.cy : arg188.cx - arg187.cx).map(arg189 => arg189.s).join("");
      const v103 = (v102.match(/\d+/g) || []).map(Number);
      const v104 = v102.match(/(\d+)\s*\+\s*(\d+)/);
      if (v104) {
        const v105 = +v104[1];
        const v106 = +v104[2];
        v71 = v105 + v106;
        v72 = Math.min(v105, v106);
      } else if (v103.length) {
        v71 = v103[0];
      }
    }
    const v73 = fn4(arg105 || "");
    const v74 = fn14();
    v74.grade = (v73.match(new RegExp("للصف\\s*:?\\s*(" + list5.join("|") + ")")) || [])[1] || "";
    v74.examName = fn13(v73);
    v74.domains = v70;
    const v75 = v70.reduce((arg190, arg191) => arg190 + arg191.total, 0);
    if (v72 != null && v71 != null && Math.abs(v75 + v72 - v71) < 1e-9) {
      v74.oral = v72;
    } else if (v72 == null && v71 != null && Math.abs(v75 - v71) < 1e-9) {
      v74.oral = 0;
    }
    v74.sumTotal = v71;
    v74.total = v75 + v74.oral;
    v74.name = [v74.grade ? "الصف " + v74.grade : "", v74.examName.replace(/^اختبار\s*/, "").replace(/[.]$/, "")].filter(Boolean).join(" – ") || "جدول مواصفات";
    return v74;
  }
  function fn13(arg192, arg193) {
    const v107 = fn4(String(arg192 || "") + " " + String(arg193 || "")).replace(/\s+/g, " ");
    const v108 = fn() && fn().EXAM_NAMES ? fn().EXAM_NAMES() : [];
    if (!v108.length) {
      return "";
    }
    const v109 = /ملحق/.test(v107) ? "ملحق" : /الدور الثاني/.test(v107) ? "الدور" : /منتصف/.test(v107) ? "منتصف" : /نهاية|نهاي/.test(v107) ? "نهاية" : "";
    const v110 = /كامل|كامال|كلاما|الفصلين/.test(v107);
    const v111 = v107.replace(/النصف (الأول|الثاني)/g, "");
    const v112 = /الفصل(?: الدراسي)? الثاني|الفصل الثاني|ف\s*2/.test(v111) ? 2 : 1;
    const fn36 = arg194 => v108.find(arg195 => arg194.test(arg195)) || "";
    if (v109 === "منتصف") {
      return fn36(v112 === 2 ? /منتصف الفصل الثاني/ : /منتصف الفصل الدراسي الأول/);
    }
    if (v109 === "ملحق") {
      return fn36(v110 ? /ملحق.*كامل/ : /ملحق.*النصف الثاني/);
    }
    if (v109 === "الدور") {
      return fn36(/الفصلين/.test(v107) ? /الدور الثاني.*الفصلين/ : v110 ? /الدور الثاني.*كاملاً/ : /الدور الثاني.*النصف الثاني/);
    }
    if (v109 === "نهاية") {
      if (v112 === 2) {
        return fn36(v110 ? /نهاية الفصل الثاني.*كامل/ : /نهاية الفصل الثاني.*النصف الثاني/);
      }
      return fn36(v110 ? /نهاية الفصل الأول.*كامل/ : /نهاية الفصل الدراسي الأول/);
    }
    return "";
  }
  function fn14() {
    return {
      name: "",
      grade: "",
      examName: "",
      total: 50,
      oral: 6,
      mcqMark: 2,
      hadithMark: 1,
      compareMark: 2,
      twoBranches: true,
      levels: {
        r: 22,
        u: 18,
        h: 4
      },
      domains: []
    };
  }
  function fn15(arg196, arg197) {
    const v113 = fn4(arg196).replace(/\s+/g, " ");
    let v114 = null;
    let v115 = null;
    let v116 = null;
    const v117 = (v113.split(/العمق المعرفي/)[1] || "").split(/\s\d+\s*\.\s/)[0];
    if (v117) {
      const v119 = (v117.match(/\d+/g) || []).map(Number);
      if (v119.length >= 6) {
        v114 = v119[1];
        v115 = v119[3];
        v116 = v119[5];
      } else if (v119.length === 5 && /درج\s*ت\s*ا?\s*ن|درجتان/.test(v117)) {
        v114 = v119[1];
        v115 = v119[3];
        v116 = 2;
      }
    }
    if (v114 != null) {
      arg197.levels.r = v114;
    }
    if (v115 != null) {
      arg197.levels.u = v115;
    }
    if (v116 != null) {
      arg197.levels.h = v116;
    }
    if (/لكل سؤال موضوعي درج\s*ت\s*ا?\s*ن/.test(v113)) {
      arg197.mcqMark = 2;
    } else if (/لكل سؤال موضوعي درج\s*ة/.test(v113)) {
      arg197.mcqMark = 1;
    }
    if (/استظهار[^.]{0,60}درجة واحدة/.test(v113)) {
      arg197.hadithMark = 1;
    }
    if (/المقارنة(?: والتعداد)? بدرجتين/.test(v113)) {
      arg197.compareMark = 2;
    }
    arg197.twoBranches = /درجتين هو سؤال يتضمن (?:فرعين|سؤالين)/.test(v113) || arg197.twoBranches;
    const v118 = v113.match(/الش\s?ف?\s?وي\s*(\d+)\s*درج/) || v113.match(/الش\s?ف?\s?وي\s*(ست)\s*درج/);
    if (v118) {
      arg197.oral = v118[1] === "ست" ? 6 : +v118[1];
    }
    return arg197;
  }
  function fn16(arg198) {
    const list17 = [];
    arg198.slice().sort((arg199, arg200) => arg199.cy - arg200.cy).forEach(arg201 => {
      const v120 = list17.find(arg202 => Math.abs(arg202.cy - arg201.cy) < 4);
      if (v120) {
        v120.items.push(arg201);
      } else {
        list17.push({
          cy: arg201.cy,
          items: [arg201]
        });
      }
    });
    return list17.map(arg203 => {
      const v121 = arg203.items.sort((arg204, arg205) => arg205.cx - arg204.cx);
      let str4 = "";
      let v122 = null;
      for (const v123 of v121) {
        const v124 = v123.cx + (v123.w || 0) / 2;
        str4 += (v122 != null && v122 - v124 > 1.2 ? " " : "") + v123.s;
        v122 = v123.cx - (v123.w || 0) / 2;
      }
      return str4;
    }).join(" ");
  }
  let v4 = null;
  function fn17() {
    if (arg.pdfjsLib) {
      return Promise.resolve(arg.pdfjsLib);
    }
    if (!v4) {
      v4 = new Promise((arg206, arg207) => {
        const scriptEl = document.createElement("script");
        scriptEl.src = "static/pdfjs/pdf.min.js";
        scriptEl.onload = () => {
          arg.pdfjsLib.GlobalWorkerOptions.workerSrc = "static/pdfjs/pdf.worker.min.js";
          arg206(arg.pdfjsLib);
        };
        scriptEl.onerror = () => arg207(Error("تعذر تحميل قارئ PDF"));
        document.head.append(scriptEl);
      });
    }
    return v4;
  }
  async function fn18(arg208) {
    const result = await fn17();
    const result2 = await result.getDocument({
      data: new Uint8Array(arg208),
      isEvalSupported: false
    }).promise;
    const list18 = [];
    for (let num8 = 1; num8 <= result2.numPages; num8++) {
      const result3 = await result2.getPage(num8);
      const v125 = result3.getViewport({
        scale: 1
      });
      const result4 = await result3.getTextContent();
      list18.push(result4.items.filter(arg209 => arg209.str && arg209.str.trim()).map(arg210 => ({
        s: arg210.str,
        cx: arg210.transform[4] + arg210.width / 2,
        cy: v125.height - arg210.transform[5],
        w: arg210.width,
        h: arg210.height
      })));
    }
    return fn19(list18);
  }
  function fn19(arg211) {
    const list19 = [];
    let str5 = "";
    for (const v126 of arg211) {
      const v127 = v126.slice().sort((arg212, arg213) => arg212.cy - arg213.cy || arg213.cx - arg212.cx).map(arg214 => arg214.s).join(" ");
      if (/شروط\s*تصميم/.test(fn4(v127))) {
        str5 += " " + v127;
        continue;
      }
      const v128 = v126.filter(arg215 => arg215.s.trim() === "الرقم").sort((arg216, arg217) => arg216.cy - arg217.cy)[0];
      const v129 = v126.find(arg218 => fn5(arg218.s) === "وضوعت");
      const v130 = v128 ? v128.cy - 28 : v129 ? v129.cy - 25 : 0;
      const v131 = fn16(v126.filter(arg219 => arg219.cy < v130));
      const v132 = fn12(v126, v131) || fn8(v126, v131);
      if (v132) {
        list19.push(v132);
      }
    }
    list19.forEach(arg220 => {
      const v133 = arg220.oral;
      fn15(str5, arg220);
      if (arg220.sumTotal != null && v133 === 0) {
        arg220.oral = 0;
      }
      arg220.total = arg220.domains.reduce((arg221, arg222) => arg221 + arg222.total, 0) + arg220.oral;
    });
    return list19;
  }
  const str2 = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  async function fn20(arg223) {
    const result5 = await arg.JSZip.loadAsync(arg223);
    const result6 = await result5.file("word/document.xml").async("string");
    const v134 = new DOMParser().parseFromString(result6, "application/xml");
    const v135 = v134.getElementsByTagNameNS(str2, "body")[0];
    const fn37 = (arg224, arg225) => [...arg224.childNodes].filter(arg226 => arg226.nodeType === 1 && arg226.localName === arg225);
    const list20 = [];
    let str6 = "";
    let str7 = "";
    for (const v136 of fn37(v135, "p").concat([])) {
      v136;
    }
    for (const v137 of [...v135.childNodes].filter(arg227 => arg227.nodeType === 1)) {
      if (v137.localName === "p") {
        str6 = (str6 + " " + v137.textContent).slice(-300);
        continue;
      }
      if (v137.localName !== "tbl") {
        continue;
      }
      const v138 = v137.textContent;
      if (/شروط\s*تصميم/.test(v138)) {
        str7 += " " + v138;
        continue;
      }
      const v139 = fn37(v137, "tr");
      const list21 = [];
      const obj7 = {};
      v139.forEach((arg228, arg229) => {
        let num9 = 0;
        for (const v141 of fn37(arg228, "tc")) {
          const v142 = fn37(v141, "tcPr")[0];
          const v143 = v142 && v142.getElementsByTagNameNS(str2, "gridSpan")[0] ? +v142.getElementsByTagNameNS(str2, "gridSpan")[0].getAttributeNS(str2, "val") || 1 : 1;
          const v144 = v142 && v142.getElementsByTagNameNS(str2, "vMerge")[0];
          const v145 = v144 && (v144.getAttributeNS(str2, "val") || "") !== "restart";
          const v146 = -(num9 + v143 / 2) * 60;
          if (v145 && obj7[num9]) {
            obj7[num9].r1 = arg229;
          } else {
            const v147 = fn37(v141, "p").map(arg230 => arg230.textContent.trim()).filter(Boolean);
            const obj8 = {
              cells: v147,
              cx: v146,
              r0: arg229,
              r1: arg229
            };
            obj7[num9] = obj8;
            list21.push(obj8);
          }
          num9 += v143;
        }
      });
      const list22 = [];
      list21.forEach(arg231 => {
        const v148 = (arg231.r0 + arg231.r1) / 2 * 30 + 100;
        arg231.cells.forEach((arg232, arg233) => {
          if (/^\s*\d+(\.\d+)?\s*$/.test(arg232) || arg231.cells.length === 1) {
            list22.push({
              s: arg232,
              cx: arg231.cx,
              cy: v148 + arg233 * 0.01
            });
          } else {
            list22.push({
              s: arg232,
              cx: arg231.cx,
              cy: v148 - 4 + arg233 * 2
            });
          }
        });
      });
      const list23 = [];
      for (const v149 of list22) {
        const v150 = fn5(v149.s);
        if (v150 === "عددسئة" || /^عدد\s*الأسئلة$/.test(v149.s.trim())) {
          list23.push({
            ...v149,
            s: "عدد"
          });
          continue;
        }
        if (/^الدرجة\s*الكلية$/.test(v149.s.trim())) {
          list23.push({
            ...v149,
            s: "الدرجة"
          }, {
            ...v149,
            s: "الكلية",
            cy: v149.cy + 1
          });
          continue;
        }
        list23.push(v149);
      }
      const v140 = fn8(list23, str6);
      if (v140) {
        list20.push(v140);
      }
      str6 = "";
    }
    list20.forEach(arg234 => fn15(str7, arg234));
    return list20;
  }
  async function fn21(arg235, arg236) {
    const uint8Array = new Uint8Array(arg236.slice(0, 5));
    if (uint8Array[0] === 37 && uint8Array[1] === 80) {
      return fn18(arg236);
    }
    if (uint8Array[0] === 80 && uint8Array[1] === 75) {
      return fn20(arg236);
    }
    throw Error("صيغة غير معروفة: اختر ملف PDF أو Word.");
  }
  const fn22 = arg237 => {
    const v151 = parseFloat(String(arg237 == null ? "" : arg237).replace(/[٠-٩]/g, arg238 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg238)));
    if (Number.isFinite(v151)) {
      return v151;
    } else {
      return 0;
    }
  };
  function fn23(arg239, arg240) {
    const list24 = [[], [], [], [], [], []];
    const list25 = [[], [], [], [], [], []];
    let v152 = null;
    for (const v153 of arg239.domains) {
      if (v153.d === 1) {
        for (const v154 of v153.topics) {
          if (v154.memorize && fn22(v154.essM) >= (arg239.hadithMark || 1) && (!v152 || fn22(v154.essM) > fn22(v152.essM))) {
            v152 = v154;
          }
        }
      }
    }
    for (const v155 of arg239.domains) {
      const v156 = v155.d;
      for (const v159 of v155.topics) {
        const v160 = fn22(v159.mcqN);
        const v161 = v160 ? fn22(v159.mcqM) / v160 : arg239.mcqMark;
        for (let num10 = 0; num10 < v160; num10++) {
          list24[v156].push(arg240.mcq({
            topic: v159.name,
            marks: v161,
            slot: true
          }));
        }
      }
      let v157 = v155.topics.filter(arg241 => fn22(arg241.essM) > 0).map(arg242 => ({
        parts: [{
          t: arg242,
          m: fn22(arg242.essM)
        }]
      }));
      const v158 = Math.max(1, fn22(v155.essayCount) || v157.length);
      const fn38 = arg243 => arg243.parts.reduce((arg244, arg245) => arg244 + arg245.m, 0);
      while (v157.length && v157.length < v158) {
        let num11 = 0;
        v157.forEach((arg246, arg247) => {
          if (fn38(arg246) > fn38(v157[num11])) {
            num11 = arg247;
          }
        });
        const v162 = v157[num11];
        const v163 = fn38(v162);
        if (v163 < 2 || v162.parts.length > 1) {
          break;
        }
        const v164 = Math.floor(v163 / 2);
        const v165 = v163 - v164;
        v157.splice(num11, 1, {
          parts: [{
            t: v162.parts[0].t,
            m: v164
          }]
        }, {
          parts: [{
            t: v162.parts[0].t,
            m: v165
          }]
        });
      }
      while (v157.length > v158) {
        let num12 = 0;
        let v166 = Infinity;
        for (let num13 = 0; num13 < v157.length - 1; num13++) {
          const v167 = fn38(v157[num13]) + fn38(v157[num13 + 1]);
          if (v167 < v166) {
            v166 = v167;
            num12 = num13;
          }
        }
        v157.splice(num12, 2, {
          parts: [...v157[num12].parts, ...v157[num12 + 1].parts]
        });
      }
      let flag2 = false;
      for (const v168 of v157) {
        const list26 = [];
        for (const {
          t: v169,
          m: v170
        } of v168.parts) {
          let v171 = v170;
          if (v169 === v152 && !flag2) {
            flag2 = true;
            list26.push(arg240.branch({
              type: "hadith",
              marks: arg239.hadithMark || 1,
              topic: v169.name
            }));
            v171 -= arg239.hadithMark || 1;
          }
          while (v171 > 1e-9) {
            const v172 = v171 >= 1 ? 1 : v171;
            list26.push(arg240.branch({
              type: "free",
              marks: v172,
              lines: 2,
              topic: v169.name
            }));
            v171 -= v172;
          }
        }
        list25[v156].push(arg240.essay({
          topic: v168.parts[0].t.name,
          branches: list26,
          slot: true
        }));
      }
    }
    return {
      mcq: list24,
      essay: list25
    };
  }
  function fn24(arg248, arg249) {
    const list27 = [];
    const list28 = [];
    const v173 = fn().DOMAINS;
    let num14 = 1;
    const v174 = arg248.mcq.reduce((arg250, arg251) => arg250 + arg251.length, 0);
    for (const v177 of arg249.domains) {
      const v178 = v177.d;
      const v179 = arg248.mcq[v178] || [];
      const v180 = arg248.essay[v178] || [];
      const obj11 = {
        mcqN: v179.length,
        mcqM: v179.reduce((arg252, arg253) => arg252 + fn22(arg253.marks), 0),
        essN: v180.length,
        essM: v180.reduce((arg254, arg255) => arg254 + arg255.branches.reduce((arg256, arg257) => arg256 + fn22(arg257.marks), 0), 0)
      };
      const obj12 = {
        mcqN: v177.topics.reduce((arg258, arg259) => arg258 + fn22(arg259.mcqN), 0),
        mcqM: v177.topics.reduce((arg260, arg261) => arg260 + fn22(arg261.mcqM), 0),
        essN: fn22(v177.essayCount),
        essM: v177.topics.reduce((arg262, arg263) => arg262 + fn22(arg263.essM), 0)
      };
      const v181 = v177.topics.map(arg264 => {
        const v183 = v179.filter(arg265 => arg265.topic === arg264.name);
        const v184 = v180.reduce((arg266, arg267) => arg266 + arg267.branches.reduce((arg268, arg269) => arg268 + ((arg269.topic || arg267.topic) === arg264.name ? fn22(arg269.marks) : 0), 0), 0);
        return {
          name: arg264.name,
          want: {
            mcqN: fn22(arg264.mcqN),
            essM: fn22(arg264.essM)
          },
          got: {
            mcqN: v183.length,
            essM: v184
          }
        };
      });
      const v182 = v179.filter(arg270 => !arg270.topic).length + v180.filter(arg271 => !arg271.topic).length;
      list27.push({
        d: v178,
        name: v173[v178],
        want: obj12,
        got: obj11,
        topics: v181,
        untagged: v182,
        total: v177.total
      });
      if (fn22(v177.total) > 0 && !v179.length && !v180.length) {
        list28.push("مجال «" + v173[v178] + "» له " + fn22(v177.total) + " درجات في الجدول، ولا أسئلة فيه في الاختبار.");
      }
    }
    const obj9 = {
      r: 0,
      u: 0,
      h: 0,
      none: 0
    };
    arg248.mcq.forEach(arg272 => arg272.forEach(arg273 => {
      obj9[arg273.level || "none"] += fn22(arg273.marks);
    }));
    arg248.essay.forEach(arg274 => arg274.forEach(arg275 => arg275.branches.forEach(arg276 => {
      obj9[arg276.level || "none"] += fn22(arg276.marks);
    })));
    const v175 = fn().totals(arg248);
    arg248.mcq.forEach(arg277 => arg277.forEach(arg278 => {
      const v185 = num14++;
      if (arg249.mcqMark && fn22(arg278.marks) !== arg249.mcqMark) {
        list28.push("السؤال " + v185 + ": درجة السؤال الموضوعي " + arg249.mcqMark + " في الجدول، وهو " + fn22(arg278.marks) + ".");
      }
    }));
    let flag3 = false;
    arg248.essay.forEach(arg279 => arg279.forEach(arg280 => {
      const v186 = num14++;
      const v187 = arg280.branches.reduce((arg281, arg282) => arg281 + fn22(arg282.marks), 0);
      if (arg249.twoBranches && v187 === 2 && arg280.branches.length !== 2 && !arg280.branches.some(arg283 => arg283.type === "compare")) {
        list28.push("السؤال " + v186 + ": المقالي ذو الدرجتين يكون بفرعين (أ، ب).");
      }
      arg280.branches.forEach(arg284 => {
        if (arg284.type === "hadith") {
          flag3 = true;
          if (arg249.hadithMark && fn22(arg284.marks) !== arg249.hadithMark) {
            list28.push("السؤال " + v186 + ": سؤال استظهار الحديث بدرجة " + arg249.hadithMark + " في الجدول.");
          }
        }
        if (arg284.type === "compare" && arg249.compareMark && fn22(arg284.marks) !== arg249.compareMark) {
          list28.push("السؤال " + v186 + ": سؤال المقارنة بدرجتين.");
        }
      });
    }));
    if (arg249.hadithMark && !flag3) {
      list28.push("لا يوجد سؤال لاستظهار جزء من الحديث الشريف («أكمل كتابة الحديث»).");
    }
    if (arg249.oral && (!arg248.oral || !arg248.oral.on || fn22(arg248.oral.marks) !== arg249.oral)) {
      list28.push("الشفوي " + arg249.oral + " درجات في الجدول.");
    }
    if (arg249.total && Math.abs(v175.total - arg249.total) > 1e-9) {
      list28.push("المجموع " + v175.total + "، والجدول " + arg249.total + ".");
    }
    const obj10 = {};
    arg248.essay.forEach(arg285 => arg285.forEach(arg286 => arg286.branches.forEach(arg287 => {
      const v188 = (String(arg287.text).replace(/\*/g, "").trim().match(/^(?:\([^)]*\)\s*)?([ء-يّ]+)/) || [])[1];
      if (v188 && arg287.type === "free") {
        obj10[v188] = (obj10[v188] || 0) + 1;
      }
    })));
    const v176 = Object.values(obj10).reduce((arg288, arg289) => arg288 + arg289, 0);
    Object.entries(obj10).forEach(([arg290, arg291]) => {
      if (v176 >= 6 && arg291 / v176 > 0.4) {
        list28.push("صيغة «" + arg290 + "» في " + arg291 + " من " + v176 + " فروع: نوّع صيغ الأسئلة.");
      }
    });
    v174;
    return {
      rows: list27,
      levels: obj9,
      notes: list28
    };
  }
  arg.ExamSpec = {
    fixForms: fn7,
    parseFile: fn21,
    parsePdf: fn18,
    parsePages: fn19,
    parseDocx: fn20,
    parseTable: fn8,
    parseConditions: fn15,
    fixText: fn4,
    blankSpec: fn14,
    buildSkeleton: fn23,
    compare: fn24,
    LEVELS: list2
  };
})(typeof window !== "undefined" ? window : globalThis);