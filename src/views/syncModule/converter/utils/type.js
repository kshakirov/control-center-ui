// 'Converter', 'Validator', 'File Validator' - old id style, all other new style
const TYPES = {
    CONVERTER: {
        id: 'Converter',
        name: 'Converter'
    },
    POST_RESOLVING_CONVERTER: {
        id: 'POST_RESOLVING_CONVERTER',
        name: 'Post Resolving Converter'
    },
    PRE_RESOLVING_CONVERTER: {
        id: 'PRE_RESOLVING_CONVERTER',
        name: 'Pre Resolving Converter'
    },
    VALIDATOR: {
        id: 'Validator',
        name: 'Validator'
    },
    FILE_VALIDATOR: {
        id: 'File Validator',
        name: 'File Validator'
    },
    RULE_TRANSFORMER: {
        id: 'RULE_TRANSFORMER',
        name: 'Rule Transformer'
    },
    TYPE_CAST_CONVERTER: {
        id: 'TYPE_CAST_CONVERTER',
        name: 'Type Cast Converter'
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
