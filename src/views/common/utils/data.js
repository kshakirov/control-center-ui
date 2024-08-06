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

const convert = (
    type = CONVERT_TYPES.NONE,
    value
) => {
    if (type === CONVERT_TYPES.JSON) {
        return convertValue(() => {
            if (!value) {
                return '';
            }

            return typeof value === 'string' ? value : JSON.stringify(value);
        }, '');
    } else if (type === CONVERT_TYPES.STRING) {
        return convertValue(() => value.toString(), '');
    } else if (type === CONVERT_TYPES.NUMBER) {
        const newValue = convertValue(() => parseInt(value), 0);
        return isNaN(newValue) ? 0 : newValue;
    } else if (type === CONVERT_TYPES.DECIMAL) {
        const newValue = convertValue(() => parseFloat(value), 0.0);
        return isNaN(newValue) ? 0.0 : newValue;
    } else if (type === CONVERT_TYPES.BOOLEAN) {
        return convertValue(() => value.toString().toLowerCase() === 'true', false);
    }

    return value;
};

const utils = {
    CONVERT_TYPES,
    convert
};

export default utils;