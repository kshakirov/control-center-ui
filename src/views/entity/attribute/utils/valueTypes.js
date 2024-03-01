import FRONTEND_TYPES from './frontendTypes';

const TYPES = {
    STRING: {
        id: 'STRING',
        name: 'STRING',
        frontendType: FRONTEND_TYPES.TEXT
    },
    ARRAY: {
        id: 'ARRAY',
        name: 'ARRAY',
        frontendType: FRONTEND_TYPES.TABLE
    },
    DECIMAL: {
        id: 'DECIMAL',
        name: 'DECIMAL',
        frontendType: FRONTEND_TYPES.NUMBER
    },
    INTEGER: {
        id: 'INTEGER',
        name: 'INTEGER',
        frontendType: FRONTEND_TYPES.NUMBER
    },
    BOOLEAN: {
        id: 'BOOLEAN',
        name: 'BOOLEAN',
        frontendType: FRONTEND_TYPES.CHECKBOX
    },
    REFERENCE: {
        id: 'REFERENCE',
        name: 'REFERENCE',
        frontendType: FRONTEND_TYPES.MULTISELECT
    },
    OBJECT: {
        id: 'OBJECT',
        name: 'OBJECT',
        frontendType: FRONTEND_TYPES.TEXT
    },
    INSTANCE: {
        id: 'INSTANCE',
        name: 'INSTANCE',
        frontendType: FRONTEND_TYPES.TEXT
    },
    ENUM: {
        id: 'ENUM',
        name: 'ENUM',
        frontendType: FRONTEND_TYPES.SELECT
    },
    BINARY_BASE64: {
        id: 'BINARY_BASE64',
        name: 'BINARY_BASE64',
        frontendType: FRONTEND_TYPES.FILE
    },
    BINARY_URL: {
        id: 'BINARY_URL',
        name: 'BINARY_URL',
        frontendType: FRONTEND_TYPES.TEXT
    },
    BINARY_INFO: {
        id: 'BINARY_INFO',
        name: 'BINARY_INFO',
        frontendType: FRONTEND_TYPES.TEXT
    },
    UNIXTIME: {
        id: 'UNIXTIME',
        name: 'UNIXTIME',
        frontendType: FRONTEND_TYPES.TEXT
    },
    VIRTUAL_BACK_REFERENCE: {
        id: 'VIRTUAL_BACK_REFERENCE',
        name: 'VIRTUAL_BACK_REFERENCE',
        frontendType: FRONTEND_TYPES.TABLE
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

export default TYPES;

const findById = id => TYPES_AS_MAP.get(id);

export {
    findById
};