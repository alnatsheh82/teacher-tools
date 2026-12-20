/* معد أوراق العمل — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
'use strict';

const $ = arg => document.getElementById(arg);
const E = window.SheetEngine;
function el(arg2, arg3 = {}, ...arg4) {
  const v2 = document.createElement(arg2);
  for (const [v3, v4] of Object.entries(arg3)) {
    if (v4 == null || v4 === false) {
      continue;
    }
    if (v3 === "text") {
      v2.textContent = v4;
    } else if (v3 === "html") {
      v2.innerHTML = v4;
    } else if (v3.startsWith("on")) {
      v2.addEventListener(v3.slice(2), v4);
    } else if (v3 === "class") {
      v2.className = v4;
    } else {
      v2.setAttribute(v3, v4 === true ? "" : v4);
    }
  }
  for (const v5 of arg4.flat()) {
    if (v5 != null) {
      v2.append(v5);
    }
  }
  return v2;
}
const ICONS = {
  school: "<path d=\"M3 10l9-5 9 5-9 5z\"/><path d=\"M7 12v4c0 1.5 2.2 3 5 3s5-1.5 5-3v-4\"/><path d=\"M21 10v6\"/>",
  sheet: "<path d=\"M7 3h7l5 5v13H7z\"/><path d=\"M14 3v5h5\"/><path d=\"M10 13h6M10 17h4\"/>",
  list: "<path d=\"M9 6h11M9 12h11M9 18h11\"/><path d=\"M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2\"/>",
  plus: "<path d=\"M12 5v14M5 12h14\"/>",
  up: "<path d=\"M12 19V5M6 11l6-6 6 6\"/>",
  down: "<path d=\"M12 5v14M6 13l6 6 6-6\"/>",
  copy: "<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3\"/>",
  trash: "<path d=\"M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3\"/>",
  eye: "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  image: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 16l-5-5-8 8\"/>",
  book: "<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M8 7h7\"/>",
  x: "<path d=\"M6 6l12 12M18 6L6 18\"/>",
  minus: "<path d=\"M5 12h14\"/>",
  users: "<circle cx=\"9\" cy=\"8\" r=\"3.2\"/><path d=\"M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5\"/><circle cx=\"17\" cy=\"9\" r=\"2.4\"/><path d=\"M16 13.6c2.9.2 5 2.2 5 5\"/>",
  kbd: "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"2\"/><path d=\"M6 10h1M9.5 10h1M13 10h1M16.5 10h1M7 14h10\"/>",
  bookmark: "<path d=\"M6 3h12v18l-6-4-6 4z\"/>",
  t_mcq: "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  t_tf: "<path d=\"M5 12l4 4 10-10\"/>",
  t_match: "<path d=\"M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4\"/>",
  t_order: "<path d=\"M10 6h10M10 12h10M10 18h10\"/><path d=\"M4 5l1.5-1v5M4 14h3l-3 4h3\"/>",
  t_classify: "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1\"/>",
  t_fill: "<path d=\"M4 15h3M10.5 15h3M17 15h3\"/><path d=\"M4 9h16\"/>",
  t_term: "<path d=\"M4 4h7l9 9-7 7-9-9z\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/>",
  t_define: "<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M8 7h7\"/>",
  t_correct: "<path d=\"M7 4v7a5 5 0 0 0 10 0V4\"/><path d=\"M5 20h14\"/>",
  t_open: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7M12 17h.01\"/>",
  t_reason: "<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>",
  t_compare: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M12 4v16M3 10h18\"/>",
  t_free: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
  t_passage: "<path d=\"M7 3h7l5 5v13H7z\"/><path d=\"M14 3v5h5\"/><path d=\"M10 12h6M10 15h6M10 18h4\"/>",
  t_image: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 16l-5-5-8 8\"/>",
  t_diagram: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 8v4M6 16v-2h12v2\"/>",
  t_calc: "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01\"/>"
};
function icon(arg5) {
  return "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + (ICONS[arg5] || "") + "</svg>";
}
function paintIcons(arg6 = document) {
  arg6.querySelectorAll("[data-icon]").forEach(arg7 => {
    if (!arg7.firstChild) {
      arg7.innerHTML = icon(arg7.dataset.icon);
    }
  });
}
const ibtn = (arg8, arg9, arg10, arg11 = "ibtn") => el("button", {
  type: "button",
  class: arg11,
  title: arg9,
  "aria-label": arg9,
  html: icon(arg8),
  onclick: arg10
});
function toAsciiDigits(arg12) {
  return String(arg12 || "").replace(/[٠-٩]/g, arg13 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg13)).replace(/[۰-۹]/g, arg14 => "۰۱۲۳۴۵۶۷۸۹".indexOf(arg14));
}
function num(arg15, arg16 = 0) {
  const v6 = parseFloat(toAsciiDigits(arg15));
  if (Number.isFinite(v6)) {
    return v6;
  } else {
    return arg16;
  }
}
const half = arg17 => Math.round(arg17 * 2) / 2;
function schoolYear(arg18 = new Date()) {
  const v7 = arg18.getFullYear();
  const v8 = arg18.getMonth() + 1;
  if (v8 >= 8) {
    return v7 + "–" + (v7 + 1);
  } else {
    return v7 - 1 + "–" + v7;
  }
}
function b64ToBytes(arg19) {
  const v9 = atob(arg19);
  const uint8Array = new Uint8Array(v9.length);
  for (let num2 = 0; num2 < v9.length; num2++) {
    uint8Array[num2] = v9.charCodeAt(num2);
  }
  return uint8Array;
}
function showError(arg20) {
  const errorEl = $("error");
  errorEl.textContent = arg20;
  errorEl.hidden = !arg20;
  if (arg20) {
    errorEl.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}
function setStatus(arg21, arg22) {
  const statusEl = $("status");
  statusEl.textContent = arg21 || "";
  statusEl.className = arg22 || "";
}
const STORE = {
  profile: "awraq.profile.v1",
  draft: "awraq.draft.v1",
  bank: "awraq.bank.v1",
  recent: "awraq.recent-sheets.v1",
  rosters: "awraq.rosters.v1"
};
const LOCAL = window.AwraqLocal || {
  on: false
};
const store = {
  get(arg23) {
    if (LOCAL.on && LOCAL.get(arg23) !== undefined) {
      return LOCAL.get(arg23);
    }
    try {
      return JSON.parse(localStorage.getItem(arg23) || "null");
    } catch {
      return null;
    }
  },
  set(arg24, arg25) {
    if (LOCAL.on) {
      LOCAL.save(arg24, arg25);
      return true;
    }
    try {
      localStorage.setItem(arg24, JSON.stringify(arg25));
      return true;
    } catch {
      return false;
    }
  }
};
const profile = Object.assign({
  school: {
    name: "",
    type: "boys",
    logo: null
  },
  teacher: {
    name: "",
    show: true
  },
  subject: "",
  closing: {
    show: true,
    text: ""
  },
  numbers: {}
}, store.get(STORE.profile) || {});
let uid = 1;
const newId = () => "q" + Date.now().toString(36) + uid++;
function blankSheet() {
  return {
    lang: "ar",
    kind: "quiz",
    number: suggestNumber("quiz"),
    lesson: "",
    grade: "",
    pages: 1,
    timeMin: "",
    showTime: false,
    gradesOn: false,
    total: 10,
    showSeat: false,
    bigFont: false,
    ab: false,
    closingFit: false,
    duplex: false,
    gap: "normal",
    lineDelta: 0,
    compress: false,
    questions: []
  };
}
function suggestNumber(arg26) {
  return (profile.numbers[arg26 + "|" + (profile.subject || "")] || 0) + 1;
}
const sheet = Object.assign(blankSheet(), store.get(STORE.draft) || {});
const QTYPES = {
  mcq: {
    name: "اختيار من متعدد",
    make: () => ({
      choiceCount: 4,
      items: [newMcqItem(), newMcqItem()]
    })
  },
  tf: {
    name: "صح وخطأ",
    make: () => ({
      items: [{
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }]
    })
  },
  open: {
    name: "سؤال مفتوح",
    make: () => ({
      items: [{
        stem: "",
        lines: 2
      }, {
        stem: "",
        lines: 2
      }]
    })
  },
  fill: {
    name: "أكمل الفراغ",
    make: () => ({
      bank: "",
      items: [{
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }]
    })
  },
  reason: {
    name: "علّل",
    make: () => ({
      items: [{
        stem: "",
        lines: 2
      }, {
        stem: "",
        lines: 2
      }]
    })
  },
  correct: {
    name: "صوّب ما تحته خط",
    make: () => ({
      items: [{
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }]
    })
  },
  define: {
    name: "عرّف",
    make: () => ({
      items: [{
        term: "",
        lines: 2
      }, {
        term: "",
        lines: 2
      }]
    })
  },
  term: {
    name: "اكتب المصطلح",
    make: () => ({
      items: [{
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }]
    })
  },
  passage: {
    name: "استخرج من النص",
    make: () => ({
      passage: "",
      items: [{
        stem: "",
        lines: 1
      }, {
        stem: "",
        lines: 1
      }]
    })
  },
  calc: {
    name: "أسئلة حسابية",
    make: () => ({
      items: [{
        stem: "",
        lines: 4
      }, {
        stem: "",
        lines: 4
      }]
    })
  },
  free: {
    name: "سؤال حر",
    make: () => ({
      items: [{
        stem: "",
        lines: 2
      }]
    })
  },
  diagram: {
    name: "أكمل المخطط",
    make: () => ({
      shape: "sequence",
      root: "",
      nodes: ["", "", ""]
    })
  },
  match: {
    name: "صِل",
    make: () => ({
      shuffle: true,
      extra: "",
      pairs: [{
        a: "",
        b: ""
      }, {
        a: "",
        b: ""
      }, {
        a: "",
        b: ""
      }]
    })
  },
  order: {
    name: "رتّب",
    make: () => ({
      shuffle: true,
      items: [{
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }, {
        text: ""
      }]
    })
  },
  classify: {
    name: "صنّف",
    make: () => ({
      shuffle: true,
      cats: ["", ""],
      words: "",
      rows: 3
    })
  },
  compare: {
    name: "مقارنة",
    make: () => ({
      stem: "",
      columns: ["", ""],
      rows: ["", ""],
      lines: 2
    })
  },
  image: {
    name: "سؤال على صورة",
    make: () => ({
      image: null,
      items: [{
        stem: "",
        lines: 2
      }]
    })
  }
};
const QGROUPS = [["اختيار وتمييز", [["mcq", "3 أو 4 اختيارات"], ["tf", "علامة (✓) أو (✗)"], ["match", "بالأقواس أو بخط"], ["order", "عناصر مخلوطة"], ["classify", "كلمات في جدول"]]], ["إكمال وإجابة قصيرة", [["fill", "مع بنك كلمات"], ["term", "من التعريف"], ["define", "المصطلح وأسطره"], ["correct", "كلمة تحتها خط"]]], ["إجابة مكتوبة", [["open", "أسئلة بأسطر"], ["reason", "سبب كل عبارة"], ["compare", "جدول أوجه"], ["free", "بعنوانك أنت"]]], ["نص وصورة ومخطط", [["passage", "نص وأسئلته"], ["image", "شكل وأسئلته"], ["diagram", "تسلسل أو شجرة"]]], ["رياضيات", [["calc", "مسائل ومساحة للحل"]]]];
const QLABEL = {
  open: "أجب عما يلي",
  image: "سؤال على صورة",
  diagram: "أكمل المخطط"
};
function renderGroups(arg27, arg28, arg29) {
  arg27.replaceChildren(...QGROUPS.map(([arg30, arg31]) => el("div", {
    class: "add-grp"
  }, el("p", {
    class: "add-gh",
    text: arg30
  }), el("div", {
    class: "add-tiles" + (arg29 ? " compact" : "")
  }, ...arg31.map(([arg32, arg33]) => el("button", {
    type: "button",
    class: "add-tile",
    "data-add": arg29 ? arg32 : null,
    "data-add-d": arg29 ? null : arg32,
    onclick: () => arg28(arg32)
  }, el("span", {
    class: "add-ic",
    html: icon("t_" + arg32)
  }), el("span", {
    class: "add-tx"
  }, el("b", {
    text: QLABEL[arg32] || QTYPES[arg32].name
  }), el("small", {
    text: arg33
  }))))))));
}
let addAt = null;
function openAdd(arg34) {
  addAt = arg34;
  $("addWhere").textContent = arg34 == null ? "يُضاف السؤال في آخر الورقة." : "يُضاف السؤال بعد السؤال " + E.ordOf(arg34 - 1) + ".";
  $("addDialog").showModal();
}
function newMcqItem() {
  return {
    stem: "",
    choices: ["", "", "", ""]
  };
}
function itemCount(arg35) {
  if (arg35.type === "compare") {
    return arg35.rows.length * arg35.columns.length;
  } else {
    return (arg35.items || []).length;
  }
}
let saveTimer = 0;
let planTimer = 0;
function changed(arg36) {
  if (arg36) {
    normalizeAll();
    renderQuestions();
  }
  updateCounter();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 400);
  clearTimeout(planTimer);
  planTimer = setTimeout(updatePlan, 350);
}
function saveNow() {
  store.set(STORE.profile, profile);
  if (!store.set(STORE.draft, sheet)) {
    setStatus("تعذر الحفظ التلقائي في المتصفح (قد تكون الصور كبيرة).", "warn");
  }
}
function bindField(arg37, arg38, arg39, arg40 = "input") {
  const v10 = $(arg37);
  if (v10.type === "checkbox") {
    v10.checked = !!arg38();
  } else {
    v10.value = arg38() == null ? "" : arg38();
  }
  v10.addEventListener(arg40, () => {
    arg39(v10.type === "checkbox" ? v10.checked : v10.value);
    changed();
  });
}
function initForm() {
  bindField("school_name", () => profile.school.name, arg41 => profile.school.name = arg41);
  document.querySelectorAll("input[name=\"school_type\"]").forEach(arg42 => {
    arg42.checked = arg42.value === profile.school.type;
    arg42.addEventListener("change", () => {
      profile.school.type = arg42.value;
      updateClosingPlaceholder();
      changed();
    });
  });
  bindField("teacher_name", () => profile.teacher.name, arg43 => profile.teacher.name = arg43);
  bindField("teacher_show", () => profile.teacher.show, arg44 => profile.teacher.show = arg44, "change");
  bindField("subject", () => profile.subject, arg45 => profile.subject = arg45);
  bindField("closing_show", () => profile.closing.show, arg46 => {
    profile.closing.show = arg46;
    $("closing_text").disabled = !arg46;
  }, "change");
  bindField("closing_text", () => profile.closing.text, arg47 => profile.closing.text = arg47);
  $("closing_text").disabled = !profile.closing.show;
  updateClosingPlaceholder();
  bindField("number", () => sheet.number, arg48 => sheet.number = arg48);
  bindField("lesson", () => sheet.lesson, arg49 => sheet.lesson = arg49);
  bindField("grade", () => sheet.grade, arg50 => {
    sheet.grade = arg50;
    sheet.bigFont = ["الأول", "الثاني", "الثالث"].includes(arg50);
    $("big_font").checked = sheet.bigFont;
  }, "change");
  bindField("big_font", () => sheet.bigFont, arg51 => sheet.bigFont = arg51, "change");
  bindField("ab_on", () => sheet.ab, arg52 => {
    sheet.ab = arg52;
    applyKind();
  }, "change");
  bindField("duplex_on", () => sheet.duplex, arg53 => sheet.duplex = arg53, "change");
  bindField("gap_mode", () => sheet.gap || "normal", arg54 => sheet.gap = arg54, "change");
  bindField("line_delta", () => String(sheet.lineDelta || 0), arg55 => sheet.lineDelta = +arg55, "change");
  bindField("compress_on", () => !!sheet.compress, arg56 => sheet.compress = arg56, "change");
  bindField("pages", () => String(sheet.pages), arg57 => sheet.pages = +arg57, "change");
  bindField("time_min", () => sheet.timeMin, arg58 => sheet.timeMin = arg58);
  bindField("show_time", () => sheet.showTime, arg59 => sheet.showTime = arg59, "change");
  bindField("grades_on", () => sheet.gradesOn, arg60 => {
    sheet.gradesOn = arg60;
    applyKind();
    changed(true);
  }, "change");
  bindField("total", () => sheet.total, arg61 => {
    sheet.total = Math.max(0, half(num(arg61)));
  });
  $("total").addEventListener("change", () => {
    $("total").value = sheet.total || "";
  });
  bindField("show_seat", () => sheet.showSeat, arg62 => sheet.showSeat = arg62, "change");
  seg("lang_seg", () => sheet.lang, arg63 => {
    sheet.lang = arg63;
    changed(true);
  });
  seg("kind_seg", () => sheet.kind, arg64 => {
    const v11 = sheet.kind;
    sheet.kind = arg64;
    if (!sheet.number || +sheet.number === suggestNumber(v11)) {
      sheet.number = suggestNumber(arg64);
      $("number").value = sheet.number;
    }
    applyKind();
    changed(true);
  });
  applyKind();
  $("logoBtn").onclick = () => $("logoFile").click();
  $("logoFile").onchange = async arg65 => {
    const v12 = arg65.target.files[0];
    arg65.target.value = "";
    if (!v12) {
      return;
    }
    try {
      profile.school.logo = await processImage(v12, {
        trim: true,
        gray: true,
        max: 600
      });
      renderLogo();
      changed();
    } catch {
      showError("تعذر قراءة صورة الشعار. جرّب صورة PNG أو JPG.");
    }
  };
  $("logoRemove").onclick = () => {
    profile.school.logo = null;
    renderLogo();
    changed();
  };
  renderLogo();
}
function updateClosingPlaceholder() {
  $("closing_text").placeholder = profile.school.type === "girls" ? "مع تمنياتي لكنّ بالتوفيق والنجاح" : "مع تمنياتي لكم بالتوفيق والنجاح";
}
function seg(arg66, arg67, arg68) {
  const v13 = $(arg66);
  const fn = () => v13.querySelectorAll("button").forEach(arg69 => arg69.classList.toggle("on", arg69.dataset.v === arg67()));
  v13.querySelectorAll("button").forEach(arg70 => arg70.onclick = () => {
    arg68(arg70.dataset.v);
    fn();
  });
  fn();
}
function applyKind() {
  const v14 = sheet.kind !== "quiz";
  $("roster_bar").hidden = !["support", "enrichment"].includes(sheet.kind);
  $("grades_wrap").hidden = !v14;
  $("show_time_wrap").hidden = !v14;
  $("total_wrap").hidden = v14 && !sheet.gradesOn;
  document.body.classList.toggle("no-marks", !marksOn());
}
const marksOn = () => sheet.kind === "quiz" || sheet.gradesOn;
const KIND_AR = {
  quiz: "اختبار قصير",
  worksheet: "ورقة عمل",
  support: "ورقة دعم",
  enrichment: "ورقة إثرائية"
};
function renderLogo() {
  const logoPreviewEl = $("logoPreview");
  const v15 = profile.school.logo;
  logoPreviewEl.replaceChildren(v15 ? el("img", {
    src: "data:image/png;base64," + v15.b64,
    alt: "شعار المدرسة"
  }) : el("span", {
    text: "لا يوجد شعار"
  }));
  $("logoRemove").hidden = !v15;
}
function processImage(arg71, {
  trim = false,
  gray = false,
  max = 1600
} = {}) {
  return new Promise((arg72, arg73) => {
    const v16 = URL.createObjectURL(arg71);
    const image2 = new Image();
    image2.onload = () => {
      URL.revokeObjectURL(v16);
      let v17 = image2.naturalWidth;
      let v18 = image2.naturalHeight;
      const canvasEl = document.createElement("canvas");
      canvasEl.width = v17;
      canvasEl.height = v18;
      const v19 = canvasEl.getContext("2d");
      v19.drawImage(image2, 0, 0);
      let obj = {
        x: 0,
        y: 0,
        w: v17,
        h: v18
      };
      const v20 = v19.getImageData(0, 0, v17, v18);
      if (trim) {
        const v22 = v20.data;
        let v23 = v17;
        let v24 = v18;
        let v25 = -1;
        let v26 = -1;
        for (let num3 = 0; num3 < v18; num3++) {
          for (let num4 = 0; num4 < v17; num4++) {
            const v27 = (num3 * v17 + num4) * 4;
            if (v22[v27 + 3] > 20 && (v22[v27] < 235 || v22[v27 + 1] < 235 || v22[v27 + 2] < 235)) {
              if (num4 < v23) {
                v23 = num4;
              }
              if (num4 > v25) {
                v25 = num4;
              }
              if (num3 < v24) {
                v24 = num3;
              }
              if (num3 > v26) {
                v26 = num3;
              }
            }
          }
        }
        if (v25 >= v23) {
          obj = {
            x: v23,
            y: v24,
            w: v25 - v23 + 1,
            h: v26 - v24 + 1
          };
        }
      }
      if (gray) {
        const v28 = v20.data;
        for (let num5 = 0; num5 < v28.length; num5 += 4) {
          const v29 = Math.round(v28[num5] * 0.3 + v28[num5 + 1] * 0.59 + v28[num5 + 2] * 0.11);
          v28[num5] = v28[num5 + 1] = v28[num5 + 2] = v29;
        }
        v19.putImageData(v20, 0, 0);
      }
      const v21 = Math.min(1, max / Math.max(obj.w, obj.h));
      const canvasEl2 = document.createElement("canvas");
      canvasEl2.width = Math.max(1, Math.round(obj.w * v21));
      canvasEl2.height = Math.max(1, Math.round(obj.h * v21));
      canvasEl2.getContext("2d").drawImage(canvasEl, obj.x, obj.y, obj.w, obj.h, 0, 0, canvasEl2.width, canvasEl2.height);
      arg72({
        b64: canvasEl2.toDataURL("image/png").split(",")[1],
        w: canvasEl2.width,
        h: canvasEl2.height
      });
    };
    image2.onerror = () => {
      URL.revokeObjectURL(v16);
      arg73(new Error("image"));
    };
    image2.src = v16;
  });
}
const ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر"];
const CHOICE_AR = ["أ", "ب", "ج", "د"];
function addQuestion(arg74, arg75) {
  const obj2 = {
    id: newId(),
    type: arg74,
    title: "",
    keepText: false,
    itemMarks: defaultItemMarks(arg74),
    marks: 0,
    ...QTYPES[arg74].make()
  };
  if (marksOn()) {
    const v31 = half(num(sheet.total) - totalMarks());
    obj2.marks = half(Math.max(1, branchCount(obj2) / 2));
    if (v31 > 0) {
      obj2.marks = Math.min(obj2.marks, v31);
    }
  }
  if (arg75 == null || arg75 >= sheet.questions.length) {
    sheet.questions.push(obj2);
  } else {
    sheet.questions.splice(arg75, 0, obj2);
  }
  changed(true);
  const v30 = document.querySelector("[data-qid=\"" + obj2.id + "\"]");
  if (v30) {
    v30.classList.add("just-added");
    setTimeout(() => v30.classList.remove("just-added"), 1600);
  }
  if (v30) {
    v30.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    const el2 = v30.querySelector("input,textarea");
    if (el2) {
      setTimeout(() => el2.focus(), 300);
    }
  }
}
function renderQuestions() {
  const questionsEl = $("questions");
  const fn2 = arg76 => el("div", {
    class: "q-insert"
  }, el("button", {
    type: "button",
    class: "q-insert-btn",
    title: "إضافة سؤال هنا",
    "aria-label": "إضافة سؤال هنا",
    html: icon("plus"),
    onclick: () => openAdd(arg76)
  }));
  questionsEl.replaceChildren(...sheet.questions.flatMap((arg77, arg78) => arg78 < sheet.questions.length - 1 ? [questionCard(arg77, arg78), fn2(arg78 + 1)] : [questionCard(arg77, arg78)]));
  if (!sheet.questions.length) {
    questionsEl.append(el("p", {
      class: "empty-q",
      text: "لا توجد أسئلة بعد. اختر نوع السؤال من لوحة «إضافة سؤال»."
    }));
  }
  paintIcons(questionsEl);
}
function input(arg79, arg80, arg81, arg82 = "") {
  return el("input", {
    value: arg79 || "",
    placeholder: arg80,
    class: arg82,
    oninput: arg83 => {
      arg81(arg83.target.value);
      changed();
    }
  });
}
function questionCard(arg84, arg85) {
  const v32 = sheet.questions.length;
  const fn3 = arg86 => {
    const v36 = arg85 + arg86;
    if (v36 < 0 || v36 >= v32) {
      return;
    }
    [sheet.questions[arg85], sheet.questions[v36]] = [sheet.questions[v36], sheet.questions[arg85]];
    changed(true);
    focusCard(arg84.id);
  };
  const v33 = el("div", {
    class: "q-head"
  }, el("span", {
    class: "q-num",
    text: "السؤال " + E.ordOf(arg85)
  }), el("span", {
    class: "q-type",
    text: QTYPES[arg84.type].name
  }), marksOn() ? marksControl(arg84) : null, el("span", {
    class: "q-tools"
  }, ibtn("up", "نقل لأعلى", () => fn3(-1)), ibtn("down", "نقل لأسفل", () => fn3(1)), ibtn("copy", "نسخ السؤال", () => {
    sheet.questions.splice(arg85 + 1, 0, {
      ...JSON.parse(JSON.stringify(arg84)),
      id: newId()
    });
    changed(true);
  }), ibtn("bookmark", "حفظ السؤال في بنك الأسئلة", () => bankAdd([arg84])), ibtn("trash", "حذف السؤال", () => {
    remember("حُذف السؤال " + E.ordOf(arg85));
    sheet.questions.splice(arg85, 1);
    changed(true);
  }, "ibtn danger")));
  const v34 = el("div", {
    class: "q-title-row"
  }, el("label", {
    class: "grow"
  }, "عنوان السؤال ", el("span", {
    class: "hint-inline",
    text: "(اتركه فارغًا لاستخدام العنوان الجاهز)"
  }), input(arg84.title, defaultTitle(arg84), arg87 => arg84.title = arg87)), el("label", {
    class: "check-line small",
    title: "لا تحوّل أفعال الأمر في هذا السؤال إلى صيغة البنين أو البنات"
  }, el("input", {
    type: "checkbox",
    checked: arg84.keepText,
    onchange: arg88 => {
      arg84.keepText = arg88.target.checked;
      changed();
    }
  }), " إبقاء النص كما كتبته"), arg85 > 0 ? el("label", {
    class: "check-line small",
    title: "يبدأ هذا السؤال في أول صفحة جديدة"
  }, el("input", {
    type: "checkbox",
    checked: !!arg84.newPage,
    onchange: arg89 => {
      arg84.newPage = arg89.target.checked;
      changed();
    }
  }), " يبدأ في صفحة جديدة") : null, marksOn() && E.branches(arg84) > 0 ? el("label", {
    class: "check-line small",
    title: "تُكتب درجة كل فرع بين قوسين بجانبه، وتُوزَّع درجة السؤال على فروعه بالأنصاف"
  }, el("input", {
    type: "checkbox",
    checked: itemMarksOn(arg84),
    onchange: arg90 => {
      arg84.itemMarks = arg90.target.checked;
      changed(true);
    }
  }), " إظهار درجات الفروع") : null);
  const v35 = el("div", {
    class: "q-body"
  }, ...BODIES[arg84.type](arg84));
  return el("div", {
    class: "q-card",
    "data-qid": arg84.id
  }, v33, v34, v35);
}
function defaultTitle(arg91) {
  return E.texts(sheet.lang, profile.school.type === "girls").title[arg91.type] || "";
}
function marksControl(arg92) {
  const v37 = el("input", {
    type: "text",
    inputmode: "decimal",
    class: "marks-in",
    value: arg92.marks,
    "aria-label": "درجة السؤال"
  });
  v37.addEventListener("input", () => {
    arg92.marks = Math.max(0, half(num(v37.value)));
    changed();
    updateItemHints();
  });
  v37.addEventListener("change", () => {
    v37.value = arg92.marks;
    changed();
  });
  const fn4 = arg93 => {
    arg92.marks = Math.max(0, half(arg92.marks + arg93 * 0.5));
    v37.value = arg92.marks;
    changed();
    updateItemHints();
  };
  return el("span", {
    class: "marks"
  }, ibtn("minus", "إنقاص نصف درجة", () => fn4(-1), "ibtn sm"), v37, ibtn("plus", "زيادة نصف درجة", () => fn4(1), "ibtn sm"), el("span", {
    class: "marks-unit",
    text: "درجة"
  }), el("span", {
    class: "item-hint",
    "data-hint": arg92.id
  }));
}
const halfTxt = arg94 => {
  const v38 = Math.floor(arg94);
  const v39 = arg94 - v38 >= 0.5;
  if (v39) {
    if (v38) {
      return v38 + "½";
    } else {
      return "½";
    }
  } else {
    return String(v38);
  }
};
function updateItemHints() {
  document.querySelectorAll("[data-hint]").forEach(arg95 => {
    const v40 = sheet.questions.find(arg96 => arg96.id === arg95.dataset.hint);
    arg95.classList.remove("bad");
    if (!v40 || !showsBranches(v40) || !v40.marks) {
      arg95.textContent = "";
      return;
    }
    const v41 = branchCount(v40);
    if (v40.marks * 2 < v41) {
      arg95.textContent = "(أقل من نصف درجة لكل فرع: ارفع الدرجة إلى " + halfTxt(v41 / 2) + " أو أخفِ درجات الفروع)";
      arg95.classList.add("bad");
      return;
    }
    const v42 = [...new Set(E.branchMarks(v40.marks, v41))].sort((arg97, arg98) => arg98 - arg97).map(halfTxt);
    arg95.textContent = v42.length === 1 ? "(" + v42[0] + " لكل فرع)" : "(الفروع: " + v42.join(" و") + ")";
  });
}
const defaultItemMarks = arg99 => !["tf", "compare", "classify"].includes(arg99);
const itemMarksOn = arg100 => arg100.itemMarks == null ? defaultItemMarks(arg100.type) : !!arg100.itemMarks;
const branchCount = arg101 => E.branches(arg101);
const showsBranches = arg102 => marksOn() && itemMarksOn(arg102) && branchCount(arg102) >= 2;
function normalizeAll() {
  sheet.questions.forEach(arg103 => {
    arg103.marks = Math.max(0, half(num(arg103.marks)));
  });
}
function itemRow(arg104, arg105, arg106, arg107, arg108 = 1) {
  const fn5 = arg109 => {
    const v43 = arg105 + arg109;
    if (v43 < 0 || v43 >= arg104.length) {
      return;
    }
    [arg104[arg105], arg104[v43]] = [arg104[v43], arg104[arg105]];
    changed(true);
  };
  return el("div", {
    class: "item-row"
  }, el("span", {
    class: "item-n",
    text: arg105 + 1 + "."
  }), arg106, el("span", {
    class: "item-move"
  }, arg105 > 0 ? ibtn("up", "نقل الفقرة لأعلى", () => fn5(-1), "ibtn xs") : el("span", {
    class: "ibtn-ph xs"
  }), arg105 < arg104.length - 1 ? ibtn("down", "نقل الفقرة لأسفل", () => fn5(1), "ibtn xs") : el("span", {
    class: "ibtn-ph xs"
  })), arg104.length > arg108 ? ibtn("x", "حذف الفقرة", () => {
    remember("حُذفت الفقرة " + (arg105 + 1));
    arg107();
  }, "ibtn sm danger") : el("span", {
    class: "ibtn-ph"
  }));
}
function linesSelect(arg110) {
  return el("select", {
    title: "أسطر الإجابة",
    class: "lines-sel",
    onchange: arg111 => {
      arg110.lines = +arg111.target.value;
      changed();
    }
  }, ...[0, 1, 2, 3, 4, 5, 6, 8, 10].map(arg112 => el("option", {
    value: arg112,
    selected: (arg110.lines || 0) === arg112,
    text: arg112 === 0 ? "بلا أسطر" : arg112 === 1 ? "سطر واحد" : arg112 === 2 ? "سطران" : arg112 + " أسطر"
  })));
}
function treeEditor(arg113) {
  const list2 = ["الأصل", "فرع", "فرع فرعي", "فرع من الفرعي"];
  const v44 = el("div", {
    class: "tree-ed"
  });
  const fn6 = (arg114, arg115, arg116, arg117) => {
    const v45 = arg115 < 3 && (!(arg114.kids || []).length || E.leaves(arg113.tree) < 8);
    const v46 = el("div", {
      class: "tree-row",
      style: "padding-inline-start:" + arg115 * 30 + "px"
    }, el("span", {
      class: "tree-lv",
      text: list2[arg115]
    }), input(arg114.text, arg115 === 0 ? "أعلى الشجرة (فارغة = يكملها الطالب)" : "نص الخانة (فارغة = يكملها الطالب)", arg118 => arg114.text = arg118, "grow"), v45 ? el("button", {
      type: "button",
      class: "mini soft",
      html: icon("plus") + " فرع",
      title: "إضافة فرع تحت هذه الخانة",
      onclick: () => {
        (arg114.kids = arg114.kids || []).push({
          text: "",
          kids: []
        });
        changed(true);
      }
    }) : el("span", {
      class: "tree-ph"
    }), arg115 > 0 ? ibtn("x", "حذف الخانة وفروعها", () => {
      remember("حُذفت خانة من المخطط");
      arg116.kids.splice(arg117, 1);
      changed(true);
    }, "ibtn sm danger") : el("span", {
      class: "ibtn-ph"
    }));
    v44.append(v46);
    (arg114.kids || []).forEach((arg119, arg120) => fn6(arg119, arg115 + 1, arg114, arg120));
  };
  fn6(arg113.tree, 0, null, 0);
  return v44;
}
function shuffleRow(arg121) {
  return el("div", {
    class: "opt-row",
    style: "margin-top:10px"
  }, el("label", {
    class: "check-line small"
  }, el("input", {
    type: "checkbox",
    checked: arg121.shuffle !== false,
    onchange: arg122 => {
      arg121.shuffle = arg122.target.checked;
      changed(true);
    }
  }), " خلط الترتيب في الورقة"), arg121.shuffle !== false ? el("button", {
    type: "button",
    class: "mini",
    text: "خلط جديد",
    onclick: () => {
      arg121.seed = Math.random().toString(36).slice(2);
      changed();
      setStatus("تم خلط الترتيب من جديد. اضغط «معاينة» لرؤيته.", "ok");
    }
  }) : null);
}
function spaceSelect(arg123) {
  return el("select", {
    title: "مساحة الحل",
    class: "lines-sel",
    onchange: arg124 => {
      arg123.lines = +arg124.target.value;
      changed();
    }
  }, ...[2, 3, 4, 5, 6, 8, 10, 12].map(arg125 => el("option", {
    value: arg125,
    selected: (arg123.lines || 4) === arg125,
    text: "مساحة " + arg125 + " أسطر"
  })));
}
function textItems(arg126, arg127) {
  return arg126.items.map((arg128, arg129) => itemRow(arg126.items, arg129, input(arg128.text, arg127, arg130 => arg128.text = arg130, "grow"), () => {
    arg126.items.splice(arg129, 1);
    changed(true);
  }));
}
function stemItems(arg131, arg132, arg133, arg134) {
  return [...arg131.items.map((arg135, arg136) => itemRow(arg131.items, arg136, el("span", {
    class: "grow img-item"
  }, input(arg135.stem, arg132, arg137 => arg135.stem = arg137, "grow"), arg134 ? spaceSelect(arg135) : linesSelect(arg135)), () => {
    arg131.items.splice(arg136, 1);
    changed(true);
  })), addBtn(arg133, () => {
    arg131.items.push({
      stem: "",
      lines: arg134 ? 4 : 2
    });
    changed(true);
  })];
}
const addBtn = (arg138, arg139) => el("button", {
  type: "button",
  class: "soft mini-add",
  html: icon("plus") + " " + arg138,
  onclick: arg139
});
function imgSlot(arg140, arg141) {
  const v47 = el("input", {
    type: "file",
    accept: "image/png,image/jpeg,image/webp,image/gif,image/bmp",
    hidden: true
  });
  v47.onchange = async arg142 => {
    const v48 = arg142.target.files[0];
    arg142.target.value = "";
    if (!v48) {
      return;
    }
    try {
      arg140[arg141] = await processImage(v48, {
        trim: true,
        max: 600
      });
      changed(true);
    } catch {
      showError("تعذر قراءة الصورة. جرّب صورة PNG أو JPG.");
    }
  };
  if (arg140[arg141]) {
    return el("span", {
      class: "img-slot has"
    }, el("img", {
      src: "data:image/png;base64," + arg140[arg141].b64,
      alt: "",
      title: "تغيير الصورة",
      onclick: () => v47.click()
    }), ibtn("x", "حذف الصورة", () => {
      arg140[arg141] = null;
      changed(true);
    }, "ibtn xs danger"), v47);
  }
  return el("span", {
    class: "img-slot"
  }, ibtn("image", "إضافة صورة", () => v47.click(), "ibtn sm"), v47);
}
const BODIES = {
  mcq(arg143) {
    const v49 = el("div", {
      class: "seg small"
    }, ...[3, 4].map(arg144 => el("button", {
      type: "button",
      class: arg143.choiceCount === arg144 ? "on" : "",
      text: arg144 + " اختيارات",
      onclick: () => {
        arg143.choiceCount = arg144;
        changed(true);
      }
    })));
    const v50 = arg143.items.map((arg145, arg146) => el("div", {
      class: "mcq-item"
    }, itemRow(arg143.items, arg146, input(arg145.stem, "نص السؤال", arg147 => arg145.stem = arg147, "grow"), () => {
      arg143.items.splice(arg146, 1);
      changed(true);
    }), el("div", {
      class: "choices"
    }, ...Array.from({
      length: arg143.choiceCount
    }, (arg148, arg149) => el("label", {
      class: "choice"
    }, el("b", {
      text: CHOICE_AR[arg149] + ")"
    }), input(arg145.choices[arg149], "الاختيار " + CHOICE_AR[arg149], arg150 => arg145.choices[arg149] = arg150))))));
    const v51 = arg143.choiceCount === 4 ? [["auto", "تلقائي"], [1, "سطر واحد"], [2, "سطران"], [4, "4 أسطر"]] : [["auto", "تلقائي"], [1, "سطر واحد"], [3, "3 أسطر"]];
    if (!v51.some(([arg151]) => arg151 === (arg143.choiceLayout || "auto"))) {
      arg143.choiceLayout = "auto";
    }
    const v52 = el("div", {
      class: "seg small"
    }, ...v51.map(([arg152, arg153]) => el("button", {
      type: "button",
      class: (arg143.choiceLayout || "auto") === arg152 ? "on" : "",
      text: arg153,
      onclick: () => {
        arg143.choiceLayout = arg152;
        changed(true);
      }
    })));
    return [el("div", {
      class: "opt-row"
    }, el("span", {
      class: "field-label",
      text: "عدد الاختيارات:"
    }), v49, el("span", {
      class: "field-label",
      style: "margin-inline-start:14px",
      text: "ترتيب الاختيارات:"
    }), v52), ...v50, addBtn("إضافة فقرة", () => {
      arg143.items.push(newMcqItem());
      changed(true);
    })];
  },
  tf(arg154) {
    return [...arg154.items.map((arg155, arg156) => itemRow(arg154.items, arg156, input(arg155.text, "العبارة", arg157 => arg155.text = arg157, "grow"), () => {
      arg154.items.splice(arg156, 1);
      changed(true);
    })), addBtn("إضافة عبارة", () => {
      arg154.items.push({
        text: ""
      });
      changed(true);
    })];
  },
  open(arg158) {
    return [el("p", {
      class: "note",
      text: "اكتب كل سؤال، واختر عدد أسطر الإجابة تحته."
    }), ...arg158.items.map((arg159, arg160) => itemRow(arg158.items, arg160, el("span", {
      class: "grow img-item"
    }, input(arg159.stem, "نص السؤال (مثال: عرّف المخلوط)", arg161 => arg159.stem = arg161, "grow"), linesSelect(arg159)), () => {
      arg158.items.splice(arg160, 1);
      changed(true);
    })), addBtn("إضافة سؤال", () => {
      arg158.items.push({
        stem: "",
        lines: 2
      });
      changed(true);
    })];
  },
  fill(arg162) {
    return [el("p", {
      class: "note",
      html: "اكتب الجملة وضع ثلاث نقاط <b>...</b> مكان الفراغ، مثل: يتحول الماء إلى بخار بعملية ...<br>لفراغ أطول اكتب نقاطًا أكثر: <b>......</b> ضعف الطول، و<b>.........</b> ثلاثة أضعاف."
    }), el("label", {
      class: "block"
    }, "بنك الكلمات ", el("span", {
      class: "hint-inline",
      text: "(اختياري — افصل بين الكلمات بفاصلة، ويظهر في مربع فوق الجمل)"
    }), input(arg162.bank, "مثال: التبخر، التكاثف، الانصهار", arg163 => arg162.bank = arg163)), ...textItems(arg162, "الجملة بفراغ ..."), addBtn("إضافة جملة", () => {
      arg162.items.push({
        text: ""
      });
      changed(true);
    })];
  },
  reason(arg164) {
    return stemItems(arg164, "مثال: يطفو الجليد على سطح الماء", "إضافة عبارة");
  },
  correct(arg165) {
    return [el("p", {
      class: "note",
      html: "ضع الكلمة الخطأ بين نجمتين، مثل: يتجمد الماء عند درجة <b>*100*</b> سيليزية. تظهر في الورقة وتحتها خط، وبجانبها فراغ للتصويب."
    }), ...textItems(arg165, "العبارة، والكلمة الخطأ بين *نجمتين*"), addBtn("إضافة عبارة", () => {
      arg165.items.push({
        text: ""
      });
      changed(true);
    })];
  },
  define(arg166) {
    return [el("p", {
      class: "note",
      text: "اكتب المصطلح فقط، وتضع الأداة بعده خطًا منقطًا وأسطرًا ليكتب الطالب تعريفه."
    }), ...arg166.items.map((arg167, arg168) => itemRow(arg166.items, arg168, el("span", {
      class: "grow img-item"
    }, input(arg167.term, "المصطلح (مثال: الكثافة)", arg169 => arg167.term = arg169, "grow"), linesSelect(arg167)), () => {
      arg166.items.splice(arg168, 1);
      changed(true);
    })), addBtn("إضافة مصطلح", () => {
      arg166.items.push({
        term: "",
        lines: 2
      });
      changed(true);
    })];
  },
  term(arg170) {
    return [el("p", {
      class: "note",
      text: "اكتب التعريف أو العبارة، وتضع الأداة بجانبها قوسين فارغين ليكتب الطالب المصطلح."
    }), ...textItems(arg170, "التعريف (مثال: تحول المادة من الحالة الصلبة إلى السائلة)"), addBtn("إضافة عبارة", () => {
      arg170.items.push({
        text: ""
      });
      changed(true);
    })];
  },
  passage(arg171) {
    const v53 = el("textarea", {
      rows: 5,
      placeholder: "اكتب النص أو الفقرة أو الآيات هنا. كل سطر جديد يصبح فقرة.",
      oninput: arg172 => {
        arg171.passage = arg172.target.value;
        changed();
      }
    });
    v53.value = arg171.passage || "";
    return [el("label", {
      class: "block"
    }, "النص", v53), el("p", {
      class: "field-label",
      text: "الأسئلة على النص:"
    }), ...stemItems(arg171, "مثال: استخرج من النص كلمة تدل على...", "إضافة سؤال")];
  },
  calc(arg173) {
    return stemItems(arg173, "نص المسألة", "إضافة مسألة", true);
  },
  free(arg174) {
    return [el("p", {
      class: "note",
      text: "اكتب عنوان السؤال وتعليماته في خانة «عنوان السؤال» أعلاه، ثم الأسئلة هنا."
    }), ...stemItems(arg174, "نص السؤال", "إضافة سؤال")];
  },
  diagram(arg175) {
    const list3 = [["sequence", "تسلسلي (خطوات بأسهم)"], ["tree", "شجرة تفرّع"], ["map", "خريطة مفاهيم"]];
    const v54 = el("div", {
      class: "seg small"
    }, ...list3.map(([arg176, arg177]) => el("button", {
      type: "button",
      class: (arg175.shape || "sequence") === arg176 ? "on" : "",
      text: arg177,
      onclick: () => {
        arg175.shape = arg176;
        const v59 = arg176 === "map" ? 4 : arg176 === "tree" ? 3 : 3;
        if (arg176 === "map") {
          arg175.nodes = arg175.nodes.slice(0, 4);
        }
        while (arg175.nodes.length < v59) {
          arg175.nodes.push("");
        }
        changed(true);
      }
    })));
    const v55 = arg175.shape || "sequence";
    if (v55 === "tree") {
      if (!arg175.tree) {
        arg175.tree = E.treeOf(arg175);
      }
      return [el("div", {
        class: "opt-row"
      }, el("span", {
        class: "field-label",
        text: "شكل المخطط:"
      }), v54), el("p", {
        class: "note",
        html: "اكتب ما تريد في الخانات، واترك فارغة الخانة التي يكملها الطالب. ويمكن أن تجمع الخانة نصًا وفراغًا، مثل: <b>حروفه: ...</b><br>تحت كل خانة زر «فرع» لإضافة فروعها، حتى 4 مستويات و8 خانات في أعرض مستوى."
      }), treeEditor(arg175)];
    }
    const v56 = v55 === "sequence" ? 12 : 4;
    const v57 = v55 === "map" ? 1 : 2;
    const v58 = v55 === "sequence" ? "الخطوة" : v55 === "tree" ? "الفرع" : ["الفرع العلوي", "الفرع الأيمن", "الفرع الأيسر", "الفرع السفلي"];
    const list4 = [el("div", {
      class: "opt-row"
    }, el("span", {
      class: "field-label",
      text: "شكل المخطط:"
    }), v54)];
    if (v55 === "sequence") {
      list4.push(el("div", {
        class: "opt-row"
      }, el("label", {
        class: "check-line small",
        title: "تُكتب الخطوات مخلوطة في سطر تحت العنوان، وتُطبع المربعات فارغة ليرتّبها الطالب"
      }, el("input", {
        type: "checkbox",
        checked: !!arg175.orderMode,
        onchange: arg178 => {
          arg175.orderMode = arg178.target.checked;
          changed(true);
        }
      }), " يرتّبها الطالب"), arg175.orderMode ? el("button", {
        type: "button",
        class: "mini",
        text: "خلط جديد",
        onclick: () => {
          arg175.seed = Math.random().toString(36).slice(2);
          changed();
          setStatus("تم خلط الترتيب من جديد. اضغط «معاينة» لرؤيته.", "ok");
        }
      }) : null));
    }
    list4.push(el("p", {
      class: "note",
      text: arg175.orderMode && v55 === "sequence" ? "اكتب هنا كل الأحداث بترتيبها الصحيح من الأول إلى الأخير (هذا مفتاح الإجابة). في الورقة تظهر الأحداث مخلوطة في سطر تحت العنوان، والمربعات فارغة ليرتّبها الطالب. إذا زادت عن 4 تلتف إلى سطر ثانٍ بسهم نازل (حتى 12)." : "اكتب ما تريد في الخانات، واترك فارغة الخانة التي يكملها الطالب." + (v55 === "sequence" ? " إذا زادت الخطوات عن 4 تلتف إلى سطر ثانٍ بسهم نازل (حتى 12)." : "")
    }));
    if (v55 !== "sequence") {
      list4.push(el("label", {
        class: "block"
      }, v55 === "tree" ? "الأصل (أعلى الشجرة)" : "المفهوم في المركز", input(arg175.root, "اتركه فارغًا ليكمله الطالب", arg179 => arg175.root = arg179)));
    }
    const fn7 = arg180 => v55 === "sequence" && arg175.orderMode ? "الحدث " + (arg180 + 1) + " بترتيبه الصحيح" : (Array.isArray(v58) ? v58[arg180] : v58 + " " + (arg180 + 1)) + " (فارغة = يكملها الطالب)";
    list4.push(...arg175.nodes.map((arg181, arg182) => itemRow(arg175.nodes, arg182, input(arg181, fn7(arg182), arg183 => arg175.nodes[arg182] = arg183, "grow"), () => {
      arg175.nodes.splice(arg182, 1);
      changed(true);
    }, v57)));
    if (arg175.nodes.length < v56) {
      list4.push(addBtn(v55 === "sequence" ? arg175.orderMode ? "إضافة حدث" : "إضافة خطوة" : "إضافة فرع", () => {
        arg175.nodes.push("");
        changed(true);
      }));
    }
    return list4;
  },
  match(arg184) {
    const list5 = [["brackets", "بالأقواس (يكتب الحرف)"], ["line", "بخط (يوصل بخط)"]];
    const v60 = el("div", {
      class: "opt-row"
    }, el("span", {
      class: "field-label",
      text: "طريقة الإجابة:"
    }), el("div", {
      class: "seg small"
    }, ...list5.map(([arg185, arg186]) => el("button", {
      type: "button",
      class: (arg184.matchMode || "brackets") === arg185 ? "on" : "",
      text: arg186,
      onclick: () => {
        arg184.matchMode = arg185;
        changed(true);
      }
    }))));
    const v61 = arg184.pairs.map((arg187, arg188) => itemRow(arg184.pairs, arg188, el("span", {
      class: "grow pair"
    }, el("span", {
      class: "pair-side"
    }, input(arg187.a, arg187.aImg ? "نص تحت الصورة (اختياري)" : "العمود (أ)", arg189 => arg187.a = arg189, "grow"), imgSlot(arg187, "aImg")), el("span", {
      class: "pair-arrow",
      text: "←"
    }), el("span", {
      class: "pair-side"
    }, input(arg187.b, arg187.bImg ? "نص تحت الصورة (اختياري)" : "إجابتها في العمود (ب)", arg190 => arg187.b = arg190, "grow"), imgSlot(arg187, "bImg"))), () => {
      arg184.pairs.splice(arg188, 1);
      changed(true);
    }, 2));
    return [v60, el("p", {
      class: "note",
      text: "اكتب كل عبارة وإجابتها الصحيحة في السطر نفسه، والأداة تخلط العمود (ب) في الورقة. ويمكن أن تكون أي خانة صورة (بزر الصورة بجانبها)، مع نص تحتها أو بدونه."
    }), ...v61, addBtn("إضافة زوج", () => {
      arg184.pairs.push({
        a: "",
        b: ""
      });
      changed(true);
    }), el("label", {
      class: "block",
      style: "margin-top:10px"
    }, "إجابة زائدة في العمود (ب) ", el("span", {
      class: "hint-inline",
      text: "(اختياري — للتمويه)"
    }), input(arg184.extra, "مثال: التسامي", arg191 => arg184.extra = arg191)), shuffleRow(arg184)];
  },
  order(arg192) {
    return [el("p", {
      class: "note",
      text: "اكتب العناصر بترتيبها الصحيح، والأداة تخلطها في الورقة ليرتّبها الطالب."
    }), ...textItems(arg192, "العنصر"), addBtn("إضافة عنصر", () => {
      arg192.items.push({
        text: ""
      });
      changed(true);
    }), shuffleRow(arg192)];
  },
  classify(arg193) {
    const v62 = el("div", {
      class: "opt-row"
    }, el("span", {
      class: "field-label",
      text: "العناوين:"
    }), ...arg193.cats.map((arg194, arg195) => el("span", {
      class: "col-in"
    }, input(arg194, "العنوان " + (arg195 + 1), arg196 => arg193.cats[arg195] = arg196), arg193.cats.length > 2 ? ibtn("x", "حذف العنوان", () => {
      arg193.cats.splice(arg195, 1);
      changed(true);
    }, "ibtn sm danger") : null)), arg193.cats.length < 4 ? addBtn("عنوان آخر", () => {
      arg193.cats.push("");
      changed(true);
    }) : null);
    const v63 = el("textarea", {
      rows: 2,
      placeholder: "افصل بين الكلمات بفاصلة، مثل: الحديد، الماء، الأكسجين",
      oninput: arg197 => {
        arg193.words = arg197.target.value;
        changed();
      }
    });
    v63.value = arg193.words || "";
    const v64 = el("label", {
      class: "inline"
    }, "عدد الصفوف الفارغة في الجدول ", el("select", {
      onchange: arg198 => {
        arg193.rows = +arg198.target.value;
        changed();
      }
    }, ...[2, 3, 4, 5, 6, 8].map(arg199 => el("option", {
      value: arg199,
      selected: (arg193.rows || 3) === arg199,
      text: arg199
    }))));
    return [v62, el("label", {
      class: "block"
    }, "الكلمات", v63), v64, shuffleRow(arg193)];
  },
  compare(arg200) {
    const v65 = el("div", {
      class: "opt-row"
    }, el("span", {
      class: "field-label",
      text: "المقارنة بين:"
    }), ...arg200.columns.map((arg201, arg202) => el("span", {
      class: "col-in"
    }, input(arg201, "الطرف " + (arg202 + 1), arg203 => arg200.columns[arg202] = arg203), arg200.columns.length > 2 ? ibtn("x", "حذف الطرف", () => {
      arg200.columns.splice(arg202, 1);
      changed(true);
    }, "ibtn sm danger") : null)), arg200.columns.length < 3 ? addBtn("طرف ثالث", () => {
      arg200.columns.push("");
      changed(true);
    }) : null);
    const v66 = arg200.rows.map((arg204, arg205) => itemRow(arg200.rows, arg205, input(arg204, "وجه المقارنة (مثال: التعريف)", arg206 => arg200.rows[arg205] = arg206, "grow"), () => {
      arg200.rows.splice(arg205, 1);
      changed(true);
    }));
    const v67 = el("label", {
      class: "inline"
    }, "أسطر الإجابة في كل خانة ", el("select", {
      onchange: arg207 => {
        arg200.lines = +arg207.target.value;
        changed();
      }
    }, ...[1, 2, 3, 4].map(arg208 => el("option", {
      value: arg208,
      selected: arg200.lines === arg208,
      text: arg208
    }))));
    return [el("label", {
      class: "block"
    }, "نص السؤال ", el("span", {
      class: "hint-inline",
      text: "(اختياري)"
    }), input(arg200.stem, "مثال: قارن بين المخلوط والمركب من حيث:", arg209 => arg200.stem = arg209)), v65, el("p", {
      class: "field-label",
      text: "أوجه المقارنة:"
    }), ...v66, addBtn("إضافة وجه مقارنة", () => {
      arg200.rows.push("");
      changed(true);
    }), v67];
  },
  image(arg210) {
    const v68 = el("input", {
      type: "file",
      accept: "image/png,image/jpeg,image/webp,image/gif,image/bmp",
      hidden: true
    });
    v68.onchange = async arg211 => {
      const v72 = arg211.target.files[0];
      arg211.target.value = "";
      if (!v72) {
        return;
      }
      try {
        const result = await processImage(v72, {
          max: 1600
        });
        arg210.image = {
          ...result,
          widthCm: arg210.image ? arg210.image.widthCm : 11
        };
        changed(true);
      } catch {
        showError("تعذر قراءة الصورة. جرّب صورة PNG أو JPG.");
      }
    };
    const v69 = arg210.image ? el("img", {
      src: "data:image/png;base64," + arg210.image.b64,
      alt: "صورة السؤال"
    }) : el("span", {
      html: icon("image") + " لا توجد صورة"
    });
    const v70 = arg210.image ? el("label", {
      class: "inline"
    }, "حجم الصورة ", el("select", {
      onchange: arg212 => {
        arg210.image.widthCm = +arg212.target.value;
        changed();
      }
    }, ...[[7, "صغير"], [11, "متوسط"], [15, "كبير"], [17.5, "بعرض الصفحة"]].map(([arg213, arg214]) => el("option", {
      value: arg213,
      selected: arg210.image.widthCm === arg213,
      text: arg214
    })))) : null;
    const v71 = arg210.items.map((arg215, arg216) => itemRow(arg210.items, arg216, el("span", {
      class: "grow img-item"
    }, input(arg215.stem, "السؤال عن الصورة", arg217 => arg215.stem = arg217, "grow"), linesSelect(arg215)), () => {
      arg210.items.splice(arg216, 1);
      changed(true);
    }));
    return [el("div", {
      class: "img-pick"
    }, el("div", {
      class: "img-prev"
    }, v69), el("div", {}, el("button", {
      type: "button",
      class: "mini",
      text: arg210.image ? "تغيير الصورة" : "رفع صورة",
      onclick: () => v68.click()
    }), v68, v70)), ...v71, addBtn("إضافة سؤال عن الصورة", () => {
      arg210.items.push({
        stem: "",
        lines: 2
      });
      changed(true);
    })];
  }
};
function totalMarks() {
  return half(sheet.questions.reduce((arg218, arg219) => arg218 + (num(arg219.marks) || 0), 0));
}
function updateCounter() {
  const counterEl = $("counter");
  const marksBadgeEl = $("marks_badge");
  if (!marksOn()) {
    counterEl.textContent = "";
    counterEl.className = "counter";
    marksBadgeEl.hidden = true;
    return;
  }
  const v73 = totalMarks();
  const v74 = num(sheet.total);
  const v75 = half(v74 - v73);
  marksBadgeEl.hidden = false;
  let str = "";
  let v76;
  if (!(v74 > 0)) {
    v76 = "وزّعت " + halfTxt(v73) + " — اكتب الدرجة الكلية";
  } else if (v75 === 0) {
    v76 = "وزّعت " + halfTxt(v73) + " من " + halfTxt(v74) + " ✓";
    str = " ok";
  } else if (v75 > 0) {
    v76 = "وزّعت " + halfTxt(v73) + " من " + halfTxt(v74) + "، بقي " + halfTxt(v75);
  } else {
    v76 = "وزّعت " + halfTxt(v73) + " من " + halfTxt(v74) + "، زاد " + halfTxt(-v75);
    str = " over";
  }
  counterEl.className = "counter" + str;
  counterEl.textContent = v76;
  marksBadgeEl.className = "time-badge" + str;
  marksBadgeEl.textContent = v76;
  updateItemHints();
}
let noticeTimer = 0;
function showNotice(arg220) {
  const noticeEl = $("notice");
  noticeEl.textContent = arg220;
  noticeEl.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    noticeEl.hidden = true;
  }, 9000);
}
const measure = (() => {
  try {
    const v77 = document.createElement("canvas").getContext("2d");
    const str2 = "المادة وتغيراتها الفيزيائية والكيميائية abc";
    v77.font = "40px \"Sakkal Majalla\", monospace";
    const v78 = v77.measureText(str2).width;
    v77.font = "40px monospace";
    const v79 = v77.measureText(str2).width;
    if (Math.abs(v78 - v79) < 0.5) {
      return null;
    }
    return (arg221, arg222) => {
      v77.font = arg222 + "pt \"Sakkal Majalla\"";
      return v77.measureText(arg221).width * 15;
    };
  } catch {
    return null;
  }
})();
function engineSheet() {
  const fn8 = arg223 => arg223 && arg223.b64 ? {
    bytes: b64ToBytes(arg223.b64),
    w: arg223.w,
    h: arg223.h,
    widthCm: arg223.widthCm,
    b64: arg223.b64
  } : null;
  const fn9 = arg224 => {
    const v80 = JSON.parse(JSON.stringify({
      ...arg224,
      image: undefined
    }));
    if (arg224.type === "image") {
      v80.image = fn8(arg224.image);
    }
    if (arg224.type === "match") {
      v80.pairs = (arg224.pairs || []).map(arg225 => ({
        ...arg225,
        aImg: fn8(arg225.aImg),
        bImg: fn8(arg225.bImg)
      }));
    }
    if (arg224.type === "mcq") {
      v80.items = v80.items.map(arg226 => ({
        ...arg226,
        choices: arg226.choices.slice(0, arg224.choiceCount)
      }));
    }
    v80.marks = num(arg224.marks);
    v80.itemMarks = itemMarksOn(arg224);
    const v81 = +sheet.lineDelta || 0;
    if (v81) {
      const fn10 = arg227 => arg227 > 0 ? Math.max(1, Math.min(14, arg227 + v81)) : arg227;
      if (Array.isArray(v80.items)) {
        v80.items.forEach(arg228 => {
          if (typeof arg228.lines === "number") {
            arg228.lines = fn10(arg228.lines);
          }
        });
      }
      if (typeof v80.lines === "number") {
        v80.lines = fn10(v80.lines);
      }
    }
    v80.seed = arg224.seed || arg224.id;
    return v80;
  };
  return {
    lang: sheet.lang,
    kind: sheet.kind,
    number: sheet.number,
    gender: profile.school.type,
    subject: profile.subject,
    lesson: sheet.lesson,
    grade: sheet.grade,
    showSeat: sheet.showSeat,
    timeMin: num(sheet.timeMin) || "",
    showTime: sheet.showTime,
    year: schoolYear(),
    pages: +sheet.pages || 1,
    gradesOn: sheet.gradesOn,
    total: num(sheet.total) || totalMarks(),
    bigFont: !!sheet.bigFont,
    closingFit: !!sheet.closingFit,
    gap: sheet.gap || "normal",
    compress: !!sheet.compress,
    school: {
      name: profile.school.name,
      logo: fn8(profile.school.logo)
    },
    teacher: {
      name: profile.teacher.name,
      show: profile.teacher.show
    },
    closing: {
      show: profile.closing.show,
      text: profile.closing.text
    },
    questions: sheet.questions.map(fn9)
  };
}
let ministry = null;
function assets() {
  if (!ministry && window.MINISTRY_LOGO) {
    ministry = {
      bytes: b64ToBytes(MINISTRY_LOGO.b64),
      w: MINISTRY_LOGO.w,
      h: MINISTRY_LOGO.h,
      b64: MINISTRY_LOGO.b64
    };
  }
  return {
    ministryLogo: ministry
  };
}
const engineOpts = () => ({
  JSZip: window.JSZip,
  measure: measure || undefined,
  duplex: !!sheet.duplex
});
let lastPlan = null;
function toggleDuplex(arg229) {
  const duplexLineEl = $("duplex_line");
  if (!duplexLineEl) {
    return;
  }
  duplexLineEl.hidden = !arg229;
  if (!arg229 && sheet.duplex) {
    sheet.duplex = false;
    const duplexOnEl = $("duplex_on");
    if (duplexOnEl) {
      duplexOnEl.checked = false;
    }
  }
}
function updatePlan() {
  const fillEl = $("fill");
  if (!sheet.questions.length) {
    fillEl.replaceChildren();
    lastPlan = null;
    toggleDuplex(false);
    return;
  }
  try {
    const v82 = E.plan(engineSheet(), assets(), engineOpts());
    lastPlan = v82;
    toggleDuplex(v82.pages.length > 1);
    const v83 = E.BODY_H * (1 - E.SAFETY);
    const v84 = +sheet.pages || 1;
    const v85 = v82.pages.map((arg230, arg231) => {
      const v87 = Math.min(100, Math.round(arg230.used * 100 / v83));
      return el("span", {
        class: "fill-chip" + (arg231 >= v84 ? " over" : "")
      }, "الصفحة " + (arg231 + 1), el("i", {
        class: "bar"
      }, el("b", {
        style: "width:" + v87 + "%"
      })), v87 + "%");
    });
    const v86 = v82.warnings.filter(arg232 => arg232.code !== "long" || true).map(arg233 => {
      const v88 = el("span", {
        class: "fill-warn " + arg233.code,
        text: arg233.msg
      });
      if (arg233.code === "overflow" && v84 < 8) {
        v88.append(" ", el("button", {
          type: "button",
          class: "mini",
          text: "إضافة صفحة",
          onclick: () => {
            sheet.pages = v84 + 1;
            $("pages").value = String(sheet.pages);
            changed();
          }
        }));
      }
      if (arg233.code === "overflow" || arg233.code === "toolong") {
        if (!sheet.compress) {
          v88.append(" ", el("button", {
            type: "button",
            class: "mini",
            text: "ضغط الورقة",
            onclick: () => {
              sheet.compress = true;
              syncForm();
              changed();
            }
          }));
        }
        if ((+sheet.lineDelta || 0) > -1) {
          v88.append(" ", el("button", {
            type: "button",
            class: "mini",
            text: "أسطر إجابة أقل",
            onclick: () => {
              sheet.lineDelta = (+sheet.lineDelta || 0) - 1;
              syncForm();
              changed();
            }
          }));
        }
      }
      if (arg233.code === "underfill") {
        if ((+sheet.lineDelta || 0) < 1) {
          v88.append(" ", el("button", {
            type: "button",
            class: "mini",
            text: "أسطر إجابة أكثر",
            onclick: () => {
              sheet.lineDelta = (+sheet.lineDelta || 0) + 1;
              syncForm();
              changed();
            }
          }));
        }
        if ((sheet.gap || "normal") !== "wide") {
          v88.append(" ", el("button", {
            type: "button",
            class: "mini",
            text: "تباعد أوسع",
            onclick: () => {
              sheet.gap = "wide";
              syncForm();
              changed();
            }
          }));
        }
      }
      if (arg233.code === "compressed") {
        v88.append(" ", el("button", {
          type: "button",
          class: "mini",
          text: "إلغاء الضغط",
          onclick: () => {
            sheet.compress = false;
            syncForm();
            changed();
          }
        }));
      }
      if (arg233.code === "closing" && !sheet.closingFit) {
        v88.append(" ", el("button", {
          type: "button",
          class: "mini",
          text: "تصغير الخط قليلًا لإظهارها",
          onclick: () => {
            sheet.closingFit = true;
            changed();
          }
        }));
      }
      if (arg233.code === "underfill") {
        v88.append(" ", el("button", {
          type: "button",
          class: "mini",
          text: "تقليل الصفحات",
          onclick: () => {
            sheet.pages = Math.max(1, v82.pages.length);
            $("pages").value = String(sheet.pages);
            changed();
          }
        }));
      }
      return v88;
    });
    if (sheet.closingFit && !v82.warnings.some(arg234 => arg234.code === "closing" || arg234.code === "overflow" || arg234.code === "toolong")) {
      v86.push(el("span", {
        class: "fill-warn info",
        text: "ضُبط الخط والتباعد قليلًا لإظهار العبارة الختامية."
      }, " ", el("button", {
        type: "button",
        class: "mini",
        text: "خط أكبر بلا عبارة",
        onclick: () => {
          sheet.closingFit = false;
          changed();
        }
      })));
    }
    fillEl.replaceChildren(el("span", {
      class: "fill-size",
      text: "حجم الخط " + v82.sz + (v82.ls < E.SPACINGS[0] ? "، تباعد " + v82.ls : ""),
      title: v82.ls < E.SPACINGS[0] ? "قلّت الأداة المسافة بين السطور لتتسع الأسئلة" : ""
    }), ...v85, ...v86);
  } catch (v89) {
    console.error(v89);
    fillEl.replaceChildren(el("span", {
      class: "fill-warn overflow",
      text: "تعذر حساب الصفحات: " + v89.message
    }));
  }
}
function validate() {
  const list6 = [];
  if (!sheet.lesson.trim()) {
    list6.push("اكتب اسم الدرس.");
  }
  if (!profile.subject.trim()) {
    list6.push("اكتب اسم المادة.");
  }
  if (!sheet.questions.length) {
    list6.push("أضف سؤالًا واحدًا على الأقل.");
  }
  sheet.questions.forEach((arg235, arg236) => {
    const v90 = "السؤال " + E.ordOf(arg236);
    if (arg235.type === "mcq") {
      arg235.items.forEach((arg237, arg238) => {
        if (!arg237.stem.trim()) {
          list6.push(v90 + ": الفقرة " + (arg238 + 1) + " بلا نص.");
        } else if (arg237.choices.slice(0, arg235.choiceCount).some(arg239 => !String(arg239).trim())) {
          list6.push(v90 + ": أكمل اختيارات الفقرة " + (arg238 + 1) + ".");
        }
      });
    }
    if (arg235.type === "tf" && arg235.items.some(arg240 => !arg240.text.trim())) {
      list6.push(v90 + ": توجد عبارة فارغة.");
    }
    if (["open", "reason", "calc", "free", "passage"].includes(arg235.type) && arg235.items.some(arg241 => !arg241.stem.trim())) {
      list6.push(v90 + ": يوجد سؤال فارغ.");
    }
    if (["fill", "correct", "term"].includes(arg235.type) && arg235.items.some(arg242 => !arg242.text.trim())) {
      list6.push(v90 + ": توجد عبارة فارغة.");
    }
    if (arg235.type === "fill" && arg235.items.some(arg243 => arg243.text.trim() && !/(\.{3,}|…|_{3,})/.test(arg243.text))) {
      list6.push(v90 + ": ضع ... مكان الفراغ في كل جملة.");
    }
    if (arg235.type === "correct" && arg235.items.some(arg244 => arg244.text.trim() && !/\*[^*]+\*/.test(arg244.text))) {
      list6.push(v90 + ": ضع الكلمة الخطأ بين نجمتين *هكذا* في كل عبارة.");
    }
    if (arg235.type === "passage" && !String(arg235.passage || "").trim()) {
      list6.push(v90 + ": اكتب النص.");
    }
    if (arg235.type === "free" && !String(arg235.title || "").trim()) {
      list6.push(v90 + ": اكتب عنوان السؤال.");
    }
    if (arg235.type === "match" && arg235.pairs.some(arg245 => !String(arg245.a || "").trim() && !arg245.aImg || !String(arg245.b || "").trim() && !arg245.bImg)) {
      list6.push(v90 + ": أكمل كل الأزواج (العبارة أو الصورة وإجابتها).");
    }
    if (arg235.type === "order" && arg235.items.some(arg246 => !arg246.text.trim())) {
      list6.push(v90 + ": يوجد عنصر فارغ.");
    }
    if (arg235.type === "diagram") {
      const fn11 = arg247 => [arg247.text || "", ...(arg247.kids || []).flatMap(fn11)];
      const v91 = arg235.shape === "tree" ? fn11(E.treeOf(arg235)) : [...(arg235.shape === "sequence" ? [] : [arg235.root || ""]), ...arg235.nodes];
      if (arg235.shape === "sequence" && arg235.orderMode) {
        if (arg235.nodes.some(arg248 => !String(arg248).trim())) {
          list6.push(v90 + ": اكتب كل الخطوات بترتيبها الصحيح.");
        }
      } else if (!v91.some(arg249 => !String(arg249).trim())) {
        list6.push(v90 + ": اترك خانة فارغة واحدة على الأقل ليكملها الطالب.");
      }
      if (!v91.some(arg250 => String(arg250).trim())) {
        list6.push(v90 + ": اكتب شيئًا في خانة واحدة على الأقل.");
      }
    }
    if (arg235.type === "define" && arg235.items.some(arg251 => !String(arg251.term || "").trim())) {
      list6.push(v90 + ": يوجد مصطلح فارغ.");
    }
    if (arg235.type === "classify") {
      if (arg235.cats.filter(arg252 => arg252.trim()).length < 2) {
        list6.push(v90 + ": اكتب عنوانين على الأقل.");
      }
      if (!String(arg235.words || "").trim()) {
        list6.push(v90 + ": اكتب الكلمات المطلوب تصنيفها.");
      }
    }
    if (arg235.type === "compare") {
      if (arg235.columns.some(arg253 => !arg253.trim())) {
        list6.push(v90 + ": اكتب طرفي المقارنة.");
      }
      if (arg235.rows.some(arg254 => !arg254.trim())) {
        list6.push(v90 + ": يوجد وجه مقارنة فارغ.");
      }
    }
    if (arg235.type === "image") {
      if (!arg235.image) {
        list6.push(v90 + ": ارفع الصورة.");
      }
      if (arg235.items.some(arg255 => !arg255.stem.trim())) {
        list6.push(v90 + ": يوجد سؤال فارغ عن الصورة.");
      }
    }
    if (marksOn() && !(num(arg235.marks) > 0)) {
      list6.push(v90 + ": ضع درجة السؤال.");
    }
  });
  if (marksOn()) {
    const v92 = num(sheet.total);
    const v93 = totalMarks();
    if (!(v92 > 0)) {
      list6.push("اكتب الدرجة الكلية للورقة.");
    } else if (v93 !== v92) {
      list6.push("مجموع درجات الأسئلة (" + halfTxt(v93) + ") لا يساوي الدرجة الكلية (" + halfTxt(v92) + "). " + (v93 < v92 ? "بقي " + halfTxt(half(v92 - v93)) : "زاد " + halfTxt(half(v93 - v92))) + ".");
    }
    sheet.questions.forEach((arg256, arg257) => {
      if (showsBranches(arg256) && arg256.marks > 0 && arg256.marks * 2 < branchCount(arg256)) {
        list6.push("السؤال " + E.ordOf(arg257) + ": الدرجة أقل من نصف درجة لكل فرع. ارفعها إلى " + halfTxt(branchCount(arg256) / 2) + " على الأقل، أو أخفِ درجات الفروع.");
      }
    });
  }
  if (lastPlan) {
    for (const v94 of lastPlan.warnings) {
      if (v94.code === "overflow" || v94.code === "toolong") {
        list6.push(v94.msg);
      }
    }
  }
  return list6;
}
function preview() {
  updatePlan();
  try {
    const v95 = engineSheet();
    const v96 = sheet.ab ? ["A", "B"] : [null];
    $("previewBody").innerHTML = v96.map(arg258 => {
      const v98 = arg258 ? {
        ...E.variantSheet(v95, arg258),
        model: arg258
      } : v95;
      const v99 = SheetPreview.render(v98, assets(), engineOpts());
      return (arg258 ? "<p class=\"pv-model\">" + (arg258 === "A" ? "النموذج (أ)" : "النموذج (ب)") + "</p>" : "") + v99.html;
    }).join("");
    const v97 = validate();
    $("previewNote").textContent = v97.length ? "قبل التصدير: " + v97.join(" ") : "هذا شكل الورقة كما ستُطبع. قد يختلف الخط قليلًا عن Word إذا لم يكن خط Sakkal Majalla على هذا الجهاز.";
    $("previewNote").className = v97.length ? "note warn" : "note";
    $("previewDialog").showModal();
    fitPreview();
  } catch (v100) {
    console.error(v100);
    showError("تعذرت المعاينة: " + v100.message);
  }
}
function fitPreview() {
  const previewBodyEl = $("previewBody");
  const v101 = previewBodyEl.clientWidth - 8;
  const v102 = Math.min(1, v101 / 794);
  previewBodyEl.style.setProperty("--pv-scale", v102);
}
window.addEventListener("resize", () => {
  if ($("previewDialog").open) {
    fitPreview();
  }
});
function safeName(arg259) {
  return String(arg259).replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "ورقة";
}
function sheetFileBase() {
  return sheet.lesson + " - " + (KIND_AR[sheet.kind] || KIND_AR.quiz) + (sheet.number ? " " + sheet.number : "");
}
function download(arg260, arg261, arg262) {
  const blob = new Blob([arg260], {
    type: arg262
  });
  const v103 = el("a", {
    href: URL.createObjectURL(blob),
    download: arg261
  });
  document.body.append(v103);
  v103.click();
  v103.remove();
  setTimeout(() => URL.revokeObjectURL(v103.href), 30000);
}
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
function lintSheet() {
  const TTLint2 = window.TTLint;
  const list7 = [];
  const v104 = sheet.lang === "en";
  if (!TTLint2) {
    return list7;
  }
  const fn12 = arg263 => () => {
    const v105 = document.querySelector("[data-qid=\"" + arg263.id + "\"]");
    if (v105) {
      v105.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      v105.classList.add("flash");
      setTimeout(() => v105.classList.remove("flash"), 1600);
    }
  };
  const fn13 = (arg264, arg265, arg266, arg267 = {}, arg268) => {
    const v106 = list7.length;
    TTLint2.addText(list7, arg264, () => arg265[arg266] || "", arg269 => {
      arg265[arg266] = arg269;
    }, {
      en: v104,
      ...arg267
    });
    if (arg268) {
      for (let v107 = v106; v107 < list7.length; v107++) {
        list7[v107].go = fn12(arg268);
      }
    }
  };
  const fn14 = (arg270, arg271, arg272, arg273, arg274, arg275) => list7.push({
    where: arg271,
    msg: arg272,
    from: arg273 || "",
    to: null,
    ctx: String(arg273 || "").slice(0, 100),
    level: arg274 || "warn",
    go: arg270 ? fn12(arg270) : null,
    fix: arg275 || null,
    fixText: arg275 ? "إصلاح" : null
  });
  fn13("اسم الدرس", sheet, "lesson");
  const map2 = new Map();
  const fn15 = (arg276, arg277, arg278) => {
    const v108 = TTLint2.sig(String(arg278).replace(/\[\[[^\]]*\]\]/g, arg279 => arg279));
    if (v108.length < 4) {
      return;
    }
    if (map2.has(v108)) {
      fn14(arg276, arg277, "مكرر: مطابق لـ" + map2.get(v108), arg278);
    } else {
      map2.set(v108, arg277);
    }
  };
  sheet.questions.forEach((arg280, arg281) => {
    const v109 = "السؤال " + E.ordOf(arg281);
    const v110 = arg280.items || [];
    if (arg280.title !== undefined) {
      fn13(v109 + " — العنوان", arg280, "title", {}, arg280);
    }
    if (arg280.type === "mcq") {
      v110.forEach((arg282, arg283) => {
        const v111 = v109 + " — الفقرة " + (arg283 + 1);
        fn13(v111, arg282, "stem", {
          question: true
        }, arg280);
        const v112 = arg282.choices.slice(0, arg280.choiceCount);
        v112.forEach((arg284, arg285) => fn13(v111 + " — الاختيار " + (arg285 + 1), arg282.choices, arg285, {}, arg280));
        const v113 = v112.map(arg286 => TTLint2.sig(arg286));
        const v114 = v113.findIndex((arg287, arg288) => arg287 && v113.indexOf(arg287) !== arg288);
        if (v114 >= 0) {
          fn14(arg280, v111, "اختياران متطابقان", v112.join(" / "), "err");
        }
        if (v112.every(arg289 => String(arg289).trim()) && String(arg282.stem).trim()) {
          fn15(arg280, v111, arg282.stem + "|" + v112.join("|"));
        }
      });
    }
    if (["tf", "fill", "correct", "term", "order"].includes(arg280.type)) {
      v110.forEach((arg290, arg291) => {
        const v115 = v109 + " — " + (arg280.type === "order" ? "العنصر" : "العبارة") + " " + (arg291 + 1);
        fn13(v115, arg290, "text", {}, arg280);
        if (arg280.type !== "order") {
          fn15(arg280, v115, arg290.text);
        }
      });
    }
    if (["open", "reason", "calc", "free", "passage", "image"].includes(arg280.type)) {
      v110.forEach((arg292, arg293) => {
        const v116 = v109 + " — الفقرة " + (arg293 + 1);
        fn13(v116, arg292, "stem", {
          question: arg280.type !== "reason"
        }, arg280);
        fn15(arg280, v116, arg292.stem);
      });
    }
    if (arg280.type === "define") {
      v110.forEach((arg294, arg295) => {
        fn13(v109 + " — المصطلح " + (arg295 + 1), arg294, "term", {}, arg280);
        fn15(arg280, v109 + " — المصطلح " + (arg295 + 1), arg294.term);
      });
    }
    if (arg280.type === "passage") {
      fn13(v109 + " — النص", arg280, "passage", {}, arg280);
    }
    if (arg280.type === "compare") {
      fn13(v109 + " — السؤال", arg280, "stem", {
        question: true
      }, arg280);
      arg280.columns.forEach((arg296, arg297) => fn13(v109 + " — طرف المقارنة", arg280.columns, arg297, {}, arg280));
      arg280.rows.forEach((arg298, arg299) => fn13(v109 + " — وجه المقارنة", arg280.rows, arg299, {}, arg280));
    }
    if (arg280.type === "classify") {
      arg280.cats.forEach((arg300, arg301) => fn13(v109 + " — العنوان " + (arg301 + 1), arg280.cats, arg301, {}, arg280));
      fn13(v109 + " — الكلمات", arg280, "words", {}, arg280);
    }
    if (arg280.type === "diagram") {
      if (arg280.root !== undefined) {
        fn13(v109 + " — الأصل", arg280, "root", {}, arg280);
      }
      (arg280.nodes || []).forEach((arg302, arg303) => {
        if (typeof arg302 === "string") {
          fn13(v109 + " — الخانة " + (arg303 + 1), arg280.nodes, arg303, {}, arg280);
        }
      });
    }
    if (arg280.type === "match") {
      arg280.pairs.forEach((arg304, arg305) => {
        fn13(v109 + " — العبارة " + (arg305 + 1), arg304, "a", {}, arg280);
        fn13(v109 + " — الإجابة " + (arg305 + 1), arg304, "b", {}, arg280);
      });
      const v117 = arg280.pairs.map(arg306 => TTLint2.sig(arg306.b)).filter(Boolean);
      const v118 = v117.findIndex((arg307, arg308) => v117.indexOf(arg307) !== arg308);
      if (v118 >= 0) {
        fn14(arg280, v109, "إجابتان متطابقتان في «صِل»؛ قد يصل الطالب العبارة نفسها بإجابتين", arg280.pairs.map(arg309 => arg309.b).join(" / "));
      }
      if (arg280.pairs.length < 3) {
        fn14(arg280, v109, "سؤال «صِل» بأقل من 3 أزواج", "", "warn");
      }
    }
    if (arg280.type === "fill") {
      const v119 = v110.reduce((arg310, arg311) => arg310 + (String(arg311.text).match(/\.{3,}|…|_{3,}/g) || []).length, 0);
      const v120 = String(arg280.bank || "").split(/[،,؛;\n]+/).map(arg312 => arg312.trim()).filter(Boolean);
      if (v120.length && v120.length < v119) {
        fn14(arg280, v109, "كلمات البنك (" + v120.length + ") أقل من الفراغات (" + v119 + ")", arg280.bank);
      }
      v110.forEach((arg313, arg314) => {
        if ((String(arg313.text).match(/\.{3,}|…|_{3,}/g) || []).length > 2) {
          fn14(arg280, v109 + " — العبارة " + (arg314 + 1), "أكثر من فراغين في جملة واحدة؛ قد يصعب على الطالب", arg313.text, "warn");
        }
      });
    }
    if (arg280.type === "correct") {
      v110.forEach((arg315, arg316) => {
        if ((String(arg315.text).match(/\*[^*]+\*/g) || []).length > 1) {
          fn14(arg280, v109 + " — العبارة " + (arg316 + 1), "أكثر من كلمة تحتها خط في عبارة واحدة", arg315.text, "warn");
        }
      });
    }
    if (arg280.type === "tf" && v110.length >= 4) {
      const v121 = v110.map(arg317 => arg317.answer).filter(arg318 => arg318 === true || arg318 === false);
      if (v121.length === v110.length && v121.every(arg319 => arg319 === v121[0])) {
        fn14(arg280, v109, "كل العبارات " + (v121[0] ? "صحيحة" : "خاطئة"), "", "warn");
      }
    }
    if (marksOn() && num(arg280.marks) > 0 && showsBranches(arg280) && num(arg280.marks) * 2 % branchCount(arg280) !== 0) {
      fn14(arg280, v109, "الدرجة " + halfTxt(num(arg280.marks)) + " لا تتوزع بالتساوي على " + branchCount(arg280) + " فروع", "", "warn");
    }
  });
  if (!sheet.questions.some(arg320 => arg320.type !== "mcq" && arg320.type !== "tf") && sheet.questions.length >= 3) {
    fn14(null, "الورقة", "كل الأسئلة اختيار أو صح وخطأ؛ أضف سؤالًا مكتوبًا إن ناسب الدرس", "", "info");
  }
  return list7;
}
function runLint(arg321) {
  if (window.TTLint) {
    return window.TTLint.show(lintSheet(), {
      title: "تدقيق الورقة",
      forExport: arg321,
      goText: "متابعة التصدير",
      note: "وللتدقيق الإملائي الكامل افتح الملف في Word: مراجعة ← تدقيق إملائي ونحوي.",
      onFixed: () => {
        renderQuestions();
        changed();
      }
    });
  } else {
    return Promise.resolve(true);
  }
}
async function exportWord(arg322) {
  showError("");
  normalizeAll();
  renderQuestions();
  updateCounter();
  updatePlan();
  const v122 = validate();
  if (v122.length) {
    showError(v122.join("\n"));
    return false;
  }
  if (!(await runLint(true))) {
    return false;
  }
  document.body.classList.add("busy");
  setStatus("جارٍ إنشاء ملف Word…");
  await new Promise(arg323 => setTimeout(arg323, 30));
  try {
    const v123 = engineSheet();
    const obj3 = {
      app: "awraq",
      v: 1,
      sheet: sheet,
      profile: {
        school: profile.school,
        teacher: profile.teacher,
        subject: profile.subject,
        closing: profile.closing
      }
    };
    const list8 = [];
    if (arg322 && arg322.length) {
      const v125 = arg322.map((arg324, arg325) => ({
        model: sheet.ab ? arg325 % 2 ? "B" : "A" : undefined,
        student: {
          name: arg324.name,
          section: arg324.section || ""
        }
      }));
      if (!sheet.grade && arg322[0].grade) {
        v123.grade = arg322[0].grade;
      }
      list8.push({
        copies: v125,
        suffix: " (بالأسماء)"
      });
      list8.push({
        copies: null,
        suffix: " (بدون اسم)"
      });
    } else if (sheet.ab) {
      list8.push({
        copies: [{
          model: "A"
        }, {
          model: "B"
        }],
        suffix: " - نموذجان"
      });
    } else {
      list8.push({
        copies: null,
        suffix: ""
      });
    }
    const fn16 = arg326 => arg326 === 2 ? "نسختان" : arg326 <= 10 ? arg326 + " نسخ" : arg326 + " نسخة";
    const fn17 = arg327 => arg327 === 1 ? "صفحة واحدة" : arg327 === 2 ? "صفحتان" : arg327 <= 10 ? arg327 + " صفحات" : arg327 + " صفحة";
    let str3 = "";
    const list9 = [];
    for (const v126 of list8) {
      const result2 = await E.buildDocx(v123, assets(), {
        ...engineOpts(),
        data: obj3,
        copies: v126.copies
      });
      const v127 = safeName(sheetFileBase() + v126.suffix) + ".docx";
      let str4 = "";
      if (LOCAL.on) {
        try {
          str4 = (await LOCAL.exportDocx(result2.bytes, v127, profile.subject || "أوراق عامة")).path;
        } catch (v128) {
          console.warn(v128);
          download(result2.bytes, v127, DOCX);
        }
      } else {
        download(result2.bytes, v127, DOCX);
      }
      if (str4 && !str3) {
        str3 = str4;
      }
      addRecent(v127);
      list9.push({
        name: v127,
        r: result2,
        multi: !!v126.copies
      });
    }
    const v124 = sheet.kind + "|" + (profile.subject || "");
    profile.numbers[v124] = Math.max(profile.numbers[v124] || 0, +sheet.number || 0);
    saveNow();
    if (list9.length > 1) {
      setStatus("تم إنشاء ملفين: " + list9[0].name + " (" + fn16(list9[0].r.copies) + ")، و" + list9[1].name, "ok");
    } else {
      const v129 = list9[0];
      setStatus("تم إنشاء الملف: " + v129.name + (v129.multi ? " (" + fn16(v129.r.copies) + "، " + fn17(v129.r.totalPages) + ")" : ""), "ok");
    }
    if (str3) {
      $("status").append(" ", el("button", {
        type: "button",
        class: "mini ok-folder",
        text: "فتح المجلد",
        onclick: () => LOCAL.open(str3)
      }));
    }
    if (str3 && LOCAL.exported) {
      LOCAL.exported(list9.map(arg328 => arg328.name), str3);
    }
    return true;
  } catch (v130) {
    console.error(v130);
    showError("تعذر إنشاء ملف Word: " + v130.message);
    setStatus("");
    return false;
  } finally {
    document.body.classList.remove("busy");
  }
}
function newSheet() {
  if (sheet.questions.length) {
    remember("مُسحت أسئلة الورقة");
  }
  const obj4 = {
    lang: sheet.lang,
    kind: sheet.kind,
    grade: sheet.grade,
    pages: sheet.pages,
    timeMin: sheet.timeMin,
    total: sheet.total,
    showSeat: sheet.showSeat,
    gradesOn: sheet.gradesOn,
    showTime: sheet.showTime,
    bigFont: sheet.bigFont,
    ab: sheet.ab,
    closingFit: sheet.closingFit,
    duplex: sheet.duplex,
    gap: sheet.gap,
    lineDelta: sheet.lineDelta,
    compress: sheet.compress
  };
  Object.assign(sheet, blankSheet(), obj4, {
    number: suggestNumber(sheet.kind)
  });
  syncForm();
  changed(true);
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
function syncForm() {
  const fn18 = (arg329, arg330) => {
    const v131 = $(arg329);
    if (v131.type === "checkbox") {
      v131.checked = !!arg330;
    } else {
      v131.value = arg330 == null ? "" : arg330;
    }
  };
  fn18("number", sheet.number);
  fn18("lesson", sheet.lesson);
  fn18("grade", sheet.grade);
  fn18("pages", String(sheet.pages || 1));
  fn18("time_min", sheet.timeMin);
  fn18("show_time", sheet.showTime);
  fn18("grades_on", sheet.gradesOn);
  fn18("show_seat", sheet.showSeat);
  fn18("big_font", sheet.bigFont);
  fn18("ab_on", sheet.ab);
  fn18("duplex_on", sheet.duplex);
  fn18("gap_mode", sheet.gap || "normal");
  fn18("line_delta", String(sheet.lineDelta || 0));
  fn18("compress_on", !!sheet.compress);
  for (const [v132, v133] of [["lang_seg", sheet.lang], ["kind_seg", sheet.kind]]) {
    $(v132).querySelectorAll("button").forEach(arg331 => arg331.classList.toggle("on", arg331.dataset.v === v133));
  }
  applyKind();
}
function focusCard(arg332) {
  const v134 = document.querySelector("[data-qid=\"" + arg332 + "\"]");
  if (v134) {
    v134.scrollIntoView({
      block: "nearest"
    });
  }
}
const undoStack = [];
let toastTimer = 0;
function remember(arg333) {
  undoStack.push(JSON.stringify(sheet));
  if (undoStack.length > 15) {
    undoStack.shift();
  }
  toast(arg333 + ".", "تراجع", undo);
}
function undo() {
  const v135 = undoStack.pop();
  if (!v135) {
    return;
  }
  const v136 = JSON.parse(v135);
  for (const v137 of Object.keys(sheet)) {
    delete sheet[v137];
  }
  Object.assign(sheet, v136);
  syncForm();
  changed(true);
  toast("تم التراجع.");
}
function toast(arg334, arg335, arg336) {
  const toastEl = $("toast");
  toastEl.replaceChildren(el("span", {
    text: arg334
  }), arg335 ? el("button", {
    type: "button",
    class: "mini",
    text: arg335,
    onclick: () => {
      toastEl.hidden = true;
      arg336();
    }
  }) : null);
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, arg335 ? 10000 : 3000);
}
let bank = store.get(STORE.bank) || [];
function saveBank() {
  if (!store.set(STORE.bank, bank)) {
    showError("امتلأت مساحة الحفظ في المتصفح. احذف بعض أسئلة البنك (خاصة التي فيها صور).");
  }
}
function qSummary(arg337) {
  const v138 = (arg337.items || [])[0] || {};
  const v139 = arg337.title || arg337.stem || v138.stem || v138.text || v138.term || arg337.pairs && arg337.pairs[0] && arg337.pairs[0].a || arg337.passage || (arg337.cats || []).join("، ") || (arg337.nodes || []).filter(Boolean).join("، ") || arg337.tree && arg337.tree.text || "";
  return String(v139).replace(/\[\[(.+?)\]\]/g, "$1").slice(0, 140) || "(بلا نص)";
}
function bankAdd(arg338) {
  const v140 = Date.now();
  for (const v141 of arg338) {
    const v142 = JSON.parse(JSON.stringify(v141));
    delete v142.id;
    bank.unshift({
      id: newId(),
      at: v140,
      subject: profile.subject || "",
      lesson: sheet.lesson || "",
      grade: sheet.grade || "",
      type: v141.type,
      q: v142
    });
  }
  saveBank();
  toast(arg338.length === 1 ? "حُفظ السؤال في بنك الأسئلة." : "حُفظت " + arg338.length + " أسئلة في بنك الأسئلة.");
  if ($("bankDialog").open) {
    renderBank();
  }
}
function openBank() {
  const list10 = [...new Set(bank.map(arg339 => arg339.subject).filter(Boolean))];
  $("bankSubject").replaceChildren(el("option", {
    value: "",
    text: "كل المواد"
  }), ...list10.map(arg340 => el("option", {
    value: arg340,
    text: arg340,
    selected: arg340 === profile.subject
  })));
  $("bankType").replaceChildren(el("option", {
    value: "",
    text: "كل الأنواع"
  }), ...Object.entries(QTYPES).map(([arg341, arg342]) => el("option", {
    value: arg341,
    text: arg342.name
  })));
  renderBank();
  $("bankDialog").showModal();
}
function renderBank() {
  const v143 = $("bankSearch").value.trim();
  const v144 = $("bankSubject").value;
  const v145 = $("bankType").value;
  const v146 = bank.filter(arg343 => (!v144 || arg343.subject === v144) && (!v145 || arg343.type === v145) && (!v143 || JSON.stringify(arg343.q).includes(v143) || arg343.lesson.includes(v143)));
  $("bankNote").textContent = bank.length ? v146.length + " من " + bank.length + " سؤالًا في البنك." : "البنك فارغ. احفظ سؤالًا بزر الإشارة المرجعية في بطاقة السؤال، أو اضغط «حفظ كل أسئلة الورقة».";
  $("bankList").replaceChildren(...v146.map(arg344 => el("div", {
    class: "bank-item"
  }, el("div", {
    class: "grow"
  }, el("span", {
    class: "q-type",
    text: QTYPES[arg344.type] ? QTYPES[arg344.type].name : arg344.type
  }), el("b", {
    text: " " + qSummary(arg344.q)
  }), el("small", {
    text: [arg344.subject, arg344.lesson, arg344.grade && "الصف " + arg344.grade, new Date(arg344.at).toLocaleDateString("ar")].filter(Boolean).join(" · ")
  })), el("button", {
    type: "button",
    class: "mini primary",
    text: "إضافة إلى الورقة",
    onclick: () => {
      const obj5 = {
        ...JSON.parse(JSON.stringify(arg344.q)),
        id: newId()
      };
      if (!marksOn()) {
        obj5.marks = obj5.marks || 0;
      }
      sheet.questions.push(obj5);
      changed(true);
      toast("أُضيف السؤال إلى الورقة.");
    }
  }), ibtn("trash", "حذف من البنك", () => {
    bank = bank.filter(arg345 => arg345 !== arg344);
    saveBank();
    renderBank();
  }, "ibtn sm danger"))));
}
function loadSheet(arg346, arg347) {
  remember(arg347 || "فُتحت ورقة");
  for (const v147 of Object.keys(sheet)) {
    delete sheet[v147];
  }
  Object.assign(sheet, blankSheet(), JSON.parse(JSON.stringify(arg346)));
  sheet.questions.forEach(arg348 => {
    if (!arg348.id) {
      arg348.id = newId();
    }
  });
  syncForm();
  changed(true);
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
async function openDocx(arg349) {
  try {
    const result3 = await E.readDocx(new Uint8Array(await arg349.arrayBuffer()), {
      JSZip: window.JSZip
    });
    if (!result3 || result3.app !== "awraq" || !result3.sheet) {
      showError("هذا الملف لم يُصدَّر من معد أوراق العمل، فلا يمكن فتحه للتعديل. تُفتح الملفات التي صدّرتها الأداة فقط.");
      return;
    }
    loadSheet(result3.sheet, "فُتحت الورقة «" + arg349.name + "»");
    setStatus("فُتحت الورقة: " + arg349.name, "ok");
  } catch (v148) {
    console.error(v148);
    showError("تعذر فتح الملف. تأكد أنه ملف Word ‎(.docx)‎ صدّرته الأداة.");
  }
}
function addRecent(arg350) {
  let v149 = store.get(STORE.recent) || [];
  v149 = [{
    at: Date.now(),
    name: arg350,
    sheet: JSON.parse(JSON.stringify(sheet))
  }, ...v149.filter(arg351 => arg351.name !== arg350)].slice(0, 10);
  while (v149.length && !store.set(STORE.recent, v149)) {
    v149.pop();
  }
}
function openRecent() {
  const v150 = store.get(STORE.recent) || [];
  $("recentList").replaceChildren(...(v150.length ? v150.map((arg352, arg353) => el("div", {
    class: "bank-item"
  }, el("div", {
    class: "grow"
  }, el("b", {
    text: arg352.name.replace(/\.docx$/, "")
  }), el("small", {
    text: (arg352.sheet.questions || []).length + " أسئلة · " + new Date(arg352.at).toLocaleString("ar")
  })), el("button", {
    type: "button",
    class: "mini primary",
    text: "فتح",
    onclick: () => {
      $("recentDialog").close();
      loadSheet(arg352.sheet, "فُتحت الورقة «" + arg352.name + "»");
    }
  }), ibtn("trash", "حذف من القائمة", () => {
    v150.splice(arg353, 1);
    store.set(STORE.recent, v150);
    openRecent();
  }, "ibtn sm danger"))) : [el("p", {
    class: "empty-q",
    text: "لا توجد أوراق بعد. تظهر هنا الأوراق بعد تصديرها."
  })]));
  if (!$("recentDialog").open) {
    $("recentDialog").showModal();
  }
}
function backup() {
  const obj6 = {
    app: "awraq-backup",
    v: 1,
    at: new Date().toISOString(),
    profile: profile,
    draft: sheet,
    bank: bank,
    recent: store.get(STORE.recent) || [],
    rosters: store.get(STORE.rosters) || []
  };
  const date = new Date();
  const v151 = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  const v152 = "نسخة احتياطية - معد أوراق العمل - " + v151 + ".json";
  if (LOCAL.on) {
    LOCAL.backup(JSON.stringify(obj6), v152).then(arg354 => {
      setStatus("حُفظت النسخة الاحتياطية في مجلد «البيانات\\نسخ احتياطية». انسخها إلى ذاكرة خارجية للاحتياط.", "ok");
      $("status").append(" ", el("button", {
        type: "button",
        class: "mini",
        text: "فتح المجلد",
        onclick: () => LOCAL.open(arg354.path)
      }));
    }).catch(() => download(new TextEncoder().encode(JSON.stringify(obj6)), v152, "application/json"));
    return;
  }
  download(new TextEncoder().encode(JSON.stringify(obj6)), v152, "application/json");
  setStatus("حُفظت النسخة الاحتياطية في مجلد التنزيلات. احتفظ بها في مكان آمن.", "ok");
}
async function restore(arg355) {
  try {
    const v153 = JSON.parse(await arg355.text());
    if (!v153 || v153.app !== "awraq-backup") {
      throw new Error("x");
    }
    if (!confirm("استعادة النسخة الاحتياطية؟ ستحل محل بيانات المدرسة والورقة الحالية وبنك الأسئلة والكشوف على هذا الجهاز.")) {
      return;
    }
    store.set(STORE.profile, v153.profile);
    store.set(STORE.draft, v153.draft);
    store.set(STORE.bank, v153.bank || []);
    store.set(STORE.recent, v153.recent || []);
    store.set(STORE.rosters, v153.rosters || []);
    window.removeEventListener("beforeunload", saveNow);
    setTimeout(() => location.reload(), LOCAL.on ? 1500 : 0);
  } catch (v154) {
    showError("هذا الملف ليس نسخة احتياطية من معد أوراق العمل.");
  }
}
let rosters = store.get(STORE.rosters) || [];
let rosterId = rosters.length ? rosters[0].id : null;
const rv = {
  sort: "row",
  dir: 1,
  section: "",
  q: ""
};
const curRoster = () => rosters.find(arg356 => arg356.id === rosterId) || null;
function saveRosters() {
  if (!store.set(STORE.rosters, rosters)) {
    showError("تعذر حفظ الكشف في المتصفح.");
  }
}
function addRoster(arg357, arg358) {
  const v155 = Roster.detect(arg358);
  if (v155.cols.name < 0 && v155.width === 1) {
    v155.cols.name = 0;
  }
  const obj7 = {
    id: newId(),
    name: arg357,
    at: Date.now(),
    rows: v155.rows,
    header: v155.header,
    width: v155.width,
    cols: v155.cols,
    sel: {},
    lo: 50,
    hi: 85
  };
  const v156 = Roster.students(v155, obj7.cols);
  if (!v156.length && v155.cols.name < 0) {
    obj7.cols.name = -1;
  }
  obj7.full = Roster.fullMark(v156);
  autoSelect(obj7);
  rosters.unshift(obj7);
  rosterId = obj7.id;
  saveRosters();
  renderRoster();
}
function rosterStudents(arg359) {
  return Roster.students({
    rows: arg359.rows
  }, arg359.cols);
}
function groupOf(arg360, arg361) {
  if (arg361.score == null || arg360.cols.score < 0) {
    return "";
  }
  const v157 = arg361.score * 100 / (arg360.full || 100);
  if (v157 < arg360.lo) {
    return "support";
  } else if (v157 >= arg360.hi) {
    return "enrichment";
  } else {
    return "";
  }
}
function autoSelect(arg362) {
  const v158 = rosterStudents(arg362);
  arg362.sel = {};
  const v159 = arg362.cols.score >= 0;
  v158.forEach(arg363 => {
    arg362.sel[arg363.id] = v159 ? groupOf(arg362, arg363) === sheet.kind : true;
  });
}
async function rosterFromFile(arg364) {
  try {
    const result4 = await Roster.readFile(arg364.name, new Uint8Array(await arg364.arrayBuffer()), window.JSZip);
    if (!result4.length) {
      throw new Error("لم أجد في الملف أسماء.");
    }
    addRoster(arg364.name.replace(/\.[^.]+$/, ""), result4);
  } catch (v160) {
    console.error(v160);
    rosterMsg(v160.message && /[ء-ي]/.test(v160.message) ? v160.message : "تعذر قراءة الكشف. جرّب ملف Excel ‎(.xlsx)‎ أو Word ‎(.docx)‎، أو الصق الأسماء.");
  }
}
function rosterMsg(arg365) {
  $("rosterBody").prepend(el("p", {
    class: "error-msg",
    text: arg365
  }));
}
function openRoster() {
  renderRoster();
  $("rosterDialog").showModal();
}
function renderRoster() {
  const rosterSavedEl = $("rosterSaved");
  rosterSavedEl.replaceChildren(...(rosters.length ? rosters.map(arg366 => el("option", {
    value: arg366.id,
    text: arg366.name,
    selected: arg366.id === rosterId
  })) : [el("option", {
    value: "",
    text: "لا توجد كشوف محفوظة"
  })]));
  $("rosterDelete").hidden = !rosters.length;
  const v161 = curRoster();
  const rosterBodyEl = $("rosterBody");
  if (!v161) {
    rosterBodyEl.replaceChildren(el("p", {
      class: "empty-q",
      text: "ارفع كشف الأسماء من Excel أو Word، أو الصق الأسماء. تحفظ الأداة الكشف على هذا الجهاز لتستخدمه مرة أخرى."
    }));
    return;
  }
  const fn19 = arg367 => v161.header && v161.header[arg367] ? v161.header[arg367] : "العمود " + (arg367 + 1) + (v161.rows[0] && v161.rows[0][arg367] ? " (" + String(v161.rows[0][arg367]).slice(0, 16) + ")" : "");
  const fn20 = (arg368, arg369) => el("label", {}, arg369, el("select", {
    onchange: arg370 => {
      v161.cols[arg368] = +arg370.target.value;
      if (arg368 === "score") {
        v161.full = Roster.fullMark(rosterStudents(v161));
      }
      if (arg368 === "score" || arg368 === "name") {
        autoSelect(v161);
      }
      saveRosters();
      renderRoster();
    }
  }, el("option", {
    value: -1,
    text: "— لا يوجد —"
  }), ...Array.from({
    length: v161.width
  }, (arg371, arg372) => el("option", {
    value: arg372,
    selected: v161.cols[arg368] === arg372,
    text: fn19(arg372)
  }))));
  const v162 = el("details", {
    class: "roster-map",
    open: v161.cols.name < 0
  }, el("summary", {
    text: v161.cols.name < 0 ? "أي عمود هو الاسم؟" : "أعمدة الكشف (تعرّفت عليها الأداة تلقائيًا، ويمكنك تغييرها)"
  }), el("div", {
    class: "grid4"
  }, fn20("name", "الاسم"), fn20("gs", "الصف والشعبة معًا"), fn20("grade", "الصف"), fn20("section", "الشعبة"), fn20("score", "الدرجة")));
  if (v161.cols.name < 0) {
    rosterBodyEl.replaceChildren(v162, el("p", {
      class: "note warn",
      text: "لم أتعرف على عمود الأسماء. اختره من القائمة أعلاه."
    }));
    return;
  }
  const v163 = rosterStudents(v161);
  const v164 = v161.cols.score >= 0;
  const v165 = KIND_AR[sheet.kind];
  let v166 = null;
  if (v164) {
    const fn23 = (arg373, arg374) => el("input", {
      type: "number",
      min: 0,
      max: 1000,
      value: arg373,
      class: "num-in",
      onchange: arg375 => {
        arg374(+arg375.target.value);
        saveRosters();
        renderRoster();
      }
    });
    const v170 = v163.filter(arg376 => groupOf(v161, arg376) === "support").length;
    const v171 = v163.filter(arg377 => groupOf(v161, arg377) === "enrichment").length;
    v166 = el("div", {
      class: "roster-dist"
    }, el("span", {}, "الدرجة العظمى ", fn23(v161.full, arg378 => v161.full = arg378 || 100)), el("span", {}, "الدعم: أقل من ", fn23(v161.lo, arg379 => v161.lo = arg379), "%", el("small", {
      text: " (" + v170 + ")"
    })), el("span", {}, "الإثراء: من ", fn23(v161.hi, arg380 => v161.hi = arg380), "% فأعلى", el("small", {
      text: " (" + v171 + ")"
    })), el("button", {
      type: "button",
      class: "mini primary",
      text: "تحديد طلاب " + v165,
      onclick: () => {
        autoSelect(v161);
        saveRosters();
        renderRoster();
      }
    }));
  }
  const list11 = [...new Set(v163.map(arg381 => arg381.section).filter(Boolean))];
  const v167 = el("div", {
    class: "roster-filter"
  }, el("input", {
    placeholder: "بحث بالاسم",
    value: rv.q,
    oninput: arg382 => {
      rv.q = arg382.target.value;
      fn22();
    }
  }), list11.length > 1 ? el("select", {
    onchange: arg383 => {
      rv.section = arg383.target.value;
      fn22();
    }
  }, el("option", {
    value: "",
    text: "كل الشعب"
  }), ...list11.map(arg384 => el("option", {
    value: arg384,
    selected: rv.section === arg384,
    text: "الشعبة " + arg384
  }))) : null, el("button", {
    type: "button",
    class: "mini soft",
    text: "تحديد الظاهر",
    onclick: () => {
      fn21().forEach(arg385 => v161.sel[arg385.id] = true);
      saveRosters();
      fn22();
    }
  }), el("button", {
    type: "button",
    class: "mini soft",
    text: "إلغاء تحديد الظاهر",
    onclick: () => {
      fn21().forEach(arg386 => v161.sel[arg386.id] = false);
      saveRosters();
      fn22();
    }
  }));
  const v168 = el("div", {
    class: "roster-table"
  });
  const v169 = el("p", {
    class: "note roster-count"
  });
  const obj8 = {
    support: "دعم",
    enrichment: "إثراء",
    "": "—"
  };
  function fn21() {
    let v172 = v163.filter(arg387 => (!rv.section || arg387.section === rv.section) && (!rv.q || arg387.name.includes(rv.q.trim())));
    const v173 = {
      name: arg388 => arg388.name,
      section: arg389 => arg389.grade + " " + String(arg389.section).padStart(3, "0"),
      score: arg390 => arg390.score == null ? -1 : arg390.score,
      row: arg391 => +arg391.id.slice(1)
    }[rv.sort];
    v172 = v172.slice().sort((arg392, arg393) => {
      const v174 = v173(arg392);
      const v175 = v173(arg393);
      return (v174 < v175 ? -1 : v174 > v175 ? 1 : 0) * rv.dir;
    });
    return v172;
  }
  function fn22() {
    const fn24 = (arg394, arg395) => el("th", {
      class: "sortable" + (rv.sort === arg394 ? " on" : ""),
      onclick: () => {
        rv.dir = rv.sort === arg394 ? -rv.dir : 1;
        rv.sort = arg394;
        fn22();
      }
    }, arg395, rv.sort === arg394 ? rv.dir > 0 ? " ▲" : " ▼" : "");
    const v176 = fn21().map(arg396 => el("tr", {
      class: v161.sel[arg396.id] ? "on" : ""
    }, el("td", {}, el("input", {
      type: "checkbox",
      checked: !!v161.sel[arg396.id],
      "aria-label": arg396.name,
      onchange: arg397 => {
        v161.sel[arg396.id] = arg397.target.checked;
        saveRosters();
        fn22();
      }
    })), el("td", {
      text: arg396.name
    }), el("td", {
      text: [arg396.grade, arg396.section].filter(Boolean).join(" / ")
    }), v164 ? el("td", {
      text: arg396.score == null ? "" : arg396.score
    }) : null, v164 ? el("td", {
      class: "g-" + (groupOf(v161, arg396) || "none"),
      text: obj8[groupOf(v161, arg396)]
    }) : null));
    v168.replaceChildren(el("table", {}, el("thead", {}, el("tr", {}, el("th", {
      text: ""
    }), fn24("name", "الاسم"), fn24("section", "الصف / الشعبة"), v164 ? fn24("score", "الدرجة") : null, v164 ? el("th", {
      text: "المجموعة"
    }) : null)), el("tbody", {}, ...v176)));
    const v177 = v163.filter(arg398 => v161.sel[arg398.id]).length;
    v169.textContent = "المحدد: " + v177 + " من " + v163.length + ". يخرج ملف واحد فيه ورقة (" + v165 + ") باسم كل طالب محدد" + (sheet.ab ? "، بالنموذجين (أ) و(ب) بالتناوب" : "") + "، ولكل ورقة ترقيم صفحات مستقل.";
    $("rosterExport").disabled = !v177;
  }
  rosterBodyEl.replaceChildren(v162, ...(v166 ? [v166] : []), v167, v168, v169);
  fn22();
}
async function rosterExport() {
  const v178 = curRoster();
  if (!v178) {
    return;
  }
  const v179 = rosterStudents(v178);
  const v180 = {
    name: arg399 => arg399.name,
    section: arg400 => arg400.grade + " " + String(arg400.section).padStart(3, "0"),
    score: arg401 => arg401.score == null ? -1 : arg401.score,
    row: arg402 => +arg402.id.slice(1)
  }[rv.sort];
  const v181 = v179.filter(arg403 => v178.sel[arg403.id]).sort((arg404, arg405) => {
    const v182 = v180(arg404);
    const v183 = v180(arg405);
    return (v182 < v183 ? -1 : v182 > v183 ? 1 : 0) * rv.dir;
  });
  if (!v181.length) {
    return;
  }
  $("rosterDialog").close();
  await exportWord(v181);
}
function init() {
  paintIcons();
  initForm();
  normalizeAll();
  renderQuestions();
  updateCounter();
  updatePlan();
  renderGroups($("addGroups"), arg406 => addQuestion(arg406), true);
  renderGroups($("addDialogGroups"), arg407 => {
    $("addDialog").close();
    addQuestion(arg407, addAt);
  }, false);
  $("addMobileBtn").onclick = () => openAdd(null);
  $("addClose").onclick = () => $("addDialog").close();
  for (const v184 of ["previewBtn", "previewBtn2"]) {
    $(v184).onclick = preview;
  }
  $("lintBtn").onclick = () => {
    closeMenu();
    runLint(false);
  };
  for (const v185 of ["exportBtn", "exportBtn2", "previewExport"]) {
    $(v185).onclick = () => {
      if ($("previewDialog").open) {
        $("previewDialog").close();
      }
      exportWord();
    };
  }
  $("previewClose").onclick = () => $("previewDialog").close();
  $("newBtn").onclick = () => {
    closeMenu();
    newSheet();
  };
  $("openBtn").onclick = () => {
    closeMenu();
    $("openFile").click();
  };
  $("openFile").onchange = arg408 => {
    const v186 = arg408.target.files[0];
    arg408.target.value = "";
    if (v186) {
      openDocx(v186);
    }
  };
  $("recentBtn").onclick = () => {
    closeMenu();
    openRecent();
  };
  $("recentClose").onclick = () => $("recentDialog").close();
  $("bankBtn").onclick = () => {
    closeMenu();
    openBank();
  };
  $("bankClose").onclick = () => $("bankDialog").close();
  $("bankSaveAll").onclick = () => {
    if (sheet.questions.length) {
      bankAdd(sheet.questions);
    }
  };
  for (const v187 of ["bankSearch", "bankSubject", "bankType"]) {
    $(v187).addEventListener("input", renderBank);
  }
  $("backupBtn").onclick = () => {
    closeMenu();
    backup();
  };
  $("restoreBtn").onclick = () => {
    closeMenu();
    $("restoreFile").click();
  };
  $("restoreFile").onchange = arg409 => {
    const v188 = arg409.target.files[0];
    arg409.target.value = "";
    if (v188) {
      restore(v188);
    }
  };
  $("rosterBtn").onclick = openRoster;
  $("rosterClose").onclick = () => $("rosterDialog").close();
  $("rosterExport").onclick = rosterExport;
  $("rosterFileBtn").onclick = () => $("rosterFile").click();
  $("rosterFile").onchange = arg410 => {
    const v189 = arg410.target.files[0];
    arg410.target.value = "";
    if (v189) {
      rosterFromFile(v189);
    }
  };
  $("rosterPasteBtn").onclick = () => {
    $("rosterPaste").hidden = !$("rosterPaste").hidden;
    if (!$("rosterPaste").hidden) {
      $("rosterPasteText").focus();
    }
  };
  $("rosterPasteOk").onclick = () => {
    const v190 = Roster.parseText($("rosterPasteText").value);
    if (!v190.length) {
      return;
    }
    addRoster("أسماء ملصوقة " + new Date().toLocaleDateString("ar"), v190);
    $("rosterPasteText").value = "";
    $("rosterPaste").hidden = true;
  };
  $("rosterSaved").onchange = arg411 => {
    rosterId = arg411.target.value;
    renderRoster();
  };
  $("rosterDelete").onclick = () => {
    const v191 = curRoster();
    if (!v191 || !confirm("حذف الكشف «" + v191.name + "» من هذا الجهاز؟")) {
      return;
    }
    rosters = rosters.filter(arg412 => arg412 !== v191);
    rosterId = rosters.length ? rosters[0].id : null;
    saveRosters();
    renderRoster();
  };
  document.addEventListener("keydown", arg413 => {
    if ((arg413.ctrlKey || arg413.metaKey) && arg413.key.toLowerCase() === "z" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && undoStack.length) {
      arg413.preventDefault();
      undo();
    }
  });
  const fn25 = (arg414, arg415, arg416) => {
    arg414.forEach(arg417 => $(arg417).onclick = () => {
      closeMenu();
      $(arg415).showModal();
    });
    $(arg416).onclick = () => $(arg415).close();
  };
  fn25(["contactBtn", "contactLink"], "contactDialog", "contactClose");
  fn25(["toolsBtn", "toolsLink"], "toolsDialog", "toolsClose");
  $("copyMailBtn").onclick = async () => {
    try {
      await navigator.clipboard.writeText("m.alnatsheh0701@education.qa");
      $("copyMsg").textContent = "تم نسخ الإيميل.";
    } catch {
      $("copyMsg").textContent = "انسخ الإيميل يدويًا من الأعلى.";
    }
  };
  window.addEventListener("beforeunload", saveNow);
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => null);
  }
}
function closeMenu() {
  document.querySelectorAll("details.menu").forEach(arg418 => arg418.open = false);
}
init();