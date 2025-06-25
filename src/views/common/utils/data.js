const CONVERT_TYPES = {
    NONE: 'none',
    STRING: 'string',
    NUMBER: 'number',
    DECIMAL: 'decimal',
    BOOLEAN: 'boolean',
    JSON: 'json',
    EMPTY_STRING: 'emptyString',
    NULL: 'null'
};

const convertValue = (
    converter = () => undefined,
    defaultValue = undefined
) => {
    try {
        return converter();
    } catch (error) {
        return defaultValue;
    }
};

const UNDEFINED_DEFAULT_VALUE = '___UNDEFINED_DEFAULT_VALUE___';

const convert = (
    type = CONVERT_TYPES.NONE,
    value,
    defaultValue = UNDEFINED_DEFAULT_VALUE
) => {
    const hasDefaultValue = defaultValue !== UNDEFINED_DEFAULT_VALUE;

    if (type === CONVERT_TYPES.JSON) {
        return convertValue(() => {
            if (!value) {
                return '';
            }

            return typeof value === 'string' ? value : JSON.stringify(value, null, '\t');
        }, hasDefaultValue ? defaultValue : '');
    } else if (type === CONVERT_TYPES.STRING) {
        return convertValue(() => value.toString(), hasDefaultValue ? defaultValue : '');
    } else if (type === CONVERT_TYPES.NUMBER) {
        const calcDefaultValue = hasDefaultValue ? defaultValue : 0;
        const newValue = convertValue(() => parseInt(value), calcDefaultValue);
        return isNaN(newValue) ? calcDefaultValue : newValue;
    } else if (type === CONVERT_TYPES.DECIMAL) {
        const calcDefaultValue = hasDefaultValue ? defaultValue : 0.0;
        const newValue = convertValue(() => parseFloat(value), calcDefaultValue);
        return isNaN(newValue) ? calcDefaultValue : newValue;
    } else if (type === CONVERT_TYPES.BOOLEAN) {
        return convertValue(() => value.toString().toLowerCase() === 'true', hasDefaultValue ? defaultValue : false);
    }

    return value;
};

const arePrimitiveArraysEqual = (
    arr1 = [],
    arr2 = []
) => {
    if (arr1.length !== arr2.length) {
        return false;
    }
    
    return arr1.every((val, i) => val === arr2[i]);
};

const utils = {
    CONVERT_TYPES,
    convert,
    arePrimitiveArraysEqual
};

export default utils;