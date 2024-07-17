const TYPES = {
    NONE: {
        id: 'none',
        name: 'None'
    },
    STRING: {
        id: 'string',
        name: 'String'
    },
    NUMBER: {
        id: 'number',
        name: 'Number'
    },
    BOOLEAN: {
        id: 'boolean',
        name: 'Boolean'
    },
    JSON: {
        id: 'json',
        name: 'JSON'
    },
    EMPTY_STRING: {
        id: 'emptyString',
        name: 'Empty String'
    },
    NULL: {
        id: 'null',
        name: 'Null'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const create = () => ({
    typeId: TYPES.NONE.id
});

const utils = {
    TYPES,
    findById,
    create
};

export default utils;