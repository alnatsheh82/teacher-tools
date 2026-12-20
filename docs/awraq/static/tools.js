/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

  const fn = arg => document.getElementById(arg);
  const SheetEngine2 = window.SheetEngine;
  const obj = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "+": "⁺",
    "-": "⁻",
    "−": "⁻",
    "=": "⁼",
    "(": "⁽",
    ")": "⁾",
    n: "ⁿ",
    x: "ˣ",
    i: "ⁱ"
  };
  const obj2 = {
    "0": "₀",
    "1": "₁",
    "2": "₂",
    "3": "₃",
    "4": "₄",
    "5": "₅",
    "6": "₆",
    "7": "₇",
    "8": "₈",
    "9": "₉",
    "+": "₊",
    "-": "₋",
    "−": "₋",
    "=": "₌",
    "(": "₍",
    ")": "₎",
    x: "ₓ",
    n: "ₙ",
    a: "ₐ",
    e: "ₑ",
    o: "ₒ"
  };
  const fn2 = arg2 => arg2.trim().split(/\s+/);
  const list = [["ﷺ", "صلى الله عليه وسلم"], ["﵁", "رضي الله عنه"], ["﵂", "رضي الله عنها"], ["﵄", "رضي الله عنهما"], ["﵃", "رضي الله عنهم"], ["﵇", "عليه السلام"], ["﵉", "عليهما السلام"], ["﵈", "عليهم السلام"], ["﵀", "رحمه الله"], ["ﷻ", "جل جلاله"], ["﷾", "سبحانه وتعالى"], ["﷿", "عز وجل"]];
  const list2 = [{
    id: "islam",
    name: "رموز إسلامية",
    keys: [],
    islam: true
  }, {
    id: "math",
    name: "رياضيات",
    keys: fn2("+ − × ÷ = ≠ ≈ ± < > ≤ ≥ √ ∛ π ∞ ° % ½ ⅓ ¼ ¾ ⅔ ∠ ⊥ ∥ △ ∑ ∫ ∴ ∵ ∈ ∉ ⊂ ∪ ∩ ∅ ℕ ℤ ℚ ℝ ′ ″ · ∘ |")
  }, {
    id: "pow",
    name: "أسس ودلائل",
    keys: [..."⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿˣ", ..."₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₓ"],
    tools: true
  }, {
    id: "sci",
    name: "علوم وكيمياء",
    keys: fn2("→ ⇌ ↑ ↓ Δ °C °F Ω µ λ Å ∝ ≡ ⁺ ⁻ ²⁺ ³⁺ ²⁻ e⁻ H₂O CO₂ O₂ H₂ N₂ NaCl H₂SO₄ CH₄ NH₃ CaCO₃ m/s m/s² kg N J W Pa")
  }, {
    id: "greek",
    name: "حروف يونانية",
    keys: fn2("α β γ δ ε ζ η θ λ μ ν ξ π ρ σ τ φ χ ψ ω Γ Δ Θ Λ Π Σ Φ Ψ Ω")
  }, {
    id: "arrows",
    name: "أسهم وأشكال",
    keys: fn2("← → ↑ ↓ ↔ ↕ ⇐ ⇒ ⇔ ↗ ↘ ↙ ↖ ✓ ✗ ● ○ ■ □ ▲ △ ▼ ◆ ◇ ★ ☆ • … ※ ❶ ❷ ❸ ❹")
  }];
  const str = "awraq.recent.v1";
  const obj3 = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(str) || "[]");
      } catch (v3) {
        return [];
      }
    },
    set(arg3) {
      try {
        localStorage.setItem(str, JSON.stringify(arg3));
      } catch (v4) {}
      if (window.AwraqLocal && AwraqLocal.on) {
        AwraqLocal.save(str, arg3);
      }
    }
  };
  let v2 = null;
  document.addEventListener("focusin", arg4 => {
    const v5 = arg4.target;
    if ((v5.tagName === "TEXTAREA" || v5.tagName === "INPUT" && (!v5.type || v5.type === "text" || v5.type === "search")) && !v5.closest("#kbd, #mathDialog, dialog")) {
      v2 = v5;
    }
  });
  document.addEventListener("focusout", arg5 => {
    if (arg5.target === v2) {
      v2._sel = [v2.selectionStart, v2.selectionEnd];
    }
  });
  function fn3(arg6) {
    if (document.activeElement === arg6 || !arg6._sel) {
      return [arg6.selectionStart ?? arg6.value.length, arg6.selectionEnd ?? arg6.value.length];
    } else {
      return arg6._sel;
    }
  }
  function fn4(arg7, arg8) {
    const kbdHintEl = fn("kbdHint");
    kbdHintEl.textContent = arg7;
    kbdHintEl.classList.toggle("warn", !!arg8);
  }
  function fn5() {
    if (v2 && document.body.contains(v2)) {
      return v2;
    }
    fn4("ضع المؤشر أولًا في خانة النص التي تريد الكتابة فيها.", true);
    return null;
  }
  function fn6(arg9) {
    const v6 = fn5();
    if (!v6) {
      return false;
    }
    const [v7, v8] = fn3(v6);
    v6.value = v6.value.slice(0, v7) + arg9 + v6.value.slice(v8);
    v6.focus();
    v6.setSelectionRange(v7 + arg9.length, v7 + arg9.length);
    v6._sel = null;
    v6.dispatchEvent(new Event("input", {
      bubbles: true
    }));
    return true;
  }
  function fn7(arg10, arg11) {
    const v9 = fn5();
    if (!v9) {
      return;
    }
    const [v10, v11] = fn3(v9);
    if (v10 === v11) {
      fn4("حدّد بالفأرة الأرقام التي تريد تحويلها إلى " + arg11 + "، ثم اضغط الزر.", true);
      return;
    }
    const v12 = v9.value.slice(v10, v11);
    const v13 = [...v12].map(arg12 => arg10[arg12] || arg12).join("");
    v9.value = v9.value.slice(0, v10) + v13 + v9.value.slice(v11);
    v9.focus();
    v9.setSelectionRange(v10, v10 + v13.length);
    v9.dispatchEvent(new Event("input", {
      bubbles: true
    }));
    fn4(v13 === v12 ? "بعض الحروف ليس لها صيغة " + arg11 + ". استخدم محرر الكسور والجذور (أس / دليل سفلي)." : "تم التحويل.", v13 === v12);
  }
  function fn8(arg13) {
    if (!fn6(arg13)) {
      return;
    }
    const v14 = [arg13, ...obj3.get().filter(arg14 => arg14 !== arg13)].slice(0, 14);
    obj3.set(v14);
    fn10();
    fn4("ضع المؤشر في خانة النص، ثم اضغط الرمز ليُكتب مكان المؤشر.");
  }
  const fn9 = arg15 => {
    const buttonEl = document.createElement("button");
    buttonEl.type = "button";
    buttonEl.className = "kbd-key" + (/^[\uFD40-\uFD4F\uFDFA-\uFDFF]$/.test(arg15) ? " kbd-hon" : "");
    buttonEl.textContent = arg15;
    buttonEl.title = arg15;
    buttonEl.addEventListener("mousedown", arg16 => arg16.preventDefault());
    buttonEl.onclick = () => fn8(arg15);
    return buttonEl;
  };
  function fn10() {
    const kbdRecentEl = fn("kbdRecent");
    const v15 = obj3.get();
    kbdRecentEl.replaceChildren();
    if (!v15.length) {
      return;
    }
    const spanEl = document.createElement("span");
    spanEl.className = "kbd-rl";
    spanEl.textContent = "الأخيرة:";
    kbdRecentEl.append(spanEl, ...v15.map(fn9));
  }
  const fn11 = () => /إسلام|عربي|قرآن|شرع|توحيد|فقه|حديث|تفسير/.test(fn("subject") && fn("subject").value || "") ? "islam" : "math";
  let str2 = "math";
  let flag = false;
  function fn12(arg17, arg18) {
    const v16 = fn5();
    if (!v16) {
      return;
    }
    const [v17, v18] = fn3(v16);
    const v19 = v16.value.slice(v17, v18);
    v16.value = v16.value.slice(0, v17) + arg17 + v19 + arg18 + v16.value.slice(v18);
    const v20 = v19 ? v17 + arg17.length + v19.length + arg18.length : v17 + arg17.length;
    v16.focus();
    v16.setSelectionRange(v20, v20);
    v16._sel = null;
    v16.dispatchEvent(new Event("input", {
      bubbles: true
    }));
  }
  function fn13() {
    const fn23 = (arg19, arg20, arg21, arg22) => {
      const buttonEl2 = document.createElement("button");
      buttonEl2.type = "button";
      buttonEl2.className = arg22 || "mini soft kbd-tool";
      buttonEl2.textContent = arg19;
      buttonEl2.title = arg20;
      buttonEl2.addEventListener("mousedown", arg23 => arg23.preventDefault());
      buttonEl2.onclick = arg21;
      return buttonEl2;
    };
    const fn24 = () => window.AwraqIslamic;
    const list3 = [fn23("إدراج آية", "إدراج آيات من المصحف بالرسم العثماني", () => {
      if (fn5() && fn24()) {
        fn24().openVerse();
      }
    }, "mini primary kbd-tool"), fn23("إدراج حديث", "إدراج حديث مشكول من الكتب الستة", () => {
      if (fn5() && fn24()) {
        fn24().openHadith();
      }
    }, "mini primary kbd-tool"), fn23("﴿ ﴾", "قوسا الآية: يحيطان بالنص المحدد", () => fn12("﴿", "﴾"), "kbd-key kbd-isl"), fn23("« »", "علامتا تنصيص", () => fn12("«", "»"), "kbd-key kbd-isl")];
    for (const [v21, v22] of list) {
      const v23 = fn9(v21);
      v23.title = v22;
      v23.classList.add("kbd-hon");
      list3.push(v23);
    }
    return list3;
  }
  function fn14() {
    const v24 = list2.find(arg24 => arg24.id === str2);
    fn("kbdTabs").querySelectorAll("button").forEach(arg25 => arg25.classList.toggle("on", arg25.dataset.t === str2));
    const kbdKeysEl = fn("kbdKeys");
    kbdKeysEl.replaceChildren(...(v24.islam ? fn13() : v24.keys.map(fn9)));
    if (v24.tools) {
      const fn25 = (arg26, arg27) => {
        const buttonEl3 = document.createElement("button");
        buttonEl3.type = "button";
        buttonEl3.className = "mini soft kbd-tool";
        buttonEl3.textContent = arg26;
        buttonEl3.addEventListener("mousedown", arg28 => arg28.preventDefault());
        buttonEl3.onclick = arg27;
        return buttonEl3;
      };
      kbdKeysEl.append(fn25("تحويل المحدد إلى أس", () => fn7(obj, "أس")), fn25("تحويل المحدد إلى دليل سفلي", () => fn7(obj2, "دليل سفلي")));
    }
  }
  function fn15() {
    fn("kbdTabs").replaceChildren(...list2.map(arg29 => {
      const buttonEl4 = document.createElement("button");
      buttonEl4.type = "button";
      buttonEl4.dataset.t = arg29.id;
      buttonEl4.textContent = arg29.name;
      buttonEl4.onclick = () => {
        str2 = arg29.id;
        flag = true;
        fn14();
      };
      return buttonEl4;
    }));
    fn14();
    fn10();
    const fn26 = arg30 => {
      if (arg30 && !flag) {
        str2 = fn11();
        fn14();
      }
      fn("kbd").hidden = !arg30;
      document.body.classList.toggle("kbd-open", arg30);
      fn("kbdBtn").classList.toggle("on", arg30);
    };
    fn("kbdBtn").addEventListener("mousedown", arg31 => arg31.preventDefault());
    fn("kbdBtn").onclick = () => fn26(fn("kbd").hidden);
    fn("kbdClose").onclick = () => fn26(false);
    fn("mathBtn").addEventListener("mousedown", arg32 => arg32.preventDefault());
    fn("mathBtn").onclick = fn20;
  }
  const obj4 = {
    frac: {
      f: [["n", "البسط"], ["d", "المقام"]],
      make: arg33 => fn16(arg33.n) + "/" + fn16(arg33.d)
    },
    mixed: {
      f: [["i", "العدد الصحيح"], ["n", "البسط"], ["d", "المقام"]],
      make: arg34 => (arg34.i || "") + " " + fn16(arg34.n) + "/" + fn16(arg34.d)
    },
    sqrt: {
      f: [["x", "ما تحت الجذر"]],
      make: arg35 => "√" + fn16(arg35.x)
    },
    root: {
      f: [["g", "دليل الجذر (رقم)"], ["x", "ما تحت الجذر"]],
      make: arg36 => (String(arg36.g || "").replace(/\D/g, "") || "3") + "√" + fn16(arg36.x)
    },
    pow: {
      f: [["a", "الأساس"], ["p", "الأس"]],
      make: arg37 => fn16(arg37.a) + "^" + fn16(arg37.p)
    },
    sub: {
      f: [["a", "الرمز"], ["p", "الدليل السفلي"]],
      make: arg38 => fn16(arg38.a) + "_" + fn16(arg38.p)
    }
  };
  function fn16(arg39) {
    arg39 = String(arg39 || "").trim();
    if (/^[0-9٠-٩.,]+$/.test(arg39) || [...arg39].length === 1) {
      return arg39;
    } else {
      return "{" + arg39 + "}";
    }
  }
  let str3 = "frac";
  let obj5 = {};
  function fn17() {
    return obj4[str3].make(obj5).trim();
  }
  function fn18() {
    fn("mathKind").querySelectorAll("button").forEach(arg40 => arg40.classList.toggle("on", arg40.dataset.v === str3));
    const mathFieldsEl = fn("mathFields");
    mathFieldsEl.replaceChildren(...obj4[str3].f.map(([arg41, arg42], arg43) => {
      const labelEl = document.createElement("label");
      labelEl.textContent = arg42;
      const inputEl = document.createElement("input");
      inputEl.dir = "ltr";
      inputEl.value = obj5[arg41] || "";
      inputEl.dataset.k = arg41;
      inputEl.oninput = () => {
        obj5[arg41] = inputEl.value;
        fn19();
      };
      inputEl.onkeydown = arg44 => {
        if (arg44.key === "Enter") {
          arg44.preventDefault();
          fn21();
        }
      };
      labelEl.append(inputEl);
      if (arg43 === 0) {
        setTimeout(() => inputEl.focus(), 50);
      }
      return labelEl;
    }));
    fn19();
  }
  function fn19() {
    fn("mathPreview").innerHTML = SheetEngine2.mathHtml(fn17());
  }
  function fn20() {
    if (!fn5()) {
      fn4("ضع المؤشر أولًا في خانة النص التي تريد إدراج المعادلة فيها، ثم افتح المحرر.", true);
      return;
    }
    obj5 = {};
    fn18();
    fn("mathDialog").showModal();
  }
  function fn21() {
    const v25 = obj4[str3].f.filter(([arg45]) => arg45 !== "i" && !String(obj5[arg45] || "").trim());
    if (v25.length) {
      fn("mathPreview").insertAdjacentHTML("beforeend", "<div class=\"warn small-warn\">اكتب: " + v25.map(arg46 => arg46[1]).join("، ") + ".</div>");
      return;
    }
    const v26 = v2;
    const v27 = v26 && v26._sel;
    fn("mathDialog").close();
    if (v26 && v27) {
      v26.focus();
      v26.setSelectionRange(v27[0], v27[1]);
    }
    const v28 = v26 ? fn3(v26)[0] : 0;
    const v29 = v26 && v28 > 0 && !/\s/.test(v26.value[v28 - 1]) ? " " : "";
    fn6(v29 + "[[" + fn17() + "]] ");
  }
  function fn22() {
    fn("mathKind").querySelectorAll("button").forEach(arg47 => arg47.onclick = () => {
      str3 = arg47.dataset.v;
      fn18();
    });
    fn("mathInsert").onclick = fn21;
    fn("mathClose").onclick = () => fn("mathDialog").close();
  }
  fn15();
  fn22();
  window.AwraqTools = {
    insert: fn6,
    target: fn5,
    hint: fn4,
    mathHtml: SheetEngine2.mathHtml
  };
})();