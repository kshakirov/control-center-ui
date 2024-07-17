const TYPES = {
    NONE: {
        id: 'none',
        name: 'None'
    },
    ATTRIBUTE: {
        id: 'attribute',
        name: 'Attribute'
    },
    UUID: {
        id: 'uuid',
        name: 'PIMS ID'
    },
    JSON_PATH: {
        id: 'json-path',
        name: 'JSONPath'
    },
    REFERENCE: {
        id: 'reference',
        name: 'Reference'
    },
    ENTITY_PROPERTY: {
        id: 'entity-property',
        name: 'Entity property'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const create = () => ({
    typeId: TYPES.NONE.id
});

const utils = {
    TYPES,
    findById,
    create
};

export default utils;