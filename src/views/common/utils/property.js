import dataUtils from './data';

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

let counter = 0;

const findTypeById = id => TYPES_AS_MAP.get(id);

const createIndex = () => `property-${counter++}`;

const convertValueToType = (type, value) => {
    switch (type) {
        case TYPES.NONE:
            return undefined;
        case TYPES.STRING:
            return value.toString();
        case TYPES.NUMBER:
            return Number(value.toString().replace(",", "."));
        case TYPES.BOOLEAN:
            return Boolean(value);
        case TYPES.JSON:
            return JSON.parse(value);
        case TYPES.EMPTY_STRING:
            return "";
        case TYPES.NULL:
            return null;
        default:
            if (value === undefined || !type) return undefined;
            if (value === null) return null;

            return undefined;
    }
};

const parseType = value => {
    if (value === undefined) return TYPES.NONE;
    if (value === null) return TYPES.NULL;
    if (value === "") return TYPES.EMPTY_STRING;
    
    if (typeof value === "string") return TYPES.STRING;
    if (typeof value === "boolean") return TYPES.BOOLEAN;
    if (typeof value === "number") return TYPES.NUMBER;
    if (typeof value === "object" || value.constructor === Array) return TYPES.JSON;

    return undefined;
};

const normalize = (
    properties = []
) => {
    properties.forEach(property => {
        if (property.typeId === TYPES.JSON.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.JSON, property.value);
        } else if (property.typeId === TYPES.STRING.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, property.value);
        } else if (property.typeId === TYPES.NUMBER.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, property.value);
        } else if (property.typeId === TYPES.BOOLEAN.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, property.value);
        } else {
            delete property.value;
        }
    });

    return properties;
};

const utils = {
    TYPES,
    findTypeById,
    createIndex,
    convertValueToType,
    parseType,
    normalize
};

export default utils;