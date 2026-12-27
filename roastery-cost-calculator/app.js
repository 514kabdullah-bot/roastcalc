const STORAGE_KEY = "roastcalc_saved_products_v1";
const PREFS_KEY = "roastcalc_prefs_v1";

const i18n = {
  ar: {
    appTitle: "RoastCalc — حاسبة تكلفة وتسعير القهوة",
    appSubtitle: "أداة مفتوحة المصدر لحساب تكلفة الكيس، نسبة الفقد، وهامش الربح للمحامص",
    secProduct: "بيانات المحصول",
    reset: "إعادة ضبط",
    productName: "اسم المحصول / الخلطة",
    productPlaceholder: "مثال: إثيوبيا قوجي - مغسول",
    defaultProduct: "محصول بدون اسم",
    greenCost: "سعر البن الأخضر / كجم",
    batchSize: "حجم الدفعة (كجم أخضر)",
    unitKg: "كجم",
    unitG: "جم",
    shrinkage: "نسبة الفقد في التحميص",
    shrinkageHint: "المعتاد في القهوة المختصة: 12%–15% (فاتح)، 15%–18% (متوسط)، 18%–22% (غامق)",
    secPackaging: "وزن الكيس والتغليف",
    bagWeight: "وزن الكيس (جرام)",
    bagCost: "تكلفة الكيس",
    labelCost: "تكلفة الملصق (الاستيكر)",
    otherPack: "تغليف إضافي / كرتون",
    secOps: "التشغيل والرسوم",
    batchOps: "غاز + كهرباء + عمالة / للدفعة",
    shippingCost: "مساهمة شحن / للكيس",
    gatewayPct: "عمولة الدفع الإلكتروني (%)",
    gatewayFixed: "رسوم ثابتة للعملية",
    secMargins: "أهداف هامش الربح",
    retailMarginLabel: "هامش التجزئة المستهدف (%)",
    wholesaleMarginLabel: "هامش الجملة / المقاهي (%)",
    vatPct: "ضريبة القيمة المضافة VAT (%)",
    showVatPrice: "عرض السعر شامل الضريبة",
    kpiBagCost: "التكلفة الفعلية للكيس",
    kpiRoastedCost: "تكلفة الكيلو المحمص",
    kpiBatchBags: "عدد الأكياس من الدفعة",
    costPerKgOfBag: "ما يعادل {val} / كجم",
    yieldAfterRoast: "الصافي بعد التحميص: {val}%",
    batchWeightOut: "الوزن المحمص: {val} كجم",
    secPricing: "التسعير المقترح وصافي الربح",
    tierRetail: "تجزئة (أفراد)",
    tierWholesale: "جملة (مقاهي)",
    inclVat: "شامل الضريبة: {val}",
    exclVat: "غير شامل الضريبة",
    profitPerBag: "صافي الربح / كيس",
    gatewayFee: "رسوم الدفع",
    markup: "نسبة الزيادة",
    batchProfit: "ربح الدفعة",
    marginTooHigh: "النسبة عالية جداً",
    secBreakdown: "تفصيل تكلفة الكيس الواحد",
    partGreen: "البن (بعد الفقد)",
    partOps: "التشغيل والتحميص",
    partBag: "الكيس",
    partLabel: "الملصق",
    partOther: "تغليف إضافي",
    partShipping: "الشحن",
    saveProduct: "+ حفظ المحصول للمقارنة",
    copySummary: "نسخ الملخص",
    printReport: "طباعة / PDF",
    secSaved: "المحاصيل المحفوظة",
    loadSamples: "إضافة أمثلة",
    exportCsv: "تصدير CSV",
    clearAll: "مسح الكل",
    colProduct: "المحصول",
    colWeight: "الوزن",
    colCost: "التكلفة",
    colRetail: "التجزئة",
    colWholesale: "الجملة",
    colBatchProfit: "ربح الدفعة",
    emptySaved: "لا توجد محاصيل محفوظة بعد. اضغط \"حفظ المحصول للمقارنة\" لبناء قائمة تسعير المحمصة.",
    footerNote: "RoastCalc — مشروع مفتوح المصدر (MIT License)",
    toastSaved: "تم حفظ المحصول",
    toastCopied: "تم نسخ الملخص",
    toastSamples: "تمت إضافة أمثلة",
    toastExported: "تم تصدير ملف CSV",
    toastCleared: "تم مسح القائمة",
    bagsWord: "كيس",
  },
  en: {
    appTitle: "RoastCalc — Coffee Roastery Cost Calculator",
    appSubtitle: "Open-source calculator for bag cost, roast shrinkage, and wholesale/retail margins",
    secProduct: "Coffee Details",
    reset: "Reset",
    productName: "Origin / Blend Name",
    productPlaceholder: "e.g., Ethiopia Guji - Washed",
    defaultProduct: "Untitled Coffee",
    greenCost: "Green Bean Cost / kg",
    batchSize: "Batch Size (kg green)",
    unitKg: "kg",
    unitG: "g",
    shrinkage: "Roast Weight Loss",
    shrinkageHint: "Typical specialty ranges: 12–15% (light), 15–18% (medium), 18–22% (dark)",
    secPackaging: "Bag Size & Packaging",
    bagWeight: "Bag Weight (grams)",
    bagCost: "Bag / Pouch Cost",
    labelCost: "Label / Sticker Cost",
    otherPack: "Extra Packaging / Box",
    secOps: "Operations & Fees",
    batchOps: "Gas + Power + Labor / batch",
    shippingCost: "Shipping Allowance / bag",
    gatewayPct: "Payment Gateway Fee (%)",
    gatewayFixed: "Fixed Fee / transaction",
    secMargins: "Target Margins",
    retailMarginLabel: "Target Retail Margin (%)",
    wholesaleMarginLabel: "Target Wholesale Margin (%)",
    vatPct: "VAT / Sales Tax (%)",
    showVatPrice: "Show VAT-inclusive price",
    kpiBagCost: "Total Cost per Bag",
    kpiRoastedCost: "Roasted Bean Cost / kg",
    kpiBatchBags: "Bags Yield per Batch",
    costPerKgOfBag: "Equivalent to {val} / kg",
    yieldAfterRoast: "Roast yield: {val}%",
    batchWeightOut: "Roasted output: {val} kg",
    secPricing: "Suggested Pricing & Profit",
    tierRetail: "Retail (Direct)",
    tierWholesale: "Wholesale (Cafes)",
    inclVat: "Incl. VAT: {val}",
    exclVat: "Excl. VAT",
    profitPerBag: "Net Profit / bag",
    gatewayFee: "Payment Fee",
    markup: "Markup",
    batchProfit: "Batch Profit",
    marginTooHigh: "Margin too high",
    secBreakdown: "Per-Bag Cost Breakdown",
    partGreen: "Coffee (incl. loss)",
    partOps: "Roasting Ops",
    partBag: "Bag",
    partLabel: "Label",
    partOther: "Extra Pack",
    partShipping: "Shipping",
    saveProduct: "+ Save to Compare",
    copySummary: "Copy Summary",
    printReport: "Print / PDF",
    secSaved: "Saved Products",
    loadSamples: "Load Samples",
    exportCsv: "Export CSV",
    clearAll: "Clear All",
    colProduct: "Product",
    colWeight: "Weight",
    colCost: "Cost",
    colRetail: "Retail",
    colWholesale: "Wholesale",
    colBatchProfit: "Batch Profit",
    emptySaved: "No saved products yet. Click \"Save to Compare\" to build your roastery pricing sheet.",
    footerNote: "RoastCalc — Open Source (MIT License)",
    toastSaved: "Product saved",
    toastCopied: "Summary copied",
    toastSamples: "Sample coffees added",
    toastExported: "CSV exported",
    toastCleared: "Saved list cleared",
    bagsWord: "bags",
  },
};

const state = {
  lang: "ar",
  theme: "light",
  currency: "SAR",
  currencySymbol: "ر.س",
  saved: [],
};

const $ = (id) => document.getElementById(id);

const els = {
  currencySelect: $("currencySelect"),
  langToggle: $("langToggle"),
  themeToggle: $("themeToggle"),
  resetBtn: $("resetBtn"),
  productName: $("productName"),
  greenCost: $("greenCost"),
  batchSize: $("batchSize"),
  shrinkageRange: $("shrinkageRange"),
  shrinkage: $("shrinkage"),
  shrinkageDisplay: $("shrinkageDisplay"),
  bagWeight: $("bagWeight"),
  bagCost: $("bagCost"),
  labelCost: $("labelCost"),
  otherPack: $("otherPack"),
  batchOps: $("batchOps"),
  shippingCost: $("shippingCost"),
  gatewayPct: $("gatewayPct"),
  gatewayFixed: $("gatewayFixed"),
  retailMargin: $("retailMargin"),
  wholesaleMargin: $("wholesaleMargin"),
  vatPct: $("vatPct"),
  includeVat: $("includeVat"),
  kpiTotalCost: $("kpiTotalCost"),
  kpiCostPerKgSub: $("kpiCostPerKgSub"),
  kpiRoastedCost: $("kpiRoastedCost"),
  kpiYieldSub: $("kpiYieldSub"),
  kpiBatchBags: $("kpiBatchBags"),
  kpiBatchWeightSub: $("kpiBatchWeightSub"),
  vatBadge: $("vatBadge"),
  retailMarginPill: $("retailMarginPill"),
  retailPrice: $("retailPrice"),
  retailPriceVat: $("retailPriceVat"),
  retailProfit: $("retailProfit"),
  retailFee: $("retailFee"),
  retailMarkup: $("retailMarkup"),
  retailBatchProfit: $("retailBatchProfit"),
  wholesaleMarginPill: $("wholesaleMarginPill"),
  wholesalePrice: $("wholesalePrice"),
  wholesalePriceVat: $("wholesalePriceVat"),
  wholesaleProfit: $("wholesaleProfit"),
  wholesaleFee: $("wholesaleFee"),
  wholesaleMarkup: $("wholesaleMarkup"),
  wholesaleBatchProfit: $("wholesaleBatchProfit"),
  breakdownBar: $("breakdownBar"),
  breakdownList: $("breakdownList"),
  saveProductBtn: $("saveProductBtn"),
  copySummaryBtn: $("copySummaryBtn"),
  printBtn: $("printBtn"),
  savedTableBody: $("savedTableBody"),
  emptySavedMsg: $("emptySavedMsg"),
  loadSamplesBtn: $("loadSamplesBtn"),
  exportCsvBtn: $("exportCsvBtn"),
  clearSavedBtn: $("clearSavedBtn"),
  toastStatus: $("toastStatus"),
};

function t(key, vars = {}) {
  let str = i18n[state.lang][key] || key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replace(`{${k}}`, v);
  }
  return str;
}

function num(el, fallback = 0) {
  const v = parseFloat(el.value);
  return Number.isFinite(v) && v >= 0 ? v : fallback;
}

function fmtMoney(val) {
  if (!Number.isFinite(val)) return "—";
  return `${val.toFixed(2)} ${state.currencySymbol}`;
}

function fmtPct(val) {
  if (!Number.isFinite(val)) return "—";
  return `${val.toFixed(1)}%`;
}

let toastTimer = null;
function showToast(msg) {
  els.toastStatus.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toastStatus.textContent = "";
  }, 2600);
}

function calcTier(baseCost, targetMarginPct, feePct, feeFixed, vatPct, bagsPerBatch) {
  const m = targetMarginPct / 100;
  const f = feePct / 100;
  const denom = 1 - m - f;
  if (denom <= 0.01) {
    return { valid: false };
  }
  const price = (baseCost + feeFixed) / denom;
  const fee = price * f + feeFixed;
  const profit = price - fee - baseCost;
  const markup = baseCost > 0 ? (profit / baseCost) * 100 : 0;
  const priceVat = price * (1 + vatPct / 100);
  const batchProfit = profit * bagsPerBatch;
  return { valid: true, price, fee, profit, markup, priceVat, batchProfit, marginPct: targetMarginPct };
}

function computeModel() {
  const name = els.productName.value.trim() || t("defaultProduct");
  const greenCost = num(els.greenCost);
  const batchSize = Math.max(0.1, num(els.batchSize, 1));
  const shrinkage = Math.min(50, Math.max(0, num(els.shrinkage)));
  const bagWeight = Math.max(10, num(els.bagWeight, 250));
  const bagCost = num(els.bagCost);
  const labelCost = num(els.labelCost);
  const otherPack = num(els.otherPack);
  const batchOps = num(els.batchOps);
  const shippingCost = num(els.shippingCost);
  const gatewayPct = num(els.gatewayPct);
  const gatewayFixed = num(els.gatewayFixed);
  const retailMargin = num(els.retailMargin);
  const wholesaleMargin = num(els.wholesaleMargin);
  const vatPct = num(els.vatPct);
  const includeVat = els.includeVat.checked;

  const yieldRatio = 1 - shrinkage / 100;
  const roastedKg = batchSize * yieldRatio;
  const roastedBeanCostPerKg = yieldRatio > 0 ? greenCost / yieldRatio : 0;
  const opsCostPerRoastedKg = roastedKg > 0 ? batchOps / roastedKg : 0;
  const totalRoastedCostPerKg = roastedBeanCostPerKg + opsCostPerRoastedKg;

  const weightFactor = bagWeight / 1000;
  const coffeeCostBag = roastedBeanCostPerKg * weightFactor;
  const opsCostBag = opsCostPerRoastedKg * weightFactor;
  const totalCostBag = coffeeCostBag + opsCostBag + bagCost + labelCost + otherPack + shippingCost;
  const costPerKgEquivalent = weightFactor > 0 ? totalCostBag / weightFactor : 0;
  const bagsPerBatch = weightFactor > 0 ? roastedKg / weightFactor : 0;

  const retail = calcTier(totalCostBag, retailMargin, gatewayPct, gatewayFixed, vatPct, bagsPerBatch);
  const wholesale = calcTier(totalCostBag, wholesaleMargin, 0, 0, vatPct, bagsPerBatch);

  return {
    name,
    greenCost,
    batchSize,
    shrinkage,
    yieldPct: yieldRatio * 100,
    roastedKg,
    bagWeight,
    bagsPerBatch,
    roastedBeanCostPerKg,
    totalRoastedCostPerKg,
    coffeeCostBag,
    opsCostBag,
    bagCost,
    labelCost,
    otherPack,
    shippingCost,
    totalCostBag,
    costPerKgEquivalent,
    vatPct,
    includeVat,
    retail,
    wholesale,
  };
}

function renderBreakdown(m) {
  const parts = [
    { key: "partGreen", val: m.coffeeCostBag, color: "#8b4513" },
    { key: "partOps", val: m.opsCostBag, color: "#c46d2d" },
    { key: "partBag", val: m.bagCost, color: "#2f5d50" },
    { key: "partLabel", val: m.labelCost, color: "#5f8d80" },
    { key: "partOther", val: m.otherPack, color: "#b68f40" },
    { key: "partShipping", val: m.shippingCost, color: "#6c5a4e" },
  ].filter((p) => p.val > 0);

  const total = m.totalCostBag || 1;
  els.breakdownBar.innerHTML = parts
    .map((p) => {
      const pct = (p.val / total) * 100;
      return `<div class="bar-seg" style="width:${pct.toFixed(2)}%;background:${p.color}" title="${t(p.key)}: ${fmtMoney(p.val)} (${pct.toFixed(1)}%)"></div>`;
    })
    .join("");

  els.breakdownList.innerHTML = parts
    .map((p) => {
      const pct = (p.val / total) * 100;
      return `
        <li class="breakdown-item">
          <span class="breakdown-label">
            <span class="dot" style="background:${p.color}"></span>
            ${t(p.key)}
          </span>
          <strong>${fmtMoney(p.val)} <small style="color:var(--text-muted);font-weight:600">(${pct.toFixed(0)}%)</small></strong>
        </li>
      `;
    })
    .join("");
}

function renderTier(prefix, tier, includeVat) {
  els[`${prefix}MarginPill`].textContent = `${tier.valid ? tier.marginPct.toFixed(0) : "—"}%`;
  if (!tier.valid) {
    els[`${prefix}Price`].textContent = t("marginTooHigh");
    els[`${prefix}PriceVat`].textContent = "—";
    els[`${prefix}Profit`].textContent = "—";
    els[`${prefix}Fee`].textContent = "—";
    els[`${prefix}Markup`].textContent = "—";
    els[`${prefix}BatchProfit`].textContent = "—";
    return;
  }
  els[`${prefix}Price`].textContent = fmtMoney(tier.price);
  els[`${prefix}PriceVat`].textContent = includeVat
    ? t("inclVat", { val: fmtMoney(tier.priceVat) })
    : t("exclVat");
  els[`${prefix}Profit`].textContent = fmtMoney(tier.profit);
  els[`${prefix}Fee`].textContent = fmtMoney(tier.fee);
  els[`${prefix}Markup`].textContent = fmtPct(tier.markup);
  els[`${prefix}BatchProfit`].textContent = fmtMoney(tier.batchProfit);
}

function updateUI() {
  const m = computeModel();
  els.shrinkageDisplay.textContent = `${m.shrinkage.toFixed(1)}%`;

  els.kpiTotalCost.textContent = fmtMoney(m.totalCostBag);
  els.kpiCostPerKgSub.textContent = t("costPerKgOfBag", { val: fmtMoney(m.costPerKgEquivalent) });
  els.kpiRoastedCost.textContent = fmtMoney(m.totalRoastedCostPerKg);
  els.kpiYieldSub.textContent = t("yieldAfterRoast", { val: m.yieldPct.toFixed(1) });
  els.kpiBatchBags.textContent = `${Math.floor(m.bagsPerBatch)} ${t("bagsWord")}`;
  els.kpiBatchWeightSub.textContent = t("batchWeightOut", { val: m.roastedKg.toFixed(2) });

  els.vatBadge.textContent = `VAT ${m.vatPct.toFixed(0)}%`;

  renderTier("retail", m.retail, m.includeVat);
  renderTier("wholesale", m.wholesale, m.includeVat);
  renderBreakdown(m);

  // Sync preset buttons
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.weight) === m.bagWeight);
  });
}

function renderSavedTable() {
  els.emptySavedMsg.style.display = state.saved.length === 0 ? "block" : "none";
  els.savedTableBody.innerHTML = state.saved
    .map(
      (item, idx) => `
      <tr>
        <td><strong>${escapeHtml(item.name)}</strong></td>
        <td>${item.bagWeight}g</td>
        <td>${fmtMoney(item.totalCostBag)}</td>
        <td>${item.retailPrice ? fmtMoney(item.retailPrice) : "—"}</td>
        <td>${item.wholesalePrice ? fmtMoney(item.wholesalePrice) : "—"}</td>
        <td>${item.retailBatchProfit ? fmtMoney(item.retailBatchProfit) : "—"}</td>
        <td><button class="row-delete" data-idx="${idx}" title="Delete">✕</button></td>
      </tr>
    `
    )
    .join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

function savePrefs() {
  localStorage.setItem(
    PREFS_KEY,
    JSON.stringify({
      lang: state.lang,
      theme: state.theme,
      currency: state.currency,
      currencySymbol: state.currencySymbol,
    })
  );
}

function saveList() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  els.langToggle.textContent = state.lang === "ar" ? "EN" : "عربي";
  els.productName.placeholder = t("productPlaceholder");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll(".currency-label").forEach((el) => {
    el.textContent = state.currencySymbol;
  });

  updateUI();
  renderSavedTable();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  els.themeToggle.textContent = state.theme === "dark" ? "☀️" : "🌙";
}

function bindEvents() {
  const recalcInputs = [
    els.productName,
    els.greenCost,
    els.batchSize,
    els.bagWeight,
    els.bagCost,
    els.labelCost,
    els.otherPack,
    els.batchOps,
    els.shippingCost,
    els.gatewayPct,
    els.gatewayFixed,
    els.retailMargin,
    els.wholesaleMargin,
    els.vatPct,
    els.includeVat,
  ];
  recalcInputs.forEach((el) => el.addEventListener("input", updateUI));

  els.shrinkageRange.addEventListener("input", () => {
    els.shrinkage.value = els.shrinkageRange.value;
    updateUI();
  });
  els.shrinkage.addEventListener("input", () => {
    const val = Math.min(24, Math.max(8, num(els.shrinkage, 15)));
    els.shrinkageRange.value = val;
    updateUI();
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      els.bagWeight.value = btn.dataset.weight;
      updateUI();
    });
  });

  els.currencySelect.addEventListener("change", () => {
    const opt = els.currencySelect.selectedOptions[0];
    state.currency = opt.value;
    state.currencySymbol = opt.dataset.symbol || opt.value;
    savePrefs();
    document.querySelectorAll(".currency-label").forEach((el) => {
      el.textContent = state.currencySymbol;
    });
    updateUI();
    renderSavedTable();
  });

  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    savePrefs();
    applyLanguage();
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    savePrefs();
    applyTheme();
  });

  els.resetBtn.addEventListener("click", () => {
    els.productName.value = "";
    els.greenCost.value = 48;
    els.batchSize.value = 12;
    els.shrinkage.value = 15;
    els.shrinkageRange.value = 15;
    els.bagWeight.value = 250;
    els.bagCost.value = 1.8;
    els.labelCost.value = 0.7;
    els.otherPack.value = 0.5;
    els.batchOps.value = 35;
    els.shippingCost.value = 0;
    els.gatewayPct.value = 2.5;
    els.gatewayFixed.value = 1;
    els.retailMargin.value = 55;
    els.wholesaleMargin.value = 32;
    els.vatPct.value = 15;
    els.includeVat.checked = true;
    updateUI();
  });

  els.saveProductBtn.addEventListener("click", () => {
    const m = computeModel();
    state.saved.unshift({
      name: m.name,
      bagWeight: m.bagWeight,
      shrinkage: m.shrinkage,
      totalCostBag: m.totalCostBag,
      retailPrice: m.retail.valid ? m.retail.price : null,
      retailProfit: m.retail.valid ? m.retail.profit : null,
      retailBatchProfit: m.retail.valid ? m.retail.batchProfit : null,
      wholesalePrice: m.wholesale.valid ? m.wholesale.price : null,
    });
    saveList();
    renderSavedTable();
    showToast(t("toastSaved"));
  });

  els.savedTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".row-delete");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    state.saved.splice(idx, 1);
    saveList();
    renderSavedTable();
  });

  els.loadSamplesBtn.addEventListener("click", () => {
    const samples = [
      { name: state.lang === "ar" ? "إثيوبيا قوجي - مغسول" : "Ethiopia Guji - Washed", bagWeight: 250, shrinkage: 14, totalCostBag: 18.2, retailPrice: 46.0, retailProfit: 25.6, retailBatchProfit: 1049.6, wholesalePrice: 26.8 },
      { name: state.lang === "ar" ? "كولومبيا ويلا - مجفف" : "Colombia Huila - Natural", bagWeight: 250, shrinkage: 15, totalCostBag: 16.9, retailPrice: 42.9, retailProfit: 23.9, retailBatchProfit: 956.0, wholesalePrice: 24.9 },
      { name: state.lang === "ar" ? "برازيل سيرادو (إسبريسو)" : "Brazil Cerrado (Espresso)", bagWeight: 1000, shrinkage: 17, totalCostBag: 54.5, retailPrice: 132.0, retailProfit: 73.2, retailBatchProfit: 728.0, wholesalePrice: 80.1 },
    ];
    state.saved = [...samples, ...state.saved];
    saveList();
    renderSavedTable();
    showToast(t("toastSamples"));
  });

  els.clearSavedBtn.addEventListener("click", () => {
    state.saved = [];
    saveList();
    renderSavedTable();
    showToast(t("toastCleared"));
  });

  els.exportCsvBtn.addEventListener("click", () => {
    if (state.saved.length === 0) return;
    const headers = ["Product", "Weight (g)", "Cost", "Retail Price", "Wholesale Price", "Batch Profit", "Currency"];
    const rows = state.saved.map((i) => [
      `"${String(i.name).replace(/"/g, '""')}"`,
      i.bagWeight,
      i.totalCostBag.toFixed(2),
      i.retailPrice ? i.retailPrice.toFixed(2) : "",
      i.wholesalePrice ? i.wholesalePrice.toFixed(2) : "",
      i.retailBatchProfit ? i.retailBatchProfit.toFixed(2) : "",
      state.currency,
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "roastcalc-pricing.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("toastExported"));
  });

  els.copySummaryBtn.addEventListener("click", async () => {
    const m = computeModel();
    const lines =
      state.lang === "ar"
        ? [
            `☕ ${m.name} (${m.bagWeight}جم)`,
            `• التكلفة الفعلية للكيس: ${fmtMoney(m.totalCostBag)}`,
            `• نسبة الفقد: ${m.shrinkage.toFixed(1)}% | عدد الأكياس بالدفعة: ${Math.floor(m.bagsPerBatch)}`,
            `• سعر التجزئة المقترح: ${m.retail.valid ? fmtMoney(m.retail.price) : "—"} (صافي ربح: ${m.retail.valid ? fmtMoney(m.retail.profit) : "—"})`,
            `• سعر الجملة المقترح: ${m.wholesale.valid ? fmtMoney(m.wholesale.price) : "—"} (صافي ربح: ${m.wholesale.valid ? fmtMoney(m.wholesale.profit) : "—"})`,
          ]
        : [
            `☕ ${m.name} (${m.bagWeight}g)`,
            `• Total cost per bag: ${fmtMoney(m.totalCostBag)}`,
            `• Roast loss: ${m.shrinkage.toFixed(1)}% | Yield: ${Math.floor(m.bagsPerBatch)} bags/batch`,
            `• Suggested retail: ${m.retail.valid ? fmtMoney(m.retail.price) : "—"} (net profit: ${m.retail.valid ? fmtMoney(m.retail.profit) : "—"})`,
            `• Suggested wholesale: ${m.wholesale.valid ? fmtMoney(m.wholesale.price) : "—"} (net profit: ${m.wholesale.valid ? fmtMoney(m.wholesale.profit) : "—"})`,
          ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast(t("toastCopied"));
    } catch {
      showToast(lines[0]);
    }
  });

  els.printBtn.addEventListener("click", () => window.print());
}

function init() {
  try {
    const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    if (prefs.lang) state.lang = prefs.lang;
    if (prefs.theme) state.theme = prefs.theme;
    if (prefs.currency) state.currency = prefs.currency;
    if (prefs.currencySymbol) state.currencySymbol = prefs.currencySymbol;
    els.currencySelect.value = state.currency;
  } catch {}

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) state.saved = saved;
  } catch {}

  applyTheme();
  bindEvents();
  applyLanguage();
}

init();
