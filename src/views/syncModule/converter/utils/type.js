const TYPES = {
    CONVERTER: {
        id: 'converter',
        name: 'Converter'
    },
    POST_RESOLVING_CONVERTER: {
        id: 'post_resolving_converter',
        name: 'Post Resolving Converter'
    },
    PRE_RESOLVING_CONVERTER: {
        id: 'pre_resolving_converter',
        name: 'Pre Resolving Converter'
    },
    VALIDATOR: {
        id: 'validator',
        name: 'Validator'
    },
    FILE_VALIDATOR: {
        id: 'file validator',
        name: 'File Validator'
    },
    RULE_TRANSFORMER: {
        id: 'rule_transformer',
        name: 'Rule Transformer'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => id ? TYPES_AS_MAP.get(id.toLowerCase()) : undefined;

const utils = {
    TYPES,
    findById
};

export default utils;