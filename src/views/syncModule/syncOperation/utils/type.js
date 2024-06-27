const TYPES = {
    OPERATION: {
        id: 'operation',
        name: 'Operation'
    },
    OPERATIONS_LIST: {
        id: 'operations-list',
        name: 'Operations list'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const utils = {
    TYPES,
    findById
};

export default utils;