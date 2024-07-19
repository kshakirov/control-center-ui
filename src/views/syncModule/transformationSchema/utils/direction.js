const TYPES = {
    IMPORT: {
        id: 'import',
        name: 'Import'
    },
    EXPORT: {
        id: 'export',
        name: 'Export'
    },
    INTERNAL: {
        id: 'internal',
        name: 'Internal'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const utils = {
    TYPES,
    findById
};

export default utils;