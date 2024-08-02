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

const utils = {
    createIndex,
    create,
    createPointTypePredicator,
    init,
    cleanup
};

export default utils;