const getAvailable = (options = {}) => {
    const browserLocales = navigator.languages === undefined ? [navigator.language] : navigator.languages;
    if (!browserLocales) {
        return [];
    }
    
    return Array.from(new Set(browserLocales.map(locale => {
        const trimmedLocale = locale.trim();
        return options.codeOnly ? trimmedLocale.split(/-|_/)[0] : trimmedLocale;
    })));
}

const utils = {
    getAvailable
};

export default utils;