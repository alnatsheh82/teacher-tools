/* مساعد التحضير الإلكتروني — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
'use strict';

function pel(arg, arg2 = {}, ...arg3) {
  const v = document.createElement(arg);
  for (const [v2, v3] of Object.entries(arg2 || {})) {
    if (v3 == null || v3 === false) {
      continue;
    }
    if (v2 === "text") {
      v.textContent = v3;
    } else if (v2 === "class") {
      v.className = v3;
    } else if (v2.startsWith("on")) {
      v.addEventListener(v2.slice(2), v3);
    } else if (v2 === "value" && (arg === "input" || arg === "textarea")) {
      v.value = v3;
    } else {
      v.setAttribute(v2, v3 === true ? "" : v3);
    }
  }
  for (const v4 of arg3.flat()) {
    if (v4 != null) {
      v.append(v4);
    }
  }
  return v;
}
const TT_KEY = "musaed.timetable.v1";
const MYS_KEY = "musaed.myStrategies.v1";
const PERIOD_WORDS = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة"];
const TT_DAYS = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const TT_PERIODS = 8;
function ttLoad(arg4) {
  if (LOCAL.on) {
    return LOCAL.get(arg4);
  }
  try {
    return JSON.parse(localStorage.getItem(arg4) || "null");
  } catch {
    return null;
  }
}
function ttSave(arg5, arg6) {
  if (LOCAL.on) {
    LOCAL.save(arg5, arg6);
    return;
  }
  try {
    if (arg6 == null) {
      localStorage.removeItem(arg5);
    } else {
      localStorage.setItem(arg5, JSON.stringify(arg6));
    }
  } catch {}
}
const TTPlan = (() => {
  let v5 = null;
  const fn = arg7 => toAsciiDigits(String(arg7 || "")).replace(/\s+/g, "").replace(/[\\\-–_.|]/g, "/");
  function fn2(arg8, arg9) {
    const v6 = fn(arg8);
    const v7 = fn(arg9);
    if (!v6 || !v7) {
      return false;
    }
    return v6 === v7 || v6.endsWith("/" + v7) || v7.endsWith("/" + v6);
  }
  function fn3() {
    const v8 = ttLoad(TT_KEY);
    v5 = v8 && Array.isArray(v8.days) ? v8 : null;
    return v5;
  }
  const fn4 = () => !!v5 && !!v5.days.some(arg10 => (arg10 || []).some(arg11 => String(arg11 || "").trim()));
  function fn5(arg12) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(arg12 || "")) {
      return -1;
    }
    const [v9, v10, v11] = arg12.split("-").map(Number);
    return new Date(v9, v10 - 1, v11).getDay();
  }
  function fn6(arg13, arg14) {
    const [v12, v13, v14] = arg13.split("-").map(Number);
    const date2 = new Date(v12, v13 - 1, v14 + arg14);
    return date2.getFullYear() + "-" + String(date2.getMonth() + 1).padStart(2, "0") + "-" + String(date2.getDate()).padStart(2, "0");
  }
  function fn7(arg15, arg16) {
    const v15 = fn5(arg16);
    if (!fn4() || v15 < 0 || v15 > 4) {
      return [];
    }
    return (v5.days[v15] || []).map((arg17, arg18) => fn2(arg17, arg15) ? arg18 : -1).filter(arg19 => arg19 >= 0);
  }
  function fn8(arg20, arg21) {
    for (let num = 0; num < 21; num++) {
      const v16 = fn6(arg21, num);
      if (fn7(arg20, v16).length) {
        return v16;
      }
    }
    return null;
  }
  function fn9(arg22, arg23, arg24 = {}) {
    const obj = {};
    if (!fn4() || !arg22) {
      return obj;
    }
    (arg23.length ? arg23 : sectionsList()).forEach(arg25 => {
      const v17 = fn7(arg25, arg22);
      if (v17.length === 1) {
        obj[arg25] = PERIOD_WORDS[v17[0]];
      } else if (v17.length > 1 && v17.includes(+arg24[arg25])) {
        obj[arg25] = PERIOD_WORDS[+arg24[arg25]];
      }
    });
    return obj;
  }
  function fn10(arg26, arg27, arg28) {
    let el = arg26.querySelector(".tt-periods");
    if (!el) {
      el = pel("div", {
        class: "tt-periods"
      });
      arg26.append(el);
    }
    el.replaceChildren();
    if (!fn4() || !arg28) {
      return;
    }
    const v18 = arg27.length ? arg27 : sectionsList().slice(0, 1);
    if (!v18.length) {
      return;
    }
    const v19 = JSON.parse(arg26.dataset.pick || "{}");
    const v20 = sectionsList().length < 2;
    v18.forEach(arg29 => {
      const v21 = fn7(arg29, arg28);
      const v22 = v20 ? "" : "الشعبة " + arg29 + ": ";
      if (!v21.length) {
        el.append(pel("span", {
          class: "tt-warn",
          text: "⚠ " + (v20 ? "لا حصة لك" : "لا حصة للشعبة " + arg29) + " يوم " + dayName(arg28) + " في جدول حصصك"
        }));
        return;
      }
      if (v21.length === 1) {
        el.append(pel("span", {
          class: "tt-p",
          text: v22 + "الحصة " + PERIOD_WORDS[v21[0]]
        }));
        return;
      }
      const v23 = pel("select", {
        class: "tt-pick" + (v21.includes(+v19[arg29]) ? "" : " need")
      }, pel("option", {
        value: "",
        text: "اختر الحصة"
      }), ...v21.map(arg30 => pel("option", {
        value: String(arg30),
        text: PERIOD_WORDS[arg30]
      })));
      v23.value = v21.includes(+v19[arg29]) ? String(v19[arg29]) : "";
      v23.onchange = () => {
        const v24 = JSON.parse(arg26.dataset.pick || "{}");
        if (v23.value === "") {
          delete v24[arg29];
        } else {
          v24[arg29] = +v23.value;
        }
        arg26.dataset.pick = JSON.stringify(v24);
        v23.classList.toggle("need", v23.value === "");
        fire();
      };
      el.append(pel("label", {
        class: "tt-p"
      }, v22 + "للشعبة حصتان ذلك اليوم: ", v23));
    });
  }
  function fn11(arg31) {
    const v25 = sectionsList();
    if (!fn4() || v25.length < 2 || fn5(arg31) < 0) {
      return false;
    }
    const obj2 = {};
    v25.forEach(arg32 => {
      const v28 = fn8(arg32, arg31) || arg31;
      (obj2[v28] = obj2[v28] || []).push(arg32);
    });
    const v26 = Object.keys(obj2).filter(arg33 => arg33 !== arg31).sort();
    if (!v26.length) {
      return false;
    }
    const v27 = datesRaw();
    const list2 = [{
      date: arg31,
      sections: [],
      pick: v27[0] && v27[0].pick || {}
    }, ...v26.map(arg34 => ({
      date: arg34,
      sections: obj2[arg34]
    }))];
    resetDates(list2);
    $("dates-note").textContent = "أُكملت تواريخ باقي الشعب من جدول حصصك، ويمكنك تعديل أي تاريخ.";
    fire();
    return true;
  }
  function fn12() {
    fn3();
    const v29 = v5 ? v5.days : TT_DAYS.map(() => Array(TT_PERIODS).fill(""));
    const v30 = sectionsList();
    const v31 = pel("datalist", {
      id: "ttSecs"
    }, ...[...new Set([...v30, ...v29.flat().filter(Boolean)])].map(arg35 => pel("option", {
      value: arg35
    })));
    const v32 = pel("tr", {}, pel("th", {
      text: "اليوم"
    }), ...PERIOD_WORDS.map(arg36 => pel("th", {
      text: arg36
    })));
    const v33 = TT_DAYS.map((arg37, arg38) => pel("tr", {}, pel("th", {
      text: arg37
    }), ...Array.from({
      length: TT_PERIODS
    }, (arg39, arg40) => pel("td", {}, pel("input", {
      type: "text",
      list: "ttSecs",
      "data-d": arg38,
      "data-p": arg40,
      value: (v29[arg38] || [])[arg40] || "",
      placeholder: "—"
    })))));
    const v34 = pel("table", {
      class: "tt-grid"
    }, pel("thead", {}, v32), pel("tbody", {}, ...v33));
    const v35 = pel("dialog", {
      class: "tt-dialog"
    }, pel("div", {
      class: "dialog-head"
    }, pel("h3", {
      text: "جدول حصصي"
    }), pel("button", {
      type: "button",
      class: "mini",
      text: "إغلاق",
      onclick: () => v35.close()
    })), pel("p", {
      class: "note",
      text: "اكتب في كل حصة الشعبة التي تدرّسها كما تكتبها في حقل «الشعبة أو الشعب» (مثل: 3 أو 10/3)، واترك الحصة فارغة إن لم تكن لك. يُحفظ الجدول مرة واحدة، وتعدّله متى تغيّر."
    }), v31, pel("div", {
      class: "tt-wrap"
    }, v34), pel("div", {
      class: "dialog-actions"
    }, pel("button", {
      type: "button",
      class: "primary",
      text: "حفظ الجدول",
      onclick: () => {
        const v36 = TT_DAYS.map(() => Array(TT_PERIODS).fill(""));
        v35.querySelectorAll("input[data-d]").forEach(arg41 => {
          v36[+arg41.dataset.d][+arg41.dataset.p] = arg41.value.trim();
        });
        v5 = v36.some(arg42 => arg42.some(Boolean)) ? {
          days: v36
        } : null;
        ttSave(TT_KEY, v5);
        v35.close();
        renderDates();
        fire();
        toastMsg(v5 ? "حُفظ جدول حصصك. اختر التاريخ فتُكتب الحصة في جدول التأمل الذاتي." : "الجدول فارغ، فلم يُحفظ شيء.");
      }
    }), pel("button", {
      type: "button",
      class: "danger",
      text: "مسح الجدول",
      onclick: () => {
        if (!confirm("مسح جدول الحصص كله؟")) {
          return;
        }
        v5 = null;
        ttSave(TT_KEY, null);
        v35.close();
        renderDates();
        fire();
        toastMsg("مُسح جدول الحصص.");
      }
    })));
    v35.addEventListener("close", () => v35.remove());
    document.body.append(v35);
    v35.showModal();
  }
  return {
    load: fn3,
    has: fn4,
    periods: fn9,
    periodUi: fn10,
    autoDates: fn11,
    openDialog: fn12,
    PERIOD_WORDS: PERIOD_WORDS
  };
})();
window.TTPlan = TTPlan;
function toastMsg(arg43) {
  if (typeof showStatus === "function") {
    showStatus(arg43);
    return;
  }
  document.querySelectorAll(".tt-toast").forEach(arg44 => arg44.remove());
  const v37 = pel("div", {
    class: "tt-toast",
    text: arg43
  });
  document.body.append(v37);
  setTimeout(() => v37.remove(), 4200);
}
const MyStrat = (() => {
  let list3 = [];
  const set = new Set();
  function fn13() {
    const v38 = ttLoad(MYS_KEY);
    list3 = Array.isArray(v38) ? v38.filter(arg45 => arg45 && arg45.name) : [];
    fn15();
  }
  const fn14 = () => ttSave(MYS_KEY, list3.length ? list3 : null);
  function fn15() {
    set.forEach(arg46 => {
      if (BANK[arg46] && BANK[arg46].mine) {
        delete BANK[arg46];
      }
    });
    set.clear();
    list3.forEach(arg47 => {
      if (BANK[arg47.name] && !BANK[arg47.name].mine) {
        return;
      }
      BANK[arg47.name] = {
        cells: [],
        procedures: arg47.procedures || [],
        procedures_f: arg47.procedures_f || [],
        competencies: arg47.competencies || [],
        assessments: arg47.assessments || [],
        mine: true
      };
      set.add(arg47.name);
    });
    fn16();
  }
  function fn16() {
    document.querySelectorAll("select[data-k=\"strategy\"]").forEach(arg48 => {
      const v39 = arg48.value;
      const v40 = [...arg48.options].find(arg49 => arg49.value === OTHER_STRATEGY);
      arg48.replaceChildren(new Option("اختر الاستراتيجية", ""));
      strategyNames().forEach(arg50 => arg48.add(new Option(set.has(arg50) ? arg50 + " ★" : arg50, arg50)));
      arg48.add(v40 || new Option("أخرى… (اكتبها)", OTHER_STRATEGY));
      if (v39 && ![...arg48.options].some(arg51 => arg51.value === v39)) {
        arg48.add(new Option(v39, v39));
      }
      arg48.value = v39;
    });
  }
  const list4 = [["الطلاب", "الطالبات"], ["الطالب", "الطالبة"], ["زملائه", "زميلاتها"], ["زميله", "زميلتها"], ["زملاءه", "زميلاتها"], ["مجموعته", "مجموعتها"], ["منفردًا", "منفردة"], ["نفسه", "نفسها"], ["إجابته", "إجابتها"], ["إجاباته", "إجاباتها"], ["رأيه", "رأيها"], ["عمله", "عملها"], ["ورقته", "ورقتها"], ["دفتره", "دفترها"], ["كتابه", "كتابها"], ["أمامه", "أمامها"], ["فهمه", "فهمها"], ["تعلمه", "تعلمها"], ["معلمه", "معلمتها"], ["المعلم", "المعلمة"], ["يده", "يدها"], ["حياته", "حياتها"], ["توصّل", "توصّلت"], ["توصل", "توصلت"], ["قرأ", "قرأت"], ["تعلّم", "تعلّمت"], ["إليه", "إليها"], ["عليه", "عليها"], ["لديه", "لديها"]];
  const fn17 = arg52 => arg52.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function fn18(arg53, arg54) {
    return String(arg53 || "").split("\n").map(arg55 => {
      let v41 = " " + arg55 + " ";
      v41 = arg54 ? v41.replace(/(^|\s)ي(\S+)(\s+الطالب)(?=\s|[،.]|$)/g, "$1ت$2$3") : v41.replace(/(^|\s)ت(\S+)(\s+الطالبة)(?=\s|[،.]|$)/g, "$1ي$2$3");
      list4.forEach(([arg56, arg57]) => {
        const [v42, v43] = arg54 ? [arg56, arg57] : [arg57, arg56];
        v41 = v41.replace(new RegExp("(^|[\\s«(،])" + fn17(v42) + "(?=[\\s،.؟!:»)]|$)", "g"), "$1" + v43);
      });
      return v41.trim();
    }).join("\n");
  }
  const fn19 = arg58 => String(arg58 || "").split("\n").map(arg59 => arg59.trim()).filter(Boolean);
  function fn20() {
    const v44 = pel("dialog", {
      class: "ms-dialog"
    });
    const v45 = pel("div", {
      class: "ms-body"
    });
    const v46 = pel("input", {
      type: "file",
      accept: ".json,application/json",
      hidden: ""
    });
    v46.onchange = async () => {
      const v47 = v46.files[0];
      v46.value = "";
      if (v47) {
        fn22(v47, fn23);
      }
    };
    v44.append(pel("div", {
      class: "dialog-head"
    }, pel("h3", {
      text: "استراتيجياتي"
    }), pel("button", {
      type: "button",
      class: "mini",
      text: "إغلاق",
      onclick: () => v44.close()
    })), pel("p", {
      class: "note",
      text: "استراتيجيات تضيفها بنفسك: تظهر في قائمة استراتيجية الهدف بعلامة ★، وتُكتب في خانة «أخرى» في ملف Word، وإجراءاتها تملأ الهدف تلقائيًا."
    }), v45, v46);
    v44.addEventListener("close", () => v44.remove());
    document.body.append(v44);
    function fn23() {
      v45.replaceChildren(list3.length ? pel("div", {
        class: "ms-list"
      }, ...list3.map((arg60, arg61) => pel("div", {
        class: "ms-item"
      }, pel("div", {
        class: "grow"
      }, pel("b", {
        text: arg60.name + " ★"
      }), pel("br"), pel("small", {
        text: (arg60.procedures || []).length + " إجراءات"
      })), pel("button", {
        type: "button",
        class: "mini",
        text: "تعديل",
        onclick: () => fn24(arg61)
      }), pel("button", {
        type: "button",
        class: "mini",
        text: "تصدير",
        onclick: () => fn21([arg60])
      }), pel("button", {
        type: "button",
        class: "mini danger",
        text: "حذف",
        onclick: () => {
          if (!confirm("حذف استراتيجية «" + arg60.name + "»؟")) {
            return;
          }
          list3.splice(arg61, 1);
          fn14();
          fn15();
          fn23();
        }
      })))) : pel("p", {
        class: "note",
        text: "لم تضف استراتيجية بعد."
      }), pel("div", {
        class: "dialog-actions"
      }, pel("button", {
        type: "button",
        class: "primary",
        text: "+ استراتيجية جديدة",
        onclick: () => fn24(-1)
      }), list3.length ? pel("button", {
        type: "button",
        text: "تصدير الكل (لمشاركتها)",
        onclick: () => fn21(list3)
      }) : null, pel("button", {
        type: "button",
        text: "استيراد من ملف",
        onclick: () => v46.click()
      })));
    }
    function fn24(arg62) {
      const v48 = arg62 >= 0 ? list3[arg62] : {
        name: "",
        procedures: [],
        procedures_f: [],
        competencies: [],
        assessments: []
      };
      const v49 = pel("input", {
        value: v48.name,
        placeholder: "مثل: البطاقات المبعثرة"
      });
      const v50 = pel("textarea", {
        rows: "6",
        placeholder: "خطوة في كل سطر، مثل:\nيقرأ الطالب البطاقات ويتأمل العلاقة بينها."
      });
      const v51 = pel("textarea", {
        rows: "6",
        placeholder: "خطوة في كل سطر، مثل:\nتقرأ الطالبة البطاقات وتتأمل العلاقة بينها."
      });
      v50.value = (v48.procedures || []).join("\n");
      v51.value = (v48.procedures_f || []).join("\n");
      const v52 = pel("div", {
        class: "ms-comps"
      }, ...COMPETENCIES.map(arg63 => pel("label", {}, pel("input", {
        type: "checkbox",
        value: arg63,
        checked: (v48.competencies || []).includes(arg63)
      }), " " + arg63)));
      const v53 = pel("textarea", {
        rows: "3",
        placeholder: "أداة في كل سطر، مثل: بطاقة خروج"
      });
      v53.value = (v48.assessments || []).join("\n");
      v45.replaceChildren(pel("label", {
        class: "block"
      }, "اسم الاستراتيجية", v49), pel("div", {
        class: "ms-two"
      }, pel("label", {
        class: "block"
      }, "الإجراءات — مدارس البنين", v50, pel("button", {
        type: "button",
        class: "mini",
        text: "اقترح صيغة البنات منها ←",
        onclick: () => {
          if (!v50.value.trim()) {
            return;
          }
          v51.value = fn18(v50.value, true);
          v51.focus();
          toastMsg("راجع صيغة البنات وصحح ما يلزم قبل الحفظ.");
        }
      })), pel("label", {
        class: "block"
      }, "الإجراءات — مدارس البنات", v51, pel("button", {
        type: "button",
        class: "mini",
        text: "→ اقترح صيغة البنين منها",
        onclick: () => {
          if (!v51.value.trim()) {
            return;
          }
          v50.value = fn18(v51.value, false);
          v50.focus();
          toastMsg("راجع صيغة البنين وصحح ما يلزم قبل الحفظ.");
        }
      }))), pel("div", {
        class: "block"
      }, pel("b", {
        text: "الكفايات"
      }), v52), pel("label", {
        class: "block"
      }, "أدوات التقويم المقترحة", v53), pel("div", {
        class: "dialog-actions"
      }, pel("button", {
        type: "button",
        class: "primary",
        text: "حفظ",
        onclick: () => {
          const v54 = v49.value.trim().replace(/\s+/g, " ").replace(/^استراتيجية\s+/, "");
          if (!v54) {
            alert("اكتب اسم الاستراتيجية.");
            v49.focus();
            return;
          }
          if (BANK[v54] && !BANK[v54].mine) {
            alert("«" + v54 + "» موجودة في بنك الاستراتيجيات، فاخترها من القائمة مباشرة.");
            return;
          }
          if (list3.some((arg64, arg65) => arg65 !== arg62 && arg64.name === v54)) {
            alert("عندك استراتيجية بهذا الاسم.");
            return;
          }
          const obj3 = {
            name: v54,
            procedures: fn19(v50.value),
            procedures_f: fn19(v51.value),
            competencies: [...v52.querySelectorAll("input:checked")].map(arg66 => arg66.value),
            assessments: fn19(v53.value)
          };
          if (!obj3.procedures.length && !obj3.procedures_f.length) {
            alert("اكتب إجراءات الاستراتيجية (خطوة في كل سطر).");
            return;
          }
          if (!obj3.procedures.length) {
            obj3.procedures = fn19(fn18(v51.value, false));
          }
          if (!obj3.procedures_f.length) {
            obj3.procedures_f = fn19(fn18(v50.value, true));
          }
          if (arg62 >= 0) {
            list3[arg62] = obj3;
          } else {
            list3.push(obj3);
          }
          fn14();
          fn15();
          fn23();
          toastMsg("حُفظت «" + v54 + "»، وتجدها في قائمة استراتيجية الهدف.");
        }
      }), pel("button", {
        type: "button",
        text: "رجوع",
        onclick: fn23
      })));
      v49.focus();
    }
    fn23();
    v44.showModal();
  }
  function fn21(arg67) {
    const obj4 = {
      type: "musaed-strategies",
      version: 1,
      items: arg67.map(arg68 => ({
        ...arg68
      }))
    };
    const v55 = arg67.length === 1 ? "استراتيجية - " + arg67[0].name : "استراتيجياتي - مساعد التحضير";
    downloadBlob(new Blob([JSON.stringify(obj4, null, 2)], {
      type: "application/json"
    }), safeFileName(v55) + ".json");
  }
  async function fn22(arg69, arg70) {
    try {
      const v56 = JSON.parse(await arg69.text());
      const v57 = (v56 && v56.type === "musaed-strategies" && Array.isArray(v56.items) ? v56.items : []).filter(arg71 => arg71 && arg71.name && (Array.isArray(arg71.procedures) || Array.isArray(arg71.procedures_f)));
      if (!v57.length) {
        alert("هذا الملف ليس ملف استراتيجيات من مساعد التحضير.");
        return;
      }
      let num2 = 0;
      let list5 = [];
      for (const v58 of v57) {
        const v59 = String(v58.name).trim();
        if (BANK[v59] && !BANK[v59].mine) {
          list5.push(v59);
          continue;
        }
        const v60 = list3.findIndex(arg72 => arg72.name === v59);
        const obj5 = {
          name: v59,
          procedures: (v58.procedures || []).map(String),
          procedures_f: (v58.procedures_f || []).map(String),
          competencies: (v58.competencies || []).map(String),
          assessments: (v58.assessments || []).map(String)
        };
        if (v60 >= 0) {
          if (!confirm("عندك «" + v59 + "» من قبل. استبدالها بما في الملف؟")) {
            continue;
          }
          list3[v60] = obj5;
        } else {
          list3.push(obj5);
        }
        num2++;
      }
      fn14();
      fn15();
      arg70();
      toastMsg("استُوردت " + num2 + " " + (num2 === 1 ? "استراتيجية" : "استراتيجيات") + (list5.length ? " (وتُركت الموجودة في البنك: " + list5.join("، ") + ")" : "") + ".");
    } catch (v61) {
      alert("تعذرت قراءة الملف.");
    }
  }
  return {
    load: fn13,
    merge: fn15,
    openDialog: fn20,
    convert: fn18,
    has: arg73 => set.has(arg73)
  };
})();
window.MyStrat = MyStrat;
function safeFileName(arg74) {
  return String(arg74).replace(/[\\/:*?"<>|]+/g, "-").trim().slice(0, 100);
}
(function addMenuButtons() {
  const nextBtnEl = document.getElementById("nextBtn");
  if (!nextBtnEl) {
    return;
  }
  const fn25 = (arg75, arg76, arg77) => {
    const buttonEl = document.createElement("button");
    buttonEl.type = "button";
    buttonEl.id = arg75;
    buttonEl.textContent = arg76;
    buttonEl.onclick = () => {
      fn26();
      arg77();
    };
    return buttonEl;
  };
  const v62 = fn25("ttBtn", "جدول حصصي", () => TTPlan.openDialog());
  const v63 = fn25("myStratBtn", "استراتيجياتي", () => MyStrat.openDialog());
  nextBtnEl.after(v62, v63);
  function fn26() {
    document.querySelectorAll("details.menu[open]").forEach(arg78 => arg78.removeAttribute("open"));
  }
})();