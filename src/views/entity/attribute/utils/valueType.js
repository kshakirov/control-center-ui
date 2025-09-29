import arrayDataTypeUtils from './arrayDataType';
import frontendTypeUtils from './frontendType';

const TYPES = {
    STRING: {
        id: 'STRING',
        name: 'STRING',
        frontendType: frontendTypeUtils.TYPES.TEXT
    },
    ARRAY: {
        id: 'ARRAY',
        name: 'ARRAY',
        frontendType: frontendTypeUtils.TYPES.TABLE
    },
    DECIMAL: {
        id: 'DECIMAL',
        name: 'DECIMAL',
        frontendType: frontendTypeUtils.TYPES.NUMBER
    },
    INTEGER: {
        id: 'INTEGER',
        name: 'INTEGER',
        frontendType: frontendTypeUtils.TYPES.NUMBER
    },
    NUMBER: {
        id: 'NUMBER',
        name: 'NUMBER',
        frontendType: frontendTypeUtils.TYPES.NUMBER
    },
    BOOLEAN: {
        id: 'BOOLEAN',
        name: 'BOOLEAN',
        frontendType: frontendTypeUtils.TYPES.CHECKBOX
    },
    REFERENCE: {
        id: 'REFERENCE',
        name: 'REFERENCE',
        frontendType: frontendTypeUtils.TYPES.MULTISELECT
    },
    OBJECT: {
        id: 'OBJECT',
        name: 'OBJECT',
        frontendType: frontendTypeUtils.TYPES.OBJECT
    },
    INSTANCE: {
        id: 'INSTANCE',
        name: 'INSTANCE',
        frontendType: frontendTypeUtils.TYPES.TEXT
    },
    ENUM: {
        id: 'ENUM',
        name: 'ENUM',
        frontendType: frontendTypeUtils.TYPES.SELECT
    },
    BINARY_BASE64: {
        id: 'BINARY_BASE64',
        name: 'BINARY_BASE64',
        frontendType: frontendTypeUtils.TYPES.FILE
    },
    BINARY_URL: {
        id: 'BINARY_URL',
        name: 'BINARY_URL',
        frontendType: frontendTypeUtils.TYPES.TEXT
    },
    BINARY_INFO: {
        id: 'BINARY_INFO',
        name: 'BINARY_INFO',
        frontendType: frontendTypeUtils.TYPES.TEXT
    },
    UNIXTIME: {
        id: 'UNIXTIME',
        name: 'UNIXTIME',
        frontendType: frontendTypeUtils.TYPES.TEXT
    },
    VIRTUAL_BACK_REFERENCE: {
        id: 'VIRTUAL_BACK_REFERENCE',
        name: 'VIRTUAL_BACK_REFERENCE',
        frontendType: frontendTypeUtils.TYPES.TABLE
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const isReferenceType = (
    typeId,
    arrayDataTypeId
) => typeId === TYPES.REFERENCE.id || (typeId === TYPES.ARRAY.id && arrayDataTypeId === arrayDataTypeUtils.TYPES.REFERENCE.id);

const utils = {
    TYPES,
    findById,
    isReferenceType
};

export default utils;