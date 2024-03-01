let propertiesCounter = 0;

const createIndex = () => `property-${propertiesCounter++}`;

const convertValueToType = value => {
    const isDecimal = value.match(/^(\d+(\.\d+)?)$/);
    if (isDecimal) {
        return Number(value);
    }

    const isBoolean = value.toLowerCase().match(/^true|false$/);
    if (isBoolean) {
        return Boolean(value);
    }

    return value;
};

const utils = {
    createIndex: createIndex,
    convertValueToType: convertValueToType
};

export default utils;