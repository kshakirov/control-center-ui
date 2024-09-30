import dataUtils from '../../../common/utils/data';

const TYPES = {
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
    DATE: {
        id: 'date',
        name: 'Date'
    },
    ENUM: {
        id: 'enum',
        name: 'Enum'
    },
    ARRAY: {
        id: 'array',
        name: 'Array'
    }
};

const OPERATORS = {
    EQUALS: {
        id: 'equals',
        name: 'Equals'
    },
    HAS_VALUE: {
        id: 'has-value',
        name: 'Has Value'
    },
    NO_VALUE: {
        id: 'no-value',
        name: 'No Value'
    },
    CONTAINS: {
        id: 'contains',
        name: 'Contains'
    },
    IN: {
        id: 'in',
        name: 'In'
    }
};

const BOOLEAN_VARIANTS = {
    ANY: {
        id: 'any',
        name: 'Any'
    },
    TRUE: {
        id: 'true',
        name: 'True'
    },
    FALSE: {
        id: 'false',
        name: 'False'
    }
};

const ENUM_ANY_OPTIONS = {
    id: 'any',
    name: 'Any'
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, role) => {
    result.set(role.id, role);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const prepareOperators = (typeId = TYPES.STRING.id) => {
    if (typeId === TYPES.STRING.id) {
        return [
            OPERATORS.CONTAINS,
            OPERATORS.EQUALS,
            OPERATORS.IN,
            OPERATORS.HAS_VALUE,
            OPERATORS.NO_VALUE
        ];
    }

    if (typeId === TYPES.ARRAY.id) {
        return [
            OPERATORS.CONTAINS,
            OPERATORS.HAS_VALUE,
            OPERATORS.NO_VALUE
        ];
    }

    return [
        OPERATORS.EQUALS,
        OPERATORS.IN,
        OPERATORS.HAS_VALUE,
        OPERATORS.NO_VALUE
    ];
};

const prepareEnumOptions = options => {
    const result = options?.map(option => ({
        id: option,
        name: option
    })) || [];

    result.unshift(ENUM_ANY_OPTIONS);

    return result;
};

const prepareValue = (
    typeId = TYPES.STRING.id,
    value
) => {
    if (typeId === TYPES.STRING.id || typeId === TYPES.ARRAY.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value);
    }

    if (typeId === TYPES.NUMBER.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, value, '');
    }

    if (typeId === TYPES.BOOLEAN.id) {
        if (value === true) {
            return BOOLEAN_VARIANTS.TRUE.id;
        }
    
        if (value === false) {
            return BOOLEAN_VARIANTS.FALSE.id;
        }
    
        return BOOLEAN_VARIANTS.ANY.id;
    }

    if (typeId === TYPES.DATE.id) {
        return {}; // TODO
    }

    if (typeId === TYPES.ENUM.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value, ENUM_ANY_OPTIONS.id);
    }

    return value;
};

const prepare = (
    typeId = TYPES.STRING.id,
    filter = {}
) => ({
    ...filter,
    value: prepareValue(typeId, filter?.value)
});

const extractValue = (
    typeId = TYPES.STRING.id,
    value
) => {
    if (typeId === TYPES.STRING.id || typeId === TYPES.ARRAY.id) {
        return value;
    }

    if (typeId === TYPES.NUMBER.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, value, undefined);
    }

    if (typeId === TYPES.BOOLEAN.id) {
        if (value === BOOLEAN_VARIANTS.TRUE.id) {
            return true;
        }
    
        if (value === BOOLEAN_VARIANTS.FALSE.id) {
            return false;
        }
    
        return undefined;
    }

    if (typeId === TYPES.DATE.id) {
        return {}; // TODO
    }

    if (typeId === TYPES.ENUM.id) {
        return value === ENUM_ANY_OPTIONS.id ? undefined : value;
    }

    return value;
};

const isEmptyValue = (
    typeId = TYPES.STRING.id,
    value
) => {
    if (typeId === TYPES.BOOLEAN.id) {
        return value === undefined;
    }

    return !value;
};

const extract = (
    typeId = TYPES.STRING.id,
    filter = {}
) => {
    const extractedValue = extractValue(typeId, filter?.value);
    if (isEmptyValue(typeId, extractedValue) && !filter?.operator) {
        return undefined;
    }

    return {
        ...filter,
        value: extractedValue
    };
};

const utils = {
    TYPES,
    OPERATORS,
    BOOLEAN_VARIANTS,
    findById,
    prepareOperators,
    prepareEnumOptions,
    prepare,
    extract
};

export default utils;