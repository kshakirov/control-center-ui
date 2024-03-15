let enumValueCounter = 0;

const createIndex = () => `enum-value-${enumValueCounter++}`;

const utils = {
    createIndex
};

export default utils;