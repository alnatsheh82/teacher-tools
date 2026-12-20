/* معد الاختبارات المدرسية — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
'use strict';

const $ = arg => document.getElementById(arg);
const E = window.ExamEngine;
const DOMAINS = E.DOMAINS;
const ORD = E.ORDINALS;
const BL = E.BRANCH_LETTERS;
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
  plus: "<path d=\"M12 5v14M5 12h14\"/>",
  up: "<path d=\"M12 19V5M6 11l6-6 6 6\"/>",
  down: "<path d=\"M12 5v14M6 13l6 6 6-6\"/>",
  trash: "<path d=\"M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3\"/>",
  copy: "<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3\"/>",
  book: "<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 19V5M8 7h7\"/>",
  x: "<path d=\"M6 6l12 12M18 6L6 18\"/>",
  minus: "<path d=\"M5 12h14\"/>",
  t_mcq: "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  t_free: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
  t_compare: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M12 4v16M3 10h18\"/>",
  t_fill: "<path d=\"M4 15h3M10.5 15h3M17 15h3\"/><path d=\"M4 9h16\"/>",
  eye: "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"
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
  return String(arg12 || "").replace(/[٠-٩]/g, arg13 => "٠١٢٣٤٥٦٧٨٩".indexOf(arg13)).replace(/[۰-۹]/g, arg14 => "۰۱۲۳۴۵۶۷۸۹".indexOf(arg14)).replace(/[٫،,]/g, ".");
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
const fmt = arg18 => {
  const v7 = half(num(arg18));
  return String(v7);
};
function schoolYear(arg19 = new Date()) {
  const v8 = arg19.getFullYear();
  const v9 = arg19.getMonth() + 1;
  if (v9 >= 8) {
    return v8 + "-" + (v8 + 1);
  } else {
    return v8 - 1 + "-" + v8;
  }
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
let uid = 1;
const newId = () => "x" + Date.now().toString(36) + uid++;
const STORE = {
  profile: "ikhtibar.profile.v1",
  draft: "ikhtibar.draft.v1",
  recent: "ikhtibar.recent.v1",
  specs: "ikhtibar.specs.v1"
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
  school: "",
  grade: "",
  year: "",
  duration: ""
}, store.get(STORE.profile) || {});
const newMcq = () => ({
  id: newId(),
  stem: "",
  choices: ["", "", "", ""],
  correct: -1,
  marks: exam.mcqMark || 2,
  noSort: false
});
const newBranch = () => ({
  id: newId(),
  type: "free",
  text: "",
  marks: 1,
  lines: 2,
  answer: "",
  prompt: "",
  cols: ["", ""],
  aspects: [""],
  cells: [["", ""]]
});
const newEssay = arg26 => ({
  id: newId(),
  branches: Array.from({
    length: arg26
  }, newBranch)
});
function blankExam() {
  return {
    examName: "",
    school: profile.school || "",
    grade: profile.grade || "",
    year: profile.year || schoolYear(),
    duration: profile.duration || "",
    mcqMark: 2,
    oral: {
      on: true,
      marks: 6
    },
    expectedTotal: "",
    expectedManual: false,
    mcq: DOMAINS.map(() => []),
    essay: DOMAINS.map(() => [])
  };
}
function normalize(arg27) {
  const v10 = blankExam();
  const v11 = Object.assign(v10, arg27 || {});
  v11.oral = Object.assign({
    on: true,
    marks: 6
  }, v11.oral || {});
  const v12 = arg27 && arg27.layout || {};
  v11.layout = {
    exam: {
      dom: Object.assign({}, (v12.exam || {}).dom)
    },
    key: {
      dom: Object.assign({}, (v12.key || {}).dom)
    }
  };
  v11.mcq = DOMAINS.map((arg28, arg29) => (arg27 && arg27.mcq && arg27.mcq[arg29] || []).map(arg30 => Object.assign(newMcqRaw(), arg30, {
    choices: [0, 1, 2, 3].map(arg31 => String((arg30.choices || [])[arg31] || ""))
  })));
  v11.essay = DOMAINS.map((arg32, arg33) => (arg27 && arg27.essay && arg27.essay[arg33] || []).map(arg34 => ({
    id: arg34.id || newId(),
    stem: String(arg34.stem || ""),
    imported: !!arg34.imported,
    topic: arg34.topic || "",
    slot: !!arg34.slot,
    branches: (arg34.branches || []).map(arg35 => normBranch(arg35))
  })));
  v11.spec = arg27 && arg27.spec ? arg27.spec : null;
  v11.gender = arg27 && arg27.gender || "auto";
  v11.year = String(v11.year || "").replace(/\s*[\/\\]\s*/g, "-").trim();
  return v11;
}
function newMcqRaw() {
  return {
    id: newId(),
    stem: "",
    choices: ["", "", "", ""],
    correct: -1,
    marks: 2,
    noSort: false
  };
}
function normBranch(arg36) {
  const v13 = Object.assign(newBranch(), arg36 || {});
  v13.cols = v13.cols && v13.cols.length >= 2 ? v13.cols.map(String) : ["", ""];
  v13.aspects = v13.aspects && v13.aspects.length ? v13.aspects.map(String) : [""];
  v13.cells = v13.aspects.map((arg37, arg38) => v13.cols.map((arg39, arg40) => String((arg36 && arg36.cells && arg36.cells[arg38] || [])[arg40] || "")));
  return v13;
}
let exam = normalize(store.get(STORE.draft));
let recent = store.get(STORE.recent) || [];
let saveTimer = null;
function saveNow() {
  clearTimeout(saveTimer);
  if (!store.set(STORE.draft, exam)) {
    showError("تعذر الحفظ التلقائي في المتصفح.");
  }
  profile.school = exam.school;
  profile.grade = exam.grade;
  profile.year = exam.year;
  profile.duration = exam.duration;
  store.set(STORE.profile, profile);
}
function changed() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 500);
  updateCounters();
  paintAnsDist();
  if (live.on) {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(liveRender, 1000);
  }
}
function setValue(arg41, arg42) {
  arg42 = arg42 == null ? "" : String(arg42);
  if (arg41.tagName === "SELECT" && arg42 && ![...arg41.options].some(arg43 => arg43.value === arg42)) {
    arg41.append(el("option", {
      value: arg42,
      text: arg42
    }));
  }
  arg41.value = arg42;
}
function bindField(arg44, arg45, arg46 = "input") {
  const v14 = $(arg44);
  setValue(v14, exam[arg45] || "");
  v14.addEventListener(arg46, () => {
    exam[arg45] = v14.value;
    changed();
  });
}
function syncForm() {
  for (const [v15, v16] of [["exam_name", "examName"], ["school", "school"], ["grade", "grade"], ["year", "year"], ["duration", "duration"]]) {
    setValue($(v15), exam[v16] || "");
  }
  if ($("expected_total")) {
    setValue($("expected_total"), exam.expectedTotal ? fmt(exam.expectedTotal) : "");
  }
  $("oral_on").checked = !!exam.oral.on;
  $("oral_marks").value = fmt(exam.oral.marks);
  $("oral_marks_wrap").hidden = !exam.oral.on;
  paintSeg();
  paintGender();
  paintSpecBox();
}
function paintSeg() {
  $("mcq_mark_seg").querySelectorAll("button").forEach(arg47 => arg47.classList.toggle("on", +arg47.dataset.v === +exam.mcqMark));
}
function initForm() {
  bindField("exam_name", "examName");
  bindField("school", "school");
  bindField("grade", "grade", "change");
  bindField("year", "year");
  bindField("duration", "duration");
  $("exam_name").addEventListener("change", () => {
    const v17 = $("exam_name").value;
    const v18 = /منتصف/.test(v17) ? 1 : /نهاية|ملحق|الدور الثاني/.test(v17) ? 2 : null;
    if (v18 && v18 !== +exam.mcqMark) {
      setMcqMark(v18, true);
    }
  });
  $("mcq_mark_seg").addEventListener("click", arg48 => {
    const v19 = arg48.target.closest("button");
    if (!v19) {
      return;
    }
    setMcqMark(+v19.dataset.v, true);
  });
  $("oral_on").addEventListener("change", () => {
    exam.oral.on = $("oral_on").checked;
    $("oral_marks_wrap").hidden = !exam.oral.on;
    changed();
  });
  $("oral_marks").addEventListener("input", () => {
    exam.oral.marks = num($("oral_marks").value);
    changed();
  });
  $("oral_marks").addEventListener("change", () => {
    exam.oral.marks = half(num($("oral_marks").value));
    $("oral_marks").value = fmt(exam.oral.marks);
    changed();
  });
  syncForm();
}
function setMcqMark(arg49, arg50) {
  const v20 = +exam.mcqMark;
  exam.mcqMark = arg49;
  if (arg50) {
    exam.mcq.forEach(arg51 => arg51.forEach(arg52 => {
      if (+arg52.marks === v20 || !num(arg52.marks)) {
        arg52.marks = arg49;
      }
    }));
  }
  paintSeg();
  renderMcq();
  changed();
}
function renderDist() {
  const v21 = E.totals(exam);
  const list2 = [["الموضوعية", v21.mcqSum, "sum"], ...DOMAINS.map((arg53, arg54) => [arg53, v21.essayByDomain[arg54]])];
  if (exam.oral.on) {
    list2.push(["الشفوي", v21.oral, "oral"]);
  }
  list2.push(["المجموع", v21.total, "total"]);
  const distEl = $("dist");
  distEl.replaceChildren(el("tr", {}, el("th", {
    text: "السؤال"
  }), el("th", {
    text: "الدرجة الكلية"
  })), ...list2.map(([arg55, arg56, arg57]) => el("tr", {
    class: arg57 || ""
  }, el("td", {
    text: arg55
  }), el("td", {
    text: fmt(arg56),
    class: !num(arg56) && arg57 !== "oral" ? "zero" : ""
  }))));
  paintExpected();
  $("qcount").textContent = "عدد الأسئلة: " + v21.nQuestions + " (" + v21.nMcq + " موضوعية، و" + v21.nEssay + " مقالية) — يُكتب في صفحة التعليمات.";
}
function updateCounters() {
  const v22 = E.totals(exam);
  $("marks_badge").textContent = "المجموع: " + fmt(v22.total);
  $("tab_mcq").textContent = v22.nMcq ? "(" + v22.nMcq + ")" : "";
  $("tab_essay").textContent = v22.nEssay ? "(" + v22.nEssay + ")" : "";
  $("mcq_counter").textContent = v22.nMcq + " سؤالًا — " + fmt(v22.mcqSum) + " درجة";
  $("essay_counter").textContent = v22.nEssay + " سؤالًا — " + fmt(v22.essaySum) + " درجة";
  document.querySelectorAll("[data-dsum]").forEach(arg58 => {
    const [v23, v24] = arg58.dataset.dsum.split(":");
    const v25 = v23 === "mcq" ? exam.mcq[v24].reduce((arg59, arg60) => arg59 + num(arg60.marks), 0) : v22.essayByDomain[v24];
    const v26 = v23 === "mcq" ? exam.mcq[v24].length : exam.essay[v24].length;
    arg58.textContent = v26 ? v26 + " " + (v26 === 1 ? "سؤال" : v26 === 2 ? "سؤالان" : "أسئلة") + " — " + fmt(v25) + " " + (v25 === 1 ? "درجة" : "درجات") : "لا أسئلة بعد";
    arg58.classList.toggle("empty", !v26);
  });
  document.querySelectorAll("[data-qsum]").forEach(arg61 => {
    const [v27, v28] = arg61.dataset.qsum.split(":");
    const v29 = exam.essay[v27][v28];
    if (!v29) {
      return;
    }
    arg61.textContent = "مجموع السؤال: " + fmt(v29.branches.reduce((arg62, arg63) => arg62 + num(arg63.marks), 0));
  });
  renderDist();
}
function input(arg64, arg65, arg66, arg67 = {}) {
  return el("input", {
    value: arg64 || "",
    placeholder: arg65,
    spellcheck: "true",
    lang: "ar",
    oninput: arg68 => arg66(arg68.target.value),
    ...arg67
  });
}
function area(arg69, arg70, arg71, arg72 = 2) {
  const v30 = el("textarea", {
    rows: arg72,
    placeholder: arg70,
    spellcheck: "true",
    lang: "ar",
    oninput: arg73 => {
      arg71(arg73.target.value);
      grow(arg73.target);
    }
  });
  v30.value = arg69 || "";
  requestAnimationFrame(() => grow(v30));
  const v31 = document.createDocumentFragment();
  v31.append(v30, livePreview(v30));
  return v31;
}
function grow(arg74) {
  arg74.style.height = "auto";
  arg74.style.height = Math.min(400, arg74.scrollHeight + 2) + "px";
}
function marksInput(arg75, arg76 = "marks") {
  const v32 = el("input", {
    class: "marks-in",
    inputmode: "decimal",
    value: fmt(arg75[arg76]),
    title: "الدرجة (بالأنصاف)"
  });
  v32.addEventListener("input", () => {
    arg75[arg76] = num(v32.value);
    changed();
  });
  v32.addEventListener("change", () => {
    arg75[arg76] = half(num(v32.value));
    v32.value = fmt(arg75[arg76]);
    changed();
  });
  return el("span", {
    class: "marks"
  }, el("span", {
    class: "marks-unit",
    text: "الدرجة"
  }), v32);
}
function linesSelect(arg77) {
  const v33 = el("select", {
    class: "lines-sel",
    title: "عدد أسطر الإجابة في ورقة الاختبار",
    onchange: arg78 => {
      arg77.lines = +arg78.target.value;
      changed();
    }
  }, ...[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(arg79 => el("option", {
    value: arg79,
    text: arg79 === 1 ? "سطر واحد" : arg79 === 2 ? "سطران" : arg79 + " أسطر"
  })));
  v33.value = String(arg77.lines || 2);
  return el("label", {
    class: "inline"
  }, "أسطر الإجابة ", v33);
}
let lastRemoved = null;
function toast(arg80, arg81, arg82) {
  const toastEl = $("toast");
  toastEl.replaceChildren(el("span", {
    text: arg80
  }), arg81 ? el("button", {
    type: "button",
    class: "mini",
    text: arg81,
    onclick: () => {
      toastEl.hidden = true;
      arg82();
    }
  }) : null);
  toastEl.hidden = false;
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.hidden = true;
  }, 7000);
}
function removeAt(arg83, arg84, arg85, arg86) {
  const [v34] = arg83.splice(arg84, 1);
  lastRemoved = {
    list: arg83,
    idx: arg84,
    item: v34
  };
  arg86();
  changed();
  toast("حُذف " + arg85 + ".", "تراجع", () => {
    if (!lastRemoved) {
      return;
    }
    lastRemoved.list.splice(lastRemoved.idx, 0, lastRemoved.item);
    lastRemoved = null;
    arg86();
    changed();
  });
}
function moveQ(arg87, arg88, arg89, arg90) {
  const v35 = exam[arg87];
  const v36 = arg89 + arg90;
  if (v36 >= 0 && v36 < v35[arg88].length) {
    [v35[arg88][arg89], v35[arg88][v36]] = [v35[arg88][v36], v35[arg88][arg89]];
    renderAll();
    changed();
    focusCard(arg87, arg88, v36);
    return;
  }
  const v37 = arg88 + arg90;
  if (v37 < 0 || v37 >= v35.length) {
    return;
  }
  if (!confirm("هذا " + (arg90 < 0 ? "أول" : "آخر") + " سؤال في مجال «" + DOMAINS[arg88] + "».\nهل تنقله إلى مجال «" + DOMAINS[v37] + "»؟")) {
    return;
  }
  transferQ(arg87, arg88, arg89, v37, arg90 < 0 ? v35[v37].length : 0);
}
function transferQ(arg91, arg92, arg93, arg94, arg95) {
  const v38 = exam[arg91];
  const [v39] = v38[arg92].splice(arg93, 1);
  v38[arg94].splice(arg95, 0, v39);
  renderAll();
  changed();
  focusCard(arg91, arg94, arg95);
  toast("نُقل السؤال إلى مجال «" + DOMAINS[arg94] + "».", "تراجع", () => {
    const v40 = v38[arg94].indexOf(v39);
    if (v40 < 0) {
      return;
    }
    v38[arg94].splice(v40, 1);
    v38[arg92].splice(arg93, 0, v39);
    renderAll();
    changed();
    focusCard(arg91, arg92, arg93);
  });
}
function focusCard(arg96, arg97, arg98) {
  requestAnimationFrame(() => {
    const v41 = document.querySelector("[data-card=\"" + arg96 + "-" + arg97 + "-" + arg98 + "\"]");
    if (!v41) {
      return;
    }
    v41.scrollIntoView({
      block: "center",
      behavior: "smooth"
    });
    v41.classList.remove("flash");
    v41.offsetWidth;
    v41.classList.add("flash");
  });
}
function cloneQ(arg99) {
  const v42 = JSON.parse(JSON.stringify(arg99));
  v42.id = newId();
  delete v42.imported;
  (v42.branches || []).forEach(arg100 => {
    arg100.id = newId();
  });
  return v42;
}
function duplicateQ(arg101, arg102, arg103) {
  exam[arg101][arg102].splice(arg103 + 1, 0, cloneQ(exam[arg101][arg102][arg103]));
  renderAll();
  changed();
  focusCard(arg101, arg102, arg103 + 1);
  toast("نُسخ السؤال، والنسخة تحته مباشرة.");
}
function qTools(arg104, arg105, arg106, arg107, arg108) {
  const v43 = exam[arg104][arg105];
  const v44 = el("select", {
    class: "move-sel",
    title: "نقل السؤال إلى مجال آخر",
    onchange: arg109 => {
      const v49 = +arg109.target.value;
      arg109.target.value = "";
      if (!(v49 >= 0) || v49 === arg105) {
        return;
      }
      if (!confirm("نقل السؤال " + arg107 + " من مجال «" + DOMAINS[arg105] + "» إلى مجال «" + DOMAINS[v49] + "»؟\nسيُضاف في آخر أسئلة ذلك المجال.")) {
        return;
      }
      transferQ(arg104, arg105, arg106, v49, exam[arg104][v49].length);
    }
  }, el("option", {
    value: "",
    text: "نقل إلى مجال…"
  }), ...DOMAINS.map((arg110, arg111) => arg111 === arg105 ? null : el("option", {
    value: arg111,
    text: arg110
  })));
  const v45 = arg105 === 0 && arg106 === 0;
  const v46 = arg105 === DOMAINS.length - 1 && arg106 === v43.length - 1;
  const v47 = ibtn("up", arg106 === 0 && arg105 > 0 ? "نقل إلى آخر مجال «" + DOMAINS[arg105 - 1] + "»" : "تحريك لأعلى", () => moveQ(arg104, arg105, arg106, -1), "ibtn sm");
  const v48 = ibtn("down", arg106 === v43.length - 1 && arg105 < DOMAINS.length - 1 ? "نقل إلى أول مجال «" + DOMAINS[arg105 + 1] + "»" : "تحريك لأسفل", () => moveQ(arg104, arg105, arg106, 1), "ibtn sm");
  v47.disabled = v45;
  v48.disabled = v46;
  return el("span", {
    class: "q-tools"
  }, v44, ibtn("copy", "نسخ السؤال", () => duplicateQ(arg104, arg105, arg106), "ibtn sm"), v47, v48, ibtn("trash", "حذف السؤال", () => removeAt(v43, arg106, "السؤال " + arg107, () => renderAll()), "ibtn sm danger"));
}
function importedBadge(arg112, arg113) {
  if (!arg113.imported) {
    return;
  }
  const v50 = el("span", {
    class: "imp-badge",
    text: "مستورد – راجعه",
    title: "سؤال مستورد من اختبار سابق؛ تختفي الشارة عند أول تعديل"
  });
  arg112.querySelector(".q-num").after(v50);
  const fn = () => {
    if (!arg113.imported) {
      return;
    }
    arg113.imported = false;
    v50.remove();
    changed();
  };
  arg112.addEventListener("input", fn);
  arg112.addEventListener("change", arg114 => {
    if (!arg114.target.matches(".move-sel")) {
      fn();
    }
  });
}
function renderAll() {
  renderMcq();
  renderEssay();
  updateCounters();
}
function domainBox(arg115, arg116, arg117, arg118) {
  return el("div", {
    class: "dom",
    "data-kd": arg115 + "-" + arg116
  }, el("div", {
    class: "dom-head"
  }, el("h3", {}, el("span", {
    class: "ord",
    text: ORD[arg116] + ": "
  }), DOMAINS[arg116]), el("span", {
    class: "dom-sum",
    "data-dsum": arg115 + ":" + arg116
  }), el("button", {
    type: "button",
    class: "mini dom-pv",
    title: "معاينة صفحة هذا المجال",
    text: "معاينة المجال",
    onclick: () => previewAt(arg115 + "-" + arg116)
  })), el("div", {
    class: "dom-list"
  }, arg117), arg118);
}
function renderMcq() {
  let num2 = 1;
  const mcqDomainsEl = $("mcq_domains");
  mcqDomainsEl.replaceChildren(...DOMAINS.map((arg119, arg120) => {
    const v51 = exam.mcq[arg120].map((arg121, arg122) => mcqCard(arg121, arg120, arg122, num2++));
    const v52 = el("div", {
      class: "add-row"
    }, el("button", {
      type: "button",
      class: "soft",
      html: icon("plus") + " إضافة سؤال في " + DOMAINS[arg120],
      onclick: () => {
        exam.mcq[arg120].push(newMcq());
        renderAll();
        changed();
        focusLast("mcq-" + arg120);
      }
    }));
    return domainBox("mcq", arg120, v51, v52);
  }));
  paintIcons(mcqDomainsEl);
}
function focusLast(arg123) {
  const v53 = document.querySelectorAll("[data-card^=\"" + arg123 + "-\"]");
  const v54 = v53[v53.length - 1];
  if (v54) {
    v54.scrollIntoView({
      block: "center",
      behavior: "smooth"
    });
    const el2 = v54.querySelector("textarea, input");
    if (el2) {
      setTimeout(() => el2.focus(), 250);
    }
  }
}
function mcqCard(arg124, arg125, arg126, arg127) {
  const fn2 = () => renderAll();
  const v55 = exam.mcq[arg125];
  const v56 = "ok-" + arg124.id;
  const v57 = el("div", {
    class: "mcq-choices"
  }, ...arg124.choices.map((arg128, arg129) => {
    const v61 = el("input", {
      type: "radio",
      name: v56,
      title: "الإجابة الصحيحة",
      onchange: () => {
        arg124.correct = arg129;
        delete arg124.order;
        fn3();
        changed();
        paintAnsDist();
      }
    });
    v61.checked = +arg124.correct === arg129;
    return el("label", {
      class: "mcq-choice" + (+arg124.correct === arg129 ? " ok" : "")
    }, v61, input(arg128, "البديل " + (arg129 + 1), arg130 => {
      arg124.choices[arg129] = arg130;
      delete arg124.order;
      changed();
      fn4();
      paintAnsDist();
    }));
  }));
  function fn3() {
    v57.querySelectorAll(".mcq-choice").forEach((arg131, arg132) => arg131.classList.toggle("ok", +arg124.correct === arg132));
    fn4();
  }
  const v58 = el("p", {
    class: "order-note"
  });
  function fn4() {
    if (arg124.choices.some(arg133 => !String(arg133).trim())) {
      v58.textContent = "";
      return;
    }
    const v62 = E.shownChoices(arg124);
    const v63 = v62.order;
    v58.replaceChildren("في الاختبار: ", ...v63.map((arg134, arg135) => el("span", {
      class: "ord-chip" + (arg134 === +arg124.correct ? " ok" : "")
    }, el("b", {
      text: E.LETTERS[arg135] + ") "
    }), v62.texts[arg135])));
    if (!arg124.noSort && Array.isArray(arg124.order)) {
      v58.append(el("span", {
        class: "dist-note"
      }, " — نُقلت الإجابة الصحيحة لتوزيع الإجابات. ", el("button", {
        type: "button",
        class: "mini",
        text: "إرجاع الترتيب من الأقصر",
        onclick: () => {
          delete arg124.order;
          fn4();
          changed();
          paintAnsDist();
        }
      })));
    }
    if (v62.failed.length) {
      v58.append(el("span", {
        class: "warn-txt",
        text: " — تعذر مدّ البديل " + v62.failed.map(arg136 => E.LETTERS[arg136]).join("، ") + " بالكشيدة، فسيبقى أقصر مما قبله."
      }));
    }
  }
  const v59 = el("label", {
    class: "check-line small"
  }, el("input", {
    type: "checkbox",
    onchange: arg137 => {
      if (arg137.target.checked && arg124.choices.every(arg138 => String(arg138).trim()) && !E.isAscending(arg124.choices)) {
        if (!confirm("البدائل ليست مرتبة من الأقصر إلى الأطول.\nهل تريد أن يبقى الترتيب كما كتبته؟\n\n(«موافق»: يبقى ترتيبك، وتُمدّ الكلمات القصيرة بالكشيدة لتبدو البدائل متدرجة. «إلغاء»: تُرتب من الأقصر إلى الأطول)")) {
          arg137.target.checked = false;
          arg124.noSort = false;
          fn4();
          changed();
          paintAnsDist();
          return;
        }
        arg124.stretch = true;
      }
      arg124.noSort = arg137.target.checked;
      delete arg124.order;
      fn4();
      changed();
      paintAnsDist();
    }
  }), " إبقاء البدائل بالترتيب الذي كتبته");
  v59.querySelector("input").checked = !!arg124.noSort;
  setTimeout(fn4, 0);
  const v60 = el("div", {
    class: "q-card",
    "data-card": "mcq-" + arg125 + "-" + arg126
  }, el("div", {
    class: "q-head"
  }, el("span", {
    class: "q-num",
    text: "السؤال " + arg127
  }), marksInput(arg124), ...specSelects(arg124, arg125, true), qTools("mcq", arg125, arg126, arg127, arg124)), withBar(el("div", {
    class: "q-body"
  }, area(arg124.stem, "نص السؤال (يمكن أن يكون أكثر من سطر)", arg139 => {
    arg124.stem = arg139;
    changed();
  }), el("p", {
    class: "item-hint",
    text: "اكتب البدائل الأربعة، واضغط الدائرة بجانب الإجابة الصحيحة."
  }), v57, v58, v59)));
  importedBadge(v60, arg124);
  return v60;
}
const TYPES = [["free", "سؤال حر", "t_free"], ["compare", "مقارنة", "t_compare"], ["hadith", "أكمل كتابة الحديث", "t_fill"]];
function renderEssay() {
  let v64 = 1 + exam.mcq.reduce((arg140, arg141) => arg140 + arg141.length, 0);
  const essayDomainsEl = $("essay_domains");
  essayDomainsEl.replaceChildren(...DOMAINS.map((arg142, arg143) => {
    const v65 = exam.essay[arg143].map((arg144, arg145) => essayCard(arg144, arg143, arg145, v64++));
    const v66 = el("select", {
      class: "n-branches",
      title: "عدد فروع السؤال"
    }, ...[1, 2, 3, 4, 5].map(arg146 => el("option", {
      value: arg146,
      text: arg146 === 1 ? "فرع واحد" : arg146 === 2 ? "فرعان" : arg146 + " فروع"
    })));
    v66.value = "2";
    const v67 = el("div", {
      class: "add-row"
    }, el("label", {
      class: "inline"
    }, "عدد الفروع ", v66), el("button", {
      type: "button",
      class: "soft",
      html: icon("plus") + " إضافة سؤال في " + DOMAINS[arg143],
      onclick: () => {
        exam.essay[arg143].push(newEssay(+v66.value));
        renderAll();
        changed();
        focusLast("essay-" + arg143);
      }
    }));
    return domainBox("essay", arg143, v65, v67);
  }));
  paintIcons(essayDomainsEl);
}
function essayCard(arg147, arg148, arg149, arg150) {
  const fn5 = () => renderAll();
  const v68 = exam.essay[arg148];
  const v69 = el("div", {
    class: "branches"
  });
  function fn6() {
    v69.replaceChildren(...arg147.branches.map((arg151, arg152) => branchEditor(arg147, arg151, arg152, fn6)));
    paintIcons(v69);
    updateCounters();
  }
  fn6();
  const v70 = el("select", {
    class: "n-branches",
    title: "عدد الفروع",
    onchange: arg153 => {
      const v72 = +arg153.target.value;
      if (v72 < arg147.branches.length) {
        const v73 = arg147.branches.slice(v72);
        if (v73.some(arg154 => arg154.text.trim() || String(arg154.answer).trim()) && !confirm("سيُحذف " + (arg147.branches.length - v72 === 1 ? "الفرع الأخير" : "آخر " + (arg147.branches.length - v72) + " فروع") + " بما فيه من نص. متابعة؟")) {
          arg153.target.value = arg147.branches.length;
          return;
        }
        arg147.branches.length = v72;
      } else {
        while (arg147.branches.length < v72) {
          arg147.branches.push(newBranch());
        }
      }
      fn6();
      changed();
    }
  }, ...[1, 2, 3, 4, 5].map(arg155 => el("option", {
    value: arg155,
    text: arg155 === 1 ? "فرع واحد" : arg155 === 2 ? "فرعان" : arg155 + " فروع"
  })));
  v70.value = String(arg147.branches.length);
  const v71 = el("div", {
    class: "q-card",
    "data-card": "essay-" + arg148 + "-" + arg149
  }, el("div", {
    class: "q-head"
  }, el("span", {
    class: "q-num",
    text: "السؤال " + arg150
  }), el("label", {
    class: "inline"
  }, "عدد الفروع ", v70), el("span", {
    class: "q-sum",
    "data-qsum": arg148 + ":" + arg149
  }), ...specSelects(arg147, arg148, false), qTools("essay", arg148, arg149, arg150, arg147)), el("div", {
    class: "q-body"
  }, formsHint(arg148), withBar(el("div", {
    class: "q-stem"
  }, el("span", {
    class: "field-label",
    html: "<b>نص السؤال العام</b> (اختياري، قبل الفروع) — مثل: بيّن الحكم الشرعي لكلٍ مما يأتي:"
  }), area(arg147.stem, "اتركه فارغًا إن لم يكن للسؤال نص عام", arg156 => {
    arg147.stem = arg156;
    changed();
  }, 1))), v69));
  importedBadge(v71, arg147);
  return v71;
}
function branchEditor(arg157, arg158, arg159, arg160) {
  const v74 = arg157.branches.length > 1 ? "(" + BL[arg159] + ")" : "";
  const v75 = el("div", {
    class: "seg small"
  }, ...TYPES.map(([arg161, arg162]) => el("button", {
    type: "button",
    class: arg158.type === arg161 ? "on" : "",
    text: arg162,
    onclick: () => {
      if (arg158.type === arg161) {
        return;
      }
      arg158.type = arg161;
      arg160();
      changed();
    }
  })));
  const v76 = el("div", {
    class: "br-body"
  });
  if (arg158.type === "free") {
    v76.append(el("span", {
      class: "fld-lbl",
      text: "السؤال"
    }), area(arg158.text, "نص الفرع (السؤال)", arg163 => {
      arg158.text = arg163;
      changed();
    }), el("div", {
      class: "ans"
    }, el("div", {
      class: "ans-head"
    }, el("span", {
      class: "ans-label",
      text: "✓ الإجابة (تظهر في نموذج الإجابة فقط)"
    }), onePointBox(arg158)), withBar(el("div", {
      class: "ans-box"
    }, area(arg158.answer, "الإجابة النموذجية", arg164 => {
      arg158.answer = arg164;
      changed();
    }, 1)))));
  } else if (arg158.type === "hadith") {
    if (!arg158.prompt) {
      arg158.prompt = E.HADITH_PROMPT;
    }
    const v79 = el("div", {
      class: "hd-help"
    }, el("b", {
      text: "طريقة كتابة سؤال «أكمل كتابة الحديث»:"
    }), el("ol", {}, el("li", {
      html: "اكتب الحديث <b>كاملًا</b> في الخانة أدناه، أو اجلبه مشكولًا بزر «إدراج حديث» من الكتب الستة."
    }), el("li", {
      html: "حدد بالفأرة الجزء الذي يكتبه الطالب، واضغط «تحته خط» فيصير بين نجمتين: <code>*هكذا*</code>. يمكنك تحديد أكثر من جزء."
    }), el("li", {
      text: "في ورقة الاختبار يصير كل جزء نقاطًا في مكانه بضعف طوله ليتسع لخط اليد، ويكمل الحديث بعدها في السطر نفسه، والأسطر ممتدة إلى حافتي الجدول، وتملأ النقاط ما بقي من السطر الأخير. وفي نموذج الإجابة يظهر الحديث كاملًا والجزء المحذوف بالأحمر."
    }), el("li", {
      text: "إن لم يناسبك طول فراغ فاضبطه من «طول الفراغات» تحت المعاينة الصغيرة: «أقصر» و«أطول» و«تلقائي»."
    })), el("small", {
      text: "وإن لم تحدد أي جزء: يظهر ما كتبته ثم أسطر فارغة ليكمل الطالب، وتكتب التكملة في خانة الإجابة."
    }));
    const v80 = el("div", {
      class: "hd-student"
    });
    const v81 = el("div", {
      class: "gap-ctl"
    });
    const v82 = el("div", {
      class: "hd-warn"
    });
    const v83 = el("div", {}, el("div", {
      class: "br-row"
    }, linesSelect(arg158)), el("div", {
      class: "ans"
    }, el("span", {
      class: "ans-label",
      text: "تكملة الحديث (تظهر بالأحمر في نموذج الإجابة)"
    }), withBar(el("div", {
      class: "ans-box"
    }, area(arg158.answer, "تكملة الحديث", arg165 => {
      arg158.answer = arg165;
      changed();
    }, 2)))));
    const fn7 = () => {
      const v85 = (String(arg158.text).match(/\*[^*\n]+\*/g) || []).map(arg166 => arg166.slice(1, -1));
      v83.hidden = !!v85.length;
      if (v85.length && arg158.answer) {
        arg158.answer = "";
        const el4 = v83.querySelector("textarea");
        if (el4) {
          el4.value = "";
        }
        changed();
      }
      v80.hidden = !v85.length;
      v81.hidden = !v85.length;
      if (v85.length) {
        v80.innerHTML = "<small>كما يراه الطالب:</small>" + window.ExamPreview.hadithStudent(arg158);
      }
      v81.replaceChildren(...(v85.length ? [el("b", {
        text: "طول الفراغات:"
      }), ...gapRows(arg158)] : []));
      const v86 = v85.length ? E.hadithPlan(arg158).items.filter(arg167 => arg167.t === "gap" && E.gapFrac(arg167.v) > 3) : [];
      const list3 = [];
      const v87 = strayStar(arg158.text);
      if (v87) {
        list3.push("في النص نجمة زائدة أو ناقصة عند «" + v87 + "»؛ كل جزء يحتاج نجمتين: قبله وبعده. (لا تُطبع النجمة في الورقة)");
      }
      if (v86.length) {
        list3.push("تنبيه: " + (v86.length === 1 ? "فراغ طويل" : "فراغات طويلة") + " أكثر من ثلاثة أسطر؛ يحسن تقصيره أو تقسيمه إلى جزأين.");
      }
      v82.textContent = list3.join(" ");
      v82.classList.toggle("bad", !!v87);
    };
    const v84 = area(arg158.text, "مثال: عن أبي هريرة ﵁ قال: قال رسول الله ﷺ: «*إنما الأعمال بالنيات*، وإنما لكل امرئ ما نوى»", arg168 => {
      arg158.text = arg168;
      if (arg158.gapSize) {
        const set2 = new Set((arg168.match(/\*[^*\n]+\*/g) || []).map(arg169 => arg169.slice(1, -1).trim()));
        Object.keys(arg158.gapSize).forEach(arg170 => {
          if (!set2.has(arg170) && arg170[0] !== "#") {
            delete arg158.gapSize[arg170];
          }
        });
      }
      changed();
      fn7();
    }, 3);
    const el3 = v84.querySelector("textarea");
    if (el3) {
      el3.dataset.hadith = "1";
    }
    v76.append(v79, el("label", {
      class: "block"
    }, "نص التعليمات", input(arg158.prompt, E.HADITH_PROMPT, arg171 => {
      arg158.prompt = arg171;
      changed();
    })), el("label", {
      class: "block"
    }, "نص الحديث كاملًا (ضع خطًا تحت ما يكتبه الطالب)", v84), v80, v81, v82, v83);
    setTimeout(fn7, 0);
  } else {
    v76.append(area(arg158.text, "نص الفرع، مثال: فرّق من حيث الحكم بين ... و...", arg172 => {
      arg158.text = arg172;
      changed();
    }), compareEditor(arg158, arg160), el("div", {
      class: "ans-head"
    }, onePointBox(arg158)));
  }
  const v77 = arg157.branches.length > 1;
  const v78 = v77 ? el("span", {
    class: "br-move"
  }, el("button", {
    type: "button",
    class: "mini br-mv",
    text: "▲ لأعلى",
    title: "تحريك الفرع لأعلى",
    disabled: arg159 === 0 ? "" : null,
    onclick: () => moveBranch(arg157, arg159, -1, arg160)
  }), el("button", {
    type: "button",
    class: "mini br-mv",
    text: "▼ لأسفل",
    title: "تحريك الفرع لأسفل",
    disabled: arg159 === arg157.branches.length - 1 ? "" : null,
    onclick: () => moveBranch(arg157, arg159, 1, arg160)
  })) : null;
  return withBar(el("div", {
    class: "branch",
    "data-branch": arg158.id
  }, el("div", {
    class: "br-head"
  }, el("b", {
    class: "br-letter" + (v74 ? "" : " wide"),
    text: v74 ? BL[arg159] : "الفرع"
  }), v75, marksInput(arg158), levelSelect(arg158), v78, arg158.type === "free" ? el("div", {
    class: "br-row"
  }, linesSelect(arg158)) : null), v76));
}
function moveBranch(arg173, arg174, arg175, arg176) {
  const v88 = arg174 + arg175;
  if (v88 < 0 || v88 >= arg173.branches.length) {
    return;
  }
  const v89 = arg173.branches;
  [v89[arg174], v89[v88]] = [v89[v88], v89[arg174]];
  arg176();
  changed();
  const v90 = v89[v88].id;
  const v91 = document.querySelector("[data-branch=\"" + v90 + "\"]");
  if (v91) {
    v91.scrollIntoView({
      block: "nearest"
    });
    v91.classList.add("flash");
    setTimeout(() => v91.classList.remove("flash"), 900);
  }
  toast("نُقل الفرع إلى (" + BL[v88] + ").", "تراجع", () => {
    const v92 = v89.findIndex(arg177 => arg177.id === v90);
    if (v92 < 0) {
      return;
    }
    const v93 = v92 - arg175;
    if (v93 < 0 || v93 >= v89.length) {
      return;
    }
    [v89[v92], v89[v93]] = [v89[v93], v89[v92]];
    arg176();
    changed();
  });
}
function onePointBox(arg178) {
  const v94 = el("input", {
    type: "checkbox",
    onchange: arg179 => {
      arg178.onePoint = arg179.target.checked;
      changed();
    }
  });
  v94.checked = !!arg178.onePoint;
  return el("label", {
    class: "check-line small one-pt",
    title: "تظهر العبارة في نموذج الإجابة فقط"
  }, v94, " [يكتفى بنقطة واحدة]");
}
function compareEditor(arg180, arg181) {
  const v95 = el("div", {
    class: "cmp-grid",
    style: "grid-template-columns: 170px repeat(" + arg180.cols.length + ", minmax(120px, 1fr)) 34px"
  });
  v95.append(el("div", {
    class: "cmp-h first",
    text: "وجه المقارنة"
  }));
  arg180.cols.forEach((arg182, arg183) => v95.append(el("div", {
    class: "cmp-h"
  }, input(arg182, "عنوان العمود " + (arg183 + 1), arg184 => {
    arg180.cols[arg183] = arg184;
    changed();
  }), arg180.cols.length > 2 ? ibtn("x", "حذف العمود", () => {
    arg180.cols.splice(arg183, 1);
    arg180.cells.forEach(arg185 => arg185.splice(arg183, 1));
    arg181();
    changed();
  }, "ibtn xs danger") : null)));
  v95.append(el("div", {}));
  arg180.aspects.forEach((arg186, arg187) => {
    v95.append(el("div", {
      class: "cmp-a"
    }, input(arg186, "مثال: من حيث الحكم", arg188 => {
      arg180.aspects[arg187] = arg188;
      changed();
    })));
    arg180.cols.forEach((arg189, arg190) => v95.append(el("div", {
      class: "cmp-c"
    }, input(arg180.cells[arg187][arg190], "الإجابة", arg191 => {
      arg180.cells[arg187][arg190] = arg191;
      changed();
    }, {
      class: "ans-in"
    }))));
    v95.append(arg180.aspects.length > 1 ? ibtn("x", "حذف وجه المقارنة", () => {
      arg180.aspects.splice(arg187, 1);
      arg180.cells.splice(arg187, 1);
      arg181();
      changed();
    }, "ibtn xs danger") : el("span"));
  });
  return el("div", {
    class: "cmp"
  }, v95, el("div", {
    class: "cmp-actions"
  }, el("button", {
    type: "button",
    class: "mini",
    html: icon("plus") + " وجه مقارنة",
    onclick: () => {
      arg180.aspects.push("");
      arg180.cells.push(arg180.cols.map(() => ""));
      arg181();
      changed();
    }
  }), arg180.cols.length < 4 ? el("button", {
    type: "button",
    class: "mini",
    html: icon("plus") + " عمود",
    onclick: () => {
      arg180.cols.push("");
      arg180.cells.forEach(arg192 => arg192.push(""));
      arg181();
      changed();
    }
  }) : null, el("span", {
    class: "item-hint",
    text: "تبقى خانات الإجابة فارغة في الاختبار، وتظهر الإجابات في نموذج الإجابة."
  })));
}
function validate() {
  const list4 = [];
  const list5 = [];
  const list6 = [];
  if (!exam.examName.trim()) {
    list4.push("اكتب اسم الاختبار في قسم البيانات.");
  }
  if (!exam.school.trim()) {
    list4.push("اكتب اسم المدرسة.");
  }
  if (!exam.grade) {
    list4.push("اختر الصف.");
  }
  if (!exam.year.trim()) {
    list4.push("اكتب العام الأكاديمي.");
  }
  if (!exam.duration.trim()) {
    list4.push("اكتب زمن الاختبار.");
  }
  if (exam.oral.on && !(num(exam.oral.marks) > 0)) {
    list4.push("اكتب درجة الاختبار الشفوي، أو ألغِ اختياره.");
  }
  const fn8 = arg193 => Math.abs(num(arg193) * 2 - Math.round(num(arg193) * 2)) < 1e-9;
  let num3 = 1;
  exam.mcq.forEach((arg194, arg195) => {
    if (!arg194.length) {
      list6.push("الموضوعي: «" + DOMAINS[arg195] + "»");
    }
    arg194.forEach(arg196 => {
      const v96 = num3++;
      if (!arg196.stem.trim()) {
        list4.push("السؤال " + v96 + ": اكتب نص السؤال.");
      }
      if (arg196.choices.some(arg197 => !String(arg197).trim())) {
        list4.push("السؤال " + v96 + ": اكتب البدائل الأربعة.");
      }
      if (!(+arg196.correct >= 0)) {
        list4.push("السؤال " + v96 + ": اختر الإجابة الصحيحة.");
      }
      if (!(num(arg196.marks) > 0) || !fn8(arg196.marks)) {
        list4.push("السؤال " + v96 + ": اكتب درجته (عدد صحيح أو نصف).");
      }
    });
  });
  exam.essay.forEach((arg198, arg199) => {
    if (!arg198.length) {
      list6.push("المقالي: «" + DOMAINS[arg199] + "»");
    }
    arg198.forEach(arg200 => {
      const v97 = num3++;
      arg200.branches.forEach((arg201, arg202) => {
        const v98 = "السؤال " + v97 + (arg200.branches.length > 1 ? " الفرع (" + BL[arg202] + ")" : "");
        if (!String(arg201.text).trim()) {
          list4.push(v98 + ": " + (arg201.type === "hadith" ? "اكتب نص الحديث." : "اكتب نص السؤال."));
        }
        if (!(num(arg201.marks) > 0) || !fn8(arg201.marks)) {
          list4.push(v98 + ": اكتب درجته (عدد صحيح أو نصف).");
        }
        if (arg201.type === "compare") {
          if (arg201.cols.some(arg203 => !String(arg203).trim())) {
            list4.push(v98 + ": اكتب عناوين أعمدة المقارنة.");
          }
          if (arg201.aspects.some(arg204 => !String(arg204).trim())) {
            list4.push(v98 + ": اكتب أوجه المقارنة.");
          }
          if (arg201.cells.some(arg205 => arg205.some(arg206 => !String(arg206).trim()))) {
            list5.push(v98);
          }
        } else if ((arg201.type !== "hadith" || !/\*[^*\n]+\*/.test(arg201.text)) && !String(arg201.answer).trim()) {
          list5.push(v98);
        }
      });
    });
  });
  if (!exam.mcq.some(arg207 => arg207.length) && !exam.essay.some(arg208 => arg208.length)) {
    list4.push("أضف أسئلة إلى الاختبار.");
  }
  return {
    problems: list4,
    missing: list5,
    empty: list6
  };
}
function safeName(arg209) {
  return String(arg209).replace(/["“”]/g, "").replace(/[\\/:*?<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 110) || "اختبار";
}
function download(arg210, arg211) {
  const blob = new Blob([arg210], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
  const v99 = el("a", {
    href: URL.createObjectURL(blob),
    download: arg211
  });
  document.body.append(v99);
  v99.click();
  v99.remove();
  setTimeout(() => URL.revokeObjectURL(v99.href), 30000);
}
async function exportWord() {
  showError("");
  const {
    problems: v100,
    missing: v101,
    empty: v102
  } = validate();
  if (v100.length) {
    const v106 = v100.slice(0, 12);
    showError("لا يمكن الاستخراج بعد:\n• " + v106.join("\n• ") + (v100.length > v106.length ? "\n… و" + (v100.length - v106.length) + " ملاحظات أخرى." : ""));
    return;
  }
  if (ansDist().triples) {
    if (!confirm("في الأسئلة الموضوعية ثلاث إجابات صحيحة متتالية (أو أكثر) بالحرف نفسه، ولا يُسمح بذلك.\n\nهل توزّعها الأداة الآن؟ (تُنقل الإجابة الصحيحة في سؤال منها إلى حرف آخر، وتُمدّ البدائل القصيرة بالكشيدة لتبقى متدرجة، ويمكنك التراجع)")) {
      return;
    }
    const v107 = distributeAnswers(true);
    if (v107.triples) {
      showError("بقيت ثلاث إجابات متتالية بالحرف نفسه، لأن نقلها يحتاج مدًّا كثيرًا يفسد شكل البدائل.\nأعد صياغة بديل في أحد هذه الأسئلة، أو استخدم «إبقاء البدائل بالترتيب الذي كتبته»، ثم استخرج.");
      return;
    }
    if (v107.moved.length) {
      toast("وُزّعت الإجابات: " + v107.moved.join("، ") + ".");
    }
  } else if (ansDist().warn.length) {
    const v108 = distributeAnswers(true);
    if (v108.moved.length) {
      toast("وُزّعت الإجابات: " + v108.moved.join("، ") + ".");
    }
  }
  if (v102.length && !confirm((v102.length === 1 ? "هذا المجال ليس فيه أسئلة" : "هذه المجالات ليس فيها أسئلة") + ":\n• " + v102.join("\n• ") + "\n\nسيُستخرج الاختبار بدونها، ويُعاد ترقيم المجالات، ولا يظهر المجال الذي ليس له درجة مقالية في جدول الدرجات بالصفحة الأولى. هل تتابع؟")) {
    return;
  }
  if (!(await runLint(true))) {
    return;
  }
  const v103 = E.totals(exam);
  const v104 = num(exam.expectedTotal);
  if (v104 > 0 && Math.abs(v103.total - v104) > 1e-9 && !confirm("مجموع درجات الاختبار " + fmt(v103.total) + "، والمجموع المتوقع " + fmt(v104) + ".\nهل تتابع الاستخراج؟")) {
    return;
  }
  if (v101.length && !confirm("لم تُكتب إجابة " + (v101.length === 1 ? "فرع واحد" : v101.length + " فروع") + " (" + v101.slice(0, 4).join("، ") + (v101.length > 4 ? "…" : "") + ").\nسيبقى مكانها فارغًا في نموذج الإجابة. هل تتابع الاستخراج؟")) {
    return;
  }
  saveNow();
  document.body.classList.add("busy");
  setStatus("جارٍ ضبط الصفحات…");
  await new Promise(arg212 => setTimeout(arg212, 30));
  let v105;
  try {
    v105 = await computePlans();
  } catch (v109) {
    console.error(v109);
    v105 = null;
  }
  document.body.classList.remove("busy");
  if (v105) {
    const v110 = (v105.ex.join || []).filter(arg213 => !suggestDeclined.has("j" + arg213.d));
    if (v110.length) {
      const list7 = [...new Set(v110.flatMap(arg214 => arg214.remove.map(arg215 => arg215.id)))];
      const list8 = [...new Set(v110.flatMap(arg216 => arg216.remove.map(arg217 => arg217.label)))];
      if (confirm("يمكن تقليل صفحات الاختبار: " + v110.map(arg218 => "مجال «" + arg218.name + "» يلحق بالصفحة " + (arg218.page - 1)).join("، و") + "\nإذا حُذف سطر من إجابة: " + list8.join("، ") + ".\n\nهل تحذف هذه الأسطر؟ (وللتحكم الكامل بالتنسيق: «معاينة»)")) {
        list7.forEach(arg219 => {
          const v111 = findBranch(arg219);
          if (v111) {
            v111.lines = Math.max(1, (+v111.lines || 2) - 1);
          }
        });
        renderEssay();
        saveNow();
        try {
          v105 = await computePlans();
        } catch (v112) {
          console.error(v112);
        }
      } else {
        v110.forEach(arg220 => suggestDeclined.add("j" + arg220.d));
      }
    }
    if (v105.ex.overflow.length && !confirm((v105.ex.overflow.length === 1 ? "المجال المقالي" : "المجالات المقالية") + " «" + v105.ex.overflow.join("»، «") + "» أطول من صفحة واحدة حتى بعد تضييق المسافات، فسيُقسم على صفحتين.\nلتبقى في صفحة واحدة: قلل أسطر الإجابة، أو انقل سؤالًا إلى مجال آخر.\n\nهل تتابع الاستخراج كما هو؟")) {
      setStatus("");
      return;
    }
  }
  document.body.classList.add("busy");
  setStatus("جارٍ إنشاء ملفي Word…");
  await new Promise(arg221 => setTimeout(arg221, 30));
  try {
    const v113 = String(exam.examName || "").replace(/^\s*اختبار\s+/, "").replace(/\([^)]*\)/g, " ").replace(/[.\s–-]+$/, "").replace(/\s+/g, " ").trim().slice(0, 45).trim();
    const v114 = safeName([v113, exam.grade ? "الصف " + exam.grade : ""].filter(arg222 => String(arg222 || "").trim()).join(" - ")).slice(0, 60).trim();
    const list9 = [{
      name: "اختبار " + v114 + ".docx",
      bytes: await E.build(exam, {
        key: false,
        plan: v105 && v105.ex.plan
      })
    }, {
      name: "نموذج إجابة " + v114 + ".docx",
      bytes: await E.build(exam, {
        key: true,
        plan: v105 && v105.ky.plan
      })
    }];
    const v115 = safeName("العام " + String(exam.year).replace(/\//g, "-"));
    let str = "";
    let str2 = "ask";
    for (const v116 of list9) {
      if (LOCAL.on) {
        try {
          let result = await LOCAL.exportDocx(v116.bytes, v116.name, v115, str2);
          if (result.conflict) {
            document.body.classList.remove("busy");
            const v117 = confirm("يوجد ملف بالاسم نفسه:\n" + v116.name + "\n\nهل تستبدله بالجديد؟\n(«إلغاء» يحفظ نسخة جديدة برقم بجانبه)");
            document.body.classList.add("busy");
            str2 = v117 ? "overwrite" : "new";
            result = await LOCAL.exportDocx(v116.bytes, v116.name, v115, str2);
          }
          if (!str) {
            str = result.path;
          }
          v116.saved = result.path;
          v116.name = String(result.path).split(/[\\/]/).pop();
        } catch (v118) {
          console.warn(v118);
          if (v118.message === "locked") {
            alert("الملف «" + v116.name + "» مفتوح في Word، فلم يُستبدل.\nسيُحفظ باسم جديد برقم. أغلق الملف القديم في Word إن أردت الاستبدال لاحقًا.");
            try {
              const result2 = await LOCAL.exportDocx(v116.bytes, v116.name, v115, "new");
              if (!str) {
                str = result2.path;
              }
              v116.saved = result2.path;
              v116.name = String(result2.path).split(/[\\/]/).pop();
            } catch (v119) {
              download(v116.bytes, v116.name);
            }
          } else {
            download(v116.bytes, v116.name);
          }
        }
      } else {
        download(v116.bytes, v116.name);
      }
    }
    addRecent(list9[0].name);
    setStatus("تم إنشاء ملفين: " + list9[0].name + "، و" + list9[1].name + ". راجعهما في Word: مراجعة ← تدقيق إملائي ونحوي.", "ok");
    if (str) {
      $("status").append(" ", el("button", {
        type: "button",
        class: "mini ok-folder",
        text: "فتح المجلد",
        onclick: () => LOCAL.open(str)
      }));
    }
    if (str && LOCAL.exported) {
      LOCAL.exported(list9.map(arg223 => arg223.name), str);
    }
  } catch (v120) {
    console.error(v120);
    showError("تعذر إنشاء ملف Word: " + v120.message);
    setStatus("");
  } finally {
    document.body.classList.remove("busy");
  }
}
let pvMode = "exam";
let pvTarget = null;
function previewAt(arg224) {
  pvTarget = arg224;
  $("pvStack").replaceChildren();
  preview();
}
async function preview(arg225) {
  showError("");
  if (arg225) {
    pvMode = arg225;
  }
  $("pvTabs").querySelectorAll("button").forEach(arg226 => arg226.classList.toggle("on", arg226.dataset.v === pvMode));
  if (!$("previewDialog").open) {
    $("previewDialog").showModal();
  }
  const pvStackEl = $("pvStack");
  const v121 = $("pvScroll").scrollTop;
  if (!pvStackEl.childElementCount) {
    pvStackEl.replaceChildren(el("p", {
      class: "note",
      text: "جارٍ إعداد المعاينة…"
    }));
  }
  const divEl = el("div");
  try {
    const result3 = await window.ExamPreview.render(divEl, exam, {
      key: pvMode === "key"
    });
    const list10 = [...divEl.children];
    pvStackEl.replaceChildren(...list10.map(arg227 => el("div", {
      class: "pv-holder"
    }, arg227)));
    fitPreview();
    $("pvScroll").scrollTop = v121;
    $("previewNote").textContent = (pvMode === "key" ? "نموذج الإجابة" : "ورقة الاختبار") + ": " + result3.pages + " صفحات. ما تراه هنا يطبقه ملف Word، وخيارات التنسيق في اللوحة الجانبية.";
    const {
      problems: v122
    } = validate();
    if (v122.length) {
      $("previewNote").textContent += " — قبل الاستخراج بقي " + (v122.length === 1 ? "أمر واحد ناقص" : v122.length + " أمور ناقصة") + " (يظهر بالرمادي في المعاينة).";
    }
    paintPanel(result3);
    if (pvTarget) {
      const v123 = pvTarget;
      pvTarget = null;
      if (v123.startsWith("q:")) {
        const v124 = pvStackEl.querySelector("[data-q=\"" + v123.slice(2) + "\"]");
        if (v124) {
          const pvScrollEl = $("pvScroll");
          pvScrollEl.scrollTop += v124.getBoundingClientRect().top - pvScrollEl.getBoundingClientRect().top - 60;
          v124.classList.add("xp-flash");
        }
      } else {
        const v125 = pvStackEl.querySelector("[data-dom=\"" + v123 + "\"]");
        if (v125) {
          const pvScrollEl2 = $("pvScroll");
          pvScrollEl2.scrollTop += v125.getBoundingClientRect().top - pvScrollEl2.getBoundingClientRect().top - 60;
          v125.classList.add("xp-flash");
          const v127 = v125.nextElementSibling;
          if (v127) {
            v127.classList.add("xp-flash");
          }
        } else {
          toast("هذا المجال ليس فيه أسئلة بعد.");
        }
        const v126 = $("pvPanel").querySelector(".pp-dom[data-d=\"" + v123.split("-")[1] + "\"]");
        if (v126 && v123.startsWith("essay")) {
          v126.scrollIntoView({
            block: "center"
          });
          v126.classList.add("flash");
        }
      }
    }
  } catch (v128) {
    console.error(v128);
    pvStackEl.replaceChildren(el("p", {
      class: "error-msg",
      text: "تعذرت المعاينة: " + v128.message
    }));
  }
}
const LEVEL_NAMES = ["عادية", "مضغوطة قليلًا", "مضغوطة", "أقصى ضغط"];
const layOf = arg228 => {
  exam.layout = exam.layout || {
    exam: {
      dom: {}
    },
    key: {
      dom: {}
    }
  };
  const v129 = arg228 === "key" ? "key" : "exam";
  exam.layout[v129] = exam.layout[v129] || {
    dom: {}
  };
  exam.layout[v129].dom = exam.layout[v129].dom || {};
  return exam.layout[v129];
};
function findBranch(arg229) {
  for (const v130 of exam.essay) {
    for (const v131 of v130) {
      for (const v132 of v131.branches) {
        if (v132.id === arg229) {
          return v132;
        }
      }
    }
  }
  return null;
}
async function renderInfo(arg230) {
  const divEl2 = el("div");
  return window.ExamPreview.render(divEl2, exam, {
    key: (arg230 || pvMode) === "key"
  });
}
async function changeLines(arg231, arg232 = {}) {
  const v133 = arg231.map(([arg233]) => {
    const v135 = findBranch(arg233);
    if (v135) {
      return +v135.lines || 2;
    } else {
      return null;
    }
  });
  const v134 = arg232.check ? await renderInfo() : null;
  arg231.forEach(([arg234, arg235]) => {
    const v136 = findBranch(arg234);
    if (v136) {
      v136.lines = Math.max(1, Math.min(12, (+v136.lines || 2) + arg235));
    }
  });
  if (v134) {
    const result4 = await renderInfo();
    const v137 = result4.pages > v134.pages || result4.info.some(arg236 => {
      const v138 = v134.info.find(arg237 => arg237.d === arg236.d);
      return v138 && (arg236.page > v138.page || arg236.level > v138.level || arg236.overflow);
    });
    if (v137) {
      arg231.forEach(([arg238], arg239) => {
        const v139 = findBranch(arg238);
        if (v139 && v133[arg239] != null) {
          v139.lines = v133[arg239];
        }
      });
      toast("لم تُطبق الزيادة: لا يتسع لها المجال في صفحته، فكان سينتقل إلى الصفحة التالية أو تضيق مسافاته.");
      return false;
    }
  }
  renderEssay();
  changed();
  preview();
  return true;
}
async function guarded(arg240, arg241, arg242) {
  const result5 = await renderInfo("exam");
  arg240();
  const result6 = await renderInfo("exam");
  const v140 = result6.pages > result5.pages || result6.info.some(arg243 => {
    const v141 = result5.info.find(arg244 => arg244.d === arg243.d);
    return v141 && (arg243.page > v141.page || arg243.level > v141.level || arg243.overflow && !v141.overflow);
  });
  if (v140) {
    arg241();
    toast(arg242 || "لم يُطبق التطويل: لا يتسع له المجال في صفحته، فكان سينتقل إلى الصفحة التالية أو تضيق مسافاته.");
    return false;
  }
  return true;
}
async function setGap(arg245, arg246, arg247, arg248) {
  const v142 = String(arg246).trim();
  arg245.gapSize = arg245.gapSize || {};
  const v143 = arg245.gapSize[v142];
  const v144 = E.gapOf(arg245, v142, arg248);
  const v145 = arg247 == null ? arg248 || E.gapAuto(v142) : Math.max(1, Math.min(E.GAP_MAX, arg247));
  const fn9 = () => {
    if (arg247 == null) {
      delete arg245.gapSize[v142];
    } else {
      arg245.gapSize[v142] = v145;
    }
  };
  const fn10 = () => {
    if (v143 == null) {
      delete arg245.gapSize[v142];
    } else {
      arg245.gapSize[v142] = v143;
    }
  };
  if (v145 > v144) {
    if (!(await guarded(fn9, fn10, "لم يُطبق تطويل الفراغ: لا يتسع له المجال في صفحته، فكان سينتقل إلى الصفحة التالية أو تضيق مسافاته. قصّر فراغًا آخر أو قلل أسطر إجابة أولًا."))) {
      return false;
    }
  } else {
    fn9();
  }
  renderEssay();
  changed();
  preview();
  return true;
}
function gapRows(arg249, arg250) {
  const v146 = E.hadithPlan(arg249).items.filter(arg251 => arg251.t === "gap");
  return v146.map((arg252, arg253) => {
    const v147 = arg252.v;
    const v148 = E.isAutoGap(arg249, arg252.key);
    return el("div", {
      class: "gap-row"
    }, el("span", {
      text: (arg250 || "") + "الفراغ " + (arg253 + 1) + ":"
    }), el("span", {
      class: "gap-m",
      text: arg252.free ? "فراغ بلا إجابة (زر «فراغ»)" : "«" + arg252.m + "»",
      title: arg252.m || ""
    }), el("button", {
      type: "button",
      class: "mini",
      text: "− أقصر",
      disabled: v147 <= 1,
      onclick: () => setGap(arg249, arg252.key, v147 - 1, arg252.auto)
    }), el("span", {
      class: "gap-v",
      text: E.gapLabel(v147)
    }), el("button", {
      type: "button",
      class: "mini",
      text: "+ أطول",
      disabled: v147 >= E.GAP_MAX,
      onclick: () => setGap(arg249, arg252.key, v147 + 1, arg252.auto)
    }), v148 ? el("span", {
      class: "gap-auto",
      text: "تلقائي"
    }) : el("button", {
      type: "button",
      class: "mini",
      text: "تلقائي",
      title: "إعادة الطول المحسوب",
      onclick: () => setGap(arg249, arg252.key, null, arg252.auto)
    }));
  });
}
function strayStar(arg254) {
  const v149 = String(arg254 || "");
  if ((v149.match(/\*/g) || []).length % 2 === 0) {
    return "";
  }
  const v150 = v149.replace(/\*[^*\n]+\*/g, arg255 => " ".repeat(arg255.length));
  const v151 = v150.indexOf("*");
  if (v151 < 0) {
    return "";
  }
  const v152 = v149.slice(0, v151).trim().split(/\s+/).slice(-2).join(" ");
  const v153 = v149.slice(v151 + 1).trim().split(/\s+/).slice(0, 2).join(" ");
  return (v152 + " * " + v153).trim();
}
const pvOpen = new Set();
function paintPanel(arg256) {
  const pvPanelEl = $("pvPanel");
  const v154 = layOf(pvMode);
  const fn11 = (...arg257) => pvPanelEl.append(...arg257);
  const v155 = pvPanelEl.scrollTop;
  pvPanelEl.replaceChildren();
  requestAnimationFrame(() => {
    pvPanelEl.scrollTop = v155;
  });
  fn11(el("h3", {}, "التنسيق — ", pvMode === "key" ? "نموذج الإجابة" : "ورقة الاختبار"));
  fn11(el("div", {}, "عدد الصفحات: ", el("span", {
    class: "pp-count",
    text: String(arg256.pages)
  })));
  fn11(el("div", {
    class: "pp-top"
  }, el("button", {
    type: "button",
    class: "mini",
    text: "ضم المجالات قدر المستطاع",
    onclick: packAll
  }), el("button", {
    type: "button",
    class: "mini",
    text: "إعادة التنسيق التلقائي",
    title: "إلغاء ما اخترته يدويًا لهذه الورقة",
    onclick: () => {
      v154.dom = {};
      changed();
      preview();
    }
  })));
  if (pvMode === "exam" && Object.keys(v154.dom).length && JSON.stringify(layOf("key").dom) !== JSON.stringify(v154.dom)) {
    fn11(el("div", {
      class: "pp-alert"
    }, "ما اخترته هنا من «مكان البدء» و«المسافات» مطبَّق على ورقة الاختبار فقط.", el("br"), el("button", {
      type: "button",
      class: "mini",
      text: "طبّقه على نموذج الإجابة أيضًا",
      onclick: () => {
        layOf("key").dom = JSON.parse(JSON.stringify(v154.dom));
        changed();
        preview();
        toast("طُبّق التنسيق نفسه على نموذج الإجابة.");
      }
    })));
  }
  for (const v157 of arg256.join || []) {
    fn11(el("div", {
      class: "pp-alert"
    }, "مجال «" + v157.name + "» بدأ في الصفحة " + v157.page + " وينقصه قليل ليلحق بالصفحة " + (v157.page - 1) + ". حذف سطر من إجابة: " + v157.remove.map(arg258 => arg258.label).join("، ") + " يضمه إليها.", el("br"), el("button", {
      type: "button",
      class: "mini",
      text: "حذف سطر منها",
      onclick: () => changeLines(v157.remove.map(arg259 => [arg259.id, -1]))
    })));
  }
  for (const v158 of arg256.fill || []) {
    fn11(el("div", {
      class: "pp-alert ok"
    }, "في آخر الصفحة " + v158.page + " فراغ يتسع لأسطر: يمكن إضافة سطر إلى إجابة " + [...new Set(v158.add.map(arg260 => arg260.label))].join("، ") + ".", el("br"), el("button", {
      type: "button",
      class: "mini",
      text: "توزيع الفراغ على الأسطر",
      onclick: () => changeLines(v158.add.map(arg261 => [arg261.id, 1]), {
        check: true
      })
    })));
  }
  for (const v159 of arg256.empty || []) {
    if (!(arg256.join || []).some(arg262 => arg262.page - 1 === v159)) {
      fn11(el("div", {
        class: "pp-alert"
      }, "الصفحة " + v159 + " نصفها فارغ تقريبًا: جرّب «في الصفحة نفسها» للمجال الذي بعدها، أو قلل أسطره، أو زد أسطر مجالها."));
    }
  }
  if (pvMode === "exam") {
    const v160 = ansDist();
    if (v160.warn.length) {
      fn11(el("div", {
        class: "pp-alert"
      }, "توزيع الإجابات الصحيحة (" + E.LETTERS.map((arg263, arg264) => arg263 + " " + v160.cnt[arg264]).join("، ") + "): " + v160.warn.join("؛ ") + "."));
    }
  }
  for (const v161 of arg256.overflow || []) {
    fn11(el("div", {
      class: "pp-alert bad"
    }, "مجال «" + v161 + "» أطول من صفحة حتى بأقصى ضغط، فسيُقسم. قلل أسطر الإجابة أو انقل سؤالًا منه."));
  }
  const v156 = exam.essay;
  for (const v162 of arg256.info || []) {
    const v163 = v154.dom[v162.d] || {};
    const fn12 = (arg265, arg266) => {
      const v170 = Object.assign({}, v154.dom[v162.d] || {});
      if (arg266 === "auto") {
        delete v170[arg265];
      } else {
        v170[arg265] = arg266;
      }
      if (Object.keys(v170).length) {
        v154.dom[v162.d] = v170;
      } else {
        delete v154.dom[v162.d];
      }
      changed();
      preview();
    };
    const v164 = el("select", {
      onchange: arg267 => fn12("start", arg267.target.value)
    }, el("option", {
      value: "auto",
      text: "تلقائي"
    }), el("option", {
      value: "same",
      text: "في الصفحة نفسها"
    }), el("option", {
      value: "new",
      text: "صفحة جديدة"
    }));
    v164.value = v163.start || "auto";
    if (v156.findIndex(arg268 => arg268.length) === v162.d) {
      v164.disabled = true;
    }
    const v165 = el("select", {
      onchange: arg269 => fn12("level", arg269.target.value === "auto" ? "auto" : +arg269.target.value)
    }, el("option", {
      value: "auto",
      text: "تلقائي (" + LEVEL_NAMES[v162.level] + ")"
    }), ...LEVEL_NAMES.map((arg270, arg271) => el("option", {
      value: arg271,
      text: arg270
    })));
    v165.value = v163.level != null ? String(v163.level) : "auto";
    const list11 = [];
    let v166 = 1 + exam.mcq.reduce((arg272, arg273) => arg272 + arg273.length, 0);
    const list12 = [];
    v156.forEach((arg274, arg275) => arg274.forEach(arg276 => {
      const v171 = v166++;
      if (arg275 === v162.d) {
        arg276.branches.forEach((arg277, arg278) => {
          const v172 = arg277.type === "hadith" && /\*[^*\n]+\*/.test(arg277.text || "");
          const v173 = arg277.type === "free" || arg277.type === "hadith" && !v172;
          const v174 = "" + v171 + (arg276.branches.length > 1 ? " (" + BL[arg278] + ")" : "");
          if (v173) {
            list11.push({
              b: arg277,
              label: v174
            });
          }
          if (v172) {
            list12.push({
              b: arg277,
              label: v174
            });
          }
        });
      }
    }));
    const v167 = el("details", {
      open: pvOpen.has(pvMode + v162.d),
      ontoggle: arg279 => {
        if (arg279.target.open) {
          pvOpen.add(pvMode + v162.d);
        } else {
          pvOpen.delete(pvMode + v162.d);
        }
      }
    }, el("summary", {
      text: "أسطر الإجابة لكل فرع (" + (list11.length + list12.length) + ")"
    }), ...list12.map(({
      b: arg280,
      label: arg281
    }) => el("div", {
      class: "gap-ctl"
    }, ...gapRows(arg280, "السؤال " + arg281 + " — "))), ...list11.map(({
      b: arg282,
      label: arg283
    }) => el("div", {
      class: "pp-br"
    }, el("span", {
      text: "السؤال " + arg283
    }), el("span", {}, el("button", {
      type: "button",
      class: "mini",
      text: "−",
      title: "سطر أقل",
      disabled: (+arg282.lines || 2) <= 1,
      onclick: () => changeLines([[arg282.id, -1]])
    }), el("span", {
      class: "pp-n",
      text: String(+arg282.lines || 2)
    }), el("button", {
      type: "button",
      class: "mini",
      text: "+",
      title: "سطر أكثر",
      onclick: () => changeLines([[arg282.id, 1]], {
        check: true
      })
    })))));
    const v168 = (() => {
      for (let v175 = v162.d - 1; v175 >= 0; v175--) {
        if (v156[v175].length) {
          return v175;
        }
      }
      return -1;
    })();
    const v169 = el("div", {
      class: "pp-btns"
    }, el("button", {
      type: "button",
      class: "mini",
      text: "سطر أقل للمجال",
      disabled: !list11.some(arg284 => (+arg284.b.lines || 2) > 1),
      onclick: () => changeLines(list11.filter(arg285 => (+arg285.b.lines || 2) > 1).map(arg286 => [arg286.b.id, -1]))
    }), el("button", {
      type: "button",
      class: "mini",
      text: "سطر أكثر للمجال",
      disabled: !list11.length,
      onclick: () => changeLines(list11.map(arg287 => [arg287.b.id, 1]), {
        check: true
      })
    }), v162.brk && v168 >= 0 && v156[v162.d].length > 1 ? el("button", {
      type: "button",
      class: "mini",
      text: "نقل أول سؤال إلى «" + DOMAINS[v168] + "»",
      onclick: () => {
        if (!confirm("نقل أول سؤال من مجال «" + DOMAINS[v162.d] + "» إلى آخر مجال «" + DOMAINS[v168] + "»؟")) {
          return;
        }
        transferQ("essay", v162.d, 0, v168, v156[v168].length);
        preview();
      }
    }) : null);
    fn11(el("div", {
      class: "pp-dom",
      "data-d": v162.d
    }, el("div", {
      class: "pp-h"
    }, el("span", {
      text: v162.name
    }), el("small", {
      text: "يبدأ في الصفحة " + v162.page
    })), v162.level > 0 ? el("div", {
      class: "pp-lvl",
      text: "المسافات: " + LEVEL_NAMES[v162.level]
    }) : null, el("label", {}, "مكان البدء", v164), el("label", {}, "المسافات", v165), v169, v167));
  }
}
async function packAll() {
  const v176 = layOf(pvMode);
  const v177 = JSON.stringify(v176.dom);
  const list13 = [];
  exam.essay.forEach(arg288 => arg288.forEach(arg289 => arg289.branches.forEach(arg290 => list13.push([arg290, arg290.lines]))));
  const v178 = (await renderInfo()).pages;
  v176.dom = {};
  for (let num4 = 0; num4 < 6; num4++) {
    const result8 = await renderInfo();
    if (!result8.join || !result8.join.length) {
      break;
    }
    result8.join.forEach(arg291 => arg291.remove.forEach(arg292 => {
      const v180 = findBranch(arg292.id);
      if (v180) {
        v180.lines = Math.max(2, (+v180.lines || 2) - 1);
      }
    }));
  }
  const result7 = await renderInfo();
  const v179 = list13.filter(([arg293, arg294]) => (+arg293.lines || 2) !== (+arg294 || 2)).length;
  if (result7.pages >= v178 && !v179 && v177 === "{}") {
    toast("التنسيق الحالي هو أقصى ضم ممكن دون حذف أسطر.");
    return;
  }
  if (confirm("عدد الصفحات: " + v178 + " ← " + result7.pages + (v179 ? "\n(بحذف سطر من إجابة " + v179 + " " + (v179 === 1 ? "فرع" : "فروع") + ")" : "") + "\n\nهل تطبق ذلك؟")) {
    renderEssay();
    changed();
    preview();
    return;
  }
  v176.dom = JSON.parse(v177);
  list13.forEach(([arg295, arg296]) => {
    arg295.lines = arg296;
  });
}
function fitPreview() {
  const pvScrollEl3 = $("pvScroll");
  const v181 = window.ExamPreview.PAGE_W;
  const v182 = window.ExamPreview.PAGE_H;
  const v183 = Math.min(1.25, Math.max(0.35, (pvScrollEl3.clientWidth - 70) / v181));
  pvScrollEl3.querySelectorAll(".pv-holder").forEach(arg297 => {
    arg297.style.width = v181 * v183 + "px";
    arg297.style.height = v182 * v183 + "px";
    arg297.firstChild.style.transform = "scale(" + v183 + ")";
  });
}
window.addEventListener("resize", () => {
  if ($("previewDialog").open) {
    fitPreview();
  }
});
function loadExam(arg298, arg299) {
  exam = normalize(JSON.parse(JSON.stringify(arg298)));
  syncForm();
  renderAll();
  saveNow();
  setStatus(arg299 || "تم فتح الاختبار.", "ok");
}
function newExam() {
  const v184 = exam.mcq.some(arg300 => arg300.length) || exam.essay.some(arg301 => arg301.length);
  if (v184 && !confirm("سيُمسح الاختبار الحالي (أسئلته وإجاباته) لتبدأ اختبارًا جديدًا. متابعة؟\nإن كنت استخرجته فيمكنك فتحه لاحقًا من «الاختبارات الأخيرة».")) {
    return;
  }
  const obj = {
    school: exam.school,
    grade: exam.grade,
    year: exam.year,
    duration: exam.duration,
    mcqMark: exam.mcqMark,
    oral: exam.oral
  };
  exam = Object.assign(blankExam(), obj);
  syncForm();
  renderAll();
  saveNow();
  showTab("data");
  setStatus("بدأت اختبارًا جديدًا.", "ok");
}
async function openDocx(arg302) {
  try {
    loadExam(await E.read(await arg302.arrayBuffer()), "تم فتح: " + arg302.name);
    showTab("data");
  } catch (v185) {
    showError(v185.message || "تعذر فتح الملف.");
  }
}
function addRecent(arg303) {
  recent = [{
    name: arg303,
    date: new Date().toISOString(),
    exam: JSON.parse(JSON.stringify(exam))
  }, ...recent.filter(arg304 => arg304.name !== arg303)].slice(0, 15);
  store.set(STORE.recent, recent);
}
function openRecent() {
  const recentListEl = $("recentList");
  recentListEl.replaceChildren(...(recent.length ? recent.map(arg305 => el("div", {
    class: "bank-item"
  }, el("div", {
    class: "grow"
  }, el("b", {
    text: arg305.name.replace(/\.docx$/, "")
  }), el("br"), el("small", {
    text: new Date(arg305.date).toLocaleString("ar")
  })), el("button", {
    type: "button",
    class: "mini",
    text: "فتح",
    onclick: () => {
      $("recentDialog").close();
      loadExam(arg305.exam, "تم فتح: " + arg305.name);
      showTab("data");
    }
  }))) : [el("p", {
    class: "note",
    text: "لا توجد اختبارات مستخرجة بعد."
  })]));
  $("recentDialog").showModal();
}
function backup() {
  const obj2 = {
    app: "ikhtibarat",
    v: 1,
    date: new Date().toISOString(),
    profile: profile,
    draft: exam,
    recent: recent,
    specs: savedSpecs()
  };
  const blob2 = new Blob([JSON.stringify(obj2)], {
    type: "application/json"
  });
  const v186 = "نسخة احتياطية - معد الاختبارات - " + new Date().toISOString().slice(0, 10) + ".json";
  if (LOCAL.on && LOCAL.backup) {
    LOCAL.backup(JSON.stringify(obj2), v186).then(arg306 => setStatus("حُفظت النسخة الاحتياطية في مجلد البيانات.", "ok")).catch(() => {
      const v187 = el("a", {
        href: URL.createObjectURL(blob2),
        download: v186
      });
      v187.click();
    });
  } else {
    const v188 = el("a", {
      href: URL.createObjectURL(blob2),
      download: v186
    });
    document.body.append(v188);
    v188.click();
    v188.remove();
  }
}
async function restore(arg307) {
  try {
    const v189 = JSON.parse(await arg307.text());
    if (!v189 || v189.app !== "ikhtibarat") {
      throw Error("هذا الملف ليس نسخة احتياطية لمعد الاختبارات.");
    }
    if (!confirm("ستحل النسخة الاحتياطية محل الاختبار الحالي والاختبارات الأخيرة. متابعة؟")) {
      return;
    }
    Object.assign(profile, v189.profile || {});
    store.set(STORE.profile, profile);
    recent = v189.recent || [];
    store.set(STORE.recent, recent);
    if (Array.isArray(v189.specs)) {
      store.set(STORE.specs, v189.specs);
    }
    loadExam(v189.draft || blankExam(), "تمت استعادة النسخة الاحتياطية.");
  } catch (v190) {
    showError(v190.message || "تعذر قراءة الملف.");
  }
}
function showTab(arg308) {
  document.querySelectorAll("#tabs button[data-tab]").forEach(arg309 => arg309.classList.toggle("on", arg309.dataset.tab === arg308));
  document.querySelectorAll(".tab-pane").forEach(arg310 => {
    arg310.hidden = arg310.dataset.pane !== arg308;
  });
  try {
    sessionStorage.setItem("ikhtibar.tab", arg308);
  } catch {}
  window.scrollTo({
    top: 0
  });
  document.querySelectorAll(".tab-pane:not([hidden]) textarea").forEach(grow);
  if (typeof live !== "undefined" && live.on) {
    setTimeout(() => liveTrack(true), 50);
  }
}
const SYMS = [{
  wrap: "﴿|﴾",
  label: "﴿ ﴾",
  title: "قوسا الآية: يحيطان بالنص المحدد"
}, {
  verse: true,
  label: "إدراج آية",
  title: "إدراج آيات من المصحف بالرسم العثماني"
}, {
  hadith: true,
  label: "إدراج حديث",
  title: "إدراج حديث مشكول من الكتب الستة"
}, {
  ins: "ﷺ",
  hon: true,
  title: "صلى الله عليه وسلم"
}, {
  ins: "﵁",
  hon: true,
  title: "رضي الله عنه"
}, {
  ins: "﵂",
  hon: true,
  title: "رضي الله عنها"
}, {
  ins: "﵄",
  hon: true,
  title: "رضي الله عنهما"
}, {
  ins: "﵃",
  hon: true,
  title: "رضي الله عنهم"
}, {
  ins: "﵇",
  hon: true,
  title: "عليه السلام"
}, {
  more: [{
    ins: "﵉",
    title: "عليهما السلام"
  }, {
    ins: "﵈",
    title: "عليهم السلام"
  }, {
    ins: "﵀",
    title: "رحمه الله"
  }, {
    ins: "ﷻ",
    title: "جل جلاله"
  }, {
    ins: "﷾",
    title: "سبحانه وتعالى"
  }, {
    ins: "﷿",
    title: "عز وجل"
  }]
}, {
  wrap: "[|]",
  label: "[ ]",
  title: "قوسان معقوفان"
}, {
  wrap: "«|»",
  label: "« »",
  title: "علامتا تنصيص"
}, {
  wrap: "*|*",
  label: "تحته خط",
  title: "تحته خط: يحيط بالكلمة المحددة"
}, {
  ins: " ... ",
  label: "فراغ",
  title: "فراغ: يظهر نقاطًا في الاختبار (نقاط أكثر = فراغ أطول)"
}];
let lastField = null;
document.addEventListener("focusin", arg311 => {
  if (arg311.target.matches("textarea, input:not([type]):not(.marks-in)")) {
    lastField = arg311.target;
    showBarFor(arg311.target);
  }
});
function showBarFor(arg312) {
  if (!arg312.closest(".q-card")) {
    return;
  }
  let v191 = arg312.parentElement;
  while (v191 && !v191._bar) {
    if (v191.classList.contains("q-card")) {
      v191 = null;
      break;
    }
    v191 = v191.parentElement;
  }
  if (!v191) {
    return;
  }
  const v192 = v191._bar;
  document.querySelectorAll(".fbar.on").forEach(arg313 => {
    if (arg313 !== v192) {
      arg313.classList.remove("on");
    }
  });
  if (arg312.tagName === "TEXTAREA") {
    if (v192.nextElementSibling !== arg312) {
      arg312.parentNode.insertBefore(v192, arg312);
    }
  } else if (v191.firstElementChild !== v192) {
    v191.prepend(v192);
  }
  v192.classList.add("on");
}
function withBar(arg314) {
  const fn13 = arg315 => {
    if (lastField && arg314.contains(lastField) && (!arg315 || lastField.tagName === "TEXTAREA")) {
      return lastField;
    }
    return arg314.querySelector("textarea") || arg314.querySelector("input:not([type]):not(.marks-in)");
  };
  const v193 = el("div", {
    class: "fbar",
    role: "toolbar",
    "aria-label": "رموز"
  });
  const fn14 = (arg316, arg317) => el("button", {
    type: "button",
    class: "sym" + (arg316.hon || arg317 ? " hon" : ""),
    title: arg316.title,
    text: arg316.label || arg316.ins,
    onmousedown: arg318 => arg318.preventDefault(),
    onclick: () => {
      const v194 = fn13(!!arg316.verse || !!arg316.hadith);
      if (!v194) {
        return;
      }
      if (arg316.verse) {
        openVerse(v194);
      } else if (arg316.hadith) {
        openHadith(v194);
      } else {
        insertInto(v194, arg316);
      }
    }
  });
  for (const v195 of SYMS) {
    if (v195.more) {
      const v196 = el("details", {
        class: "sym-more"
      }, el("summary", {
        class: "sym",
        title: "رموز أخرى",
        text: "المزيد ▾"
      }), el("div", {
        class: "sym-pop"
      }, ...v195.more.map(arg319 => {
        const v197 = fn14(arg319, true);
        v197.append(el("small", {
          text: " " + arg319.title
        }));
        v197.addEventListener("click", () => {
          v196.open = false;
        });
        return v197;
      })));
      v193.append(v196);
    } else {
      v193.append(fn14(v195));
    }
  }
  arg314.prepend(v193);
  arg314._bar = v193;
  return arg314;
}
function insertInto(arg320, arg321) {
  const v198 = arg320.selectionStart ?? arg320.value.length;
  const v199 = arg320.selectionEnd ?? v198;
  if (arg321.label === "فراغ" && arg320.dataset.hadith && v199 > v198 && arg320.value.slice(v198, v199).trim()) {
    const v202 = arg320.value.slice(v198, v199);
    const v203 = v202.match(/^\s*/)[0];
    const v204 = v202.match(/\s*$/)[0];
    arg321 = {
      wrap: "*|*"
    };
    arg320.setSelectionRange(v198 + v203.length, v199 - v204.length);
    return insertInto(arg320, arg321);
  }
  let v200;
  let v201;
  if (arg321.wrap) {
    const [v205, v206] = arg321.wrap.split("|");
    const v207 = arg320.value.slice(v198, v199);
    v200 = v205 + v207 + v206;
    v201 = v207 ? v198 + v200.length : v198 + v205.length;
  } else {
    const v208 = arg320.value.slice(0, v198);
    const v209 = v208 && !/\s$/.test(v208) && arg321.ins.trim().length === 1 && arg321.hon ? " " : "";
    v200 = v209 + arg321.ins;
    v201 = v198 + v200.length;
  }
  arg320.focus();
  arg320.setRangeText(v200, v198, v199, "end");
  arg320.setSelectionRange(v201, v201);
  arg320.dispatchEvent(new Event("input", {
    bubbles: true
  }));
}
function injectFonts() {
  const ExamFonts2 = window.ExamFonts;
  if (!ExamFonts2 || document.getElementById("xp-fonts")) {
    return;
  }
  const fn15 = arg322 => URL.createObjectURL(new Blob([Uint8Array.from(atob(arg322), arg323 => arg323.charCodeAt(0))], {
    type: "font/ttf"
  }));
  const v210 = el("style", {
    id: "xp-fonts"
  });
  v210.textContent = "@font-face{font-family:\"XP Quran\";src:local(\"kfgqpc_hafs_uthmanic_script\"),url(" + fn15(ExamFonts2.quran.b64) + ")}@font-face{font-family:\"XP Sym\";src:url(" + fn15(ExamFonts2.sym.b64) + ")}@font-face{font-family:\"XP Brk\";src:local(\"KFGQPC Uthman Taha Naskh\"),url(" + fn15(ExamFonts2.brk.b64) + ")}";
  document.head.append(v210);
}
function livePreview(arg324) {
  const v211 = el("div", {
    class: "qpv",
    title: "كما سيظهر في الاختبار"
  });
  const fn16 = () => {
    const v212 = arg324.value;
    const v213 = E.UTHMANI_RE.test(v212) || new RegExp("[" + E.HON + "]").test(v212);
    v211.hidden = !v213;
    if (v213) {
      v211.innerHTML = window.ExamPreview.rich(v212);
    }
  };
  arg324.addEventListener("input", fn16);
  setTimeout(fn16, 0);
  return v211;
}
const AR_DIGITS = arg325 => String(arg325).replace(/\d/g, arg326 => "٠١٢٣٤٥٦٧٨٩"[arg326]);
let verseTarget = null;
let quranPlain = null;
function initVerse() {
  const QuranData2 = window.QuranData;
  if (!QuranData2) {
    return;
  }
  $("vSura").replaceChildren(...QuranData2.names.map((arg327, arg328) => el("option", {
    value: arg328,
    text: arg328 + 1 + ". " + arg327 + " (" + QuranData2.suras[arg328].length + ")"
  })));
  const fn17 = () => {
    const v214 = QuranData2.suras[+$("vSura").value].length;
    for (const v215 of ["vFrom", "vTo"]) {
      $(v215).max = v214;
      $(v215).value = Math.min(v214, Math.max(1, +$(v215).value || 1));
    }
    if (+$("vTo").value < +$("vFrom").value) {
      $("vTo").value = $("vFrom").value;
    }
    if (+$("vTo").value - +$("vFrom").value > 14) {
      $("vTo").value = +$("vFrom").value + 14;
    }
    paintVerse();
  };
  $("vSura").onchange = () => {
    $("vFrom").value = 1;
    $("vTo").value = 1;
    fn17();
  };
  $("vFrom").oninput = () => {
    if (+$("vTo").value < +$("vFrom").value) {
      $("vTo").value = $("vFrom").value;
    }
    fn17();
  };
  $("vTo").oninput = fn17;
  $("vRef").onchange = paintVerse;
  $("vPre").onchange = paintVerse;
  $("vSearch").oninput = searchVerse;
  $("vInsert").onclick = () => {
    const v216 = verseTarget;
    const v217 = v216 && v216._keepSel;
    $("verseDialog").close();
    if (v216 && v217) {
      v216.setSelectionRange(v217[0], v217[1]);
    }
    if (v216) {
      const v218 = v217 ? v217[0] : v216.selectionStart ?? v216.value.length;
      insertInto(v216, {
        ins: padIns(v216, v217, verseText(VERSE_PRE.test(v216.value.slice(0, v218))))
      });
    }
  };
  $("vClose").onclick = () => $("verseDialog").close();
}
function padIns(arg329, arg330, arg331) {
  const v219 = arg330 ? arg330[0] : arg329.selectionStart ?? arg329.value.length;
  const v220 = arg330 ? arg330[1] : arg329.selectionEnd ?? v219;
  const v221 = arg329.value.slice(0, v219);
  const v222 = arg329.value.slice(v220);
  return (v221 && !/\s$/.test(v221) ? " " : "") + arg331 + (v222 && !/^\s/.test(v222) ? " " : "");
}
const VERSE_PRE = /(قال|يقول)\s+(الله\s+)?(تعالى|سبحانه|عز وجل)\s*:?\s*$/;
function verseText(arg332) {
  const QuranData3 = window.QuranData;
  const v223 = +$("vSura").value;
  const v224 = +$("vFrom").value;
  const v225 = +$("vTo").value;
  const v226 = QuranData3.suras[v223].slice(v224 - 1, v225).map((arg333, arg334) => arg333 + "\xA0" + AR_DIGITS(v224 + arg334)).join(" ");
  return ($("vPre").checked && !arg332 ? "قال الله تعالى: " : "") + "﴿" + v226 + "﴾" + ($("vRef").checked ? " [" + QuranData3.names[v223] + ": " + v224 + (v225 > v224 ? "-" + v225 : "") + "]" : "");
}
function paintVerse() {
  $("vPreview").innerHTML = window.ExamPreview.rich(verseText());
}
function openVerse(arg335) {
  verseTarget = arg335;
  if (arg335) {
    arg335._keepSel = [arg335.selectionStart ?? arg335.value.length, arg335.selectionEnd ?? arg335.value.length];
  }
  $("vSearch").value = "";
  $("vResults").replaceChildren();
  paintVerse();
  $("verseDialog").showModal();
}
function plainAr(arg336) {
  return String(arg336).replace(/[\u0671\u0622\u0623\u0625]/g, "ا").replace(/\u0649/g, "ي").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08F0-\u08F2\u00a0]/g, "").replace(/\s+/g, " ");
}
function searchVerse() {
  const QuranData4 = window.QuranData;
  const v227 = plainAr($("vSearch").value).trim();
  const vResultsEl = $("vResults");
  if (v227.length < 3) {
    vResultsEl.replaceChildren();
    return;
  }
  if (!quranPlain) {
    quranPlain = QuranData4.suras.map(arg337 => arg337.map(plainAr));
  }
  const list14 = [];
  quranLoop: for (let num5 = 0; num5 < quranPlain.length; num5++) {
    for (let num6 = 0; num6 < quranPlain[num5].length; num6++) {
      if (quranPlain[num5][num6].includes(v227)) {
        list14.push([num5, num6]);
        if (list14.length >= 40) {
          break quranLoop;
        }
      }
    }
  }
  vResultsEl.replaceChildren(...(list14.length ? list14.map(([arg338, arg339]) => el("button", {
    type: "button",
    class: "v-res",
    onclick: () => {
      $("vSura").value = arg338;
      $("vFrom").value = arg339 + 1;
      $("vTo").value = arg339 + 1;
      $("vFrom").max = $("vTo").max = QuranData4.suras[arg338].length;
      paintVerse();
    }
  }, el("b", {
    text: QuranData4.names[arg338] + " " + (arg339 + 1) + ": "
  }), el("span", {
    class: "xp-qr",
    text: QuranData4.suras[arg338][arg339]
  }))) : [el("p", {
    class: "note",
    text: "لا نتائج."
  })]));
}
const BOOKS = [["bukhari", "صحيح البخاري"], ["muslim", "صحيح مسلم"], ["abudawud", "سنن أبي داود"], ["tirmidhi", "سنن الترمذي"], ["nasai", "سنن النسائي"], ["ibnmajah", "سنن ابن ماجه"]];
const hPlainCache = {};
let hadithTarget = null;
let hLoading = null;
let hPicked = null;
const hPlain = arg340 => plainAr(arg340).replace(/ة/g, "ه").replace(/[.,،؛:؟!"«»()]/g, " ").replace(/\s+/g, " ");
function loadBook(arg341) {
  if (window.HadithData && window.HadithData[arg341]) {
    return Promise.resolve();
  }
  const v228 = window.TTLocal && window.TTLocal.loadShared ? window.TTLocal.loadShared("hadith/" + arg341 + ".js", "static/hadith/" + arg341 + ".js") : new Promise(arg342 => {
    const v229 = el("script", {
      src: "static/hadith/" + arg341 + ".js"
    });
    v229.onload = () => arg342(true);
    v229.onerror = () => arg342(false);
    document.head.append(v229);
  });
  return v228.then(arg343 => {
    if (!arg343 || !window.HadithData || !window.HadithData[arg341]) {
      throw Error("تعذر تحميل كتب الحديث. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.");
    }
  });
}
function loadBooks() {
  if (!hLoading) {
    hLoading = (async () => {
      for (const [v230, v231] of BOOKS) {
        $("hStatus").textContent = "جارٍ تحميل " + v231 + "…";
        await loadBook(v230);
        hPlainCache[v230] = window.HadithData[v230].h.map(arg344 => hPlain(arg344[1]));
        if ($("hSearch").value.trim()) {
          searchHadith();
        }
      }
      $("hStatus").textContent = "";
    })().catch(arg345 => {
      $("hStatus").textContent = arg345.message;
      hLoading = null;
    });
  }
  return hLoading;
}
const DIA = "[\\u064B-\\u065F\\u0670\\u0640]*";
function fuzzy(arg346) {
  return arg346.split("").map(arg347 => arg347 === " " ? DIA + "\\s+" : (arg347 === "ى" || arg347 === "ي" ? "[ىي]" : arg347 === "ا" ? "[اأإآٱ]" : arg347.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) + DIA).join("");
}
const HON_MAP = [["رضي الله عنهما", "﵄"], ["رضي الله عنهم", "﵃"], ["رضي الله عنها", "﵂"], ["رضي الله عنه", "﵁"], ["صلى الله عليه وسلم", "ﷺ"], ["عليهما السلام", "﵉"], ["عليهم السلام", "﵈"], ["عليه السلام", "﵇"]].map(([arg348, arg349]) => [new RegExp("\\s*\\(?\\s*" + fuzzy(arg348) + "(?![\\u0621-\\u064A])\\s*\\)?", "g"), " " + arg349 + " "]);
function trimIsnad(arg350, arg351) {
  let v232 = String(arg350).replace(/\s+/g, " ").trim();
  if (arg351) {
    const regExp = new RegExp("(?<![\\u0621-\\u064A])" + fuzzy("عن") + "\\s", "g");
    const v233 = new RegExp(fuzzy("رضي الله عن")).exec(v232);
    let v234 = v233 ? v233.index : -1;
    if (v234 < 0) {
      const v235 = new RegExp("(" + fuzzy("رسول الله") + "|" + fuzzy("النبي") + ")").exec(v232);
      v234 = v235 ? v235.index : -1;
    }
    if (v234 > 0) {
      let v236 = -1;
      let v237;
      while ((v237 = regExp.exec(v232)) && v237.index < v234) {
        const v238 = v232.slice(v237.index + v237[0].length, v237.index + v237[0].length + 20);
        if (!new RegExp("^(" + fuzzy("النبي") + "|" + fuzzy("رسول") + ")").test(v238)) {
          v236 = v237.index;
        }
      }
      if (v236 > 0) {
        v232 = v232.slice(v236);
      } else {
        const regExp2 = new RegExp("(?<![\\u0621-\\u064A])(" + fuzzy("سمعت") + "|" + fuzzy("سمع") + "|" + fuzzy("حدثني") + "|" + fuzzy("أخبرني") + ")\\s", "g");
        let v239 = -1;
        while ((v237 = regExp2.exec(v232)) && v237.index < v234) {
          v239 = v237.index + v237[0].length;
        }
        if (v239 > 0) {
          const v240 = v232.slice(v239);
          v232 = "عَنْ " + v240.slice(0, 60).replace(/^أَبَا(?=\s)/, "أَبِي").replace(/ بْنَ /g, " بْنِ ") + v240.slice(60);
        }
      }
    }
  }
  for (const [v241, v242] of HON_MAP) {
    v232 = v232.replace(v241, v242);
  }
  v232 = v232.replace(new RegExp("(" + fuzzy("قال") + ")\\s+(" + fuzzy("قال") + ")\\s"), "$1: $2 ");
  return v232.replace(/\s+/g, " ").trim();
}
function searchHadith() {
  const v243 = hPlain($("hSearch").value).trim();
  const v244 = $("hBook").value;
  const hResultsEl = $("hResults");
  if (v243.length < 3) {
    hResultsEl.replaceChildren();
    return;
  }
  const v245 = v243.split(" ").filter(Boolean);
  const list15 = [];
  booksLoop: for (const [v246, v247] of BOOKS) {
    if (v244 && v244 !== v246) {
      continue;
    }
    const v248 = hPlainCache[v246];
    if (!v248) {
      continue;
    }
    const v249 = window.HadithData[v246].h;
    for (let num7 = 0; num7 < v248.length; num7++) {
      if (v248[num7].includes(v243) || v245.length > 1 && v245.every(arg352 => v248[num7].includes(arg352))) {
        list15.push([v246, v247, v249[num7]]);
        if (list15.length >= 40) {
          break booksLoop;
        }
      }
    }
  }
  hResultsEl.replaceChildren(...(list15.length ? list15.map(([arg353, arg354, arg355]) => {
    const v250 = trimIsnad(arg355[1], $("hIsnad").checked);
    return el("button", {
      type: "button",
      class: "h-res",
      onclick: arg356 => {
        hResultsEl.querySelectorAll(".h-res").forEach(arg357 => arg357.classList.remove("on"));
        arg356.currentTarget.classList.add("on");
        hPicked = arg355[1];
        $("hText").value = trimIsnad(arg355[1], $("hIsnad").checked);
        hadithNote();
      }
    }, el("b", {
      text: arg354 + " (" + arg355[0] + "): "
    }), el("span", {
      text: v250.length > 260 ? v250.slice(0, 260) + "…" : v250
    }));
  }) : [el("p", {
    class: "note",
    text: hLoading && Object.keys(hPlainCache).length < BOOKS.length ? "جارٍ تحميل الكتب…" : "لا نتائج. جرب كلمات أقل، أو كلمة مميزة من الحديث."
  })]));
}
function hadithNote() {
  const v251 = $("hText").value;
  $("hStatus").textContent = v251 && !/[\uFD41-\uFD44]/.test(v251) ? "تنبيه: لا يوجد ترضٍّ بعد اسم الصحابي؛ أضف ﵁ أو ﵂ بعد اسمه، وضع نص الحديث بين « »." : "";
}
function initHadith() {
  $("hText").addEventListener("input", hadithNote);
  $("hBook").append(...BOOKS.map(([arg358, arg359]) => el("option", {
    value: arg358,
    text: arg359
  })));
  let v252 = null;
  $("hSearch").oninput = () => {
    clearTimeout(v252);
    v252 = setTimeout(searchHadith, 250);
  };
  $("hBook").onchange = searchHadith;
  $("hIsnad").onchange = () => {
    if (hPicked) {
      $("hText").value = trimIsnad(hPicked, $("hIsnad").checked);
    }
    searchHadith();
  };
  $("hInsert").onclick = () => {
    const v253 = hadithTarget;
    const v254 = $("hText").value.trim();
    if (!v254) {
      $("hStatus").textContent = "اختر حديثًا من النتائج أولًا، أو اكتبه في الخانة.";
      return;
    }
    const v255 = v253 && v253._keepSel;
    $("hadithDialog").close();
    if (v253 && v255) {
      v253.setSelectionRange(v255[0], v255[1]);
    }
    if (v253) {
      insertInto(v253, {
        ins: padIns(v253, v255, v254)
      });
    }
  };
  $("hClose").onclick = () => $("hadithDialog").close();
}
function openHadith(arg360) {
  hadithTarget = arg360;
  hPicked = null;
  if (arg360) {
    arg360._keepSel = [arg360.selectionStart ?? arg360.value.length, arg360.selectionEnd ?? arg360.value.length];
  }
  $("hText").value = "";
  $("hResults").replaceChildren();
  $("hadithDialog").showModal();
  $("hSearch").focus();
  loadBooks();
}
let impSources = [];
const impSig = (arg361, arg362) => plainAr(arg361 === "mcq" ? [arg362.stem, ...(arg362.choices || [])].join("|") : [arg362.stem, ...arg362.branches.map(arg363 => arg363.text)].join("|")).replace(/[\s*.,،:؟?"«»()\[\]-]/g, "");
async function importFiles(arg364) {
  const list16 = [];
  for (const v257 of arg364) {
    if (impSources.some(arg365 => arg365.name === v257.name && arg365.size === v257.size)) {
      continue;
    }
    list16.push({
      name: v257.name,
      size: v257.size,
      bytes: await v257.arrayBuffer()
    });
  }
  if (!list16.length) {
    $("impStatus").textContent = "هذه الملفات مختارة من قبل.";
    return;
  }
  $("impStatus").textContent = "جارٍ قراءة الملفات…";
  try {
    const result9 = await window.ExamImporter.parseFiles(list16);
    result9.forEach(arg366 => {
      const v258 = list16.find(arg367 => arg367.name === arg366.name);
      arg366.size = v258 ? v258.size : 0;
    });
    impSources = impSources.concat(result9);
  } catch (v259) {
    $("impStatus").textContent = "تعذرت القراءة: " + v259.message;
    return;
  }
  const map2 = new Map();
  const v256 = impSources.filter(arg368 => arg368.items).sort((arg369, arg370) => (arg370.isKey ? 1 : 0) - (arg369.isKey ? 1 : 0));
  for (const v260 of v256) {
    v260.items = v260.items.filter(arg371 => {
      const v261 = arg371.kind + impSig(arg371.kind, arg371.q);
      if (map2.has(v261) && map2.get(v261) !== v260) {
        return false;
      }
      map2.set(v261, v260);
      return true;
    });
  }
  paintImport();
}
function impSummary(arg372) {
  const v262 = arg372.q;
  if (arg372.kind === "mcq") {
    return String(v262.stem || "");
  }
  return [v262.stem, ...v262.branches.map(arg373 => arg373.text)].filter(Boolean).join(" — ");
}
function paintImport() {
  const impListEl = $("impList");
  const v263 = impSources.reduce((arg374, arg375) => arg374 + (arg375.items ? arg375.items.length : 0), 0);
  $("impStatus").textContent = impSources.length ? (impSources.length === 1 ? "ملف واحد" : impSources.length + " ملفات") + "، فيها " + v263 + " سؤالًا. حدد ما تريد ثم اضغط «إضافة المحدد»." : "";
  impListEl.replaceChildren(...impSources.map(arg376 => {
    if (arg376.error) {
      return el("p", {
        class: "error-msg",
        text: arg376.name + ": " + arg376.error
      });
    }
    const v264 = arg376.name.replace(/\.docx$/i, "") + (arg376.pair ? " (مع ورقة الاختبار: أُخذت منها أسطر الإجابة)" : arg376.isKey ? "" : " — ورقة اختبار بلا إجابات؛ اختر نموذج إجابتها معها لتؤخذ الإجابات");
    arg376.box = el("div", {}, el("h4", {
      text: v264,
      style: "margin:10px 0 4px"
    }), ...arg376.items.map(arg377 => impItem(arg377)));
    return arg376.box;
  }));
  impFilter();
}
function impItem(arg378) {
  const v265 = arg378.q;
  arg378.on = !!arg378.on;
  if (arg378.kind === "essay" && !arg378.br) {
    arg378.br = v265.branches.map(() => true);
  }
  const v266 = el("input", {
    type: "checkbox",
    onchange: arg379 => {
      arg378.on = arg379.target.checked;
      if (arg378.br) {
        arg378.br = arg378.br.map(() => arg378.on);
        v268.querySelectorAll("input").forEach(arg380 => {
          arg380.checked = arg378.on;
        });
      }
    }
  });
  v266.checked = arg378.on;
  const v267 = el("select", {
    title: "المجال الذي يضاف إليه",
    onchange: arg381 => {
      arg378.target = +arg381.target.value;
    }
  }, ...DOMAINS.map((arg382, arg383) => el("option", {
    value: arg383,
    text: arg382
  })));
  v267.value = String(arg378.target ?? arg378.d);
  const v268 = el("div", {
    class: "imp-br"
  });
  if (arg378.kind === "essay" && v265.branches.length > 1) {
    v265.branches.forEach((arg384, arg385) => {
      const v272 = el("input", {
        type: "checkbox",
        onchange: arg386 => {
          arg378.br[arg385] = arg386.target.checked;
          arg378.on = arg378.br.some(Boolean);
          v266.checked = arg378.on;
        }
      });
      v272.checked = arg378.on && arg378.br[arg385];
      v268.append(el("label", {
        class: "check-line small"
      }, v272, " (" + BL[arg385] + ") ", String(arg384.text).replace(/\*/g, "").slice(0, 140), arg384.answer ? el("small", {
        text: " — بإجابته"
      }) : null));
    });
  }
  const set3 = new Set([...exam.mcq.flat().map(arg387 => "mcq" + impSig("mcq", arg387)), ...exam.essay.flat().map(arg388 => "essay" + impSig("essay", arg388))]);
  arg378.exists = set3.has(arg378.kind + impSig(arg378.kind, v265));
  const v269 = arg378.kind === "mcq" ? "موضوعي" : "مقالي" + (v265.branches.length > 1 ? " (" + v265.branches.length + " فروع)" : "");
  const v270 = arg378.kind === "mcq" ? v265.correct >= 0 ? "بإجابته" : "بلا إجابة" : "";
  const v271 = el("div", {
    class: "imp-q " + arg378.kind,
    "data-s": plainAr(impSummary(arg378) + " " + (v265.choices || []).join(" "))
  }, el("div", {
    class: "imp-h"
  }, el("label", {
    class: "check-line"
  }, v266, " ", el("b", {
    text: v269
  })), el("span", {
    class: "grow",
    text: impSummary(arg378).replace(/\*/g, "").slice(0, 220)
  }), v270 ? el("small", {
    text: v270
  }) : null, arg378.exists ? el("span", {
    class: "imp-badge",
    text: "موجود في اختبارك"
  }) : null, el("label", {
    class: "inline"
  }, "يضاف إلى ", v267)), v268);
  arg378.row = v271;
  arg378.chk = v266;
  return v271;
}
function impFilter() {
  const v273 = plainAr($("impSearch").value).trim();
  for (const v274 of impSources) {
    for (const v275 of v274.items || []) {
      if (v275.row) {
        v275.row.hidden = !!v273 && !v275.row.dataset.s.includes(v273);
      }
    }
    if (v274.box && v274.items) {
      v274.box.hidden = !!v273 && v274.items.every(arg389 => arg389.row && arg389.row.hidden);
    }
  }
}
function pickedItems() {
  const list17 = [];
  for (const v276 of impSources) {
    for (const v277 of v276.items || []) {
      if (!v277.on) {
        continue;
      }
      const v278 = v277.target ?? v277.d;
      const v279 = JSON.parse(JSON.stringify(v277.q));
      if (v277.kind === "essay") {
        v279.branches = v279.branches.filter((arg390, arg391) => !v277.br || v277.br[arg391]);
        if (!v279.branches.length) {
          continue;
        }
      }
      list17.push({
        kind: v277.kind,
        d: v278,
        q: v279,
        src: v277
      });
    }
  }
  return list17;
}
function addPicked(arg392, arg393, arg394) {
  let num8 = 0;
  for (const v280 of arg392) {
    const v281 = v280.q;
    if (v280.kind === "mcq") {
      const v282 = Object.assign(newMcqRaw(), v281, {
        id: newId(),
        marks: num(v281.marks) || exam.mcqMark,
        imported: !arg394,
        choices: [0, 1, 2, 3].map(arg395 => String((v281.choices || [])[arg395] || ""))
      });
      if (arg394) {
        Object.assign(v282, {
          stem: "",
          choices: ["", "", "", ""],
          correct: -1,
          imported: false
        });
      }
      exam.mcq[v280.d].push(v282);
    } else {
      const v283 = v281.branches.map(arg396 => {
        const v284 = normBranch(Object.assign({}, arg396, {
          id: newId()
        }));
        if (arg394) {
          Object.assign(v284, {
            text: "",
            answer: "",
            cells: v284.cells.map(arg397 => arg397.map(() => "")),
            cols: v284.cols.map(() => ""),
            aspects: v284.aspects.map(() => "")
          });
        }
        return v284;
      });
      exam.essay[v280.d].push({
        id: newId(),
        stem: arg394 ? "" : v281.stem || "",
        imported: !arg394,
        branches: v283
      });
    }
    num8++;
    if (v280.src) {
      v280.src.on = false;
      if (v280.src.chk) {
        v280.src.chk.checked = false;
      }
    }
  }
  if (!arg393) {
    renderAll();
    changed();
    paintSpecBox();
    showTab(arg392.some(arg398 => arg398.kind === "mcq") ? "mcq" : "essay");
    toast(arg394 ? "بُني الاختبار على هيكل " + num8 + " سؤالًا بنصوص فارغة." : "أُضيف " + (num8 === 1 ? "سؤال واحد" : num8 === 2 ? "سؤالان" : num8 + " أسئلة") + " عليها شارة «مستورد – راجعه».");
  }
  return num8;
}
function impAdd() {
  const v285 = pickedItems();
  if (!v285.length) {
    $("impStatus").textContent = "لم تحدد أي سؤال.";
    return;
  }
  const v286 = $("impMode").value;
  if (v286 === "new" || v286 === "struct") {
    if ((exam.mcq.some(arg399 => arg399.length) || exam.essay.some(arg400 => arg400.length)) && !confirm("ستُمسح الأسئلة الحالية كلها (تبقى بيانات الاختبار)، وتضاف الأسئلة المحددة. متابعة؟")) {
      return;
    }
    const obj3 = {
      mcq: exam.mcq,
      essay: exam.essay
    };
    exam.mcq = DOMAINS.map(() => []);
    exam.essay = DOMAINS.map(() => []);
    if (exam.spec && v286 === "new" && confirm("الاختبار مرتبط بجدول «" + exam.spec.name + "».\nهل يُبنى على توزيع الجدول، وتُوزع الأسئلة المستوردة على خاناته؟\n(«إلغاء»: يُبنى على توزيع الاختبار السابق كما هو)")) {
      const v288 = window.ExamSpec.buildSkeleton(exam.spec, specMakers());
      exam.mcq = v288.mcq;
      exam.essay = v288.essay;
      $("importDialog").close();
      renderAll();
      openMap(v285);
      return;
    }
    $("importDialog").close();
    addPicked(v285, false, v286 === "struct");
    setTimeout(() => toast("بُدئ اختبار جديد.", "تراجع", () => {
      exam.mcq = obj3.mcq;
      exam.essay = obj3.essay;
      renderAll();
      changed();
    }), 60);
    return;
  }
  $("importDialog").close();
  const v287 = exam.spec && ["mcq", "essay"].some(arg401 => exam[arg401].some(arg402 => arg402.some(arg403 => isEmptySlot(arg401, arg403))));
  if (v287) {
    openMap(v285);
    return;
  }
  addPicked(v285);
}
function initImport() {
  $("importBtn").onclick = () => {
    closeMenu();
    paintImport();
    $("importDialog").showModal();
    if (!impSources.length) {
      $("importFile").click();
    }
  };
  $("impPick").onclick = () => $("importFile").click();
  $("importFile").onchange = arg404 => {
    const list18 = [...arg404.target.files];
    arg404.target.value = "";
    if (list18.length) {
      importFiles(list18);
    }
  };
  $("impSearch").oninput = impFilter;
  $("impAll").onchange = arg405 => {
    for (const v289 of impSources) {
      for (const v290 of v289.items || []) {
        if (v290.row && !v290.row.hidden) {
          v290.on = arg405.target.checked && (!v290.exists || $("impMode").value !== "add");
          v290.chk.checked = v290.on;
          if (v290.br) {
            v290.br = v290.br.map(() => v290.on);
          }
          v290.row.querySelectorAll(".imp-br input").forEach(arg406 => {
            arg406.checked = v290.on;
          });
        }
      }
    }
  };
  $("impAdd").onclick = impAdd;
  $("impClose").onclick = () => $("importDialog").close();
}
const lintIgnored = new Set();
function runLint(arg407) {
  const v291 = window.ExamChecker.run(exam, DOMAINS, BL).concat(ansDist().warn.map(arg408 => ({
    where: "الأسئلة الموضوعية",
    msg: arg408 + " (اضغط «تصحيح» لتوزيع الإجابات تلقائيًا)",
    from: arg408,
    to: null,
    ctx: "",
    fix: () => distributeAnswers(true)
  }))).concat(specIssues());
  const v292 = v291.filter(arg409 => !lintIgnored.has(arg409.where + "|" + arg409.from));
  if (arg407 && !v292.length) {
    return Promise.resolve(true);
  }
  return new Promise(arg410 => {
    let num9 = 0;
    const lintListEl = $("lintList");
    const fn18 = arg411 => {
      $("lintDialog").close();
      if (num9) {
        syncForm();
        renderAll();
        changed();
      }
      arg410(arg411);
    };
    const v293 = v292.map(arg412 => {
      const v295 = el("div", {
        class: "lint-item"
      });
      const v296 = Array.isArray(arg412.ctx) ? [el("span", {
        text: "…" + arg412.ctx[0]
      }), el("del", {
        text: arg412.from
      }), arg412.to != null ? el("ins", {
        text: " ← " + arg412.to
      }) : null, el("span", {
        text: arg412.ctx[1] + "…"
      })] : [el("span", {
        text: arg412.ctx
      })];
      const v297 = arg412.fix ? el("button", {
        type: "button",
        class: "mini",
        text: "تصحيح",
        onclick: () => {
          arg412.fix();
          num9++;
          v295.classList.add("done");
          v295.querySelectorAll("button").forEach(arg413 => arg413.disabled = true);
        }
      }) : null;
      v295.append(el("div", {
        class: "grow"
      }, el("b", {
        text: arg412.where + ": "
      }), el("span", {
        text: arg412.msg
      }), el("br"), ...v296), ...(v297 ? [v297] : []), el("button", {
        type: "button",
        class: "mini",
        text: "تجاهل",
        onclick: () => {
          lintIgnored.add(arg412.where + "|" + arg412.from);
          v295.classList.add("done");
          v295.querySelectorAll("button").forEach(arg414 => arg414.disabled = true);
        }
      }));
      arg412.fixBtn = v297;
      return v295;
    });
    const v294 = el("button", {
      type: "button",
      class: "mini",
      text: "تصحيح الكل",
      onclick: () => v292.forEach(arg415 => {
        if (arg415.fixBtn && !arg415.fixBtn.disabled) {
          arg415.fixBtn.click();
        }
      })
    });
    lintListEl.replaceChildren(...(v293.length ? [el("div", {}, v294), ...v293] : [el("p", {
      class: "note",
      text: "لم يجد المدقق ملاحظات من الأخطاء الشائعة."
    })]));
    $("lintGo").hidden = !arg407;
    $("lintNote").firstChild.textContent = v292.length ? (v292.length === 1 ? "ملاحظة واحدة" : v292.length + " ملاحظات") + " لغوية أو شكلية شائعة. اضغط «تصحيح» لقبول الاقتراح، أو «تجاهل». " : "";
    $("lintGo").onclick = () => fn18(true);
    $("lintClose").onclick = () => fn18(false);
    $("lintDialog").oncancel = arg416 => {
      arg416.preventDefault();
      fn18(false);
    };
    $("lintDialog").showModal();
  });
}
function expectedFromName(arg417) {
  if (/منتصف/.test(arg417)) {
    return 30;
  } else if (/نهاية|ملحق|الدور الثاني/.test(arg417)) {
    return 50;
  } else {
    return null;
  }
}
function paintExpected() {
  const v298 = E.totals(exam);
  const v299 = num(exam.expectedTotal);
  const expCheckEl = $("exp_check");
  if (!(v299 > 0) || !(v298.total > 0)) {
    expCheckEl.hidden = true;
    return;
  }
  const v300 = half(v298.total - v299);
  expCheckEl.hidden = !v300;
  if (v300) {
    expCheckEl.textContent = "تنبيه: مجموع الدرجات الآن " + fmt(v298.total) + "، والمجموع المتوقع " + fmt(v299) + " — " + (v300 > 0 ? "يزيد" : "ينقص") + " " + fmt(Math.abs(v300)) + ".";
  }
}
function initExtras() {
  const expectedTotalEl = $("expected_total");
  setValue(expectedTotalEl, exam.expectedTotal ? fmt(exam.expectedTotal) : "");
  expectedTotalEl.addEventListener("input", () => {
    exam.expectedTotal = num(expectedTotalEl.value) || "";
    exam.expectedManual = !!expectedTotalEl.value.trim();
    changed();
  });
  $("exam_name").addEventListener("change", () => {
    const v301 = expectedFromName($("exam_name").value);
    if (v301 && !exam.expectedManual) {
      exam.expectedTotal = v301;
      expectedTotalEl.value = v301;
      changed();
    }
  });
  if (!exam.expectedTotal) {
    const v302 = expectedFromName(exam.examName || "");
    if (v302) {
      exam.expectedTotal = v302;
      expectedTotalEl.value = v302;
    }
  }
  const schoolHintEl = $("school_hint");
  const fn19 = () => {
    const v303 = /^\s*مدرسة\s/.test(exam.school || "");
    schoolHintEl.hidden = !v303;
    if (v303) {
      schoolHintEl.replaceChildren("كلمة «مدرسة» مكتوبة في القالب قبل الاسم، فلا داعي لكتابتها.", el("button", {
        type: "button",
        class: "mini",
        text: "حذفها",
        onclick: () => {
          exam.school = exam.school.replace(/^\s*مدرسة\s+/, "");
          $("school").value = exam.school;
          fn19();
          changed();
        }
      }));
    }
  };
  $("school").addEventListener("input", fn19);
  fn19();
  for (const v304 of ["exam_name", "school", "duration"]) {
    $(v304).spellcheck = true;
    $(v304).lang = "ar";
  }
}
async function checkFonts() {
  if (!LOCAL.on || !LOCAL.fonts) {
    return;
  }
  try {
    if (sessionStorage.getItem("ikhtibar.fontsLater")) {
      return;
    }
  } catch {}
  // نسخة الموقع: الخطوط مضمّنة في ملف Word نفسه، فلا تثبيت للخطوط على الجهاز.
  return;
}
async function computePlans() {
  const divEl3 = el("div");
  const result12 = await window.ExamPreview.render(divEl3, exam, {
    key: false
  });
  const result13 = await window.ExamPreview.render(divEl3, exam, {
    key: true
  });
  divEl3.replaceChildren();
  return {
    ex: result12,
    ky: result13
  };
}
function applySuggest(arg418) {
  const set4 = new Set(arg418.map(arg419 => arg419.id));
  exam.essay.forEach(arg420 => arg420.forEach(arg421 => arg421.branches.forEach(arg422 => {
    if (set4.has(arg422.id)) {
      arg422.lines = Math.max(1, (+arg422.lines || 2) - 1);
    }
  })));
  renderEssay();
  changed();
}
const suggestDeclined = new Set();
function suggestText(arg423) {
  return arg423.map(arg424 => "السؤال " + arg424.label).slice(0, 6).join("، ") + (arg423.length > 6 ? "…" : "");
}
function paintGender() {
  if (!$("gender")) {
    return;
  }
  $("gender").value = exam.gender || "auto";
  $("gender_note").textContent = (exam.gender || "auto") === "auto" ? "(الآن: " + (E.isGirls(exam) ? "بنات" : "بنين") + ")" : "";
}
function initGender() {
  $("gender").onchange = arg425 => {
    exam.gender = arg425.target.value;
    paintGender();
    changed();
  };
  $("school").addEventListener("input", paintGender);
  paintGender();
}
function mcqList() {
  return exam.mcq.flat();
}
function ansDist() {
  const list19 = [0, 0, 0, 0];
  const v305 = mcqList().map(arg426 => E.correctLetter(arg426));
  v305.forEach(arg427 => {
    if (arg427 >= 0) {
      list19[arg427]++;
    }
  });
  const v306 = v305.filter(arg428 => arg428 >= 0).length;
  const list20 = [];
  const list21 = [];
  if (v306 >= 5) {
    list19.forEach((arg429, arg430) => {
      if (arg429 / v306 > 0.4) {
        list20.push("الحرف «" + E.LETTERS[arg430] + "» إجابة " + arg429 + " من " + v306 + " أسئلة");
      }
    });
  }
  let num10 = 0;
  for (let num11 = 0; num11 < v305.length;) {
    let v307 = num11;
    while (v307 + 1 < v305.length && v305[v307 + 1] === v305[num11]) {
      v307++;
    }
    if (v305[num11] >= 0 && v307 - num11 >= 2) {
      num10++;
      list20.push("الإجابة «" + E.LETTERS[v305[num11]] + "» في الأسئلة " + (num11 + 1) + "–" + (v307 + 1) + " متتالية");
    } else if (v305[num11] >= 0 && v307 - num11 === 1) {
      list21.push(num11 + 1 + " و" + (v307 + 1) + " («" + E.LETTERS[v305[num11]] + "»)");
    }
    num11 = v307 + 1;
  }
  return {
    cnt: list19,
    n: v306,
    warn: list20,
    pairs: list21,
    triples: num10
  };
}
function distributeAnswers(arg431) {
  const v308 = mcqList();
  const v309 = v308.map(arg432 => arg432.order);
  const v310 = v308.map(arg433 => E.correctLetter(arg433));
  const v311 = E.distribute(v308);
  v311.picks.forEach((arg434, arg435) => {
    if (arg434.keep) {
      return;
    }
    if (arg434.order) {
      v308[arg435].order = arg434.order.slice();
    } else {
      delete v308[arg435].order;
    }
  });
  const v312 = v308.map(arg436 => E.correctLetter(arg436));
  const v313 = v312.map((arg437, arg438) => arg437 !== v310[arg438] ? "السؤال " + (arg438 + 1) + ": «" + E.LETTERS[v310[arg438]] + "» ← «" + E.LETTERS[arg437] + "»" : "").filter(Boolean);
  renderMcq();
  paintAnsDist();
  changed();
  const fn20 = () => {
    v308.forEach((arg439, arg440) => {
      if (v309[arg440]) {
        arg439.order = v309[arg440];
      } else {
        delete arg439.order;
      }
    });
    renderMcq();
    paintAnsDist();
    changed();
  };
  if (!arg431) {
    if (v311.triples) {
      alert("بقيت ثلاث إجابات متتالية بالحرف نفسه، لأن نقل الإجابة فيها يحتاج مدًّا كثيرًا بالكشيدة يفسد شكل البدائل.\nأعد صياغة بديل في أحد هذه الأسئلة، أو استخدم «إبقاء البدائل بالترتيب الذي كتبته».");
    }
    toast(v313.length ? "وُزّعت الإجابات: " + v313.join("، ") + "." : "لم يمكن تحسين التوزيع دون إفساد شكل البدائل.", v313.length ? "تراجع" : null, fn20);
  }
  return {
    moved: v313,
    triples: v311.triples,
    pairs: v311.pairs
  };
}
function paintAnsDist() {
  const ansDistEl = $("ansDist");
  if (!ansDistEl) {
    return;
  }
  const v314 = ansDist();
  if (!v314.n) {
    ansDistEl.textContent = "";
    return;
  }
  ansDistEl.replaceChildren("توزيع الإجابات الصحيحة: " + E.LETTERS.map((arg441, arg442) => arg441 + " " + v314.cnt[arg442]).join("، ") + "." + (v314.warn.length ? " تنبيه: " + v314.warn.join("؛ ") + "." : "") + (v314.pairs.length ? " يُفضّل ألا يتكرر الحرف في سؤالين متتاليين: " + v314.pairs.join("، ") + "." : ""));
  if (v314.warn.length || v314.pairs.length) {
    ansDistEl.append(" ", el("button", {
      type: "button",
      class: "mini",
      text: "وزّع الإجابات",
      onclick: () => distributeAnswers()
    }));
  }
  ansDistEl.classList.toggle("warn-txt", !!v314.warn.length || !!v314.pairs.length);
}
const LEVEL_OPTS = [["", "المستوى…"], ["r", "تذكر"], ["u", "فهم"], ["h", "مهارات عليا"]];
const specOf = arg443 => exam.spec && (exam.spec.domains || []).find(arg444 => arg444.d === arg443);
function specSelects(arg445, arg446, arg447) {
  if (!exam.spec) {
    return [];
  }
  const v315 = specOf(arg446);
  const v316 = v315 ? v315.topics.map(arg448 => arg448.name) : [];
  const list22 = [];
  const v317 = el("select", {
    class: "move-sel",
    title: "موضوع السؤال في جدول المواصفات",
    onchange: arg449 => {
      arg445.topic = arg449.target.value;
      (arg445.branches || []).forEach(arg450 => {
        arg450.topic = arg445.topic;
      });
      changed();
    }
  }, el("option", {
    value: "",
    text: "الموضوع…"
  }), ...v316.map(arg451 => el("option", {
    value: arg451,
    text: arg451.length > 40 ? arg451.slice(0, 40) + "…" : arg451
  })));
  if (arg445.topic && !v316.includes(arg445.topic)) {
    v317.append(el("option", {
      value: arg445.topic,
      text: arg445.topic
    }));
  }
  v317.value = arg445.topic || "";
  list22.push(v317);
  if (arg447) {
    list22.push(levelSelect(arg445));
  }
  return list22;
}
function levelSelect(arg452) {
  if (!exam.spec) {
    return null;
  }
  const v318 = el("select", {
    class: "move-sel lvl-sel",
    title: "مستوى العمق المعرفي",
    onchange: arg453 => {
      arg452.level = arg453.target.value;
      changed();
    }
  }, ...LEVEL_OPTS.map(([arg454, arg455]) => el("option", {
    value: arg454,
    text: arg455
  })));
  v318.value = arg452.level || "";
  return v318;
}
function formsHint(arg456) {
  const v319 = specOf(arg456);
  if (v319 && v319.forms) {
    return el("p", {
      class: "item-hint",
      text: "صيغ مقترحة لأسئلة هذا المجال (من جدول المواصفات): " + v319.forms
    });
  } else {
    return null;
  }
}
const savedSpecs = () => store.get(STORE.specs) || [];
function saveSpec(arg457) {
  const v320 = savedSpecs().filter(arg458 => arg458.name !== arg457.name);
  v320.unshift(JSON.parse(JSON.stringify(arg457)));
  store.set(STORE.specs, v320.slice(0, 60));
}
function paintSpecBox() {
  const specBoxEl = $("specBox");
  if (!specBoxEl) {
    return;
  }
  if (exam.spec) {
    const v321 = window.ExamSpec.compare(exam, exam.spec);
    const v322 = v321.rows.filter(arg459 => arg459.want.mcqN !== arg459.got.mcqN || arg459.want.essM !== arg459.got.essM || arg459.want.mcqM !== arg459.got.mcqM).length + v321.notes.length;
    specBoxEl.replaceChildren(el("div", {}, "الاختبار مرتبط بجدول: ", el("b", {
      text: exam.spec.name || "جدول المواصفات"
    }), el("span", {
      class: v322 ? "warn-txt" : "ok-txt",
      text: v322 ? " — " + v322 + " " + (v322 === 1 ? "ملاحظة" : "ملاحظات") + " في المطابقة" : " — مطابق"
    })), el("div", {
      class: "pp-btns"
    }, el("button", {
      type: "button",
      class: "mini",
      text: "المطابقة",
      onclick: openMatch
    }), el("button", {
      type: "button",
      class: "mini",
      text: "تعديل الجدول",
      onclick: () => openSpec(exam.spec)
    }), el("button", {
      type: "button",
      class: "mini",
      text: "فك الربط",
      onclick: () => {
        if (confirm("فك ربط الاختبار بجدول المواصفات؟ (تبقى الأسئلة كما هي)")) {
          exam.spec = null;
          renderAll();
          changed();
          paintSpecBox();
        }
      }
    })));
  } else {
    specBoxEl.replaceChildren(el("span", {
      class: "hint-inline",
      text: "لم يُربط الاختبار بجدول مواصفات. "
    }), el("button", {
      type: "button",
      class: "mini",
      text: "رفع جدول مواصفات أو اختيار محفوظ",
      onclick: () => openSpec(null)
    }));
  }
}
let spCur = null;
let spFound = [];
function openSpec(arg460) {
  closeMenu();
  spCur = arg460 ? JSON.parse(JSON.stringify(arg460)) : null;
  spFound = [];
  paintSaved();
  $("spStatus").textContent = arg460 ? "" : "ارفع ملف جدول المواصفات (PDF أو Word)، أو اختر جدولًا محفوظًا.";
  paintSpEdit();
  $("specDialog").showModal();
}
function paintSaved() {
  const v323 = savedSpecs();
  $("spSaved").replaceChildren(el("option", {
    value: "",
    text: v323.length ? "الجداول المحفوظة…" : "لا جداول محفوظة"
  }), ...v323.map((arg461, arg462) => el("option", {
    value: arg462,
    text: arg461.name
  })));
}
async function spReadFile(arg463) {
  $("spStatus").textContent = "جارٍ قراءة الملف…";
  try {
    spFound = await window.ExamSpec.parseFile(arg463.name, await arg463.arrayBuffer());
    if (!spFound.length) {
      $("spStatus").textContent = "لم أجد جدول مواصفات في الملف. يمكنك إدخاله يدويًا: اختر «جدول فارغ».";
      spCur = null;
      paintSpEdit(true);
      return;
    }
    spFound.forEach(saveSpec);
    paintSaved();
    const v324 = String(exam.grade || "").trim();
    spCur = JSON.parse(JSON.stringify(spFound.find(arg464 => v324 && arg464.grade === v324) || spFound[0]));
    $("spStatus").textContent = spFound.length > 1 ? "وُجد في الملف " + spFound.length + " جداول، وحُفظت كلها. اختر الصف:" : "قُرئ الجدول وحُفظ. راجعه وصحح ما يلزم (النص المستخرج من PDF قد يخطئ في كلمة).";
    paintSpEdit();
  } catch (v325) {
    console.error(v325);
    $("spStatus").textContent = "تعذرت قراءة الملف: " + v325.message;
  }
}
function paintSpEdit(arg465) {
  const spEditEl = $("spEdit");
  spEditEl.replaceChildren();
  if (spFound.length > 1) {
    spEditEl.append(el("div", {
      class: "sp-pick"
    }, ...spFound.map(arg466 => {
      const v328 = el("input", {
        type: "radio",
        name: "spf",
        onchange: () => {
          spCur = JSON.parse(JSON.stringify(arg466));
          paintSpEdit();
        }
      });
      v328.checked = spCur && spCur.name === arg466.name;
      return el("label", {
        class: "check-line"
      }, v328, " " + arg466.name + " (" + arg466.total + " درجة، " + arg466.domains.reduce((arg467, arg468) => arg467 + arg468.topics.length, 0) + " موضوعًا)");
    })));
  }
  if (!spCur) {
    spEditEl.append(el("button", {
      type: "button",
      class: "soft",
      text: "جدول فارغ (إدخال يدوي)",
      onclick: () => {
        spCur = window.ExamSpec.blankSpec();
        spCur.name = "جدول جديد";
        spCur.domains = DOMAINS.map((arg469, arg470) => ({
          d: arg470,
          total: 0,
          essayCount: 0,
          forms: "",
          topics: []
        }));
        paintSpEdit();
      }
    }));
    $("spBuild").disabled = $("spLink").disabled = true;
    return;
  }
  $("spBuild").disabled = $("spLink").disabled = false;
  const v326 = spCur;
  const fn21 = (arg471, arg472, arg473, arg474) => el("label", {
    class: "inline"
  }, arg471 + " ", el("input", {
    class: arg474 || "",
    value: arg472[arg473] ?? "",
    oninput: arg475 => {
      arg472[arg473] = arg474 === "marks-in" ? num(arg475.target.value) : arg475.target.value;
      if (arg474 === "marks-in") {
        fn22();
      }
    }
  }));
  spEditEl.append(el("div", {
    class: "sp-meta"
  }, fn21("اسم الجدول", v326, "name"), fn21("الصف", v326, "grade"), fn21("اسم الاختبار", v326, "examName"), fn21("درجة الموضوعي", v326, "mcqMark", "marks-in"), fn21("الشفوي", v326, "oral", "marks-in"), fn21("سؤال استظهار الحديث", v326, "hadithMark", "marks-in")), el("div", {
    class: "sp-meta"
  }, "مستويات العمق المعرفي (درجات): ", fn21("تذكر", v326.levels, "r", "marks-in"), fn21("فهم", v326.levels, "u", "marks-in"), fn21("مهارات عليا", v326.levels, "h", "marks-in")));
  const v327 = el("p", {
    class: "note"
  });
  function fn22() {
    v326.domains.forEach(arg476 => {
      arg476.total = arg476.topics.reduce((arg477, arg478) => arg477 + num(arg478.mcqM) + num(arg478.essM), 0);
    });
    v326.total = v326.domains.reduce((arg479, arg480) => arg479 + arg480.total, 0) + num(v326.oral);
    v327.textContent = "المجموع: " + fmt(v326.total - num(v326.oral)) + " تحريري + " + fmt(v326.oral) + " شفوي = " + fmt(v326.total);
    spEditEl.querySelectorAll("[data-dt]").forEach(arg481 => {
      const v329 = v326.domains.find(arg482 => String(arg482.d) === arg481.dataset.dt);
      arg481.textContent = v329 ? "الدرجة الكلية: " + fmt(v329.total) : "";
    });
  }
  for (let num12 = 0; num12 < 6; num12++) {
    let v330 = v326.domains.find(arg483 => arg483.d === num12);
    const v331 = el("div", {
      class: "sp-dom"
    });
    const fn23 = () => {
      v331.replaceChildren(el("div", {
        class: "sp-dh"
      }, el("b", {
        text: ORD[num12] + ": " + DOMAINS[num12]
      }), el("span", {
        "data-dt": num12
      }), v330 ? fn21("عدد الأسئلة المقالية", v330, "essayCount", "marks-in") : null));
      if (!v330) {
        v331.append(el("button", {
          type: "button",
          class: "mini",
          text: "إضافة هذا المجال",
          onclick: () => {
            v330 = {
              d: num12,
              total: 0,
              essayCount: 0,
              forms: "",
              topics: []
            };
            v326.domains.push(v330);
            v326.domains.sort((arg484, arg485) => arg484.d - arg485.d);
            fn23();
          }
        }));
        return;
      }
      const v332 = el("table", {
        class: "sp-tbl"
      }, el("tr", {}, ...["الموضوع", "أسئلة موضوعية", "درجتها", "درجة المقالي", "حفظ/استظهار", ""].map(arg486 => el("th", {
        text: arg486
      }))));
      v330.topics.forEach((arg487, arg488) => {
        const v333 = el("input", {
          type: "checkbox",
          onchange: arg489 => {
            arg487.memorize = arg489.target.checked;
          }
        });
        v333.checked = !!arg487.memorize;
        v332.append(el("tr", {}, el("td", {}, el("input", {
          value: arg487.name,
          class: "sp-name",
          oninput: arg490 => {
            arg487.name = arg490.target.value;
          }
        })), ...["mcqN", "mcqM", "essM"].map(arg491 => el("td", {}, el("input", {
          class: "marks-in",
          value: fmt(arg487[arg491]),
          oninput: arg492 => {
            arg487[arg491] = num(arg492.target.value);
            fn22();
          }
        }))), el("td", {}, v333), el("td", {}, el("button", {
          type: "button",
          class: "mini",
          text: "حذف",
          onclick: () => {
            v330.topics.splice(arg488, 1);
            fn23();
            fn22();
          }
        }))));
      });
      v331.append(v332, el("button", {
        type: "button",
        class: "mini",
        text: "+ موضوع",
        onclick: () => {
          v330.topics.push({
            name: "",
            mcqN: 0,
            mcqM: 0,
            essM: 0,
            memorize: false
          });
          fn23();
        }
      }), el("label", {
        class: "block"
      }, "صيغ الأسئلة المقترحة ", el("input", {
        value: v330.forms || "",
        oninput: arg493 => {
          v330.forms = arg493.target.value;
        }
      })));
    };
    fn23();
    spEditEl.append(v331);
  }
  spEditEl.append(v327);
  fn22();
}
function specMakers() {
  return {
    mcq: arg494 => Object.assign(newMcqRaw(), {
      marks: arg494.marks,
      topic: arg494.topic,
      slot: true
    }),
    branch: arg495 => normBranch(Object.assign(newBranch(), arg495)),
    essay: arg496 => ({
      id: newId(),
      stem: "",
      topic: arg496.topic,
      slot: true,
      branches: arg496.branches
    })
  };
}
function buildFromSpec(arg497) {
  const v334 = window.ExamSpec.buildSkeleton(arg497, specMakers());
  const v335 = JSON.stringify(exam);
  exam.mcq = v334.mcq;
  exam.essay = v334.essay;
  if (arg497.examName) {
    exam.examName = arg497.examName;
  }
  if (arg497.grade) {
    exam.grade = arg497.grade;
  }
  exam.mcqMark = arg497.mcqMark || exam.mcqMark;
  exam.oral = {
    on: !!arg497.oral,
    marks: arg497.oral || 6
  };
  exam.expectedTotal = arg497.total;
  exam.expectedManual = true;
  exam.spec = JSON.parse(JSON.stringify(arg497));
  syncForm();
  renderAll();
  changed();
  paintSpecBox();
  toast("بُني الاختبار من جدول المواصفات: اكتب نصوص الأسئلة وإجاباتها.", "تراجع", () => {
    exam = normalize(JSON.parse(v335));
    syncForm();
    renderAll();
    changed();
    paintSpecBox();
  });
}
function initSpec() {
  $("specBtn").onclick = () => openSpec(null);
  $("matchBtn").onclick = () => {
    closeMenu();
    if (!exam.spec) {
      openSpec(null);
      return;
    }
    openMatch();
  };
  $("spPick").onclick = () => $("specFile").click();
  $("specFile").onchange = arg498 => {
    const v336 = arg498.target.files[0];
    arg498.target.value = "";
    if (v336) {
      spReadFile(v336);
    }
  };
  $("spSaved").onchange = arg499 => {
    const v337 = savedSpecs()[+arg499.target.value];
    if (v337) {
      spCur = JSON.parse(JSON.stringify(v337));
      spFound = [];
      $("spStatus").textContent = "";
      paintSpEdit();
    }
  };
  $("spDel").onclick = () => {
    const v338 = $("spSaved").value;
    if (v338 === "") {
      return;
    }
    const v339 = savedSpecs();
    if (!confirm("حذف الجدول المحفوظ «" + v339[+v338].name + "»؟")) {
      return;
    }
    v339.splice(+v338, 1);
    store.set(STORE.specs, v339);
    paintSaved();
  };
  $("spClose").onclick = () => $("specDialog").close();
  $("spLink").onclick = () => {
    if (!spCur) {
      return;
    }
    saveSpec(spCur);
    exam.spec = JSON.parse(JSON.stringify(spCur));
    $("specDialog").close();
    renderAll();
    changed();
    paintSpecBox();
    toast("رُبط الاختبار بجدول المواصفات. اختر موضوع كل سؤال ومستواه من رأسه.");
  };
  $("spBuild").onclick = () => {
    if (!spCur) {
      return;
    }
    const v340 = exam.mcq.some(arg500 => arg500.length) || exam.essay.some(arg501 => arg501.length);
    if (v340 && !confirm("سيُبنى اختبار جديد من الجدول، وتُستبدل الأسئلة الحالية (يمكنك التراجع بعدها). متابعة؟")) {
      return;
    }
    saveSpec(spCur);
    $("specDialog").close();
    buildFromSpec(spCur);
    showTab("mcq");
  };
  $("mtClose").onclick = () => $("matchDialog").close();
  paintSpecBox();
}
function openMatch() {
  const v341 = exam.spec;
  if (!v341) {
    return;
  }
  const v342 = window.ExamSpec.compare(exam, v341);
  const fn24 = (arg502, arg503) => el("td", {
    class: Math.abs(arg502 - arg503) < 1e-9 ? "ok" : "bad",
    text: fmt(arg503) + " من " + fmt(arg502)
  });
  const v343 = el("table", {
    class: "mt-tbl"
  }, el("tr", {}, ...["المجال / الموضوع", "أسئلة موضوعية", "درجتها", "أسئلة مقالية", "درجة المقالي"].map(arg504 => el("th", {
    text: arg504
  }))));
  for (const v347 of v342.rows) {
    v343.append(el("tr", {
      class: "mt-dom"
    }, el("td", {
      text: v347.name + (v347.untagged ? " (" + v347.untagged + " بلا موضوع)" : "")
    }), fn24(v347.want.mcqN, v347.got.mcqN), fn24(v347.want.mcqM, v347.got.mcqM), fn24(v347.want.essN, v347.got.essN), fn24(v347.want.essM, v347.got.essM)));
    for (const v348 of v347.topics) {
      v343.append(el("tr", {}, el("td", {
        class: "mt-topic",
        text: v348.name
      }), fn24(v348.want.mcqN, v348.got.mcqN), el("td"), el("td"), fn24(v348.want.essM, v348.got.essM)));
    }
  }
  const v344 = v342.levels;
  const v345 = v341.levels || {};
  const v346 = el("p", {}, "مستويات العمق المعرفي (الموجود من المطلوب): ", ...[["r", "تذكر"], ["u", "فهم"], ["h", "مهارات عليا"]].map(([arg505, arg506]) => el("span", {
    class: "mt-lv " + (Math.abs((v344[arg505] || 0) - (v345[arg505] || 0)) < 1e-9 ? "ok" : "bad"),
    text: arg506 + " " + fmt(v344[arg505] || 0) + " من " + fmt(v345[arg505] || 0)
  })), v344.none ? el("span", {
    class: "mt-lv bad",
    text: "غير محدد " + fmt(v344.none)
  }) : null);
  $("mtBody").replaceChildren(el("p", {
    class: "note",
    text: "الجدول: " + v341.name + ". الأرقام: الموجود من المطلوب، وبالأحمر ما لا يطابق. موضوع كل سؤال ومستواه يُختاران من رأس السؤال."
  }), v343, v346, v342.notes.length ? el("div", {}, el("b", {
    text: "شروط التصميم:"
  }), el("ul", {}, ...v342.notes.map(arg507 => el("li", {
    text: arg507
  })))) : el("p", {
    class: "ok-txt",
    text: "شروط التصميم مستوفاة."
  }));
  $("matchDialog").showModal();
}
function specIssues() {
  if (!exam.spec) {
    return [];
  }
  const v349 = window.ExamSpec.compare(exam, exam.spec);
  const list23 = [];
  v349.rows.forEach(arg508 => {
    if (arg508.want.mcqN !== arg508.got.mcqN) {
      list23.push({
        where: arg508.name,
        msg: "الأسئلة الموضوعية " + arg508.got.mcqN + " والجدول يطلب " + arg508.want.mcqN,
        from: arg508.name,
        to: null,
        ctx: "",
        fix: null
      });
    }
    if (Math.abs(arg508.want.essM - arg508.got.essM) > 1e-9) {
      list23.push({
        where: arg508.name,
        msg: "درجة المقالي " + fmt(arg508.got.essM) + " والجدول " + fmt(arg508.want.essM),
        from: arg508.name,
        to: null,
        ctx: "",
        fix: null
      });
    }
  });
  v349.notes.forEach(arg509 => list23.push({
    where: "جدول المواصفات",
    msg: arg509,
    from: arg509,
    to: null,
    ctx: "",
    fix: null
  }));
  return list23;
}
const isEmptySlot = (arg510, arg511) => arg511.slot && (arg510 === "mcq" ? !String(arg511.stem).trim() && arg511.choices.every(arg512 => !String(arg512).trim()) : arg511.branches.every(arg513 => !String(arg513.text).trim() && !String(arg513.answer).trim()));
let mpItems = [];
let mpSlots = [];
function openMap(arg514) {
  mpSlots = [];
  ["mcq", "essay"].forEach(arg515 => exam[arg515].forEach((arg516, arg517) => arg516.forEach((arg518, arg519) => {
    if (isEmptySlot(arg515, arg518)) {
      mpSlots.push({
        kind: arg515,
        d: arg517,
        q: arg518,
        key: arg515 + ":" + arg518.id,
        marks: arg515 === "mcq" ? num(arg518.marks) : arg518.branches.reduce((arg520, arg521) => arg520 + num(arg521.marks), 0),
        hadith: arg515 === "essay" && arg518.branches.some(arg522 => arg522.type === "hadith"),
        nb: arg515 === "essay" ? arg518.branches.length : 0
      });
    }
  })));
  mpItems = arg514.map(arg523 => ({
    ...arg523,
    marks: arg523.kind === "mcq" ? num(arg523.q.marks) : arg523.q.branches.reduce((arg524, arg525) => arg524 + num(arg525.marks), 0),
    hadith: arg523.kind === "essay" && arg523.q.branches.some(arg526 => arg526.type === "hadith"),
    to: "extra"
  }));
  const set5 = new Set();
  for (const v350 of mpItems) {
    const v351 = mpSlots.filter(arg527 => !set5.has(arg527.key) && arg527.kind === v350.kind && arg527.d === v350.d);
    if (!v351.length) {
      continue;
    }
    const fn25 = arg528 => topicScore(v350, arg528.q.topic) * 100 + (arg528.hadith === v350.hadith ? 10 : 0) + (arg528.marks === v350.marks ? 1 : 0);
    const v352 = v351.reduce((arg529, arg530) => fn25(arg530) > fn25(arg529) ? arg530 : arg529, v351[0]);
    v350.to = v352.key;
    set5.add(v352.key);
  }
  paintMap();
  $("mapDialog").showModal();
}
const TOPIC_STOP = new Set(["سورة", "الآيات", "الايات", "الدرس", "درس", "الوحدة", "حديث", "الحديث", "الشريف", "النبي", "الإسلام", "الاسلام", "الإسلامية", "الاسلامية", "في", "من", "إلى", "الى", "على", "عن", "وأحكامه", "واحكامه"]);
function topicScore(arg531, arg532) {
  if (!arg532) {
    return 0;
  }
  const v353 = plainAr(arg532).replace(/[^\u0621-\u064A\s]/g, " ").split(/\s+/).filter(arg533 => arg533.length >= 3 && !TOPIC_STOP.has(arg533));
  if (!v353.length) {
    return 0;
  }
  const v354 = plainAr(impSummary(arg531) + " " + (arg531.q.topic || ""));
  const fn26 = arg534 => arg534.replace(/^(ال|وال|بال|فال)/, "");
  return v353.filter(arg535 => v354.includes(arg535) || fn26(arg535).length >= 3 && v354.includes(fn26(arg535))).length / v353.length;
}
function wholeDomains() {
  const set6 = new Set();
  for (let num13 = 0; num13 < DOMAINS.length; num13++) {
    const v355 = mpSlots.filter(arg536 => arg536.kind === "essay" && arg536.d === num13);
    if (!v355.length) {
      continue;
    }
    const v356 = mpItems.filter(arg537 => arg537.kind === "essay" && arg537.to.includes(":") && v355.some(arg538 => arg538.key === arg537.to));
    if (v356.length !== v355.length) {
      continue;
    }
    const fn27 = arg539 => arg539.reduce((arg540, arg541) => arg540 + arg541.marks, 0);
    if (Math.abs(fn27(v356) - fn27(v355)) < 1e-9) {
      set6.add(num13);
    }
  }
  return set6;
}
function paintMap() {
  const mpBodyEl = $("mpBody");
  const v357 = wholeDomains();
  mpBodyEl.replaceChildren(...mpItems.map(arg542 => {
    const v363 = el("select", {
      onchange: arg543 => {
        const v365 = arg543.target.value;
        mpItems.forEach(arg544 => {
          if (arg544 !== arg542 && arg544.to === v365 && v365.includes(":")) {
            arg544.to = "extra";
          }
        });
        arg542.to = v365;
        paintMap();
      }
    }, el("option", {
      value: "extra",
      text: "زائد: لا يُضاف"
    }), el("option", {
      value: "new",
      text: "يُضاف سؤالًا جديدًا في «" + DOMAINS[arg542.d] + "»"
    }), ...mpSlots.filter(arg545 => arg545.kind === arg542.kind).map(arg546 => el("option", {
      value: arg546.key,
      text: "خانة: " + DOMAINS[arg546.d] + " – " + (arg546.q.topic || "") + " (" + fmt(arg546.marks) + " " + (arg546.hadith ? "، أكمل الحديث" : "") + ")"
    })));
    v363.value = arg542.to;
    const v364 = mpSlots.find(arg547 => arg547.key === arg542.to);
    const list24 = [];
    if (v364) {
      const v366 = topicScore(arg542, v364.q.topic);
      if (v364.q.topic) {
        list24.push(v366 > 0 ? el("small", {
          class: "ok-txt",
          text: " ✓ من موضوع الخانة"
        }) : el("small", {
          class: "warn-txt",
          text: " ⚠ لم أجد موضوع الخانة في نص السؤال"
        }));
      }
      if (v364.kind === "essay" && v357.has(v364.d)) {
        list24.push(el("small", {
          class: "ok-txt",
          text: " يوضع كما هو بفروعه ودرجاته (" + fmt(arg542.marks) + ")، فمجموع المجال يطابق الجدول"
        }));
      } else {
        if (v364.marks !== arg542.marks) {
          list24.push(el("small", {
            class: "warn-txt",
            text: " تتغير درجته من " + fmt(arg542.marks) + " إلى " + fmt(v364.marks)
          }));
        }
        if (v364.kind === "essay") {
          const v367 = arg542.q.branches.length;
          if (v367 > v364.nb) {
            list24.push(el("small", {
              class: "warn-txt",
              text: " " + (v367 - v364.nb === 1 ? "الفرع" : "الفروع") + " (" + BL.slice(v364.nb, v367).join("، ") + ") " + (v367 - v364.nb === 1 ? "يُضاف زائدًا" : "تُضاف زائدة") + " عن الجدول فراجعه"
            }));
          }
          if (v367 < v364.nb) {
            list24.push(el("small", {
              class: "warn-txt",
              text: " " + (v364.nb - v367 === 1 ? "يبقى الفرع" : "تبقى الفروع") + " (" + BL.slice(v367, v364.nb).join("، ") + ") " + (v364.nb - v367 === 1 ? "فارغًا" : "فارغة") + " لتكتبه"
            }));
          }
        }
      }
    }
    return el("div", {
      class: "imp-q " + arg542.kind
    }, el("div", {
      class: "imp-h"
    }, el("b", {
      text: arg542.kind === "mcq" ? "موضوعي" : "مقالي"
    }), el("span", {
      class: "grow",
      text: impSummary(arg542).replace(/\*/g, "").slice(0, 160)
    }), v363), list24.length ? el("div", {
      class: "mp-notes"
    }, ...list24) : null);
  }));
  const v358 = mpItems.filter(arg548 => arg548.to.includes(":")).length;
  const v359 = mpItems.filter(arg549 => arg549.to === "extra").length;
  const v360 = mpItems.filter(arg550 => arg550.to === "new").length;
  const v361 = mpSlots.length - v358;
  const v362 = mpItems.filter(arg551 => {
    const v368 = mpSlots.find(arg552 => arg552.key === arg551.to);
    return v368 && v368.marks !== arg551.marks && (v368.kind !== "essay" || !v357.has(v368.d));
  }).length;
  $("mpSum").textContent = "سيوضع " + v358 + " في خاناتها" + (v360 ? "، ويُضاف " + v360 + " سؤالًا جديدًا" : "") + ". تبقى " + v361 + " خانات فارغة. " + (v359 ? v359 + " زائد لن يُضاف. " : "") + (v362 ? "تتغير درجة " + v362 + " إلى درجة الجدول." : "");
}
function fillSlot(arg553, arg554, arg555 = false) {
  const v369 = arg553.q;
  if (arg553.kind === "mcq") {
    Object.assign(v369, {
      stem: arg554.stem || "",
      choices: [0, 1, 2, 3].map(arg556 => String((arg554.choices || [])[arg556] || "")),
      correct: arg554.correct ?? -1,
      noSort: !!arg554.noSort,
      imported: true
    });
    return;
  }
  v369.stem = arg554.stem || "";
  v369.imported = true;
  const v370 = arg554.branches.map(arg557 => JSON.parse(JSON.stringify(arg557)));
  if (arg555) {
    v369.branches = v370.map(arg558 => Object.assign(newBranch(), arg558, {
      id: newId()
    }));
    return;
  }
  v369.branches.forEach(arg559 => {
    let v371 = arg559.type === "hadith" ? v370.findIndex(arg560 => arg560 && arg560.type === "hadith") : -1;
    if (v371 < 0) {
      v371 = v370.findIndex(arg561 => arg561 && arg561.type !== "hadith");
    }
    if (v371 < 0) {
      v371 = v370.findIndex(arg562 => arg562);
    }
    if (v371 >= 0) {
      const v372 = v370[v371];
      v370[v371] = null;
      Object.assign(arg559, v372, {
        id: arg559.id,
        marks: arg559.marks
      });
    }
  });
  v370.filter(Boolean).forEach(arg563 => v369.branches.push(Object.assign(newBranch(), arg563, {
    id: newId()
  })));
}
function initMap() {
  $("mpClose").onclick = () => $("mapDialog").close();
  $("mpAsIs").onclick = () => {
    $("mapDialog").close();
    addPicked(mpItems, false);
  };
  $("mpApply").onclick = () => {
    let num14 = 0;
    const v373 = wholeDomains();
    for (const v374 of mpItems) {
      if (v374.to === "extra") {
        continue;
      }
      if (v374.to === "new") {
        addPicked([v374], true);
        num14++;
        continue;
      }
      const v375 = mpSlots.find(arg564 => arg564.key === v374.to);
      if (v375) {
        fillSlot(v375, v374.q, v375.kind === "essay" && v373.has(v375.d));
        num14++;
      }
    }
    $("mapDialog").close();
    renderAll();
    changed();
    paintSpecBox();
    toast("وُزع " + (num14 === 1 ? "سؤال واحد" : num14 + " أسئلة") + " على جدول المواصفات، عليها شارة «مستورد – راجعه».");
  };
}
const LIVE_KEY = "ikhtibar.live";
const live = {
  on: false,
  mode: "exam"
};
try {
  Object.assign(live, JSON.parse(localStorage.getItem(LIVE_KEY) || "{}"));
} catch {}
let liveQ = null;
let liveHost = null;
let liveTimer = null;
let liveDom = null;
let liveBusy = false;
let liveAgain = false;
let liveScrollT = null;
const liveWide = () => window.innerWidth >= 1180;
function liveSave() {
  try {
    localStorage.setItem(LIVE_KEY, JSON.stringify(live));
  } catch {}
}
function positionLive() {
  const livePaneEl = $("livePane");
  if (livePaneEl.hidden) {
    return;
  }
  const v376 = [document.querySelector("header"), $("tabs")].filter(Boolean).map(arg565 => arg565.getBoundingClientRect().bottom);
  livePaneEl.style.top = Math.max(12, ...v376) + 10 + "px";
}
function paintLive() {
  const v377 = live.on && liveWide();
  document.body.classList.toggle("live-on", v377);
  $("livePane").hidden = !v377;
  document.querySelectorAll(".live-btn").forEach(arg566 => {
    arg566.classList.toggle("on", live.on);
    arg566.disabled = !liveWide();
    arg566.title = liveWide() ? "صفحة الورقة بجانب الأسئلة، تتحدث وأنت تكتب" : "تحتاج المعاينة الجانبية شاشة أعرض";
    arg566.textContent = live.on ? "إخفاء المعاينة الجانبية" : "معاينة جانبية";
  });
  $("lpTabs").querySelectorAll("button").forEach(arg567 => arg567.classList.toggle("on", arg567.dataset.v === live.mode));
  positionLive();
}
function setLive(arg568) {
  live.on = arg568;
  liveSave();
  paintLive();
  if (arg568) {
    liveTrack(true);
    liveRender();
  }
}
async function liveRender() {
  if (!live.on || !liveWide()) {
    return;
  }
  if (liveBusy) {
    liveAgain = true;
    return;
  }
  liveBusy = true;
  try {
    const divEl4 = el("div");
    await window.ExamPreview.render(divEl4, exam, {
      key: live.mode === "key"
    });
    liveHost = divEl4;
    liveShow();
  } catch (v378) {
    console.error(v378);
  } finally {
    liveBusy = false;
    if (liveAgain) {
      liveAgain = false;
      liveRender();
    }
  }
}
function liveShow() {
  if (!liveHost || $("livePane").hidden) {
    return;
  }
  const list25 = [...liveHost.children];
  if (!list25.length) {
    return;
  }
  let num15 = 0;
  let v379 = null;
  let v380 = null;
  const v381 = (document.querySelector("#tabs button[data-tab].on") || {}).dataset;
  const v382 = liveQ ? list25.findIndex(arg569 => arg569.querySelector("[data-q=\"" + liveQ + "\"]")) : -1;
  if (v382 >= 0) {
    num15 = v382;
    v380 = liveQ;
  } else if (liveDom) {
    const v389 = list25.findIndex(arg570 => arg570.querySelector("[data-dom=\"" + liveDom + "\"]"));
    if (v389 >= 0) {
      num15 = v389;
      v379 = liveDom;
    } else {
      const v390 = liveDom.split("-")[0];
      const v391 = list25.findIndex(arg571 => arg571.querySelector("[data-dom^=\"" + v390 + "-\"]"));
      num15 = v391 >= 0 ? v391 : v390 === "essay" ? list25.length - 1 : 2;
    }
  } else if (v381 && v381.tab === "mcq") {
    num15 = Math.min(2, list25.length - 1);
  } else if (v381 && v381.tab === "essay") {
    const v392 = list25.findIndex(arg572 => arg572.querySelector("[data-dom^=\"essay-\"]"));
    num15 = v392 >= 0 ? v392 : list25.length - 1;
  }
  const v383 = list25[num15].cloneNode(true);
  const lpBodyEl = $("lpBody");
  const v384 = window.ExamPreview.PAGE_W;
  const v385 = window.ExamPreview.PAGE_H;
  const v386 = Math.max(0.2, (lpBodyEl.clientWidth - 18) / v384);
  const v387 = el("div", {
    class: "pv-holder"
  });
  v387.style.width = v384 * v386 + "px";
  v387.style.height = v385 * v386 + "px";
  v383.style.transform = "scale(" + v386 + ")";
  v387.append(v383);
  const v388 = lpBodyEl.dataset.idx === String(num15) ? lpBodyEl.scrollTop : 0;
  lpBodyEl.replaceChildren(v387);
  lpBodyEl.dataset.idx = num15;
  if (v380) {
    const v393 = v383.querySelector("[data-q=\"" + v380 + "\"]");
    if (v393) {
      if (lpBodyEl.dataset.q !== v380) {
        lpBodyEl.scrollTop = Math.max(0, v393.getBoundingClientRect().top - lpBodyEl.getBoundingClientRect().top - 30);
        v393.classList.add("xp-flash");
      } else {
        lpBodyEl.scrollTop = v388;
      }
    }
    lpBodyEl.dataset.q = v380;
  } else if (v379) {
    const v394 = v383.querySelector("[data-dom=\"" + v379 + "\"]");
    if (v394 && !v388) {
      lpBodyEl.scrollTop = Math.max(0, v394.getBoundingClientRect().top - lpBodyEl.getBoundingClientRect().top - 20);
    } else {
      lpBodyEl.scrollTop = v388;
    }
  }
  $("lpInfo").textContent = (live.mode === "key" ? "نموذج الإجابة" : "ورقة الاختبار") + " — الصفحة " + (num15 + 1) + " من " + list25.length;
}
function liveTrack(arg573) {
  if (!live.on) {
    return;
  }
  let v395 = null;
  const v396 = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-kd]");
  if (v396 && v396.closest(".tab-pane:not([hidden])")) {
    v395 = v396.dataset.kd;
  } else {
    const list26 = [...document.querySelectorAll(".tab-pane:not([hidden]) .dom[data-kd]")];
    const num16 = 220;
    const v398 = list26.find(arg574 => {
      const v399 = arg574.getBoundingClientRect();
      return v399.bottom > num16;
    });
    v395 = v398 ? v398.dataset.kd : null;
  }
  const v397 = currentQ();
  if (arg573 || v395 !== liveDom || v397 !== liveQ) {
    liveDom = v395;
    liveQ = v397;
    liveShow();
  }
}
function initLive() {
  document.querySelectorAll(".live-btn").forEach(arg575 => {
    arg575.onclick = () => setLive(!live.on);
  });
  $("lpClose").onclick = () => setLive(false);
  $("lpFull").onclick = () => {
    if (liveDom) {
      previewAt(liveDom);
    } else {
      preview(live.mode);
    }
  };
  $("lpTabs").querySelectorAll("button").forEach(arg576 => {
    arg576.onclick = () => {
      live.mode = arg576.dataset.v;
      liveSave();
      paintLive();
      liveRender();
    };
  });
  document.addEventListener("focusin", () => liveTrack());
  window.addEventListener("scroll", () => {
    clearTimeout(liveScrollT);
    liveScrollT = setTimeout(() => {
      positionLive();
      liveTrack();
    }, 150);
  }, {
    passive: true
  });
  window.addEventListener("resize", () => {
    paintLive();
    liveShow();
  });
  paintLive();
  if (live.on) {
    setTimeout(liveRender, 600);
  }
}
function currentQ() {
  const el5 = document.querySelector(".tab-pane:not([hidden])");
  if (!el5 || !/^(mcq|essay)$/.test(el5.dataset.pane)) {
    return null;
  }
  const v400 = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-card]");
  if (v400 && el5.contains(v400)) {
    return v400.dataset.card;
  }
  const v401 = Math.max(0, ...[document.querySelector("header"), $("tabs")].filter(Boolean).map(arg577 => arg577.getBoundingClientRect().bottom));
  const v402 = v401 + (window.innerHeight - v401) * 0.6;
  let v403 = null;
  let num17 = 0;
  el5.querySelectorAll("[data-card]").forEach(arg578 => {
    const v404 = arg578.getBoundingClientRect();
    const v405 = Math.min(v404.bottom, v402) - Math.max(v404.top, v401);
    if (v405 > num17) {
      num17 = v405;
      v403 = arg578;
    }
  });
  if (v403) {
    return v403.dataset.card;
  } else {
    return null;
  }
}
function stickTabs() {
  const el6 = document.querySelector("header");
  const fn28 = () => document.documentElement.style.setProperty("--hdrH", (el6 && getComputedStyle(el6).position === "sticky" ? el6.offsetHeight : 0) + "px");
  fn28();
  if (el6 && window.ResizeObserver) {
    new ResizeObserver(fn28).observe(el6);
  }
  window.addEventListener("resize", fn28);
}
function closeMenu() {
  document.querySelectorAll("details.menu").forEach(arg579 => arg579.open = false);
}
function init() {
  paintIcons();
  initForm();
  renderAll();
  document.querySelectorAll("#tabs button[data-tab]").forEach(arg580 => arg580.onclick = () => showTab(arg580.dataset.tab));
  stickTabs();
  document.querySelectorAll("[data-go]").forEach(arg581 => arg581.onclick = () => showTab(arg581.dataset.go));
  let str3 = "data";
  try {
    str3 = sessionStorage.getItem("ikhtibar.tab") || "data";
  } catch {}
  showTab(str3);
  for (const v406 of ["exportBtn", "exportBtn2", "exportBtn3"]) {
    $(v406).onclick = exportWord;
  }
  for (const v407 of ["previewBtn", "previewBtn2", "previewBtn3"]) {
    $(v407).onclick = () => {
      const v408 = currentQ();
      if (v408) {
        pvTarget = "q:" + v408;
      }
      preview();
    };
  }
  $("pvTabs").addEventListener("click", arg582 => {
    const v409 = arg582.target.closest("button");
    if (v409 && v409.dataset.v !== pvMode) {
      preview(v409.dataset.v);
    }
  });
  $("previewExport").onclick = () => {
    $("previewDialog").close();
    exportWord();
  };
  $("previewClose").onclick = () => $("previewDialog").close();
  injectFonts();
  initVerse();
  initHadith();
  initImport();
  initExtras();
  initGender();
  initSpec();
  initMap();
  initLive();
  paintAnsDist();
  $("lintBtn").onclick = () => {
    closeMenu();
    runLint(false);
  };
  checkFonts();
  $("newBtn").onclick = () => {
    closeMenu();
    newExam();
  };
  $("openBtn").onclick = () => {
    closeMenu();
    $("openFile").click();
  };
  $("openFile").onchange = arg583 => {
    const v410 = arg583.target.files[0];
    arg583.target.value = "";
    if (v410) {
      openDocx(v410);
    }
  };
  $("recentBtn").onclick = () => {
    closeMenu();
    openRecent();
  };
  $("recentClose").onclick = () => $("recentDialog").close();
  $("backupBtn").onclick = () => {
    closeMenu();
    backup();
  };
  $("restoreBtn").onclick = () => {
    closeMenu();
    $("restoreFile").click();
  };
  $("restoreFile").onchange = arg584 => {
    const v411 = arg584.target.files[0];
    arg584.target.value = "";
    if (v411) {
      restore(v411);
    }
  };
  const fn29 = (arg585, arg586, arg587) => {
    arg585.forEach(arg588 => $(arg588).onclick = () => {
      closeMenu();
      $(arg586).showModal();
    });
    $(arg587).onclick = () => $(arg586).close();
  };
  fn29(["contactBtn", "contactLink"], "contactDialog", "contactClose");
  fn29(["toolsBtn", "toolsLink"], "toolsDialog", "toolsClose");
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
init();