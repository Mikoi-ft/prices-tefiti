// Place images into assets/prices/<lang>/1.jpg, 2.jpg, ...
// Two pages per language by default; update `count` if needed.
window.PRICE_PAGES = {
  ky: { count: 2, ext: "jpg", label: "Кыргызча" },
  ru: { count: 2, ext: "jpg", label: "Русский" },
  en: { count: 2, ext: "jpg", label: "English" },
  zh: { count: 2, ext: "jpg", label: "中文" },
  ar: { count: 2, ext: "jpg", label: "العربية" }
};

// Set to true if you want to use per-language PDFs placed at assets/prices/<lang>.pdf
window.USE_PDF = false;
window.PDF_RANGES = {
  ky: { start:1, end:2 },
  ru: { start:1, end:2 },
  en: { start:1, end:2 },
  zh: { start:1, end:2 },
  ar: { start:1, end:2 },
};
window.UI = {
  ky: { priceTitle: "Баалар тизмеси", back: "Тилди тандоо",       book: "WhatsApp аркылуу жазылуу" },
  ru: { priceTitle: "Прайс-лист",      back: "Назад к языкам",     book: "Записаться в WhatsApp" },
  en: { priceTitle: "Price List",       back: "Back to languages",  book: "Book via WhatsApp" },
  zh: { priceTitle: "价目表",            back: "返回语言选择",        book: "通过 WhatsApp 预约" },
  ar: { priceTitle: "قائمة الأسعار",     back: "الرجوع لاختيار اللغة", book: "احجز عبر واتساب" }
};

// Кнопка записи в конце прайса (после последней страницы)
window.WHATSAPP_URL = "https://wa.me/996755181514";
