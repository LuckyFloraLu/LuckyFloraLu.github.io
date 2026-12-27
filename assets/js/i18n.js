(function () {
    var root = document.documentElement;
    var storageKey = 'flora-lang';
    var toggle = document.getElementById('lang-toggle');

    function currentLanguage() {
        return root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
    }

    function syncTranslatedAttributes(lang) {
        document.querySelectorAll('[data-aria-en][data-aria-zh]').forEach(function (element) {
            element.setAttribute('aria-label', lang === 'zh' ? element.getAttribute('data-aria-zh') : element.getAttribute('data-aria-en'));
        });

        document.querySelectorAll('title[data-en][data-zh]').forEach(function (titleElement) {
            var title = titleElement.getAttribute('data-' + lang);
            if (title) {
                document.title = title;
            }
        });

        document.querySelectorAll('meta[data-en][data-zh]').forEach(function (metaElement) {
            var content = metaElement.getAttribute('data-' + lang);
            if (content !== null) {
                metaElement.setAttribute('content', content);
            }
        });
    }

    function applyLanguage(lang, updateUrl) {
        root.setAttribute('data-lang', lang);
        root.lang = lang === 'zh' ? 'zh-CN' : 'en';

        try {
            localStorage.setItem(storageKey, lang);
        } catch (e) {}

        syncTranslatedAttributes(lang);

        if (updateUrl) {
            try {
                var url = new URL(window.location.href);
                url.searchParams.set('lang', lang);
                window.history.replaceState(null, '', url.toString());
            } catch (e) {}
        }
    }

    syncTranslatedAttributes(currentLanguage());

    if (toggle) {
        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            applyLanguage(currentLanguage() === 'zh' ? 'en' : 'zh', true);
        });
    }
})();
