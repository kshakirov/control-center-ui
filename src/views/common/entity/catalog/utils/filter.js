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
//TODO I have to add without variants
const ENUM_ANY_OPTIONS = {
    id: 'any',
    name: 'Any'
};


const ENUM_NO_VALUE_OPTIONS = {
    id: 'no-value',
    name: 'No Value'
};


const ENUM_HAS_VALUE_OPTIONS = {
    id: 'has-value',
    name: 'Has Value'
};

const isEnumSpecialLabel = (label) => {
    return [ENUM_ANY_OPTIONS,  ENUM_NO_VALUE_OPTIONS, ENUM_HAS_VALUE_OPTIONS ]
        .map(e => e.name).includes(label);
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

    result.unshift(ENUM_ANY_OPTIONS, ENUM_NO_VALUE_OPTIONS, ENUM_HAS_VALUE_OPTIONS);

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
    if (typeId != TYPES.ENUM.id && (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id)) {
        return undefined;
    }

    if (typeId === TYPES.STRING.id || typeId === TYPES.ARRAY.id) {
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

    if (typeId === TYPES.ENUM.id) {
        return dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value, ENUM_ANY_OPTIONS.id, ENUM_NO_VALUE_OPTIONS.id, ENUM_HAS_VALUE_OPTIONS.id);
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
    if (typeId != TYPES.ENUM.id && (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id)) {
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

    if (typeId === TYPES.ENUM.id) {
        if(value === ENUM_NO_VALUE_OPTIONS.id ){
            return  OPERATORS.NO_VALUE.id;
        }
        else if(value === ENUM_HAS_VALUE_OPTIONS.id ){
            return   OPERATORS.HAS_VALUE.id;
        }
        else if(value === ENUM_ANY_OPTIONS.id ){
            return undefined;
        }
        return value;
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
        if(value === OPERATORS.NO_VALUE.id){
            filter.operator =  OPERATORS.NO_VALUE.id;
            return value;
        }
        
        else if(value === OPERATORS.HAS_VALUE.id){
            filter.operator =  OPERATORS.HAS_VALUE.id;
            return value;
        }
        else {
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
    let  extractedValue = extractValue(typeId, filter?.operator, filter?.value);
//TODO temporal solution to tweak enum special values: has value, no value
    extractedValue = transformEnumValue(typeId,filter,extractedValue);  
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
    extract,
    isEnumSpecialLabel
};

export default utils;
