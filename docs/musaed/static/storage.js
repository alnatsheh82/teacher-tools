/* مساعد التحضير الإلكتروني — جميع الحقوق محفوظة © 2026 أ. محمد سعيد النتشة (m.alnatsheh0701@education.qa). يُمنع النسخ أو التعديل أو إعادة النشر دون إذن. */
(function () {
  'use strict';

    const str6 = "أدوات المعلمين";
  const str7 = "البيانات";
  const str8 = "البرنامج";
  const str9 = "البرنامج - الإصدار السابق";
  const str10 = "ملفات مشتركة";
  const v15 = "../shared/";
  const num4 = 10;
  const num5 = 600000;
  const v16 = window.AwraqLocal = {
    on: false,
    folder: false,
    cache: {},
    version: ""
  };
  const v17 = window.TTLocal = {
    L: v16
  };
  let v18 = null;
  let v19 = null;
  let v20 = null;
  const obj = {};
  const fn2 = arg8 => new Promise(arg9 => setTimeout(arg9, arg8));
  const fn3 = (arg10, arg11) => Promise.race([arg10, fn2(arg11).then(() => {
    throw Error("timeout");
  })]);
  function fn4(arg12, arg13, ...arg14) {
    const v28 = document.createElement(arg12);
    for (const [v29, v30] of Object.entries(arg13 || {})) {
      if (v30 == null || v30 === false) {
        continue;
      }
      if (v29 === "text") {
        v28.textContent = v30;
      } else if (v29 === "class") {
        v28.className = v30;
      } else if (v29.startsWith("on")) {
        v28.addEventListener(v29.slice(2), v30);
      } else {
        v28.setAttribute(v29, v30 === true ? "" : v30);
      }
    }
    for (const v31 of arg14.flat()) {
      if (v31 != null && v31 !== false) {
        v28.append(v31);
      }
    }
    return v28;
  }
  let v21 = null;
  function fn5() {
    if (!v21) {
      v21 = new Promise((arg15, arg16) => {
        const v33 = indexedDB.open("teacher-tools", 1);
        v33.onupgradeneeded = () => v33.result.createObjectStore("kv");
        v33.onsuccess = () => arg15(v33.result);
        v33.onerror = () => arg16(v33.error);
      });
    }
    return v21;
  }
  async function fn6(arg17, arg18) {
    const result2 = await fn5();
    return new Promise((arg19, arg20) => {
      const v35 = result2.transaction("kv", arg17);
      const v36 = arg18(v35.objectStore("kv"));
      v35.oncomplete = () => arg19(v36 && v36.result);
      v35.onerror = v35.onabort = () => arg20(v35.error);
    });
  }
  const TT_HANDLE_STORE2 = window.TT_HANDLE_STORE;
  const fn7 = arg21 => TT_HANDLE_STORE2 && !arg21.startsWith("data:") ? TT_HANDLE_STORE2.load(arg21) : fn6("readonly", arg22 => arg22.get(arg21));
  const fn8 = (arg23, arg24) => TT_HANDLE_STORE2 && !arg23.startsWith("data:") ? TT_HANDLE_STORE2.save(arg23, arg24) : fn6("readwrite", arg25 => arg25.put(arg24, arg23));
  const fn9 = arg26 => fn6("readwrite", arg27 => arg27.delete(arg26));
  const fn10 = arg28 => "data:" + v18.id + ":" + arg28;
  async function fn11(arg29, arg30) {
    const obj5 = {
      mode: "readwrite"
    };
    try {
      if ((await arg29.queryPermission(obj5)) === "granted") {
        return true;
      }
      if (arg30 && (await arg29.requestPermission(obj5)) === "granted") {
        return true;
      }
    } catch (v38) {}
    return false;
  }
  async function fn12(arg31, arg32, arg33) {
    let v39 = arg31;
    for (const v40 of arg32) {
      v39 = await v39.getDirectoryHandle(v40, {
        create: !!arg33
      });
    }
    return v39;
  }
  const fn13 = arg34 => arg34.length && arg34[0] === v18.title ? arg34.slice(1) : arg34;
  const fn14 = (arg35, arg36 = true) => fn12(v19, fn13(arg35), arg36);
  async function fn15(arg37, arg38) {
    try {
      return await (await arg37.getFileHandle(arg38)).getFile();
    } catch (v42) {
      return null;
    }
  }
  async function fn16(arg39, arg40) {
    try {
      return await fn15(await fn14(arg39, false), arg40);
    } catch (v43) {
      return null;
    }
  }
  async function fn17(arg41, arg42) {
    try {
      await arg41.getFileHandle(arg42);
      return true;
    } catch (v45) {
      return false;
    }
  }
  async function fn18(arg43, arg44) {
    try {
      await arg43.getDirectoryHandle(arg44);
      return true;
    } catch (v47) {
      return false;
    }
  }
  async function fn19(arg45, arg46, arg47) {
    const result3 = await arg45.getFileHandle(arg46, {
      create: true
    });
    const result4 = await result3.createWritable();
    try {
      await result4.write(arg47);
      await result4.close();
    } catch (v49) {
      try {
        await result4.abort();
      } catch (v50) {}
      throw v49;
    }
  }
  function fn20(arg48, arg49, arg50) {
    let v52 = String(arg48 || "").replace(/[\u0000-\u001f\\/:*?"<>|]/g, "").replace(/\s+/g, " ").trim().replace(/\.+$/, "");
    if (arg49 && v52.toLowerCase().endsWith(arg49)) {
      v52 = v52.slice(0, -arg49.length).trim();
    }
    if (v52.length > 150) {
      v52 = v52.slice(0, 150).trim();
    }
    return v52 || arg50 || "ملف";
  }
  const fn21 = arg51 => [v19 ? v19.name : v18.title, ...fn13(arg51)].join("\\");
  function fn22() {
    return "";
  }

  const fn23 = arg52 => {
    const v57 = fn22();
    if (v57) {
      return [v57, ...fn13(arg52)].join("\\");
    } else {
      return fn21(arg52);
    }
  };
  async function fn24(arg53) {
    if (arg53.name === v18.title) {
      return arg53;
    }
    if (arg53.name === str8 || arg53.name === str9 || arg53.name === str7 || arg53.name === str10) {
      return null;
    }
    return arg53.getDirectoryHandle(v18.title, {
      create: true
    });
  }
  // ملفات البيانات الموجودة في مجلد الحفظ المختار (من النسخة المثبّتة سابقًا مثلًا)
  async function folderDataFiles() {
    const found = [];
    for (const entry of Object.values(v18.store)) {
      const file = await fn16([v18.title, str7], entry.file);
      if (file && file.size > 2) {
        found.push({ file: entry.file, data: file });
      }
    }
    return found;
  }
  // نسخة احتياطية من البيانات القديمة قبل أن تحل محلها بيانات المتصفح
  async function backupOldData(found) {
    const dataDir = await fn14([v18.title, str7]);
    const backups = await dataDir.getDirectoryHandle(v18.backupDir || "نسخ احتياطية", { create: true });
    const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-");
    const dir = await backups.getDirectoryHandle("قبل الانتقال إلى الموقع " + stamp, { create: true });
    for (const item of found) {
      await fn19(dir, item.file, item.data);
    }
  }
  let migrating = false;
  async function fn25() {
    let v60;
    try {
      v60 = await window.showDirectoryPicker({
        id: "teacher-tools",
        mode: "readwrite",
        startIn: "documents"
      });
    } catch (v62) {
      return false;
    }
    let result5 = await fn24(v60).catch(() => null);
    if (!result5) {
      alert("اخترت مجلدًا داخل الأداة. اختر المجلد الذي فوقه: «" + v18.title + "».");
      return fn25();
    }
    if (!(await fn11(result5, true))) {
      return false;
    }
    const v61 = v19;
    v19 = result5;
    v20 = null;
    v16.folder = true;
    await fn8("home:" + v18.id, result5).catch(() => null);
    fn40();
    let result6 = await fn29();
    // نسخة الموقع: إن وُجدت في المجلد بيانات من النسخة المثبّتة سابقًا، يُسأل المعلم قبل أي كتابة فوقها.
    const oldData = result6 ? [] : await folderDataFiles();
    if (oldData.length) {
      if (confirm("وجدتُ في هذا المجلد بياناتك المحفوظة سابقًا (" + oldData.map(arg => arg.file.replace(/\.json$/, "")).join("، ") + ").\n\nاضغط «موافق» لفتحها في الأداة، أو «إلغاء» لتبدأ ببياناتك الحالية في المتصفح (وتُحفظ نسخة من القديمة في «نسخ احتياطية»).")) {
        migrating = true;
        for (const key of Object.keys(obj3)) {
          clearTimeout(obj2[key]);
          delete obj3[key];
        }
        v19 = null;
        for (const [key, entry] of Object.entries(v18.store)) {
          await fn9(fn10(key)).catch(() => null);
          try {
            localStorage.removeItem(entry.key);
          } catch (err) {}
        }
        alert("ستُفتح بياناتك المحفوظة الآن.");
        location.reload();
        return true;
      }
      await backupOldData(oldData).catch(err => console.warn(err));
    }
    if (result6) {
      alert("وجدتُ في المجلد بياناتك المحفوظة سابقًا، وستُفتح الآن.");
      await fn36(true);
      location.reload();
      return true;
    }
    fn35();
    fn39(v61 ? "تم تغيير مكان الحفظ إلى: " + fn23([v18.title]) : "تم! ستُحفظ ملفاتك في: " + fn23([v18.title]));
    return true;
  }
  async function fn26() {
    if (!v20) {
      return fn25();
    }
    if (!(await fn11(v20, true))) {
      return false;
    }
    v19 = v20;
    v20 = null;
    v16.folder = true;
    fn40();
    if (await fn29()) {
      await fn36(true);
      location.reload();
      return true;
    }
    fn35();
    return true;
  }
  async function fn27() {
    if (v19) {
      return true;
    }
    if (v20 && (await fn11(v20, true))) {
      v19 = v20;
      v20 = null;
      v16.folder = true;
      fn40();
      fn35();
      return true;
    }
    fn41();
    return false;
  }
  const fn28 = arg54 => /^\s*(\{|\[|null)/.test(arg54 || "");
  async function fn29() {
    for (const v66 of Object.keys(v18.store)) {
      const v67 = v18.store[v66];
      const result7 = await fn16([v18.title, str7], v67.file);
      if (!result7) {
        continue;
      }
      const result8 = await fn7(fn10(v66)).catch(() => null);
      if (!result8 || result7.lastModified > result8.t + 1500) {
        return true;
      }
    }
    return false;
  }
  async function fn30() {
    const result9 = await fn7("home:" + v18.id).catch(() => null);
    if (result9) {
      if (await fn11(result9, false)) {
        v19 = result9;
        v16.folder = true;
      } else {
        v20 = result9;
      }
    }
    for (const [v69, v70] of Object.entries(v18.store)) {
      obj[v70.key] = v69;
      const result10 = await fn7(fn10(v69)).catch(() => null);
      let v71 = result10 ? result10.v : null;
      let v72 = result10 ? result10.t : 0;
      let flag2 = false;
      if (v19) {
        const result11 = await fn16([v18.title, str7], v70.file);
        if (result11 && result11.lastModified > v72 + 1500) {
          const result12 = await result11.text().catch(() => "");
          if (fn28(result12)) {
            v71 = result12;
            v72 = result11.lastModified;
            flag2 = true;
          }
        } else if (result10 && (!result11 || result11.lastModified < v72 - 1500)) {
          set.add(v69);
        }
      }
      let v73 = null;
      try {
        v73 = localStorage.getItem(v70.key);
      } catch (v75) {}
      if (v71 == null && v73 != null && (v70.raw || fn28(v73))) {
        v71 = v70.raw ? JSON.stringify(v73) : v73;
        v72 = Date.now();
        flag2 = true;
        set.add(v69);
      }
      let v74 = null;
      try {
        v74 = v71 == null ? null : JSON.parse(v71);
      } catch (v76) {
        v74 = null;
      }
      v16.cache[v70.key] = v74;
      if (flag2) {
        await fn8(fn10(v69), {
          v: v71,
          t: v72
        }).catch(() => null);
      }
      if (v73 != null && v71 != null) {
        try {
          localStorage.removeItem(v70.key);
        } catch (v77) {}
      }
    }
  }
  const set = new Set();
  const obj2 = {};
  const obj3 = {};
  const obj4 = {};
  let num6 = 0;
  let flag = false;
  function fn31(arg55, arg56, arg57) {
    const v79 = obj[arg55];
    if (!v16.on || !v79 || migrating) {
      return;
    }
    let v80;
    try {
      v80 = arg57 ? String(arg56) : JSON.stringify(arg56);
    } catch (v81) {
      return;
    }
    try {
      v16.cache[arg55] = arg57 ? JSON.parse(v80) : arg56;
    } catch (v82) {
      v16.cache[arg55] = arg56;
    }
    obj3[v79] = v80;
    clearTimeout(obj2[v79]);
    obj2[v79] = setTimeout(() => fn32(v79), 400);
  }
  function fn32(arg58) {
    clearTimeout(obj2[arg58]);
    if (obj3[arg58] == null) {
      return Promise.resolve();
    }
    const v84 = obj3[arg58];
    delete obj3[arg58];
    const v85 = Date.now();
    const v86 = fn8(fn10(arg58), {
      v: v84,
      t: v85
    }).catch(arg59 => console.warn(arg59));
    const v87 = fn33(arg58, v84);
    return Promise.all([v86, v87]);
  }
  function fn33(arg60, arg61) {
    if (!v19) {
      set.add(arg60);
      return Promise.resolve();
    }
    const v89 = v18.store[arg60];
    const fn69 = async () => {
      const result13 = await fn14([v18.title, str7]);
      if (arg60 === "draft" && Date.now() - num6 > num5) {
        num6 = Date.now();
        await fn34(result13).catch(arg62 => console.warn(arg62));
      }
      await fn19(result13, v89.file, new Blob([arg61], {
        type: "application/json"
      }));
      set.delete(arg60);
    };
    obj4[arg60] = (obj4[arg60] || Promise.resolve()).then(fn69).catch(arg63 => {
      console.warn(arg63);
      set.add(arg60);
      if (!flag) {
        flag = true;
        v19 = null;
        v16.folder = false;
        fn7("home:" + v18.id).then(arg64 => {
          v20 = arg64 || null;
          fn40();
        }).catch(() => fn40());
      }
    });
    return obj4[arg60];
  }
  async function fn34(arg65) {
    const result14 = await fn15(arg65, v18.store.draft.file);
    if (!result14 || result14.size < 3) {
      return;
    }
    const result15 = await arg65.getDirectoryHandle(v18.backupDir || "نسخ احتياطية", {
      create: true
    });
    const date2 = new Date();
    const fn70 = arg66 => String(arg66).padStart(2, "0");
    const v93 = date2.getFullYear() + "-" + fn70(date2.getMonth() + 1) + "-" + fn70(date2.getDate()) + "_" + fn70(date2.getHours()) + "-" + fn70(date2.getMinutes()) + "-" + fn70(date2.getSeconds());
    await fn19(result15, "المسودة_" + v93 + ".json", result14);
    const list2 = [];
    for await (const [v94, v95] of result15.entries()) {
      if (v95.kind === "file" && /^المسودة_.*\.json$/.test(v94)) {
        list2.push(v94);
      }
    }
    list2.sort().reverse().slice(num4).forEach(arg67 => result15.removeEntry(arg67).catch(() => null));
  }
  function fn35() {
    for (const v97 of Object.keys(v18.store)) {
      if (obj3[v97] != null) {
        continue;
      }
      const v98 = v16.cache[v18.store[v97].key];
      if (v98 != null || set.has(v97)) {
        fn33(v97, JSON.stringify(v98));
      }
    }
  }
  function fn36(arg68) {
    const v100 = Object.keys(obj3).map(fn32);
    if (arg68) {
      return Promise.all([...v100, ...Object.values(obj4)]);
    } else {
      return undefined;
    }
  }
  window.addEventListener("pagehide", () => fn36());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      fn36();
    }
  });
  async function fn37(arg69, arg70, arg71, arg72, arg73) {
    if (!(await fn27())) {
      throw Error("nofolder");
    }
    const list3 = [v18.title, ...arg69.filter(Boolean).map(arg74 => fn20(arg74, "", "ملفات"))];
    const result16 = await fn14(list3);
    const v103 = fn20(arg70, arg71, v18.fallbackName);
    let v104 = v103 + arg71;
    if (arg73 === "ask" && (await fn17(result16, v104))) {
      return {
        conflict: true,
        path: fn21([...list3, v104])
      };
    }
    if (arg73 === "overwrite" || arg73 === "ask") {
      try {
        await fn19(result16, v104, arg72);
      } catch (v105) {
        console.warn(v105);
        throw Error("locked");
      }
    } else {
      for (let num8 = 2; await fn17(result16, v104); num8++) {
        v104 = v103 + " (" + num8 + ")" + arg71;
      }
      await fn19(result16, v104, arg72);
    }
    return {
      ok: true,
      path: fn21([...list3, v104])
    };
  }
  const fn38 = (arg75, arg76) => arg75 instanceof Blob ? arg75 : new Blob([arg75], {
    type: arg76 || "application/octet-stream"
  });
  const str11 = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const str12 = "\n.tt-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px auto 0;width:min(1100px,calc(100% - 24px));\n  background:#fff8e6;border:1px solid #ecd28c;border-inline-start:5px solid #c99a1e;border-radius:10px;padding:9px 14px;\n  font-size:14.5px;line-height:1.7;color:#3b3220}\n.tt-bar .grow{flex:1;min-width:240px}\n.tt-bar small{display:block;color:#6b5d3c}\n.tt-bar button,.tt-dlg button{font:inherit;font-size:14px;border-radius:8px;padding:6px 14px;cursor:pointer;border:1px solid #c5ccd6;background:#fff;color:#2c3140}\n.tt-bar button.go,.tt-dlg button.go{background:#78213d;border-color:#78213d;color:#fff}\n.tt-bar.flash{animation:tt-flash .9s 2}\n@keyframes tt-flash{50%{background:#ffe3a1}}\n.tt-dlg{width:min(720px,calc(100% - 24px));border:0;border-radius:14px;padding:0;box-shadow:0 18px 50px rgba(0,0,0,.25);direction:rtl;text-align:right;color:#2c3140}\n.tt-dlg::backdrop{background:rgba(20,20,30,.45)}\n.tt-dlg header{display:flex;align-items:center;gap:8px;background:#78213d;color:#fff;padding:12px 16px;position:static;box-shadow:none}\n.tt-dlg header h2{margin:0;font-size:18px;flex:1;color:#fff}\n.tt-dlg header button{background:transparent;border-color:rgba(255,255,255,.5);color:#fff}\n.tt-dlg .tt-body{padding:12px 16px 14px}\n.tt-dlg .tt-path{display:flex;gap:8px;align-items:center;background:#f6f6f8;border:1px solid #e1e3ea;border-radius:8px;padding:6px 10px;font-size:13.5px;margin-bottom:8px}\n.tt-dlg .tt-path code{flex:1;direction:rtl;unicode-bidi:plaintext;word-break:break-all;font-family:inherit}\n.tt-dlg .tt-crumbs{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-bottom:8px;font-size:14px}\n.tt-dlg .tt-crumbs a{color:#78213d;cursor:pointer;text-decoration:underline}\n.tt-dlg ul{list-style:none;margin:0;padding:0;max-height:52vh;overflow:auto;border:1px solid #e1e3ea;border-radius:8px}\n.tt-dlg li{display:flex;align-items:center;gap:10px;padding:7px 10px;border-bottom:1px solid #eef0f4}\n.tt-dlg li:last-child{border-bottom:0}\n.tt-dlg li.dir{cursor:pointer}\n.tt-dlg li.dir:hover{background:#f9f1f4}\n.tt-dlg li.hi{background:#fff4d6}\n.tt-dlg li .nm{flex:1;word-break:break-word}\n.tt-dlg li small{color:#6b7280;white-space:nowrap}\n.tt-dlg li button{padding:3px 12px;font-size:13px}\n.tt-dlg .tt-note{font-size:13px;color:#5b6170;margin:8px 0 0;line-height:1.7}\n.tt-dlg .tt-foot{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-start;margin-top:10px}\n.tt-toast{position:fixed;inset-inline:0;bottom:18px;margin:0 auto;width:fit-content;max-width:calc(100% - 32px);z-index:2147483001;\n  background:#1f2a2e;color:#fff;border-radius:10px;padding:9px 16px;font-size:14.5px;box-shadow:0 8px 24px rgba(0,0,0,.25);direction:rtl}\n.upd-bar{position:fixed;inset-inline:0;bottom:16px;margin:0 auto;width:min(560px,calc(100% - 32px));z-index:2147483000;\n  direction:rtl;text-align:right;font-size:15px;line-height:1.6;background:#fff;color:#1f2a2e;\n  border:1px solid #cfe3dc;border-inline-start:5px solid #1e7a5f;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:14px 16px}\n.upd-bar h3{margin:0 0 4px;font-size:16px;color:#1e7a5f}\n.upd-bar p{margin:0 0 6px}\n.upd-bar ul{margin:4px 0 8px;padding-inline-start:20px}\n.upd-bar .upd-ver{font-size:13px;color:#5b6b70;margin-bottom:6px}\n.upd-bar .upd-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}\n.upd-bar button,.upd-bar a{font:inherit;font-size:14px;border-radius:8px;padding:6px 14px;cursor:pointer;border:1px solid #c5d0d3;background:#fff;color:#1f2a2e;text-decoration:none}\n.upd-bar .go{background:#1e7a5f;border-color:#1e7a5f;color:#fff}\n.upd-bar progress{width:100%;height:10px}\n.tt-done{position:fixed;inset-inline:0;top:14px;margin:0 auto;width:min(640px,calc(100% - 32px));z-index:2147483002;direction:rtl;text-align:right;\n  background:#fff;border:1px solid #bfe0cb;border-inline-start:6px solid #2e7d4f;border-radius:12px;box-shadow:0 12px 34px rgba(0,0,0,.2);padding:12px 16px;\n  font-size:15px;line-height:1.75;color:#1f2a2e;animation:tt-in .25s ease-out}\n@keyframes tt-in{from{transform:translateY(-16px);opacity:0}to{transform:none;opacity:1}}\n.tt-done h3{margin:0 0 2px;font-size:16.5px;color:#1e6b43}\n.tt-done .tt-where{font-size:14px;color:#3b4252;word-break:break-word}\n.tt-done .tt-where b{color:#78213d}\n.tt-done .tt-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center}\n.tt-done button{font:inherit;font-size:14px;border-radius:8px;padding:5px 14px;cursor:pointer;border:1px solid #c5ccd6;background:#fff;color:#2c3140}\n.tt-done button.go{background:#e8b84a;border-color:#d4a23a;color:#3b2a05;font-weight:bold}\n.tt-done .x{margin-inline-start:auto;border:0;background:transparent;font-size:18px;padding:0 6px;color:#6b7280}\n.tt-done small{color:#6b7280}\n@media print{.tt-bar,.upd-bar,.tt-toast,.tt-done{display:none!important}}";
  function fn39(arg77, arg78) {
    const v107 = fn4("div", {
      class: "tt-toast",
      role: "status",
      text: arg77
    });
    document.body.append(v107);
    setTimeout(() => v107.remove(), arg78 || 5000);
  }
  v17.toast = fn39;
  let v22 = null;
  function fn40() {
    if (!document.body || !v18) {
      return;
    }
    if (v19) {
      if (v22) {
        v22.remove();
      }
      v22 = null;
      return;
    }
    if (!v22) {
      v22 = fn4("div", {
        class: "tt-bar",
        role: "status"
      });
      const el = document.querySelector("body > header");
      if (el) {
        el.after(v22);
      } else {
        document.body.prepend(v22);
      }
    }
    v22.replaceChildren();
    if (v20) {
      v22.append(fn4("span", {
        class: "grow"
      }, "📁 اسمح للأداة بالحفظ في مجلد «" + v20.name + "».", fn4("small", {
        text: "في الرسالة التي تظهر اختر «السماح في كل زيارة» (Allow on every visit) حتى لا تُسأل مرة أخرى."
      })), fn4("button", {
        type: "button",
        class: "go",
        text: "السماح",
        onclick: () => fn26()
      }), fn4("button", {
        type: "button",
        text: "مجلد آخر…",
        onclick: () => fn25()
      }));
    } else {
      v22.append(fn4("span", {
        class: "grow"
      }, "📁 اختر مكان حفظ ملفاتك (مرة واحدة فقط).", fn4("small", {
        text: "المقترح: افتح «المستندات» واختر مجلدًا (مثل «أدوات المعلمين»)، ثم «تحديد مجلد» و«حفظ التغييرات» (Save changes). ستنشئ الأداة فيه مجلد «" + v18.title + "». وإن كانت الأداة مثبّتة عندك من قبل فاختر المجلد الذي فيه مجلدها القديم «" + v18.title + "» لتعود إليك بياناتك. وإلى أن تختار يُحفظ عملك في المتصفح، وتُنزَّل ملفات Word في «التنزيلات»."
      })), fn4("button", {
        type: "button",
        class: "go",
        text: "اختيار المجلد",
        onclick: () => fn25()
      }));
    }
  }
  function fn41() {
    fn40();
    if (!v22) {
      return;
    }
    v22.classList.remove("flash");
    v22.offsetWidth;
    v22.classList.add("flash");
    v22.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    fn39("لم يُحدَّد مجلد الحفظ بعد، فنُزِّل الملف في «التنزيلات». اختر المجلد من الشريط الأصفر.", 7000);
  }

  async function fn44(arg81) {
    // يعرض «مجلدي» داخل الأداة (لا يفتح مستكشف ويندوز من المتصفح)
    return fn48(arg81);
  }

  let v23 = null;
  let num7 = 0;
  function fn45(arg82, arg83, arg84 = {}) {
    if (!arg83) {
      return;
    }
    arg82 = (Array.isArray(arg82) ? arg82 : [arg82]).filter(Boolean).map(arg85 => String(arg85).replace(/\.docx$/i, ""));
    const v120 = String(arg83).split(/[\\/]/).filter(Boolean);
    if (/\.[a-z0-9]{2,5}$/i.test(v120[v120.length - 1])) {
      v120.pop();
    }
    const v121 = v120.map(arg86 => fn4("b", {
      text: arg86
    }));
    const list4 = [];
    v121.forEach((arg87, arg88) => {
      if (arg88) {
        list4.push(" ← ");
      }
      list4.push(arg87);
    });
    if (v23) {
      v23.remove();
    }
    clearTimeout(num7);
    const fn71 = () => {
      if (v23) {
        v23.remove();
      }
      v23 = null;
    };
    const v122 = "";
    v23 = fn4("div", {
      class: "tt-done",
      role: "status"
    }, fn4("h3", {
      text: "✅ تم " + (arg84.verb || "التصدير") + ": " + arg82.map(arg89 => "«" + arg89 + "»").join(" و")
    }), fn4("div", {
      class: "tt-where"
    }, "في المجلد: ", ...list4), v122 ? fn4("small", {
      text: v122
    }) : null, fn4("div", {
      class: "tt-act"
    }, fn4("button", {
      type: "button",
      class: "go",
      text: "📂 فتح المجلد",
      onclick: () => fn44(arg83)
    }), fn4("button", {
      type: "button",
      class: "x",
      title: "إغلاق",
      text: "✕",
      onclick: fn71
    })));
    document.body.append(v23);
    v23.addEventListener("mouseenter", () => clearTimeout(num7));
    v23.addEventListener("mouseleave", () => {
      num7 = setTimeout(fn71, 8000);
    });
    num7 = setTimeout(fn71, 20000);
  }
  let v24 = null;
  const fn46 = arg90 => arg90 < 1024 ? arg90 + " بايت" : arg90 < 1048576 ? Math.round(arg90 / 1024) + " ك.ب" : (arg90 / 1048576).toFixed(1) + " م.ب";
  const fn47 = arg91 => {
    try {
      return new Date(arg91).toLocaleString("ar-EG-u-nu-latn", {
        dateStyle: "short",
        timeStyle: "short"
      });
    } catch (v126) {
      return "";
    }
  };
  async function fn48(arg92) {
    if (!v19) {
      if (v20) {
        if (!(await fn26())) {
          return;
        }
      } else if (!(await fn25())) {
        return;
      }
      if (!v19) {
        return;
      }
    }
    let list5 = [v18.out];
    let str14 = "";
    if (arg92) {
      const v128 = String(arg92).split(/[\\/]/).filter(Boolean);
      const v129 = v128.indexOf(v18.title);
      if (v129 >= 0) {
        const v130 = v128.slice(v129 + 1);
        if (v130.length && /\.[a-z0-9]{2,5}$/i.test(v130[v130.length - 1])) {
          str14 = v130.pop();
        }
        if (v130.length) {
          list5 = v130;
        }
      }
    }
    await fn14([v18.title, v18.out]).catch(() => null);
    if (!v24) {
      v24 = fn4("dialog", {
        class: "tt-dlg",
        "aria-label": "مجلدي"
      });
      document.body.append(v24);
    }
    await fn49(list5, str14);
    if (!v24.open) {
      v24.showModal();
    }
  }
  async function fn49(arg93, arg94) {
    let v132;
    try {
      v132 = await fn14([v18.title, ...arg93], false);
    } catch (v136) {
      arg93 = [v18.out];
      v132 = await fn14([v18.title, v18.out]);
    }
    const list6 = [];
    for await (const [v137, v138] of v132.entries()) {
      if (v137.endsWith(".crswap") || v137.startsWith("~$") || v137 === "desktop.ini") {
        continue;
      }
      if (!arg93.length && (v137 === str8 || v137 === str9 || v137 === str10)) {
        continue;
      }
      if (v138.kind === "directory") {
        list6.push({
          name: v137,
          dir: true,
          hd: v138
        });
      } else {
        const result17 = await v138.getFile().catch(() => null);
        if (result17) {
          list6.push({
            name: v137,
            f: result17
          });
        }
      }
    }
    list6.sort((arg95, arg96) => arg96.dir - arg95.dir || (arg95.dir ? arg95.name.localeCompare(arg96.name, "ar") : arg96.f.lastModified - arg95.f.lastModified));
    const v133 = fn4("div", {
      class: "tt-crumbs"
    });
    const fn72 = arg97 => fn49(arg97, "");
    v133.append(fn4("a", {
      text: "📁 " + v18.title,
      onclick: () => fn72([])
    }));
    arg93.forEach((arg98, arg99) => v133.append(" ← ", fn4("a", {
      text: arg98,
      onclick: () => fn72(arg93.slice(0, arg99 + 1))
    })));
    const v134 = fn23([v18.title, ...arg93]);
    const ulEl = fn4("ul");
    if (!list6.length) {
      ulEl.append(fn4("li", {}, fn4("span", {
        class: "nm",
        text: "المجلد فارغ."
      })));
    }
    for (const v139 of list6) {
      if (v139.dir) {
        ulEl.append(fn4("li", {
          class: "dir",
          onclick: () => fn72([...arg93, v139.name])
        }, "📁", fn4("span", {
          class: "nm",
          text: v139.name
        }), fn4("small", {
          text: "فتح ←"
        })));
      } else {
        const v140 = /\.docx$/i.test(v139.name) ? "📄" : /\.json$/i.test(v139.name) ? "🗂️" : "📎";
        ulEl.append(fn4("li", {
          class: v139.name === arg94 ? "hi" : ""
        }, v140, fn4("span", {
          class: "nm",
          text: v139.name
        }), fn4("small", {
          text: fn47(v139.f.lastModified) + " · " + fn46(v139.f.size)
        }), fn4("button", {
          type: "button",
          text: "فتح",
          onclick: () => fn50(v139.f, v139.name)
        })));
      }
    }
    const v135 = fn4("button", {
      type: "button",
      text: "نسخ المسار",
      onclick: async () => {
        try {
          await navigator.clipboard.writeText(v134);
          v135.textContent = "تم النسخ ✓";
        } catch (v142) {
          v135.textContent = "انسخه يدويًا";
        }
      }
    });
    v24.replaceChildren(fn4("header", {}, fn4("h2", {
      text: "📂 مجلدي — " + v18.title
    }), fn4("button", {
      type: "button",
      text: "إغلاق",
      onclick: () => v24.close()
    })), fn4("div", {
      class: "tt-body"
    }, fn4("div", {
      class: "tt-path"
    }, fn4("code", {
      text: v134
    }), v135), v133, ulEl, fn4("p", {
      class: "tt-note",
      text: "«فتح» ينزّل نسخة من الملف، ثم افتحها من شريط التنزيلات في أعلى المتصفح. ولفتح المجلد نفسه في ويندوز: افتح المجلد الذي اخترته للحفظ ← «" + v18.title + "»، أو انسخ المسار والصقه في شريط عنوان مستكشف الملفات."
    }), fn4("div", {
      class: "tt-foot"
    }, fn4("button", {
      type: "button",
      text: "تحديث القائمة",
      onclick: () => fn49(arg93, arg94)
    }), fn4("button", {
      type: "button",
      text: "تغيير مكان الحفظ…",
      onclick: async () => {
        v24.close();
        await fn25();
      }
    }))));
    const el2 = ulEl.querySelector("li.hi");
    if (el2) {
      setTimeout(() => el2.scrollIntoView({
        block: "center"
      }), 50);
    }
  }
  function fn50(arg100, arg101) {
    const v145 = fn4("a", {
      href: URL.createObjectURL(arg100),
      download: arg101
    });
    document.body.append(v145);
    v145.click();
    v145.remove();
    setTimeout(() => URL.revokeObjectURL(v145.href), 60000);
  }
  // (أُزيل من نسخة الموقع: التحديث الذاتي وإزالة الأداة من الجهاز؛ الموقع يتحدث وحده ولا يُثبَّت شيء)
  function fn65() {
    const fn74 = arg125 => document.getElementById(arg125);
    const fn75 = () => document.querySelectorAll("details.menu").forEach(arg126 => {
      arg126.open = false;
    });
    const quitBtnEl = fn74("quitBtn");
    if (quitBtnEl) {
      quitBtnEl.hidden = true;
    }
    const openFolderBtnEl = fn74("openFolderBtn");
    if (v16.on && openFolderBtnEl) {
      openFolderBtnEl.hidden = false;
      openFolderBtnEl.textContent = "فتح مجلد " + v18.out;
      openFolderBtnEl.onclick = () => {
        fn75();
        fn44();
      };
      openFolderBtnEl.after(fn4("button", {
        type: "button",
        id: "ttPlaceBtn",
        text: "مكان الحفظ…",
        onclick: () => {
          fn75();
          fn25();
        }
      }));
    }
  }
  function fn66(arg127) {
    return new Promise(arg128 => {
      const scriptEl = document.createElement("script");
      scriptEl.src = arg127;
      scriptEl.async = false;
      scriptEl.onload = () => arg128(true);
      scriptEl.onerror = () => {
        scriptEl.remove();
        arg128(false);
      };
      document.body.append(scriptEl);
    });
  }
  async function fn67(arg129, arg130) {
    if (await fn66(v15 + arg129)) {
      return true;
    }
    if (arg130) {
      return fn66(arg130);
    } else {
      return false;
    }
  }
  async function fn68(arg131) {
    if (!arg131.some(arg132 => typeof arg132 === "object")) {
      return new Promise(arg133 => {
        if (!arg131.length) {
          return arg133();
        }
        let v227 = arg131.length;
        for (const v228 of arg131) {
          const scriptEl2 = document.createElement("script");
          scriptEl2.src = v228;
          scriptEl2.async = false;
          scriptEl2.onload = scriptEl2.onerror = () => {
            if (--v227 === 0) {
              arg133();
            }
          };
          document.body.append(scriptEl2);
        }
      });
    }
    for (const v229 of arg131) {
      if (typeof v229 === "object") {
        await fn67(v229.shared, v229.fallback);
      } else {
        await fn66(v229);
      }
    }
  }
  v17.loadShared = fn67;
  v17.sharedUrl = v15;
  v17.start = async function (arg134, arg135) {
    v18 = arg134;
    v16.version = arg134.version;
    v16.on = window.isSecureContext !== false && typeof window.showDirectoryPicker === "function" && !!window.indexedDB;
    const styleEl = document.createElement("style");
    styleEl.textContent = str12;
    document.head.append(styleEl);
    if (v16.on) {
      try {
        await fn3(fn30(), 8000);
      } catch (v231) {
        console.warn("تعذر تحميل البيانات المحفوظة:", v231);
      }
    }
    await fn68(arg135 || []);
    fn65();
    if (v16.on) {
      fn40();
      if (v19 && set.size) {
        fn35();
      }
    }
  };
  v16.save = fn31;
  v16.get = arg136 => arg136 in v16.cache ? v16.cache[arg136] : undefined;
  v16.flushAll = () => fn36();
  v16.flush = () => fn36(true);
  v16.exportDocx = (arg137, arg138, arg139, arg140) => fn37([v18.out, arg139], arg138, ".docx", fn38(arg137, str11), arg140 || "new");
  v16.saveFile = (arg141, arg142, arg143, arg144, arg145) => fn37(arg141, arg142, arg143, fn38(arg144), arg145 || "new");
  v16.backup = (arg146, arg147) => fn37([str7, "نسخ احتياطية"], arg147, ".json", fn38(arg146, "application/json"), "new");
  v16.open = arg148 => fn44(arg148).catch(arg149 => {
    console.warn(arg149);
    fn39("تعذر فتح المجلد.");
  });
  v16.files = arg150 => fn48(arg150).catch(arg151 => {
    console.warn(arg151);
    fn39("تعذر فتح المجلد.");
  });
  v16.exported = fn45;
  v16.chooseFolder = fn25;
  v16.checkUpdates = () => {};
  v16.where = () => v19 ? fn23([v18.title]) : "";
})();