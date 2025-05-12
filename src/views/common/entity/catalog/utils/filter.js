import dataUtils from '../../../utils/data';
import dateUtils from '../../../utils/date';

const TYPES = {
    NONE: {
        id: 'none',
        name: 'None'
    },
    STRING: {
        id: 'string',
        name: 'String'
    },
    INTEGER: {
        id: 'integer',
        name: 'Integer'
    },
    DECIMAL: {
        id: 'decimal',
        name: 'Decimal'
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
    },
    FILE: {
        id: 'file',
        name: 'File'
    },
    CATEGORY: {
        id: 'cat',
        name: 'Category'
    }
};

const OPERATORS = {
    EQUALS: {
        id: 'equals',
        name: 'Equals'
    },
    HAS_VALUE: {
        id: 'has-value',
        name: 'Has value'
    },
    NO_VALUE: {
        id: 'no-value',
        name: 'No value'
    },
    CONTAINS: {
        id: 'contains',
        name: 'Contains'
    },
    IN: {
        id: 'in',
        name: 'In'
    },
    RANGE: {
        id: 'range',
        name: 'Range'
    },
    DESCENDANTS_OF: {
        id: 'descendants_of',
        name: 'Descendants of'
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

const ENUM_SPECIAL_OPTIONS = {
    ANY: {
        id: 'any',
        name: 'Any'
    },
    NO_VALUE: {
        id: 'no-value',
        name: 'No Value'
    },
    HAS_VALUE: {
        id: 'has-value',
        name: 'Has Value'
    }
};

const ENUM_SPECIAL_OPTIONS_AS_ARRAY = Array.from(Object.values(ENUM_SPECIAL_OPTIONS));
const ENUM_SPECIAL_OPTIONS_IDS = ENUM_SPECIAL_OPTIONS_AS_ARRAY.map(option => option.id);

const isEnumSpecialOption = id => ENUM_SPECIAL_OPTIONS_IDS.includes(id);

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

    if (typeId === TYPES.DATE.id) {
        return [
            OPERATORS.RANGE,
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

    if (typeId === TYPES.CATEGORY.id) {
        return [
            OPERATORS.CONTAINS,
            OPERATORS.EQUALS,
            OPERATORS.IN,
            OPERATORS.HAS_VALUE,
            OPERATORS.NO_VALUE,
            OPERATORS.DESCENDANTS_OF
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

    result.unshift(...ENUM_SPECIAL_OPTIONS_AS_ARRAY);

    return result;
};

const prepareInValues = (
    operator,
    value,
    transformer = value => value
) => {
    if (operator === OPERATORS.IN.id && Array.isArray(value)) {
        return value
            .map(transformer)
            .filter(inValue => !!inValue)
            .join('\n');
    }

    return transformer(value);
};

const prepareValue = (
    typeId = TYPES.STRING.id,
    operator,
    value
) => {
    if (typeId === TYPES.ENUM.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value, ENUM_SPECIAL_OPTIONS.ANY.id);
    }

    if (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id) {
        return undefined;
    }

    if (typeId === TYPES.STRING.id || typeId === TYPES.ARRAY.id || typeId === TYPES.CATEGORY.id) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, inValue));
    }

    if (typeId === TYPES.INTEGER.id) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, inValue, ''));
    }

    if (typeId === TYPES.DECIMAL.id) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, inValue, ''));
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
        return value?.from && value?.to ? {
            from: dateUtils.parse(value.from * 1000).toDate(),
            to: dateUtils.parse(value.to * 1000).toDate()
        } : undefined;
    }

    return value;
};

const prepare = (
    typeId = TYPES.STRING.id,
    filter = {}
) => ({
    ...filter,
    type: typeId,
    value: prepareValue(typeId, filter?.operator, filter?.value)
});

const extractInValues = (
    operator,
    value,
    transformer = value => value
) => {
    if (operator === OPERATORS.IN.id && typeof value === 'string') {
        return value.split('\n')
            .map(transformer)
            .filter(inValue => !!inValue);
    }

    return transformer(value);
};

const extractValue = (
    typeId = TYPES.STRING.id,
    operator,
    value
) => {
    if (typeId === TYPES.ENUM.id) {
        if (value === ENUM_SPECIAL_OPTIONS.ANY.id) {
            return undefined;
        }

        return value;
    }

    if (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id) {
        return undefined;
    }

    if (typeId === TYPES.STRING.id || typeId === TYPES.ARRAY.id) {
        return extractInValues(operator, value);
    }

    if (typeId === TYPES.INTEGER.id) {
        return extractInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, inValue, null));
    }

    if (typeId === TYPES.DECIMAL.id) {
        return extractInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, inValue, null));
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
        return value?.from && value?.to ? {
            from: dateUtils.parse(value.from).startOf('day').unix(),
            to: dateUtils.parse(value.to).endOf('day').unix()
        } : undefined;
    }

    if (typeId === TYPES.CATEGORY.id) {
        return extractInValues(operator, value, inValue => {
            const isNumber = !isNaN(Number(value));
            if (isNumber) {
                return dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, inValue, null);
            }

            return dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, inValue, null);
        });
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

const transformEnumValue = (
    typeId = TYPES.STRING.id,
    filter,
    value
) => {
    if (typeId === TYPES.ENUM.id) {
        if (value === ENUM_SPECIAL_OPTIONS.NO_VALUE.id) {
            filter.operator = OPERATORS.NO_VALUE.id;
            return value;
        } else if (value === ENUM_SPECIAL_OPTIONS.HAS_VALUE.id) {
            filter.operator = OPERATORS.HAS_VALUE.id;
            return value;
        } else {
            delete filter.operator;
            return value;
        }
    }

    return value;
};

const extract = (
    typeId = TYPES.STRING.id,
    filter = {}
) => {
    // TODO: temporal solution to tweak enum special values: has value, no value
    const extractedValue = transformEnumValue(
        typeId, filter, extractValue(typeId, filter?.operator, filter?.value));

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
    isEnumSpecialOption,
    prepareEnumOptions,
    prepare,
    extract
};

export default utils