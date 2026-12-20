/* مساعد التحضير الإلكتروني — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
const $ = arg => document.getElementById(arg);
const LISTS = window.APP_LISTS || {};
const COMPETENCIES = LISTS.competencies || [];
const VALUES = LISTS.values || [];
const TOOLS = LISTS.tools || [];
const STRATEGIES = LISTS.strategies || [];
const STANDARDS = LISTS.standards || [];
const ASSESSMENTS = LISTS.assessments || [];
const CLOSURES = LISTS.closures || ["أخرى"];
const OTHER_STRATEGY = "__other__";
const STANDARD_TEXTS = LISTS.standard_texts || {};
const DRAFT_KEY = "lessonPrepDraft_v1";
const LOGO_KEY = "schoolLogo_v1";
const SIGN_KEY = "coordinatorSign_v1";
const WELCOME_KEY = "welcomeSeen_v1";
let LESSONS = [];
let BANK = {};
let TEMPLATE = null;
let SCHOOL_LOGO = null;
let COORD_SIGN = null;
const LOCAL = window.AwraqLocal || {
  on: false
};
const FLAGS_KEY = "musaed.flags.v1";
function statusWithFolder(arg2, arg3) {
  const v = el("button", {
    type: "button",
    class: "mini",
    text: "فتح المجلد"
  });
  v.onclick = () => LOCAL.open(arg3);
  $("status").replaceChildren(arg2 + " ", v);
}
const OLD_STRATEGY_NAMES = {
  النمذجة: "النمذجة والمحاكاة",
  الاستنتاج: "الاستنتاج والتفسير",
  "الأنشطة الصورية": "التعلم بالصور والوسائط البصرية",
  "الألعاب التربوية": "الألعاب التربوية والمنصات الرقمية",
  "مخطط (فين)": "مخطط فين",
  "الخرائط الذهنية": "الخرائط الذهنية والمفاهيمية",
  "التعلم التعاوني": "التعلم التعاوني والثنائي",
  "التعلم الثنائي": "التعلم التعاوني والثنائي",
  المشاريع: "المشاريع والأبحاث",
  الأبحاث: "المشاريع والأبحاث"
};
const FIELDS = ["school_name", "school_type", "teacher_name", "coordinator_name", "school_year", "subject", "grade", "semester", "grade_section", "unit", "lesson_id", "chapter", "day_date", "sessions_total", "session_number", "verses_from", "verses_to", "terms", "main_sources", "support_sources", "warmup", "warmup_time", "class_duration", "closure_type", "closure", "closure_time", "homework", "other_strategies"];
const CHECK_GROUPS = ["selected_competencies", "selected_values", "selected_tools", "selected_standards", "selected_strategies"];
const KEEP_ON_NEW = ["school_name", "school_type", "teacher_name", "coordinator_name", "school_year", "subject", "grade", "semester", "grade_section", "class_duration"];
function toAsciiDigits(arg4) {
  return String(arg4 ?? "").replace(/[٠-٩]/g, arg5 => arg5.charCodeAt(0) - 1632).replace(/[۰-۹]/g, arg6 => arg6.charCodeAt(0) - 1776);
}
function currentSchoolYear() {
  const date2 = new Date();
  const v2 = date2.getMonth() >= 7 ? date2.getFullYear() : date2.getFullYear() - 1;
  return v2 + " / " + (v2 + 1);
}
function parseYear(arg7) {
  const v3 = toAsciiDigits(arg7).trim().match(/^(20\d{2})\s*[\/\-–]\s*(20\d{2})$/);
  if (!v3) {
    return null;
  }
  if (+v3[2] === +v3[1] + 1) {
    return v3[1] + " / " + v3[2];
  } else {
    return null;
  }
}
function int(arg8, arg9 = 0) {
  const v4 = parseInt(toAsciiDigits(arg8), 10);
  if (Number.isFinite(v4)) {
    return v4;
  } else {
    return arg9;
  }
}
function el(arg10, arg11 = {}, ...arg12) {
  const v5 = document.createElement(arg10);
  Object.entries(arg11).forEach(([arg13, arg14]) => {
    if (arg13 === "class") {
      v5.className = arg14;
    } else if (arg13 === "text") {
      v5.textContent = arg14;
    } else {
      v5.setAttribute(arg13, arg14);
    }
  });
  arg12.flat().forEach(arg15 => arg15 != null && v5.append(arg15));
  return v5;
}
function fire() {
  document.querySelector("main").dispatchEvent(new Event("change", {
    bubbles: true
  }));
}
function setOptions(arg16, arg17, arg18) {
  const v6 = $(arg16);
  v6.replaceChildren(new Option(arg18, ""));
  arg17.forEach(arg19 => v6.add(new Option(arg19.label, arg19.value)));
  v6.disabled = !arg17.length;
}
function relevant() {
  return LESSONS.filter(arg20 => arg20.grade === $("grade").value && arg20.semester === $("semester").value);
}
function updateAreas() {
  const list = [...new Set(relevant().map(arg21 => arg21.area))];
  setOptions("unit", list.map(arg22 => ({
    label: arg22,
    value: arg22
  })), $("grade").value ? "اختر المجال" : "اختر الصف والفصل أولًا");
  updateLessons();
}
function updateLessons() {
  const v7 = relevant().filter(arg23 => arg23.area === $("unit").value);
  const obj = {};
  v7.forEach(arg24 => {
    obj[arg24.title] = (obj[arg24.title] || 0) + 1;
  });
  setOptions("lesson_id", v7.map(arg25 => ({
    value: arg25.id,
    label: arg25.title + (obj[arg25.title] > 1 ? " — الباب " + arg25.chapter : "")
  })), $("unit").value ? "اختر الدرس" : "اختر المجال أولًا");
  $("lesson_hint").textContent = $("unit").value ? v7.length + " درسًا في هذا المجال | قاعدة الدروس: " + LESSONS.length + " درسًا" : "تُعرض دروس الصف والفصل الدراسي المختارين فقط.";
  clearVerses();
  updatePreview();
}
function clearVerses() {
  $("verses_from").value = "";
  $("verses_to").value = "";
}
function selected() {
  return LESSONS.find(arg26 => arg26.id === $("lesson_id").value);
}
function lessonTitle() {
  const v8 = selected();
  if (!v8) {
    return "";
  }
  const v9 = int($("verses_from").value, 0);
  const v10 = int($("verses_to").value, 0);
  const v11 = v8.verse_input && v9 && v10 ? " – الآيات (" + v9 + "–" + v10 + ")" : "";
  const v12 = v11 ? v8.title.replace(/\s*\[\s*\d+\s*[-–]\s*\d+\s*\]\s*/g, " ").replace(/\s+/g, " ").trim() : v8.title;
  return "" + v12 + v11 + " " + int($("session_number").value, 1) + "/" + int($("sessions_total").value, 1);
}
function updatePreview() {
  const v13 = selected();
  $("chapter").value = v13 ? v13.chapter : "";
  $("verses-box").hidden = !v13 || !v13.verse_input;
  const v14 = lessonTitle();
  $("lesson_title").value = v14;
  $("lesson_preview").textContent = v14 || "اختر درسًا لعرض عنوانه في Word.";
}
function checks(arg27, arg28) {
  $(arg27).replaceChildren();
  arg28.forEach(arg29 => {
    const v15 = el("input", {
      type: "checkbox",
      value: arg29
    });
    const v16 = arg27 === "selected_standards" ? standardLabel(arg29) : arg29;
    $(arg27).append(el("label", {}, v15, " " + v16));
  });
}
function standardLabel(arg30) {
  return "المعيار " + arg30 + (STANDARD_TEXTS[arg30] ? ": " + STANDARD_TEXTS[arg30] : "");
}
function checked(arg31) {
  return [...$(arg31).querySelectorAll("input:checked")].map(arg32 => arg32.value);
}
function manualStrategies() {
  return [...$("selected_strategies").querySelectorAll("input")].filter(arg33 => arg33.dataset.manual === "1").map(arg34 => arg34.value);
}
function syncStrategies() {
  const set2 = new Set(objectives().flatMap(arg35 => strategyCells(arg35.strategy)));
  $("selected_strategies").querySelectorAll("input").forEach(arg36 => {
    const v17 = set2.has(arg36.value);
    arg36.closest("label").classList.toggle("auto", v17);
    arg36.closest("label").title = v17 ? "مختارة تلقائيًا لأنها مستخدمة في أحد الأهداف" : "";
    arg36.disabled = v17;
    arg36.checked = v17 || arg36.dataset.manual === "1";
  });
  const otherAutoEl = $("other_auto");
  if (otherAutoEl) {
    otherAutoEl.replaceChildren(...otherStrategiesAuto().map(arg37 => el("span", {
      class: "chip-auto",
      title: "من أهداف الدرس",
      text: arg37
    })));
  }
}
function optionsHtml(arg38, arg39) {
  const selectEl = el("select");
  selectEl.add(new Option(arg39, ""));
  arg38.forEach(arg40 => selectEl.add(new Option(arg40, arg40)));
  return selectEl;
}
function field(arg41, arg42, arg43 = "") {
  return el("label", arg43 ? {
    class: arg43
  } : {}, arg41, arg42);
}
function addObjective(arg44 = {}) {
  const v18 = !arg44 || !Object.keys(arg44).length;
  const v19 = el("div", {
    class: "objective"
  });
  const v20 = el("textarea", {
    "data-k": "title",
    rows: "2",
    placeholder: words().expect
  });
  const v21 = optionsHtml(COMPETENCIES, "اختر الكفاية");
  v21.dataset.k = "competency";
  const v22 = optionsHtml(strategyNames(), "اختر الاستراتيجية");
  v22.dataset.k = "strategy";
  v22.add(new Option("أخرى… (اكتبها)", OTHER_STRATEGY));
  const v23 = el("input", {
    "data-k": "strategy_other",
    placeholder: "اكتب اسم الاستراتيجية",
    class: "strategy-other"
  });
  const v24 = el("input", {
    "data-k": "time",
    type: "text",
    inputmode: "numeric",
    value: "10"
  });
  const v25 = el("textarea", {
    "data-k": "procedures",
    rows: "5",
    placeholder: "اختر الاستراتيجية لتظهر الإجراءات المقترحة هنا تلقائيًا"
  });
  const v26 = el("div", {
    class: "bank",
    hidden: ""
  });
  const v27 = el("textarea", {
    "data-k": "gifted_activity",
    rows: "2"
  });
  const v28 = el("textarea", {
    "data-k": "struggling_activity",
    rows: "2"
  });
  const v29 = optionsHtml(ASSESSMENTS, "اختر نوع التقويم");
  v29.dataset.k = "assessment";
  const v30 = el("textarea", {
    "data-k": "assessment_details",
    rows: "2",
    placeholder: "مثال: السؤال الأول صفحة 35، أو اكتب السؤال أو وصف النشاط"
  });
  const v31 = el("input", {
    type: "checkbox",
    "data-k": "value_enabled"
  });
  const v32 = el("input", {
    "data-k": "educational_value",
    placeholder: "مثال: تعظيم القرآن الكريم"
  });
  const v33 = el("input", {
    type: "checkbox",
    "data-k": "integration_enabled"
  });
  const v34 = el("input", {
    "data-k": "integration",
    placeholder: "مثال: اللغة العربية"
  });
  const v35 = el("button", {
    class: "remove",
    type: "button",
    text: "حذف الهدف"
  });
  v19.append(el("div", {
    class: "row-head"
  }, el("h3", {
    text: "هدف التعلم"
  }), v35), el("div", {
    class: "objective-grid"
  }, field("الهدف التعليمي", v20, "wide"), field("الكفاية", v21), el("label", {}, "الاستراتيجية", v22, v23), field("زمن الهدف (بالدقائق)", v24), el("div", {
    class: "wide"
  }, field("إجراءات تنفيذ الاستراتيجية (كل إجراء في سطر)", v25), v26), field(words().gifted, v27, "half gifted-label"), field(words().struggling, v28, "struggling-label"), field("التقويم البنائي", v29, "wide"), field("تفاصيل أو سؤال التقويم (اختياري)", v30, "wide assessment-extra"), el("label", {
    class: "toggle"
  }, v31, " إضافة قيمة تربوية"), field("القيمة التربوية", v32, "half"), el("label", {
    class: "toggle"
  }, v33, " إضافة تكامل"), field("التكامل مع المواد الأخرى", v34, "half")));
  arg44 = {
    ...arg44,
    strategy: newStrategyName(arg44.strategy)
  };
  if (arg44.strategy && arg44.strategy !== OTHER_STRATEGY && ![...v22.options].some(arg45 => arg45.value === arg44.strategy)) {
    arg44.strategy_other = arg44.strategy;
    arg44.strategy = OTHER_STRATEGY;
  }
  Object.entries(arg44).forEach(([arg46, arg47]) => {
    const v36 = v19.querySelector("[data-k=\"" + arg46 + "\"]");
    if (!v36) {
      return;
    }
    if (v36.type === "checkbox") {
      v36.checked = !!arg47;
    } else {
      v36.value = arg47 ?? "";
    }
  });
  refreshSuggestions(v19, arg44.competency || "", arg44.assessment || "");
  if (v18) {
    autoCompetency(v19);
  }
  v21.addEventListener("change", () => {
    delete v21.dataset.auto;
  });
  v32.addEventListener("input", () => {
    v31.checked = !!v32.value.trim();
  });
  v34.addEventListener("input", () => {
    v33.checked = !!v34.value.trim();
  });
  if (arg44.strategy && v25.value && [bankText(arg44.strategy, false), bankText(arg44.strategy, true)].includes(v25.value)) {
    v25.value = bankText(arg44.strategy);
    v25.dataset.auto = v25.value;
  }
  const fn = () => {
    v23.hidden = v22.value !== OTHER_STRATEGY;
  };
  fn();
  v22.addEventListener("change", () => {
    fn();
    if (v22.value === OTHER_STRATEGY) {
      v23.focus();
    }
    applyStrategy(v19, true);
  });
  v23.addEventListener("input", syncStrategies);
  v25.addEventListener("input", () => renderBank(v19));
  renderBank(v19);
  v35.onclick = () => {
    if ($("objectives-container").children.length === 1) {
      showError("يلزم إبقاء هدف واحد على الأقل.");
      return;
    }
    v19.remove();
    renumber();
    syncStrategies();
    updateTimes();
    fire();
  };
  $("objectives-container").append(v19);
  renumber();
  syncStrategies();
  updateTimes();
  fire();
  return v19;
}
function renumber() {
  [...$("objectives-container").children].forEach((arg48, arg49) => {
    arg48.querySelector("h3").textContent = "الهدف التعليمي " + (arg49 + 1);
  });
}
function bankEntry(arg50) {
  if (!arg50 || arg50.startsWith("_")) {
    return null;
  }
  const v37 = BANK[arg50];
  if (Array.isArray(v37)) {
    return {
      procedures: v37,
      cells: [arg50],
      competencies: [],
      assessments: []
    };
  }
  if (v37 && typeof v37 === "object") {
    return v37;
  } else {
    return null;
  }
}
function strategyNames() {
  const v38 = Object.keys(BANK).filter(arg51 => !arg51.startsWith("_"));
  if (v38.length) {
    return v38;
  } else {
    return STRATEGIES;
  }
}
function strategyCells(arg52) {
  const v39 = bankEntry(arg52);
  if (v39 && Array.isArray(v39.cells)) {
    return v39.cells;
  } else if (arg52) {
    return [arg52];
  } else {
    return [];
  }
}
function newStrategyName(arg53) {
  if (!arg53 || bankEntry(arg53)) {
    return arg53;
  }
  return OLD_STRATEGY_NAMES[arg53] || arg53;
}
function autoCompetency(arg54) {
  const el2 = arg54.querySelector("[data-k=\"competency\"]");
  if (el2.value && el2.value !== el2.dataset.auto) {
    return;
  }
  const selectedCompetenciesEl = checked("selected_competencies");
  if (!selectedCompetenciesEl.length) {
    return;
  }
  const v40 = bankEntry(arg54.querySelector("[data-k=\"strategy\"]").value);
  const v41 = v40 && v40.competencies || [];
  const v42 = selectedCompetenciesEl.find(arg55 => v41.includes(arg55)) || (selectedCompetenciesEl.includes(el2.value) ? el2.value : selectedCompetenciesEl[0]);
  if (v42 === el2.value) {
    el2.dataset.auto = v42;
    return;
  }
  if (![...el2.options].some(arg56 => arg56.value === v42)) {
    el2.add(new Option(v42, v42));
  }
  el2.value = v42;
  el2.dataset.auto = v42;
}
function finalCompetencies(arg57, arg58) {
  const set3 = new Set((arg57 || []).map(arg59 => arg59 && arg59.competency).filter(Boolean));
  if (!set3.size) {
    return arg58 || [];
  }
  return COMPETENCIES.filter(arg60 => set3.has(arg60)).concat([...set3].filter(arg61 => !COMPETENCIES.includes(arg61)));
}
function syncCompetencyChecks(arg62) {
  const set4 = new Set(arg62);
  $("selected_competencies").querySelectorAll("input").forEach(arg63 => {
    arg63.checked = set4.has(arg63.value);
  });
}
function refreshSuggestions(arg64, arg65, arg66) {
  const v43 = bankEntry(arg64.querySelector("[data-k=\"strategy\"]").value);
  const fn2 = (arg67, arg68, arg69, arg70, arg71, arg72) => {
    const v44 = arg72 !== undefined ? arg72 : arg67.value;
    const v45 = (arg69 || []).filter(Boolean);
    arg67.replaceChildren(new Option(arg70, ""));
    if (v45.length) {
      const v46 = el("optgroup", {
        label: "مقترحة لهذه الاستراتيجية"
      });
      v45.forEach(arg73 => v46.append(new Option(arg73, arg73)));
      const v47 = el("optgroup", {
        label: arg71
      });
      arg68.filter(arg74 => !v45.includes(arg74)).forEach(arg75 => v47.append(new Option(arg75, arg75)));
      arg67.append(v46, v47);
    } else {
      arg68.forEach(arg76 => arg67.add(new Option(arg76, arg76)));
    }
    if (v44 && ![...arg67.options].some(arg77 => arg77.value === v44)) {
      arg67.add(new Option(v44, v44));
    }
    arg67.value = v44 || "";
  };
  fn2(arg64.querySelector("[data-k=\"competency\"]"), COMPETENCIES, v43 && v43.competencies, "اختر الكفاية", "كفايات أخرى", arg65);
  fn2(arg64.querySelector("[data-k=\"assessment\"]"), ASSESSMENTS, v43 && v43.assessments, "اختر نوع التقويم", "أنواع تقويم عامة", arg66);
}
function isGirls() {
  return $("school_type") && $("school_type").value === "بنات";
}
function words() {
  if (isGirls()) {
    return {
      expect: "يتوقع من الطالبة أن...",
      gifted: "نشاط الطالبة الفائقة",
      struggling: "نشاط الطالبة الضعيفة",
      pvGifted: "الفائقة: ",
      pvStruggling: "الضعيفة: "
    };
  } else {
    return {
      expect: "يتوقع من الطالب أن...",
      gifted: "نشاط الطالب الفائق",
      struggling: "نشاط الطالب الضعيف",
      pvGifted: "الفائق: ",
      pvStruggling: "الضعيف: "
    };
  }
}
function bankSteps(arg78, arg79 = isGirls()) {
  const v48 = bankEntry(arg78);
  if (!v48) {
    return [];
  }
  if (arg79 && Array.isArray(v48.procedures_f) && v48.procedures_f.length) {
    return v48.procedures_f;
  }
  if (Array.isArray(v48.procedures)) {
    return v48.procedures;
  } else {
    return [];
  }
}
function bankText(arg80, arg81 = isGirls()) {
  return bankSteps(arg80, arg81).join("\n");
}
function applySchoolType() {
  const v49 = isGirls();
  if ($("teacherLabel")) {
    $("teacherLabel").textContent = v49 ? "اسم المعلمة" : "اسم المعلم";
  }
  [...$("objectives-container").children].forEach(arg82 => {
    const v50 = arg82.querySelector("[data-k=\"strategy\"]").value;
    const el3 = arg82.querySelector("[data-k=\"procedures\"]");
    const v51 = bankText(v50, !v49);
    if (v50 && el3.value && el3.value === v51) {
      el3.value = bankText(v50, v49);
      el3.dataset.auto = el3.value;
    }
    arg82.querySelector("[data-k=\"title\"]").placeholder = words().expect;
    arg82.querySelector(".gifted-label").firstChild.textContent = words().gifted;
    arg82.querySelector(".struggling-label").firstChild.textContent = words().struggling;
    renderBank(arg82);
  });
}
function applyStrategy(arg83, arg84) {
  const v52 = arg83.querySelector("[data-k=\"strategy\"]").value;
  const el4 = arg83.querySelector("[data-k=\"procedures\"]");
  const v53 = bankText(v52);
  const v54 = !el4.value.trim() || el4.value === el4.dataset.auto;
  if (arg84 && v53) {
    el4.value = v53;
    el4.dataset.auto = v53;
    flash(el4);
  } else if (arg84 && !v52 && v54) {
    el4.value = "";
    el4.dataset.auto = "";
  }
  refreshSuggestions(arg83);
  autoCompetency(arg83);
  renderBank(arg83);
  syncStrategies();
  fire();
}
function renderBank(arg85) {
  const v55 = arg85.querySelector("[data-k=\"strategy\"]").value;
  const el5 = arg85.querySelector("[data-k=\"procedures\"]");
  const el6 = arg85.querySelector(".bank");
  const v56 = bankSteps(v55);
  el6.replaceChildren();
  if (!v55 || !v56.length) {
    el6.hidden = true;
    return;
  }
  el6.hidden = false;
  const v57 = el5.value.split("\n").map(arg86 => arg86.trim().replace(/^[-–•]\s*/, ""));
  const v58 = el("div", {
    class: "bank-head"
  }, el("strong", {
    text: "إجراءات مقترحة لاستراتيجية " + v55
  }), el("span", {
    class: "note",
    text: " — انقر على أي خطوة لإضافتها"
  }));
  const v59 = el("button", {
    type: "button",
    class: "mini",
    text: el5.value.trim() ? "استبدال بكل الإجراءات المقترحة" : "إدراج كل الإجراءات"
  });
  v59.onclick = () => {
    el5.value = bankText(v55);
    el5.dataset.auto = el5.value;
    flash(el5);
    renderBank(arg85);
    fire();
  };
  if (el5.value !== bankText(v55)) {
    v58.append(v59);
  }
  const v60 = el("div", {
    class: "chips"
  });
  v56.forEach(arg87 => {
    const v61 = v57.includes(arg87);
    const v62 = el("button", {
      type: "button",
      class: "chip" + (v61 ? " used" : ""),
      text: (v61 ? "✓ " : "+ ") + arg87
    });
    v62.disabled = v61;
    v62.onclick = () => {
      el5.value = (el5.value.trim() ? el5.value.replace(/\s+$/, "") + "\n" : "") + arg87;
      renderBank(arg85);
      fire();
    };
    v60.append(v62);
  });
  el6.append(v58, v60);
}
function flash(arg88) {
  arg88.classList.remove("flash");
  arg88.offsetWidth;
  arg88.classList.add("flash");
}
function objectives() {
  return [...$("objectives-container").children].map(arg89 => {
    const obj2 = {};
    arg89.querySelectorAll("[data-k]").forEach(arg90 => {
      obj2[arg90.dataset.k] = arg90.type === "checkbox" ? arg90.checked : arg90.value;
    });
    if (obj2.strategy === OTHER_STRATEGY) {
      obj2.strategy = String(obj2.strategy_other || "").trim();
    }
    delete obj2.strategy_other;
    return obj2;
  });
}
function otherStrategiesAuto(arg91 = objectives()) {
  return arg91.map(arg92 => String(arg92.strategy || "").trim()).filter(arg93 => {
    if (!arg93) {
      return false;
    }
    const v63 = bankEntry(arg93);
    return !v63 || !Array.isArray(v63.cells) || !v63.cells.length;
  });
}
function otherStrategies(arg94 = objectives()) {
  const v64 = String($("other_strategies").value || "").split(/[،,؛;\n]+/).map(arg95 => arg95.trim().replace(/^استراتيجية\s+/, "")).filter(Boolean);
  const set5 = new Set();
  const list2 = [];
  [...otherStrategiesAuto(arg94), ...v64].forEach(arg96 => {
    const v65 = arg96.replace(/\s+/g, " ");
    if (!set5.has(v65)) {
      set5.add(v65);
      list2.push(v65);
    }
  });
  return list2;
}
function closureText(arg97) {
  const v66 = String(arg97.closure_type || "").trim();
  const v67 = String(arg97.closure || "").trim();
  if (!v66 || v66 === "أخرى") {
    return v67;
  }
  if (v67) {
    return v66 + ": " + v67;
  } else {
    return v66;
  }
}
const DAY_NAMES = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
function sectionsList() {
  const list3 = [];
  toAsciiDigits($("grade_section").value).split(/[,،؛;]+/).map(arg98 => arg98.trim()).filter(Boolean).forEach(arg99 => {
    if (!list3.includes(arg99)) {
      list3.push(arg99);
    }
  });
  return list3;
}
function dayName(arg100) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(arg100 || "")) {
    return "";
  }
  const [v68, v69, v70] = arg100.split("-").map(Number);
  return DAY_NAMES[new Date(v68, v69 - 1, v70).getDay()];
}
function formatDate(arg101) {
  const [v71, v72, v73] = arg101.split("-").map(Number);
  return v73 + "/" + v72 + "/" + v71;
}
function dateRows() {
  return [...$("dates-list").children];
}
function addDateRow(arg102 = "", arg103 = [], arg104 = {}) {
  const v74 = !$("dates-list").children.length;
  const v75 = el("input", {
    type: "date"
  });
  v75.value = arg102 || "";
  const v76 = el("span", {
    class: "day-name"
  });
  const v77 = el("div", {
    class: "date-row" + (v74 ? " first" : "")
  }, v75, v76, el("div", {
    class: "sections"
  }));
  v77.dataset.sections = JSON.stringify(arg103 || []);
  v77.dataset.pick = JSON.stringify(arg104 || {});
  if (!v74) {
    const v78 = el("button", {
      type: "button",
      class: "remove",
      text: "حذف"
    });
    v78.onclick = () => {
      v77.remove();
      renderDates();
      fire();
    };
    v77.append(v78);
  }
  v75.addEventListener("input", renderDates);
  v75.addEventListener("change", renderDates);
  if (v74) {
    v75.addEventListener("change", () => {
      if (window.TTPlan && v75.value) {
        TTPlan.autoDates(v75.value);
      }
    });
  }
  $("dates-list").append(v77);
  renderDates();
  return v77;
}
function resetDates(arg105) {
  $("dates-list").replaceChildren();
  const v79 = Array.isArray(arg105) && arg105.length ? arg105 : [{}];
  v79.forEach(arg106 => addDateRow(arg106.date || "", arg106.sections || [], arg106.pick || {}));
}
function renderDates() {
  const v80 = sectionsList();
  const v81 = dateRows();
  const set6 = new Set();
  v81.slice(1).forEach(arg107 => {
    const v83 = JSON.parse(arg107.dataset.sections || "[]").filter(arg108 => v80.includes(arg108) && !set6.has(arg108));
    arg107.dataset.sections = JSON.stringify(v83);
    v83.forEach(arg109 => set6.add(arg109));
  });
  const v82 = v80.filter(arg110 => !set6.has(arg110));
  v81.forEach((arg111, arg112) => {
    const el7 = arg111.querySelector("input[type=\"date\"]");
    arg111.querySelector(".day-name").textContent = dayName(el7.value);
    if (window.TTPlan) {
      TTPlan.periodUi(arg111, arg112 === 0 ? v82 : JSON.parse(arg111.dataset.sections || "[]"), el7.value);
    }
    const el8 = arg111.querySelector(".sections");
    el8.replaceChildren();
    if (arg112 === 0) {
      if (v80.length > 1) {
        el8.append(el("span", {
          class: "note",
          text: v81.length > 1 ? v82.length ? "لباقي الشعب: " + v82.join("، ") : "لا توجد شعب باقية لهذا التاريخ" : "لجميع الشعب: " + v80.join("، ")
        }));
      }
      return;
    }
    const v84 = JSON.parse(arg111.dataset.sections || "[]");
    el8.append(el("span", {
      class: "note",
      text: "الشعبة:"
    }));
    v80.forEach(arg113 => {
      const v85 = el("input", {
        type: "checkbox",
        value: arg113
      });
      v85.checked = v84.includes(arg113);
      v85.onchange = () => {
        v81.forEach(arg114 => {
          if (arg114 === arg111) {
            return;
          }
          const v86 = JSON.parse(arg114.dataset.sections || "[]").filter(arg115 => arg115 !== arg113);
          arg114.dataset.sections = JSON.stringify(v86);
        });
        const set7 = new Set(JSON.parse(arg111.dataset.sections || "[]"));
        if (v85.checked) {
          set7.add(arg113);
        } else {
          set7.delete(arg113);
        }
        arg111.dataset.sections = JSON.stringify(v80.filter(arg116 => set7.has(arg116)));
        renderDates();
        fire();
      };
      el8.append(el("label", {}, v85, " " + arg113));
    });
  });
  $("addDateBtn").disabled = v80.length < 2 || v81.length >= v80.length;
  $("dates-note").textContent = v80.length < 2 ? "لإضافة تاريخ آخر لشعبة أخرى اكتب أكثر من شعبة في حقل «الشعبة أو الشعب»." : "";
}
function datesRaw() {
  return dateRows().map((arg117, arg118) => ({
    date: arg117.querySelector("input[type=\"date\"]").value,
    sections: arg118 ? JSON.parse(arg117.dataset.sections || "[]") : [],
    pick: JSON.parse(arg117.dataset.pick || "{}")
  }));
}
function dateGroups() {
  const v87 = sectionsList();
  const v88 = datesRaw();
  const set8 = new Set(v88.slice(1).flatMap(arg119 => arg119.sections));
  const list4 = [];
  v88.forEach((arg120, arg121) => {
    if (!arg120.date) {
      return;
    }
    const v89 = arg121 ? arg120.sections : v87.filter(arg122 => !set8.has(arg122));
    if (arg121 && !v89.length) {
      return;
    }
    if (!arg121 && v87.length && !v89.length) {
      return;
    }
    list4.push({
      date: arg120.date,
      sections: v89,
      periods: window.TTPlan ? TTPlan.periods(arg120.date, v89, arg120.pick) : {}
    });
  });
  return list4;
}
function datesSummary() {
  const v90 = dateGroups();
  if (!v90.length) {
    return $("day_date").value;
  }
  const v91 = sectionsList().length > 1;
  return v90.map(arg123 => dayName(arg123.date) + " " + formatDate(arg123.date) + (v91 && arg123.sections.length ? (arg123.sections.length === 1 ? " – الشعبة " : " – الشعب ") + arg123.sections.join("، ") : "")).join("\n");
}
function totalTime() {
  return int($("warmup_time").value) + int($("closure_time").value) + objectives().reduce((arg124, arg125) => arg124 + int(arg125.time), 0);
}
function updateTimes() {
  const v92 = totalTime();
  const v93 = int($("class_duration").value, 45) || 45;
  const timeBadgeEl = $("time_badge");
  timeBadgeEl.textContent = "الزمن: " + v92 + " / " + v93 + " د";
  timeBadgeEl.classList.toggle("over", v92 > v93);
  timeBadgeEl.classList.toggle("under", v92 < v93);
  timeBadgeEl.title = v92 > v93 ? "مجموع الأزمنة يزيد على زمن الحصة بـ " + (v92 - v93) + " دقيقة" : v92 < v93 ? "بقي " + (v93 - v92) + " دقيقة من زمن الحصة" : "مجموع الأزمنة يساوي زمن الحصة";
}
function payload() {
  const obj3 = {};
  FIELDS.forEach(arg126 => {
    obj3[arg126] = $(arg126).value;
  });
  CHECK_GROUPS.forEach(arg127 => {
    obj3[arg127] = checked(arg127);
  });
  obj3.selected_strategies = manualStrategies();
  obj3.lesson_title = $("lesson_title").value;
  obj3.dates = datesRaw();
  obj3.date_groups = dateGroups();
  obj3.objectives = objectives();
  obj3.other_list = otherStrategies(obj3.objectives);
  obj3.closure_text = closureText(obj3);
  return obj3;
}
function showError(arg128) {
  $("error").hidden = false;
  $("error").textContent = arg128;
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
function hideError() {
  $("error").hidden = true;
}
function validate(arg129) {
  if (!selected()) {
    return "اختر الصف والفصل والمجال والدرس.";
  }
  if (!parseYear(arg129.school_year)) {
    return "أدخل العام الدراسي بصيغة 2026 / 2027 (السنة الثانية تالية للأولى).";
  }
  const v94 = int(arg129.session_number);
  const v95 = int(arg129.sessions_total);
  if (v94 < 1 || v95 < 1 || v94 > v95 || v95 > 20) {
    return "راجع عدد الحصص ورقم هذه الحصة.";
  }
  if (selected().verse_input && (arg129.verses_from || arg129.verses_to)) {
    const v98 = int(arg129.verses_from);
    const v99 = int(arg129.verses_to);
    if (!v98 || !v99) {
      return "أدخل نطاق الآيات كاملًا (من وإلى).";
    }
    if (v98 > v99) {
      return "رقم الآية الأولى يجب أن يكون أصغر من الأخيرة.";
    }
  }
  for (const [v100, v101] of [["warmup_time", "زمن التهيئة"], ["closure_time", "زمن الغلق"]]) {
    const v102 = int(arg129[v100]);
    if (v102 < 1 || v102 > 180) {
      return v101 + ": أدخل عددًا من 1 إلى 180 دقيقة.";
    }
  }
  const v96 = arg129.dates.slice(1);
  if (v96.some(arg130 => !arg130.date)) {
    return "اختر التاريخ الإضافي من التقويم أو احذفه.";
  }
  if (v96.some(arg131 => !arg131.sections.length)) {
    return "حدد الشعبة الخاصة بكل تاريخ إضافي.";
  }
  if (!arg129.objectives.length || arg129.objectives.some(arg132 => !arg132.title.trim())) {
    return "اكتب نص كل هدف تعليمي.";
  }
  if (arg129.objectives.length > 15) {
    return "الحد الأقصى 15 هدفًا.";
  }
  const v97 = arg129.objectives.findIndex(arg133 => int(arg133.time) < 1 || int(arg133.time) > 180);
  if (v97 >= 0) {
    return "زمن الهدف " + (v97 + 1) + ": أدخل عددًا من 1 إلى 180 دقيقة.";
  }
  return null;
}
async function loadTemplate() {
  if (window.TEMPLATE_B64) {
    const v103 = atob(window.TEMPLATE_B64);
    const uint8Array = new Uint8Array(v103.length);
    for (let num = 0; num < v103.length; num++) {
      uint8Array[num] = v103.charCodeAt(num);
    }
    return uint8Array.buffer;
  }
  const result2 = await fetch("static/template.docx").catch(() => null);
  if (!result2 || !result2.ok) {
    throw Error("template");
  }
  return result2.arrayBuffer();
}
async function loadData() {
  let LESSONS_DATA2 = window.LESSONS_DATA;
  let STRATEGY_BANK2 = window.STRATEGY_BANK;
  if (!Array.isArray(LESSONS_DATA2)) {
    const result3 = await fetch("static/lessons.json", {
      cache: "no-cache"
    }).catch(() => null);
    if (!result3 || !result3.ok) {
      throw Error("تعذر تحميل ملف الدروس (static/lessons.js). تأكد من وجود مجلد static كاملًا بجانب index.html.");
    }
    LESSONS_DATA2 = await result3.json();
  }
  if (!STRATEGY_BANK2 || typeof STRATEGY_BANK2 !== "object") {
    const result4 = await fetch("static/strategy_procedures.json", {
      cache: "no-cache"
    }).catch(() => null);
    STRATEGY_BANK2 = result4 && result4.ok ? await result4.json().catch(() => ({})) : {};
  }
  return [LESSONS_DATA2, STRATEGY_BANK2];
}
function downloadBlob(arg134, arg135) {
  const v104 = URL.createObjectURL(arg134);
  const v105 = el("a", {
    href: v104,
    download: arg135
  });
  document.body.append(v105);
  v105.click();
  v105.remove();
  setTimeout(() => URL.revokeObjectURL(v104), 10000);
}
function safeName(arg136) {
  return String(arg136 || "الدرس").replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, " ").trim().slice(0, 60) || "الدرس";
}
function lintPlan(arg137) {
  const TTLint2 = window.TTLint;
  const list5 = [];
  if (!TTLint2) {
    return list5;
  }
  const fn3 = arg138 => () => {
    if (!arg138) {
      return;
    }
    arg138.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    if (arg138.focus) {
      arg138.focus();
    }
  };
  const fn4 = (arg139, arg140, arg141, arg142, arg143) => list5.push({
    where: arg139,
    msg: arg140,
    from: arg143 || "",
    to: null,
    ctx: arg143 ? String(arg143).slice(0, 100) : "",
    level: arg142 || "warn",
    go: arg141 ? fn3(arg141) : null
  });
  const fn5 = (arg144, arg145) => {
    const v108 = list5.length;
    TTLint2.addField(list5, arg144, $(arg145));
    for (let v109 = v108; v109 < list5.length; v109++) {
      list5[v109].go = fn3($(arg145));
    }
  };
  const list6 = [["school_name", "اسم المدرسة"], ["teacher_name", "اسم المعلم"], ["coordinator_name", "اسم المنسق"], ["grade_section", "الشعبة"], ["day_date", "اليوم والتاريخ"], ["warmup", "التهيئة"], ["closure_type", "الغلق الختامي"], ["homework", "الواجب"]];
  for (const [v110, v111] of list6) {
    if ($(v110) && !String($(v110).value || "").trim() && (v110 !== "closure_type" || !$("closure").value.trim())) {
      fn4(v111, v110 === "closure_type" ? "لم يُختر الغلق الختامي" : "الخانة فارغة", $(v110), "err");
    }
  }
  if ($("closure_type").value === "أخرى" && !$("closure").value.trim()) {
    fn4("الغلق الختامي", "اخترت «أخرى» ولم تكتب الغلق", $("closure"), "err");
  }
  ["warmup", "closure", "homework", "terms"].forEach(arg146 => {
    if ($(arg146)) {
      fn5({
        warmup: "التهيئة",
        closure: "الغلق الختامي",
        homework: "الواجب",
        terms: "المفاهيم"
      }[arg146], arg146);
    }
  });
  const list7 = [...$("objectives-container").children];
  const map2 = new Map();
  list7.forEach((arg147, arg148) => {
    const v112 = "الهدف " + (arg148 + 1);
    const fn6 = arg149 => arg147.querySelector("[data-k=\"" + arg149 + "\"]");
    const fn7 = arg150 => String((fn6(arg150) || {}).value || "").trim();
    if (!fn7("strategy")) {
      fn4(v112, "لم تُختر استراتيجية", fn6("strategy"), "err");
    } else if (fn7("strategy") === OTHER_STRATEGY && !fn7("strategy_other")) {
      fn4(v112, "اخترت «أخرى» في الاستراتيجية ولم تكتب اسمها", fn6("strategy_other"), "err");
    }
    if (!fn7("competency")) {
      fn4(v112, "لم تُختر كفاية", fn6("competency"), "err");
    }
    if (!fn7("assessment")) {
      fn4(v112, "لم يُختر أسلوب التقويم البنائي", fn6("assessment"), "err");
    }
    if (/^أخرى/.test(fn7("assessment")) && !fn7("assessment_details")) {
      fn4(v112, "اخترت «أخرى» في التقويم البنائي ولم تكتب ما هو", fn6("assessment_details") || fn6("assessment"), "err");
    }
    if (!fn7("procedures")) {
      fn4(v112, "إجراءات تنفيذ الاستراتيجية فارغة", fn6("procedures"), "warn");
    }
    if (fn6("value_enabled") && fn6("value_enabled").checked && !fn7("educational_value")) {
      fn4(v112, "فُعّلت القيمة التربوية ولم تُكتب", fn6("educational_value"), "warn");
    }
    if (fn6("integration_enabled") && fn6("integration_enabled").checked && !fn7("integration")) {
      fn4(v112, "فُعّل التكامل ولم يُكتب", fn6("integration"), "warn");
    }
    const v113 = TTLint2.sig(fn7("title"));
    if (v113.length > 3) {
      if (map2.has(v113)) {
        fn4(v112, "مكرر: مطابق لـ" + map2.get(v113), fn6("title"), "warn", fn7("title"));
      } else {
        map2.set(v113, v112);
      }
    }
    for (const [v114, v115] of [["title", "نص الهدف"], ["procedures", "الإجراءات"], ["assessment_details", "تفاصيل التقويم"], ["gifted_activity", "نشاط المتميزين"], ["struggling_activity", "نشاط المتعثرين"]]) {
      const v116 = list5.length;
      TTLint2.addField(list5, v112 + " — " + v115, fn6(v114));
      for (let v117 = v116; v117 < list5.length; v117++) {
        list5[v117].go = fn3(fn6(v114));
      }
    }
  });
  const v106 = int(arg137.class_duration, 45);
  const v107 = totalTime();
  if (v107 !== v106) {
    fn4("الزمن", v107 > v106 ? "مجموع الأزمنة " + v107 + " دقيقة، أكبر من زمن الحصة (" + v106 + ") بـ" + (v107 - v106) : "مجموع الأزمنة " + v107 + " دقيقة، أقل من زمن الحصة (" + v106 + ") بـ" + (v106 - v107), $("class_duration"), v107 > v106 ? "err" : "warn");
  }
  if (!checked("selected_values").length) {
    fn4("القيم", "لم تُختر أي قيمة", $("selected_values"), "warn");
  }
  if (!checked("selected_tools").length) {
    fn4("الوسائل", "لم تُختر أي وسيلة", $("selected_tools"), "warn");
  }
  return list5;
}
function runLint(arg151, arg152) {
  if (window.TTLint) {
    return window.TTLint.show(lintPlan(arg152 || payload()), {
      title: "تدقيق التحضير",
      forExport: arg151,
      goText: "متابعة التصدير",
      onFixed: () => {
        updatePreview();
        fire();
      }
    });
  } else {
    return Promise.resolve(true);
  }
}
async function exportWord() {
  const v118 = payload();
  v118.selected_competencies = finalCompetencies(v118.objectives, v118.selected_competencies);
  syncCompetencyChecks(v118.selected_competencies);
  const v119 = validate(v118);
  if (v119) {
    showError(v119);
    $("status").textContent = "تعذر التصدير";
    return;
  }
  if (!(await runLint(true, v118))) {
    return;
  }
  hideError();
  $("status").textContent = "جارٍ إنشاء ملف Word...";
  document.body.classList.add("busy");
  try {
    if (!TEMPLATE) {
      TEMPLATE = await loadTemplate();
    }
    const result5 = await DocxExport.buildDocx(JSON.parse(JSON.stringify(v118)), {
      template: TEMPLATE,
      lessons: LESSONS,
      bank: BANK,
      lists: LISTS,
      schoolLogo: logoForWord(),
      coordinatorSign: imageForWord(COORD_SIGN)
    });
    const v120 = "تحضير_" + safeName(selected().title) + "_" + int(v118.session_number, 1) + ".docx";
    const v121 = LOCAL.on ? await LOCAL.saveFile(["التحضيرات"], v120, ".docx", result5, "new").catch(arg153 => {
      console.warn(arg153);
      return null;
    }) : null;
    if (v121) {
      statusWithFolder("تم حفظ ملف Word في مجلد التحضيرات ✓", v121.path);
      if (LOCAL.exported) {
        LOCAL.exported([v120], v121.path);
      }
    } else {
      downloadBlob(result5, v120);
      $("status").textContent = "تم تصدير ملف Word بنجاح ✓";
    }
    saveDraftNow();
  } catch (v122) {
    console.error(v122);
    const v123 = v122 instanceof DocxExport.UserError ? v122.message : v122.message === "template" ? "تعذر تحميل قالب Word. تحقق من الاتصال بالإنترنت ثم أعد المحاولة (يلزم الاتصال عند أول استخدام فقط)." : v122.localSave ? "تعذر حفظ ملف Word في مجلد التحضيرات. إن كان ملف بالاسم نفسه مفتوحًا في Word فأغلقه، ثم أعد المحاولة." : "تعذر إنشاء ملف Word، تحقق من إدخالاتك ثم أعد المحاولة.";
    showError(v123);
    $("status").textContent = "تعذر تصدير Word";
  } finally {
    document.body.classList.remove("busy");
  }
}
function showPreview() {
  const v124 = payload();
  v124.selected_competencies = finalCompetencies(v124.objectives, v124.selected_competencies);
  const v125 = validate(v124);
  const list8 = [];
  const fn8 = (arg154, arg155) => list8.push(el("tr", {}, el("th", {
    text: arg154
  }), el("td", {
    text: arg155 || "—"
  })));
  const v126 = parseYear(v124.school_year) || v124.school_year;
  fn8("المدرسة", [v124.school_name, v124.school_type && "مدرسة " + v124.school_type, SCHOOL_LOGO ? "مع شعار المدرسة" : ""].filter(Boolean).join(" – "));
  fn8("العام والفصل", "العام الدراسي " + v126 + " – الفصل الدراسي " + v124.semester);
  fn8("المادة", v124.subject);
  fn8("اسم المعلم", v124.teacher_name);
  fn8("المجال", v124.chapter ? "الباب " + v124.chapter + " - " + v124.unit : v124.unit);
  fn8("عنوان الدرس", v124.lesson_title);
  fn8("الصف", v124.grade + (v124.grade_section ? " - الشعبة: " + v124.grade_section : ""));
  fn8("اليوم والتاريخ", datesSummary());
  fn8("اسم المنسق", v124.coordinator_name);
  fn8("الكفايات الأساسية", v124.selected_competencies.join("، "));
  fn8("القيم الأساسية", v124.selected_values.join("، "));
  fn8("الوسائل التعليمية", v124.selected_tools.join("، "));
  fn8("المصطلحات", v124.terms);
  fn8("مصادر التعلم", [v124.main_sources, v124.support_sources].filter(Boolean).join(" | "));
  fn8("التهيئة (" + int(v124.warmup_time) + " د)", v124.warmup);
  const v127 = el("table", {
    class: "pv-obj"
  }, el("tr", {}, el("th", {
    text: "الهدف"
  }), el("th", {
    text: "الأنشطة والإجراءات"
  }), el("th", {
    text: "التقويم"
  }), el("th", {
    text: "الزمن"
  })));
  v124.objectives.forEach(arg156 => {
    const tdEl = el("td");
    const v131 = [arg156.competency, arg156.strategy && "استراتيجية " + arg156.strategy].filter(Boolean).join(" – ");
    if (v131) {
      tdEl.append(el("strong", {
        text: v131
      }));
    }
    const v132 = String(arg156.procedures || "").split("\n").map(arg157 => arg157.trim().replace(/^[-–•]\s*/, "")).filter(Boolean);
    if (v132.length) {
      tdEl.append(el("ul", {}, v132.map(arg158 => el("li", {
        text: arg158
      }))));
    }
    const v133 = [arg156.gifted_activity && words().pvGifted + arg156.gifted_activity, arg156.struggling_activity && words().pvStruggling + arg156.struggling_activity].filter(Boolean).join(" | ");
    if (v133) {
      tdEl.append(el("div", {
        text: "التمايز: " + v133
      }));
    }
    if (arg156.value_enabled && arg156.educational_value) {
      tdEl.append(el("div", {
        text: "القيمة التربوية: " + arg156.educational_value
      }));
    }
    if (arg156.integration_enabled && arg156.integration) {
      tdEl.append(el("div", {
        text: "التكامل: " + arg156.integration
      }));
    }
    v127.append(el("tr", {}, el("td", {
      text: arg156.title || "—"
    }), tdEl, el("td", {
      text: (arg156.assessment === "أخرى" ? arg156.assessment_details : [arg156.assessment, arg156.assessment_details].filter(Boolean).join(" – ")) || "—"
    }), el("td", {
      text: int(arg156.time) + " د"
    })));
  });
  const v128 = el("table", {
    class: "pv"
  });
  const fn9 = (arg159, arg160) => v128.append(el("tr", {}, el("th", {
    text: arg159
  }), el("td", {
    text: arg160 || "—"
  })));
  fn9("الغلق الختامي (" + int(v124.closure_time) + " د)", v124.closure_text);
  fn9("الواجب", v124.homework);
  fn9("المعايير المهنية", v124.selected_standards.map(standardLabel).join("\n"));
  const list9 = [...new Set([...v124.selected_strategies, ...v124.objectives.map(arg161 => arg161.strategy).filter(Boolean)])];
  fn9("الاستراتيجيات المقترحة", list9.filter(arg162 => !v124.other_list.includes(arg162)).join("، "));
  if (v124.other_list.length) {
    fn9("استراتيجيات أخرى", v124.other_list.join("، "));
  }
  if (COORD_SIGN) {
    fn9("توقيع المنسق", "صورة التوقيع بجانب اسم المنسق");
  }
  const v129 = totalTime();
  const v130 = int(v124.class_duration, 45);
  const previewBodyEl = $("previewBody");
  previewBodyEl.replaceChildren(v125 ? el("div", {
    class: "error-msg",
    text: "قبل التصدير: " + v125
  }) : "", el("p", {
    class: "pv-time" + (v129 > v130 ? " over" : ""),
    text: "مجموع الأزمنة " + v129 + " دقيقة من " + v130 + " دقيقة."
  }), el("table", {
    class: "pv"
  }, list8), el("h3", {
    text: "أهداف التعلم"
  }), v127, v128);
  $("previewDialog").showModal();
}
let saveTimer;
function saveDraftNow(arg163 = false) {
  clearTimeout(saveTimer);
  let v134;
  try {
    v134 = JSON.stringify(payload());
  } catch (v135) {
    console.warn(v135);
    return;
  }
  if (LOCAL.on) {
    LOCAL.save(DRAFT_KEY, v134, true);
    if (arg163) {
      LOCAL.flushAll();
    }
    return;
  }
  try {
    localStorage.setItem(DRAFT_KEY, v134);
  } catch (v136) {
    console.warn("تعذر حفظ المسودة:", v136);
  }
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveDraftNow, 300);
}
function restore(arg164) {
  arg164 = arg164 || {};
  if (arg164.closure_type === undefined) {
    arg164 = {
      ...arg164,
      closure_type: String(arg164.closure || "").trim() ? "أخرى" : ""
    };
  }
  if (arg164.other_strategies === undefined) {
    arg164 = {
      ...arg164,
      other_strategies: ""
    };
  }
  FIELDS.forEach(arg165 => {
    if (["unit", "lesson_id", "chapter", "verses_from", "verses_to"].includes(arg165)) {
      return;
    }
    if (arg164[arg165] !== undefined && arg164[arg165] !== null) {
      $(arg165).value = arg164[arg165];
    }
  });
  syncSchoolTypeRadios();
  updateAreas();
  $("unit").value = arg164.unit || "";
  updateLessons();
  $("lesson_id").value = arg164.lesson_id || "";
  $("verses_from").value = arg164.verses_from || "";
  $("verses_to").value = arg164.verses_to || "";
  updatePreview();
  resetDates(arg164.dates);
  CHECK_GROUPS.forEach(arg166 => {
    $(arg166).querySelectorAll("input").forEach(arg167 => {
      arg167.checked = (arg164[arg166] || []).includes(arg167.value);
      if (arg166 === "selected_strategies") {
        arg167.dataset.manual = arg167.checked ? "1" : "";
      }
    });
  });
  $("objectives-container").replaceChildren();
  (Array.isArray(arg164.objectives) && arg164.objectives.length ? arg164.objectives : [{}]).forEach(arg168 => addObjective(arg168));
  syncStrategies();
  updateClosure();
  updateTimes();
}
function updateClosure() {
  const v137 = $("closure_type").value === "أخرى";
  $("closureHint").textContent = v137 ? "(اكتب الغلق الذي ستستخدمه)" : "(اختياري)";
  $("closure").placeholder = v137 ? "اكتب الغلق الختامي" : "مثال: يكتب كل طالب سؤالًا عن الدرس ويضعه في الصندوق";
}
function newPlan() {
  if (!confirm("سيتم مسح محتوى التحضير الحالي (تبقى بيانات المعلم والصف).\nهل تريد البدء بتحضير جديد؟")) {
    return;
  }
  const obj4 = {};
  FIELDS.forEach(arg169 => {
    obj4[arg169] = "";
  });
  Object.assign(obj4, {
    sessions_total: "2",
    session_number: "1",
    main_sources: "الكتاب المدرسي",
    warmup_time: "5",
    closure_time: "5",
    objectives: [{}]
  });
  KEEP_ON_NEW.forEach(arg170 => {
    obj4[arg170] = $(arg170).value;
  });
  restore(obj4);
  hideError();
  $("status").textContent = "تم بدء تحضير جديد.";
  saveDraftNow();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
function nextSession() {
  if (!selected()) {
    showError("اختر الدرس أولًا.");
    return;
  }
  const v138 = int($("session_number").value, 1);
  const v139 = int($("sessions_total").value, 1);
  if (v138 >= v139) {
    if (!confirm("هذه الحصة الأخيرة (" + v138 + "/" + v139 + "). هل تريد زيادة عدد حصص الدرس إلى " + (v138 + 1) + "؟")) {
      return;
    }
    $("sessions_total").value = v138 + 1;
  }
  $("session_number").value = v138 + 1;
  $("day_date").value = "";
  resetDates([]);
  updatePreview();
  hideError();
  $("status").textContent = "تم الانتقال إلى الحصة " + (v138 + 1) + ". عدّل الأهداف والأنشطة ثم صدّر.";
  saveDraftNow();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
function saveToFile() {
  const v140 = payload();
  const v141 = selected() ? "تحضير_" + safeName(selected().title) + "_" + int(v140.session_number, 1) : "تحضير";
  const blob = new Blob([JSON.stringify({
    type: "lesson-plan",
    version: 1,
    data: v140
  }, null, 2)], {
    type: "application/json"
  });
  if (LOCAL.on) {
    LOCAL.saveFile(["التحضيرات", "ملفات التحضير المحفوظة"], v141, ".json", blob, "new").then(arg171 => {
      if (LOCAL.exported) {
        LOCAL.exported([v141], arg171.path, {
          verb: "الحفظ",
          auto: false
        });
      }
      statusWithFolder("تم حفظ التحضير في «ملفات التحضير المحفوظة». يمكنك فتحه لاحقًا من «فتح تحضير محفوظ».", arg171.path);
    }).catch(() => {
      downloadBlob(blob, v141 + ".json");
      $("status").textContent = "تم حفظ التحضير في «التنزيلات».";
    });
    return;
  }
  downloadBlob(blob, v141 + ".json");
  $("status").textContent = "تم حفظ التحضير في ملف. يمكنك فتحه لاحقًا من «فتح تحضير محفوظ».";
}
function openFromFile(arg172) {
  const fileReader = new FileReader();
  fileReader.onload = () => {
    try {
      const v142 = JSON.parse(fileReader.result);
      const v143 = v142 && v142.type === "lesson-plan" ? v142.data : v142;
      if (!v143 || typeof v143 !== "object" || !("objectives" in v143)) {
        throw Error();
      }
      restore(v143);
      saveDraftNow();
      hideError();
      $("status").textContent = "تم فتح التحضير المحفوظ.";
    } catch {
      showError("الملف المختار ليس ملف تحضير صالحًا.");
    }
  };
  fileReader.readAsText(arg172, "utf-8");
}
function syncSchoolTypeRadios() {
  const v144 = $("school_type").value === "بنات" ? "بنات" : "بنين";
  $("school_type").value = v144;
  document.querySelectorAll("input[name=\"school_type_r\"]").forEach(arg173 => {
    arg173.checked = arg173.value === v144;
  });
  if ($("teacherLabel")) {
    $("teacherLabel").textContent = v144 === "بنات" ? "اسم المعلمة" : "اسم المعلم";
  }
}
function loadLogo() {
  try {
    SCHOOL_LOGO = JSON.parse(localStorage.getItem(LOGO_KEY) || "null");
  } catch {
    SCHOOL_LOGO = null;
  }
  if (SCHOOL_LOGO && !String(SCHOOL_LOGO.dataUrl || "").startsWith("data:image/png;base64,")) {
    SCHOOL_LOGO = null;
  }
  renderLogo();
}
function renderLogo() {
  const logoPreviewEl = $("logoPreview");
  logoPreviewEl.replaceChildren(SCHOOL_LOGO ? el("img", {
    src: SCHOOL_LOGO.dataUrl,
    alt: "شعار المدرسة"
  }) : el("span", {
    text: "لا يوجد شعار"
  }));
  $("logoRemove").hidden = !SCHOOL_LOGO;
  $("logoBtn").textContent = SCHOOL_LOGO ? "تغيير الشعار" : "رفع صورة الشعار";
}
function processLogo(arg174, arg175 = {}) {
  return new Promise((arg176, arg177) => {
    if (!arg174 || !/^image\//.test(arg174.type)) {
      arg177(Error("اختر ملف صورة (PNG أو JPG)."));
      return;
    }
    if (arg174.size > 15728640) {
      arg177(Error("حجم الصورة كبير جدًا؛ اختر صورة أصغر من 15 ميجابايت."));
      return;
    }
    const v145 = URL.createObjectURL(arg174);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(v145);
      const v146 = image.naturalWidth;
      const v147 = image.naturalHeight;
      if (!v146 || !v147) {
        arg177(Error("تعذر قراءة الصورة."));
        return;
      }
      const canvasEl = document.createElement("canvas");
      canvasEl.width = v146;
      canvasEl.height = v147;
      const v148 = canvasEl.getContext("2d");
      v148.drawImage(image, 0, 0);
      let obj5 = {
        x0: 0,
        y0: 0,
        x1: v146 - 1,
        y1: v147 - 1
      };
      try {
        const v153 = v148.getImageData(0, 0, v146, v147).data;
        const fn10 = arg178 => v153[arg178 + 3] < 16 || v153[arg178] > 245 && v153[arg178 + 1] > 245 && v153[arg178 + 2] > 245;
        let v154 = v146;
        let v155 = v147;
        let v156 = -1;
        let v157 = -1;
        for (let num2 = 0; num2 < v147; num2++) {
          for (let num3 = 0; num3 < v146; num3++) {
            if (!fn10((num2 * v146 + num3) * 4)) {
              if (num3 < v154) {
                v154 = num3;
              }
              if (num3 > v156) {
                v156 = num3;
              }
              if (num2 < v155) {
                v155 = num2;
              }
              if (num2 > v157) {
                v157 = num2;
              }
            }
          }
        }
        if (v156 >= v154 && v157 >= v155) {
          obj5 = {
            x0: v154,
            y0: v155,
            x1: v156,
            y1: v157
          };
        }
      } catch {}
      const v149 = obj5.x1 - obj5.x0 + 1;
      const v150 = obj5.y1 - obj5.y0 + 1;
      const v151 = Math.min(1, (arg175.max || 500) / Math.max(v149, v150));
      const canvasEl2 = document.createElement("canvas");
      canvasEl2.width = Math.max(1, Math.round(v149 * v151));
      canvasEl2.height = Math.max(1, Math.round(v150 * v151));
      const v152 = canvasEl2.getContext("2d");
      v152.imageSmoothingQuality = "high";
      v152.drawImage(canvasEl, obj5.x0, obj5.y0, v149, v150, 0, 0, canvasEl2.width, canvasEl2.height);
      if (arg175.transparent) {
        try {
          const v158 = v152.getImageData(0, 0, canvasEl2.width, canvasEl2.height);
          const v159 = v158.data;
          for (let num4 = 0; num4 < v159.length; num4 += 4) {
            const v160 = Math.min(v159[num4], v159[num4 + 1], v159[num4 + 2]);
            if (v160 > 225) {
              v159[num4 + 3] = 0;
            } else if (v160 > 180) {
              v159[num4 + 3] = Math.round(v159[num4 + 3] * (225 - v160) / 45);
            }
          }
          v152.putImageData(v158, 0, 0);
        } catch {}
      }
      arg176({
        dataUrl: canvasEl2.toDataURL("image/png"),
        width: canvasEl2.width,
        height: canvasEl2.height
      });
    };
    image.onerror = () => {
      URL.revokeObjectURL(v145);
      arg177(Error("تعذر قراءة الصورة؛ جرّب صورة PNG أو JPG."));
    };
    image.src = v145;
  });
}
async function onLogoFile(arg179) {
  try {
    const result6 = await processLogo(arg179);
    if (LOCAL.on) {
      LOCAL.save(LOGO_KEY, result6);
    } else {
      try {
        localStorage.setItem(LOGO_KEY, JSON.stringify(result6));
      } catch {
        throw Error("تعذر حفظ الشعار على هذا الجهاز (مساحة التخزين ممتلئة). جرّب صورة أصغر.");
      }
    }
    SCHOOL_LOGO = result6;
    renderLogo();
    hideError();
    $("status").textContent = "تم حفظ شعار المدرسة، وسيظهر يسار رأس التحضير في Word.";
  } catch (v161) {
    showError(v161.message);
  }
}
function removeLogo() {
  if (!confirm("هل تريد حذف شعار المدرسة؟")) {
    return;
  }
  try {
    localStorage.removeItem(LOGO_KEY);
  } catch {}
  if (LOCAL.on) {
    LOCAL.save(LOGO_KEY, null);
  }
  SCHOOL_LOGO = null;
  renderLogo();
  $("status").textContent = "تم حذف شعار المدرسة.";
}
function logoForWord() {
  return imageForWord(SCHOOL_LOGO);
}
function imageForWord(arg180) {
  if (!arg180) {
    return null;
  }
  const v162 = atob(arg180.dataUrl.split(",")[1]);
  const uint8Array2 = new Uint8Array(v162.length);
  for (let num5 = 0; num5 < v162.length; num5++) {
    uint8Array2[num5] = v162.charCodeAt(num5);
  }
  return {
    bytes: uint8Array2,
    width: arg180.width,
    height: arg180.height
  };
}
const validImage = arg181 => arg181 && String(arg181.dataUrl || "").startsWith("data:image/png;base64,") ? arg181 : null;
function loadSign() {
  try {
    COORD_SIGN = validImage(JSON.parse(localStorage.getItem(SIGN_KEY) || "null"));
  } catch {
    COORD_SIGN = null;
  }
  renderSign();
}
function renderSign() {
  $("signPreview").replaceChildren(COORD_SIGN ? el("img", {
    src: COORD_SIGN.dataUrl,
    alt: "توقيع المنسق"
  }) : el("span", {
    text: "لا يوجد توقيع"
  }));
  $("signRemove").hidden = !COORD_SIGN;
  $("signBtn").textContent = COORD_SIGN ? "تغيير التوقيع" : "رفع صورة التوقيع";
}
async function onSignFile(arg182) {
  try {
    const result7 = await processLogo(arg182, {
      transparent: true,
      max: 600
    });
    if (LOCAL.on) {
      LOCAL.save(SIGN_KEY, result7);
    } else {
      try {
        localStorage.setItem(SIGN_KEY, JSON.stringify(result7));
      } catch {
        throw Error("تعذر حفظ التوقيع على هذا الجهاز (مساحة التخزين ممتلئة). جرّب صورة أصغر.");
      }
    }
    COORD_SIGN = result7;
    renderSign();
    hideError();
    $("status").textContent = "تم حفظ توقيع المنسق، وسيظهر بجانب اسمه في خانة «توقيع المنسق بالاعتماد».";
  } catch (v163) {
    showError(v163.message);
  }
}
function removeSign() {
  if (!confirm("هل تريد حذف صورة توقيع المنسق؟")) {
    return;
  }
  try {
    localStorage.removeItem(SIGN_KEY);
  } catch {}
  if (LOCAL.on) {
    LOCAL.save(SIGN_KEY, null);
  }
  COORD_SIGN = null;
  renderSign();
  $("status").textContent = "تم حذف توقيع المنسق.";
}
let installPrompt = null;
function setupInstall() {
  if (LOCAL.on) {
    $("installBtn").hidden = true;
    $("storageNote").textContent = "تُحفظ تلقائيًا في مجلد «أدوات المعلمين» على جهازك.";
    return;
  }
  const v164 = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  $("installBtn").hidden = !!v164;
  window.addEventListener("beforeinstallprompt", arg183 => {
    arg183.preventDefault();
    installPrompt = arg183;
    $("installBtn").hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    $("installBtn").hidden = true;
    $("status").textContent = "تم تثبيت مساعد التحضير على هذا الجهاز ✓";
  });
  $("installBtn").onclick = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice.catch(() => null);
      installPrompt = null;
    } else {
      $("helpDialog").showModal();
    }
  };
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(arg184 => console.warn("تعذر تفعيل العمل دون إنترنت:", arg184));
  }
}
function showWelcome(arg185) {
  let flag = false;
  try {
    flag = !!localStorage.getItem(WELCOME_KEY);
  } catch {
    flag = true;
  }
  if (LOCAL.on) {
    flag = flag || !!arg185 && !!arg185.welcome;
  }
  if (flag) {
    return;
  }
  $("splash").hidden = false;
  $("splashStart").onclick = () => {
    $("splash").hidden = true;
    try {
      localStorage.setItem(WELCOME_KEY, "1");
    } catch {}
    if (LOCAL.on) {
      LOCAL.save(FLAGS_KEY, {
        welcome: true
      });
    }
  };
}
async function init() {
  const v165 = LOCAL.on ? {
    draft: LOCAL.get(DRAFT_KEY),
    logo: LOCAL.get(LOGO_KEY),
    sign: LOCAL.get(SIGN_KEY),
    flags: LOCAL.get(FLAGS_KEY)
  } : null;
  checks("selected_competencies", COMPETENCIES);
  $("selected_competencies").addEventListener("change", () => {
    [...$("objectives-container").children].forEach(autoCompetency);
  });
  checks("selected_values", VALUES);
  checks("selected_tools", TOOLS);
  checks("selected_standards", STANDARDS);
  checks("selected_strategies", STRATEGIES);
  CLOSURES.forEach((arg186, arg187) => $("closure_type").add(new Option(arg186, arg186)));
  $("closure_type").insertBefore(new Option("اختر الغلق الختامي", ""), $("closure_type").firstChild);
  $("closure_type").value = "";
  $("closure_type").addEventListener("change", () => {
    updateClosure();
    if ($("closure_type").value === "أخرى") {
      $("closure").focus();
    }
  });
  $("school_year").value = currentSchoolYear();
  resetDates([]);
  $("addDateBtn").onclick = () => {
    if (sectionsList().length < 2) {
      showError("اكتب أكثر من شعبة في حقل «الشعبة أو الشعب» أولًا، مثل: 4، 5");
      return;
    }
    addDateRow();
    fire();
  };
  $("grade_section").addEventListener("input", renderDates);
  document.querySelectorAll("input[type=\"number\"]").forEach(arg188 => {
    arg188.type = "text";
    arg188.inputMode = "numeric";
  });
  const el9 = document.querySelector("main");
  el9.addEventListener("input", arg189 => {
    const v166 = arg189.target;
    if (v166.inputMode === "numeric" && v166.id !== "school_year") {
      const v167 = toAsciiDigits(v166.value).replace(/[^0-9]/g, "");
      if (v167 !== v166.value) {
        v166.value = v167;
      }
    }
    if (v166.id === "school_year") {
      const v168 = toAsciiDigits(v166.value);
      if (v168 !== v166.value) {
        v166.value = v168;
      }
    }
  }, true);
  $("selected_strategies").addEventListener("change", arg190 => {
    if (arg190.target.type === "checkbox") {
      arg190.target.dataset.manual = arg190.target.checked ? "1" : "";
    }
  });
  el9.addEventListener("input", () => {
    hideError();
    updateTimes();
    scheduleSave();
  });
  el9.addEventListener("change", () => {
    hideError();
    updateTimes();
    scheduleSave();
  });
  $("objectives-container").addEventListener("change", arg191 => {
    if (arg191.target.dataset.k === "strategy") {
      syncStrategies();
    }
  });
  window.addEventListener("beforeunload", () => saveDraftNow(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveDraftNow(true);
    }
  });
  $("grade").addEventListener("change", updateAreas);
  $("semester").addEventListener("change", updateAreas);
  $("unit").addEventListener("change", updateLessons);
  $("lesson_id").addEventListener("change", () => {
    clearVerses();
    updatePreview();
  });
  ["sessions_total", "session_number", "verses_from", "verses_to"].forEach(arg192 => $(arg192).addEventListener("input", updatePreview));
  $("addBtn").onclick = () => addObjective().querySelector("textarea").focus();
  $("addBtn2").onclick = () => addObjective().querySelector("textarea").focus();
  $("exportBtn").onclick = exportWord;
  $("exportBtn2").onclick = exportWord;
  $("previewBtn").onclick = showPreview;
  $("previewBtn2").onclick = showPreview;
  $("previewClose").onclick = () => $("previewDialog").close();
  $("previewExport").onclick = () => {
    $("previewDialog").close();
    exportWord();
  };
  const fn11 = () => document.querySelector(".menu").removeAttribute("open");
  $("newBtn").onclick = () => {
    fn11();
    newPlan();
  };
  $("nextBtn").onclick = () => {
    fn11();
    nextSession();
  };
  $("saveFileBtn").onclick = () => {
    fn11();
    saveToFile();
  };
  $("openFileBtn").onclick = () => {
    fn11();
    $("openFile").click();
  };
  $("openFile").onchange = arg193 => {
    if (arg193.target.files[0]) {
      openFromFile(arg193.target.files[0]);
    }
    arg193.target.value = "";
  };
  $("helpBtn").onclick = () => {
    fn11();
    $("helpDialog").showModal();
  };
  $("lintBtn").onclick = () => {
    fn11();
    runLint(false);
  };
  $("helpClose").onclick = () => $("helpDialog").close();
  $("toolsBtn").onclick = () => {
    fn11();
    $("toolsDialog").showModal();
  };
  $("toolsClose").onclick = () => $("toolsDialog").close();
  setupInstall();
  showWelcome(v165 && v165.flags);
  loadLogo();
  if (LOCAL.on && v165) {
    const v169 = v165.logo;
    SCHOOL_LOGO = v169 && String(v169.dataUrl || "").startsWith("data:image/png;base64,") ? v169 : null;
    renderLogo();
  }
  $("logoBtn").onclick = () => $("logoFile").click();
  $("logoFile").onchange = arg194 => {
    if (arg194.target.files[0]) {
      onLogoFile(arg194.target.files[0]);
    }
    arg194.target.value = "";
  };
  $("logoRemove").onclick = removeLogo;
  loadSign();
  if (LOCAL.on && v165) {
    COORD_SIGN = validImage(v165.sign);
    renderSign();
  }
  $("signBtn").onclick = () => $("signFile").click();
  $("signFile").onchange = arg195 => {
    if (arg195.target.files[0]) {
      onSignFile(arg195.target.files[0]);
    }
    arg195.target.value = "";
  };
  $("signRemove").onclick = removeSign;
  document.querySelectorAll("input[name=\"school_type_r\"]").forEach(arg196 => arg196.addEventListener("change", () => {
    if (!arg196.checked) {
      return;
    }
    $("school_type").value = arg196.value;
    applySchoolType();
    fire();
  }));
  document.addEventListener("click", arg197 => {
    if (!arg197.target.closest(".menu")) {
      fn11();
    }
  });
  try {
    [LESSONS, BANK] = await loadData();
    if (window.MyStrat) {
      MyStrat.load();
    }
    if (window.TTPlan) {
      TTPlan.load();
    }
    if (!Array.isArray(LESSONS) || !LESSONS.length || new Set(LESSONS.map(arg198 => arg198.id)).size !== LESSONS.length) {
      throw Error("ملف الدروس غير صالح");
    }
    $("lesson_hint").textContent = "تم تحميل " + LESSONS.length + " درسًا لجميع الصفوف. اختر الصف والفصل الدراسي.";
    let v170 = null;
    if (LOCAL.on && v165 && v165.draft && typeof v165.draft === "object") {
      v170 = v165.draft;
    } else {
      try {
        v170 = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      } catch {
        v170 = null;
      }
    }
    if (v170 && typeof v170 === "object") {
      if (!v170.school_year) {
        v170.school_year = currentSchoolYear();
      }
      restore(v170);
      $("status").textContent = "تمت استعادة آخر تحضير عملت عليه.";
    } else {
      syncSchoolTypeRadios();
      updateAreas();
      addObjective();
    }
  } catch (v171) {
    showError(v171.message);
    if (!$("objectives-container").children.length) {
      addObjective();
    }
  }
  updateTimes();
}
init();