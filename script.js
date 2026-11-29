(() => {
  const grid = document.getElementById("appGrid");
  const count = document.getElementById("appCount");
  const form = document.getElementById("appForm");
  const message = document.getElementById("formMessage");
  document.getElementById("year").textContent = new Date().getFullYear();

  const safeUrl = value => {
    try { const u = new URL(value); return u.protocol === "https:" ? u.href : ""; }
    catch { return ""; }
  };

  function card(app) {
    const el = document.createElement("article");
    el.className = "app-card";
    const top = document.createElement("div"); top.className = "app-top";
    const icon = document.createElement("div"); icon.className = "app-icon";
    const iconUrl = safeUrl(app.icon || "");
    if (iconUrl) { const img = document.createElement("img"); img.src = iconUrl; img.alt = ""; img.onerror = () => { icon.textContent = (app.name || "D").slice(0,1); }; icon.append(img); }
    else icon.textContent = (app.name || "D").slice(0,1).toUpperCase();
    const info = document.createElement("div");
    const name = document.createElement("h3"); name.textContent = app.name || "Untitled";
    const meta = document.createElement("div"); meta.className = "meta"; meta.textContent = "iOS · " + (app.version || "إصدار غير محدد");
    info.append(name, meta); top.append(icon, info);
    const details = document.createElement("div"); details.className = "app-details";
    const size = document.createElement("span"); size.textContent = app.size || "الحجم غير محدد";
    const tag = document.createElement("span"); tag.textContent = "IPA";
    details.append(size, tag);
    const link = document.createElement("a"); link.className = "install-link";
    const manifest = safeUrl(app.manifest || "");
    if (manifest) {
      link.href = "itms-services://?action=download-manifest&url=" + encodeURIComponent(manifest);
      link.textContent = "تثبيت التطبيق";
    } else {
      link.href = "#"; link.className += " disabled"; link.textContent = "رابط التثبيت غير متوفر";
    }
    el.append(top, details, link);
    return el;
  }

  function render(apps) {
    grid.replaceChildren();
    if (!apps.length) {
      const empty = document.createElement("div"); empty.className = "empty-state";
      const symbol = document.createElement("span"); symbol.textContent = "✦";
      const h = document.createElement("h3"); h.textContent = "مكتبتك تبدأ من هنا";
      const p = document.createElement("p"); p.textContent = "عدّل ملف app-data.js لإضافة التطبيقات التي تريد عرضها.";
      empty.append(symbol,h,p); grid.append(empty);
    } else apps.forEach(app => grid.append(card(app)));
    count.textContent = String(apps.length);
  }

  const initial = Array.isArray(window.DEFORT_APPS) ? window.DEFORT_APPS : [];
  render(initial);

  form.addEventListener("submit", event => {
    event.preventDefault();
    const file = document.getElementById("ipaFile").files[0];
    const app = {
      name: document.getElementById("appName").value.trim(),
      version: document.getElementById("appVersion").value.trim(),
      size: document.getElementById("appSize").value.trim(),
      manifest: document.getElementById("manifestUrl").value.trim(),
      icon: document.getElementById("appIcon").value.trim()
    };
    if (!app.name) return;
    if (app.manifest && !safeUrl(app.manifest)) {
      message.textContent = "رابط Manifest يجب أن يبدأ بـ https://";
      return;
    }
    render([...initial, app]);
    message.textContent = file
      ? `تمت إضافة معاينة ${app.name}. ملف ${file.name} لم يُرفع إلى الإنترنت. أضف بيانات التطبيق إلى app-data.js لنشره للجميع.`
      : `تمت إضافة معاينة ${app.name}. أضف بياناته إلى app-data.js لنشره للجميع.`;
    form.reset();
  });
})();
