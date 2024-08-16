const TYPES = {
    AUTO: {
        id: 'auto',
        name: 'Auto'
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
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

let counter = 0;

const findTypeById = id => TYPES_AS_MAP.get(id);

const createIndex = () => `property-${counter++}`;

const utils = {
    TYPES,
    findTypeById,
    createIndex
};

export default utils;