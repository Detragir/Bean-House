const langBtns = document.querySelectorAll('.lang-btn');

function setLanguage(lang) {
    const arabic = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar]').forEach((el) => {
        el.dataset.en ??= el.textContent;
        el.textContent = arabic ? el.dataset.ar : el.dataset.en;
    });

    langBtns.forEach((btn) => btn.textContent = arabic ? 'English' : 'العربية');
    localStorage.setItem('lang', lang);
}

langBtns.forEach((btn) => btn.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
}));

setLanguage(localStorage.getItem('lang') || 'en');