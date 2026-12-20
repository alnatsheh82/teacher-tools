/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const fn = arg => document.getElementById(arg);
  const SheetEngine2 = window.SheetEngine;
  const fn2 = () => window.AwraqTools;
  const fn3 = arg2 => window.TTLocal && window.TTLocal.loadShared ? window.TTLocal.loadShared(arg2) : new Promise(arg3 => {
    const scriptEl = document.createElement("script");
    scriptEl.src = "../../ملفات مشتركة/" + arg2;
    scriptEl.onload = () => arg3(true);
    scriptEl.onerror = () => arg3(false);
    document.head.append(scriptEl);
  });
  function fn4(arg4, arg5 = {}, ...arg6) {
    const v7 = document.createElement(arg4);
    for (const [v8, v9] of Object.entries(arg5)) {
      if (v9 == null) {
        continue;
      }
      if (v8 === "text") {
        v7.textContent = v9;
      } else if (v8 === "class") {
        v7.className = v9;
      } else if (v8.startsWith("on")) {
        v7.addEventListener(v8.slice(2), v9);
      } else {
        v7.setAttribute(v8, v9);
      }
    }
    v7.append(...arg6.filter(arg7 => arg7 != null));
    return v7;
  }
  const fn5 = arg8 => String(arg8 == null ? "" : arg8).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const regExp = new RegExp("([" + SheetEngine2.HON + "])", "g");
  function fn6(arg9) {
    return String(arg9 || "").split(SheetEngine2.QURAN_SPLIT).map(arg10 => {
      if (!arg10) {
        return "";
      }
      if (SheetEngine2.isQuran(arg10)) {
        return "<span class=\"xp-sk\">﴿</span><span class=\"xp-qr\">" + fn5(arg10.slice(1, -1)) + "</span><span class=\"xp-sk\">﴾</span>";
      }
      return fn5(arg10).replace(regExp, "<span class=\"xp-hon\">$1</span>");
    }).join("");
  }
  function fn7() {
    const ExamFonts2 = window.ExamFonts;
    if (!ExamFonts2 || document.getElementById("xp-fonts")) {
      return;
    }
    const fn25 = arg11 => URL.createObjectURL(new Blob([Uint8Array.from(atob(arg11), arg12 => arg12.charCodeAt(0))], {
      type: "font/ttf"
    }));
    const v10 = fn4("style", {
      id: "xp-fonts"
    });
    v10.textContent = "@font-face{font-family:\"XP Quran\";src:local(\"kfgqpc_hafs_uthmanic_script\"),url(" + fn25(ExamFonts2.quran.b64) + ")}" + ("@font-face{font-family:\"XP Sym\";src:url(" + fn25(ExamFonts2.sym.b64) + ")}@font-face{font-family:\"XP Brk\";src:local(\"KFGQPC Uthman Taha Naskh\"),url(" + fn25(ExamFonts2.brk.b64) + ")}");
    document.head.append(v10);
  }
  const fn8 = arg13 => String(arg13).replace(/\d/g, arg14 => "٠١٢٣٤٥٦٧٨٩"[arg14]);
  let v = null;
  let v2 = null;
  function fn9() {
    if (window.QuranData) {
      return Promise.resolve(true);
    }
    if (!v2) {
      v2 = fn3("quran-data.js").then(arg15 => {
        if (!arg15 || !window.QuranData) {
          v2 = null;
          return false;
        }
        fn10();
        return true;
      });
    }
    return v2;
  }
  function fn10() {
    const QuranData2 = window.QuranData;
    fn("vSura").replaceChildren(...QuranData2.names.map((arg16, arg17) => fn4("option", {
      value: arg17,
      text: arg17 + 1 + ". " + arg16 + " (" + QuranData2.suras[arg17].length + ")"
    })));
    const fn26 = () => {
      const v11 = QuranData2.suras[+fn("vSura").value].length;
      for (const v12 of ["vFrom", "vTo"]) {
        fn(v12).max = v11;
        fn(v12).value = Math.min(v11, Math.max(1, +fn(v12).value || 1));
      }
      if (+fn("vTo").value < +fn("vFrom").value) {
        fn("vTo").value = fn("vFrom").value;
      }
      if (+fn("vTo").value - +fn("vFrom").value > 14) {
        fn("vTo").value = +fn("vFrom").value + 14;
      }
      fn12();
    };
    fn("vSura").onchange = () => {
      fn("vFrom").value = 1;
      fn("vTo").value = 1;
      fn26();
    };
    fn("vFrom").oninput = () => {
      if (+fn("vTo").value < +fn("vFrom").value) {
        fn("vTo").value = fn("vFrom").value;
      }
      fn26();
    };
    fn("vTo").oninput = fn26;
    fn("vRef").onchange = fn12;
    fn("vPre").onchange = fn12;
    fn("vSearch").oninput = fn14;
  }
  const v3 = /(قال|يقول)\s+(الله\s+)?(تعالى|سبحانه|عز وجل)\s*:?\s*$/;
  function fn11(arg18) {
    const QuranData3 = window.QuranData;
    const v13 = +fn("vSura").value;
    const v14 = +fn("vFrom").value;
    const v15 = +fn("vTo").value;
    const v16 = QuranData3.suras[v13].slice(v14 - 1, v15).map((arg19, arg20) => arg19 + "\xA0" + fn8(v14 + arg20)).join(" ");
    return (fn("vPre").checked && !arg18 ? "قال الله تعالى: " : "") + "﴿" + v16 + "﴾" + (fn("vRef").checked ? " [" + QuranData3.names[v13] + ": " + v14 + (v15 > v14 ? "-" + v15 : "") + "]" : "");
  }
  function fn12() {
    if (window.QuranData) {
      fn("vPreview").innerHTML = fn6(fn11());
    }
  }
  function fn13(arg21) {
    return String(arg21).replace(/[ٱآأإ]/g, "ا").replace(/ى/g, "ي").replace(/[ؐ-ًؚ-ٰٟۖ-ۭـࣰ-ࣲ ]/g, "").replace(/\s+/g, " ");
  }
  function fn14() {
    const QuranData4 = window.QuranData;
    const v17 = fn13(fn("vSearch").value).trim();
    const vResultsEl = fn("vResults");
    if (!QuranData4 || v17.length < 3) {
      vResultsEl.replaceChildren();
      return;
    }
    if (!v) {
      v = QuranData4.suras.map(arg22 => arg22.map(fn13));
    }
    const list2 = [];
    outerLoop: for (let num = 0; num < v.length; num++) {
      for (let num2 = 0; num2 < v[num].length; num2++) {
        if (v[num][num2].includes(v17)) {
          list2.push([num, num2]);
          if (list2.length >= 40) {
            break outerLoop;
          }
        }
      }
    }
    vResultsEl.replaceChildren(...(list2.length ? list2.map(([arg23, arg24]) => fn4("button", {
      type: "button",
      class: "v-res",
      onclick: () => {
        fn("vSura").value = arg23;
        fn("vFrom").value = arg24 + 1;
        fn("vTo").value = arg24 + 1;
        fn("vFrom").max = fn("vTo").max = QuranData4.suras[arg23].length;
        fn12();
      }
    }, fn4("b", {
      text: QuranData4.names[arg23] + " " + (arg24 + 1) + ": "
    }), fn4("span", {
      class: "xp-qr",
      text: QuranData4.suras[arg23][arg24]
    }))) : [fn4("p", {
      class: "note",
      text: "لا نتائج."
    })]));
  }
  async function fn15() {
    fn("vSearch").value = "";
    fn("vResults").replaceChildren();
    fn("vPreview").textContent = "جارٍ تحميل المصحف…";
    fn("verseDialog").showModal();
    if (!(await fn9())) {
      fn("vPreview").textContent = "تعذر تحميل المصحف: مجلد «ملفات مشتركة» غير موجود بجانب الأداة. أعد تثبيت أدوات المعلمين.";
      return;
    }
    fn12();
  }
  const list = [["bukhari", "صحيح البخاري"], ["muslim", "صحيح مسلم"], ["abudawud", "سنن أبي داود"], ["tirmidhi", "سنن الترمذي"], ["nasai", "سنن النسائي"], ["ibnmajah", "سنن ابن ماجه"]];
  const obj = {};
  let v4 = null;
  let v5 = null;
  const fn16 = arg25 => fn13(arg25).replace(/ة/g, "ه").replace(/[.,،؛:؟!"«»()]/g, " ").replace(/\s+/g, " ");
  async function fn17(arg26) {
    if (window.HadithData && window.HadithData[arg26]) {
      return;
    }
    const result = await fn3("hadith/" + arg26 + ".js");
    if (!result || !window.HadithData || !window.HadithData[arg26]) {
      throw Error("تعذر تحميل كتب الحديث: مجلد «ملفات مشتركة» غير موجود بجانب الأداة. أعد تثبيت أدوات المعلمين.");
    }
  }
  function fn18() {
    if (!v4) {
      v4 = (async () => {
        for (const [v18, v19] of list) {
          fn("hStatus").textContent = "جارٍ تحميل " + v19 + "…";
          await fn17(v18);
          obj[v18] = window.HadithData[v18].h.map(arg27 => fn16(arg27[1]));
          if (fn("hSearch").value.trim()) {
            fn21();
          }
        }
        fn("hStatus").textContent = "";
      })().catch(arg28 => {
        fn("hStatus").textContent = arg28.message;
        v4 = null;
      });
    }
    return v4;
  }
  const str = "[\\u064B-\\u065F\\u0670\\u0640]*";
  function fn19(arg29) {
    return arg29.split("").map(arg30 => arg30 === " " ? str + "\\s+" : (arg30 === "ى" || arg30 === "ي" ? "[ىي]" : arg30 === "ا" ? "[اأإآٱ]" : arg30.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) + str).join("");
  }
  const v6 = [["رضي الله عنهما", "﵄"], ["رضي الله عنهم", "﵃"], ["رضي الله عنها", "﵂"], ["رضي الله عنه", "﵁"], ["صلى الله عليه وسلم", "ﷺ"], ["عليهما السلام", "﵉"], ["عليهم السلام", "﵈"], ["عليه السلام", "﵇"]].map(([arg31, arg32]) => [new RegExp("\\s*\\(?\\s*" + fn19(arg31) + "(?![\\u0621-\\u064A])\\s*\\)?", "g"), " " + arg32 + " "]);
  function fn20(arg33, arg34) {
    let v20 = String(arg33).replace(/\s+/g, " ").trim();
    if (arg34) {
      const regExp2 = new RegExp("(?<![\\u0621-\\u064A])" + fn19("عن") + "\\s", "g");
      const v21 = new RegExp(fn19("رضي الله عن")).exec(v20);
      let v22 = v21 ? v21.index : -1;
      if (v22 < 0) {
        const v23 = new RegExp("(" + fn19("رسول الله") + "|" + fn19("النبي") + ")").exec(v20);
        v22 = v23 ? v23.index : -1;
      }
      if (v22 > 0) {
        let v24 = -1;
        let v25;
        while ((v25 = regExp2.exec(v20)) && v25.index < v22) {
          const v26 = v20.slice(v25.index + v25[0].length, v25.index + v25[0].length + 20);
          if (!new RegExp("^(" + fn19("النبي") + "|" + fn19("رسول") + ")").test(v26)) {
            v24 = v25.index;
          }
        }
        if (v24 > 0) {
          v20 = v20.slice(v24);
        } else {
          const regExp3 = new RegExp("(?<![\\u0621-\\u064A])(" + fn19("سمعت") + "|" + fn19("سمع") + "|" + fn19("حدثني") + "|" + fn19("أخبرني") + ")\\s", "g");
          let v27 = -1;
          while ((v25 = regExp3.exec(v20)) && v25.index < v22) {
            v27 = v25.index + v25[0].length;
          }
          if (v27 > 0) {
            const v28 = v20.slice(v27);
            v20 = "عَنْ " + v28.slice(0, 60).replace(/^أَبَا(?=\s)/, "أَبِي").replace(/ بْنَ /g, " بْنِ ") + v28.slice(60);
          }
        }
      }
    }
    for (const [v29, v30] of v6) {
      v20 = v20.replace(v29, v30);
    }
    v20 = v20.replace(new RegExp("(" + fn19("قال") + ")\\s+(" + fn19("قال") + ")\\s"), "$1: $2 ");
    return v20.replace(/\s+/g, " ").trim();
  }
  function fn21() {
    const v31 = fn16(fn("hSearch").value).trim();
    const v32 = fn("hBook").value;
    const hResultsEl = fn("hResults");
    if (v31.length < 3) {
      hResultsEl.replaceChildren();
      return;
    }
    const v33 = v31.split(" ").filter(Boolean);
    const list3 = [];
    outerLoop2: for (const [v34, v35] of list) {
      if (v32 && v32 !== v34) {
        continue;
      }
      const v36 = obj[v34];
      if (!v36) {
        continue;
      }
      const v37 = window.HadithData[v34].h;
      for (let num3 = 0; num3 < v36.length; num3++) {
        if (v36[num3].includes(v31) || v33.length > 1 && v33.every(arg35 => v36[num3].includes(arg35))) {
          list3.push([v34, v35, v37[num3]]);
          if (list3.length >= 40) {
            break outerLoop2;
          }
        }
      }
    }
    hResultsEl.replaceChildren(...(list3.length ? list3.map(([arg36, arg37, arg38]) => {
      const v38 = fn20(arg38[1], fn("hIsnad").checked);
      const v39 = fn4("button", {
        type: "button",
        class: "h-res",
        onclick: arg39 => {
          hResultsEl.querySelectorAll(".h-res").forEach(arg40 => arg40.classList.remove("on"));
          arg39.currentTarget.classList.add("on");
          v5 = arg38[1];
          fn("hText").value = fn20(arg38[1], fn("hIsnad").checked);
        }
      }, fn4("b", {
        text: arg37 + " (" + arg38[0] + "): "
      }), fn4("span", {
        text: v38.length > 260 ? v38.slice(0, 260) + "…" : v38
      }));
      return v39;
    }) : [fn4("p", {
      class: "note",
      text: v4 && Object.keys(obj).length < list.length ? "جارٍ تحميل الكتب…" : "لا نتائج. جرب كلمات أقل، أو كلمة مميزة من الحديث."
    })]));
  }
  function fn22() {
    v5 = null;
    fn("hText").value = "";
    fn("hResults").replaceChildren();
    fn("hadithDialog").showModal();
    fn("hSearch").focus();
    fn18();
  }
  function fn23(arg41, arg42) {
    const v40 = fn2().target();
    const v41 = v40 && v40._sel;
    arg41.close();
    if (v40 && v41) {
      v40.focus();
      v40.setSelectionRange(v41[0], v41[1]);
    }
    const v42 = v40 ? v41 ? v41[0] : v40.selectionStart || 0 : 0;
    if (typeof arg42 === "function") {
      arg42 = arg42(v40 ? v40.value.slice(0, v42) : "");
    }
    const v43 = v40 ? v40.value[v41 ? v41[1] : v40.selectionEnd ?? v42] : "";
    fn2().insert((v40 && v42 > 0 && !/\s/.test(v40.value[v42 - 1]) ? " " : "") + arg42 + (v43 && !/\s/.test(v43) ? " " : ""));
  }
  function fn24() {
    fn7();
    fn("hBook").append(...list.map(([arg43, arg44]) => fn4("option", {
      value: arg43,
      text: arg44
    })));
    let v44 = null;
    fn("hSearch").oninput = () => {
      clearTimeout(v44);
      v44 = setTimeout(fn21, 250);
    };
    fn("hBook").onchange = fn21;
    fn("hIsnad").onchange = () => {
      if (v5) {
        fn("hText").value = fn20(v5, fn("hIsnad").checked);
      }
      fn21();
    };
    fn("hInsert").onclick = () => {
      const v45 = fn("hText").value.trim();
      if (!v45) {
        fn("hStatus").textContent = "اختر حديثًا من النتائج أولًا، أو اكتبه في الخانة.";
        return;
      }
      fn23(fn("hadithDialog"), v45);
    };
    fn("hClose").onclick = () => fn("hadithDialog").close();
    fn("vInsert").onclick = () => {
      if (!window.QuranData) {
        return;
      }
      fn23(fn("verseDialog"), arg45 => fn11(v3.test(arg45)));
    };
    fn("vClose").onclick = () => fn("verseDialog").close();
  }
  fn24();
  window.AwraqIslamic = {
    openVerse: fn15,
    openHadith: fn22,
    rich: fn6,
    injectFonts: fn7
  };
})();