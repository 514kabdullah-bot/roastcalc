# RoastCalc — Coffee Roastery Cost & Margin Calculator

A lightweight, open-source, bilingual (**Arabic RTL / English LTR**) web calculator for specialty coffee roasteries to calculate the **true cost per bag**, **roast weight loss**, and **suggested retail & wholesale prices**.

No build step, no backend, no tracking — runs directly in your browser and stores saved coffees locally in `localStorage`.

---

## Features

- **Roast shrinkage calculation**: Convert green bean cost/kg to roasted bean cost/kg using actual roast weight loss %.
- **Batch operations allocation**: Factor in gas, electricity, and labor cost per batch.
- **Packaging & fulfillment**: Bag/pouch, label/sticker, extra box/packaging, and shipping allowance.
- **Payment gateway fees**: Accurately price retail bags while accounting for percentage + fixed gateway fees.
- **Retail & Wholesale tiers**: Side-by-side pricing, net profit per bag, markup %, VAT-inclusive display, and total batch profit.
- **Visual cost breakdown**: Stacked percentage bar and itemized list per bag.
- **Save & Compare**: Save multiple origins/blends, export to Excel-ready **CSV (UTF-8 BOM)**, copy summary text, or print / save as PDF.
- **Bilingual & Themeable**: Instant Arabic (RTL) / English (LTR) switch and Light / Dark espresso theme.

## Quick Start

1. Download or clone the repository.
2. Open `index.html` in any modern browser.
3. (Optional) Deploy to **GitHub Pages**, **Netlify**, or **Vercel** in one click.

## Formula Summary

- `Roasted Yield = 1 - (Shrinkage % / 100)`
- `Roasted Bean Cost / kg = Green Bean Cost / Roasted Yield`
- `Ops Cost / Roasted kg = Batch Ops Cost / (Batch Size × Roasted Yield)`
- `Base Cost / Bag = (Roasted Bean Cost + Ops Cost) × (Bag Weight in g / 1000) + Bag + Label + Extra Pack + Shipping`
- `Suggested Price = (Base Cost + Fixed Fee) / (1 - Target Margin - Gateway Fee %)`

## بالعربية

**RoastCalc** أداة مجانية ومفتوحة المصدر لمحامص القهوة المختصة لحساب:
- التكلفة الفعلية لكل كيس (بعد احتساب **نسبة الفقد في التحميص**، الكيس، الملصق، التشغيل، والشحن).
- السعر المقترح لـ **التجزئة** و**الجملة (المقاهي)** مع احتساب عمولة الدفع الإلكتروني وضريبة القيمة المضافة VAT.
- صافي الربح لكل كيس وللدفعة الكاملة، مع حفظ المحاصيل ومقارنتها وتصديرها كملف CSV يفتح مباشرة في Excel.

## Contributing

Contributions, bug reports, and feature ideas are welcome! Feel free to open an Issue or submit a Pull Request.

## License

Released under the [MIT License](LICENSE).
