const LANGUAGES = {
    JAVASCRIPT: {
        id: 'javascript',
        name: 'JavaScript'
    },
    PYTHON: {
        id: 'python',
        name: 'Python'
    }
};

const LANGUAGES_AS_MAP = Object.values(LANGUAGES).reduce((result, language) => {
    result.set(language.id, language);
    return result;
}, new Map());

const findById = id => LANGUAGES_AS_MAP.get(id);

const utils = {
    LANGUAGES,
    findById
};

export default utils;