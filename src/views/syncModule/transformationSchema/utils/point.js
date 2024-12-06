import attributeChainUtils from '../../../common/utils/attributeChain';
import dataUtils from '../../../common/utils/data';

import entityPropertyUtils from './entityProperty';
import referenceUtils from './reference';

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
    typePredicator = () => true
) => {
    const type = findById(value.typeId);
    if (!type || !typePredicator(type)) {
        return create();
    }

    if (type === TYPES.ATTRIBUTE || type === TYPES.REFERENCE) {
        // Skip here. We have separate logic for this types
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
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    availableAttributes = [],
    value = {},
    oldValue = {}
) => {
    if (oldValue.typeId !== value.typeId && value.typeId === TYPES.ATTRIBUTE.id) {
        return {
            ...value,
            value: await attributeChainUtils.createChain(attributesResolver, availableAttributes)
        };
    }

    return value;
};


const init = point => {
    if (!point) {
        return undefined;
    }

    let value = point.value;

    if (point.typeId === TYPES.REFERENCE.id) {
        value = referenceUtils.init(point.value);
    }

    return {
        ...point,
        value
    };
};

const cleanup = point => {
    if (!point) {
        return;
    }

    if (point.typeId === TYPES.ATTRIBUTE.id) {
        attributeChainUtils.cleanup(point.value);
    }

    if (point.typeId === TYPES.REFERENCE.id) {
        referenceUtils.cleanup(point.value);
    }
};

const search = (
    point,
    searchText = '',
    entityTypes = new Map()
) => {
    if (!point) {
        return {};
    }

    if (point.typeId === TYPES.JSON_PATH.id && point.value?.toLowerCase()?.includes(searchText)) {
        return {
            value: true
        };
    } else if (point.typeId === TYPES.ATTRIBUTE.id) {
        const attributeResult = attributeChainUtils.search(point.value, searchText);

        if (Object.keys(attributeResult).length > 0) {
            return {
                value: attributeResult
            };
        }
    } else if (point.typeId === TYPES.ENTITY_PROPERTY.id && entityPropertyUtils.search(point.value, searchText)) {
        return {
            value: true
        };
    } else if (point.typeId === TYPES.REFERENCE.id && referenceUtils.search(point.value, searchText, entityTypes)) {
        return {
            value: true
        };
    }

    return {};
};

const utils = {
    TYPES,
    findById,
    create,
    normalize,
    normalizeAttribute,
    init,
    cleanup,
    search
};

export default utils;