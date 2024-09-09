import directionUtils from './direction';
import pointUtils from './point';
import defaultUtils from './default';

let counter = 0;

const createIndex = () => `schema-input-${counter++}`;

const create = () => ({
    id: createIndex(),
    value: pointUtils.create(),
    default: defaultUtils.create()
});

const createPointTypePredicator = (
    direction = directionUtils.TYPES.IMPORT.id
) => {
    const availableTypeIds = [
        pointUtils.TYPES.NONE.id,
        pointUtils.TYPES.JSON_PATH.id
    ];

    if (direction === directionUtils.TYPES.IMPORT.id || direction === directionUtils.TYPES.INTERNAL.id) {
        availableTypeIds.push(pointUtils.TYPES.REFERENCE.id);
    }

    if (direction === directionUtils.TYPES.EXPORT.id || direction === directionUtils.TYPES.INTERNAL.id) {
        availableTypeIds.push(
            pointUtils.TYPES.UUID.id,
            pointUtils.TYPES.ATTRIBUTE.id,
            pointUtils.TYPES.ENTITY_PROPERTY.id
        );
    }

    return type => type && availableTypeIds.includes(type.id);
}

const init = input => {
    if (!input) {
        return undefined;
    }

    return {
        ...input,
        value: pointUtils.init(input.value),
        id: createIndex()
    };
};

const cleanup = input => {
    if (!input) {
        return;
    }

    delete input.id;

    pointUtils.cleanup(input.value);
};

const search = (
    input,
    searchText = '',
    entityTypes = new Map()
) => {
    if (!input) {
        return {};
    }

    const result = {};

    const valueResult = pointUtils.search(input.value, searchText, entityTypes);
    Object.keys(valueResult).length > 0 && (result.value = valueResult);

    const defaultResult = defaultUtils.search(input.default, searchText);
    Object.keys(defaultResult).length > 0 && (result.default = defaultResult);

    return result;
};

const utils = {
    createIndex,
    create,
    createPointTypePredicator,
    init,
    cleanup,
    search
};

export default utils;