// Ожидает data.js с PRICE_PAGES и (опционально) USE_PDF/PDF_RANGES
(function(){
  const landing = document.getElementById('landing');
  const viewer  = document.getElementById('viewer');
  const backBtn = document.getElementById('backBtn');
  const title   = document.getElementById('title');
  const pagesEl = document.getElementById('pages');

  // ВКЛ/ВЫКЛ автозапуска (по умолчанию ВЫКЛ)
  const AUTO_OPEN_LAST = false;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => selectLang(btn.dataset.lang));
  });

  function selectLang(lang){
    const cfg = window.PRICE_PAGES[lang];
    const usePDF = !!window.USE_PDF;

    document.documentElement.lang = lang;
    document.body.dir = cfg.rtl ? 'rtl' : 'ltr';
    title.textContent = `${window.UI[lang].priceTitle} — ${cfg.label}`;


    landing.classList.add('hidden');
    viewer.classList.remove('hidden');

    // отрисовать страницы вертикально
    pagesEl.innerHTML = '';
    if(usePDF){
      const rng = (window.PDF_RANGES && window.PDF_RANGES[lang]) || {start:1,end:cfg.count||2};
      for(let i=rng.start;i<=rng.end;i++){
        const wrap = document.createElement('div'); wrap.className = 'page';
        const fr = document.createElement('iframe');
        fr.src = `assets/prices/${lang}.pdf#page=${i}&zoom=page-fit`;
        wrap.appendChild(fr); pagesEl.appendChild(wrap);
      }
    }else{
      for(let i=1;i<=cfg.count;i++){
        const wrap = document.createElement('div'); wrap.className = 'page';
        const img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async';
        img.src = `assets/prices/${lang}/${i}.${cfg.ext||'jpg'}`;
        img.alt = `Прайс ${cfg.label} — стр. ${i}`;
        wrap.appendChild(img); pagesEl.appendChild(wrap);
      }
    }
    // Кнопка записи — один раз, после последней страницы
    pagesEl.appendChild(bookButton(lang));

    // можно хранить выбор, но не авто-открывать при следующем заходе
    try { localStorage.setItem('tefiti_lang', lang); } catch(e){}
  }

  const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17 0 .39-.06.61.47.23.54.77 1.88.84 2.02.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34z"/></svg>';
  function bookButton(lang){
    const a = document.createElement('a');
    a.className = 'book-btn';
    a.href = window.WHATSAPP_URL;
    a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = WA_ICON + '<span></span>';
    a.querySelector('span').textContent = window.UI[lang].book;
    return a;
  }

  backBtn.addEventListener('click', ()=>{
    viewer.classList.add('hidden');
    landing.classList.remove('hidden');
  });

  // --- ВАЖНО: Больше не авто-открываем сохранённый язык ---
  // Если когда-нибудь захочешь включить автозапуск — поставь AUTO_OPEN_LAST = true
  if (AUTO_OPEN_LAST) {
    try {
      const saved = localStorage.getItem('tefiti_lang');
      if(saved && window.PRICE_PAGES[saved]) selectLang(saved);
    } catch(e){}
  }

  // Дополнительно: поддержка deeplink ?lang=ru (если нужно)
  const params = new URLSearchParams(location.search);
  const deeplinkLang = params.get('lang');
  if (deeplinkLang && window.PRICE_PAGES[deeplinkLang]) {
    selectLang(deeplinkLang);
  }
})();
