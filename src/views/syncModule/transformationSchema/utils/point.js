import dataUtils from '../../../common/utils/data';

import entityPropertyUtils from './entityProperty';
import attributeUtils from './attribute';

const TYPES = {
    NONE: {
        id: 'none',
        name: 'None'
    },
    JSON_PATH: {
        id: 'json-path',
        name: 'JSONPath'
    },
    UUID: {
        id: 'uuid',
        name: 'PIMS ID',
        availableForEntityOnly: true
    },
    ATTRIBUTE: {
        id: 'attribute',
        name: 'Attribute',
        availableForEntityOnly: true
    },
    ENTITY_PROPERTY: {
        id: 'entity-property',
        name: 'Entity property',
        availableForEntityOnly: true
    },
    REFERENCE: {
        id: 'reference',
        name: 'Reference',
        availableForEntityOnly: true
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

const normalize = (
    value = {},
    entityTypesAvailable = false
) => {
    const type = findById(value.typeId);
    if (!type || (!entityTypesAvailable && type.availableForEntityOnly)) {
        return create();
    }

    if (type === TYPES.ATTRIBUTE || type === TYPES.REFERENCE) {
        // Skip here. We have separate methods for this types
        return value;
    }

    let newValue = undefined;

    if (type === TYPES.JSON_PATH) {
        newValue = typeof value.value !== 'object' ? dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value.value) : undefined;
    } else if (type === TYPES.ENTITY_PROPERTY) {
        newValue = (entityPropertyUtils.findById(value.value) || entityPropertyUtils.TYPES.UUID).id;
    }

    return {
        ...value,
        value: newValue
    };
};

const normalizeAttribute = async (
    attributesResolver = () => Promise.resolve([]),
    availableAttributes = [],
    value = {},
    oldValue = {}
) => {
    if (oldValue.typeId !== value.typeId && value.typeId === TYPES.ATTRIBUTE.id) {
        return {
            ...value,
            value: await attributeUtils.createChain(attributesResolver, availableAttributes,)
        };
    }

    return value;
};

const utils = {
    TYPES,
    findById,
    create,
    normalize,
    normalizeAttribute
};

export default utils;