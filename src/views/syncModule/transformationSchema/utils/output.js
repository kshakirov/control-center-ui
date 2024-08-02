import directionUtils from './direction';
import pointUtils from './point';

const createPointTypePredicator = (
    direction = directionUtils.TYPES.IMPORT.id
) => {
    const availableTypeIds = [
        pointUtils.TYPES.NONE.id,
        pointUtils.TYPES.JSON_PATH.id
    ];

    if (directionUtils.TYPES.IMPORT.id || direction === directionUtils.TYPES.INTERNAL.id) {
        availableTypeIds.push(
            pointUtils.TYPES.UUID.id,
            pointUtils.TYPES.ATTRIBUTE.id,
            pointUtils.TYPES.ENTITY_PROPERTY.id
        );
    }

    return type => type && availableTypeIds.includes(type.id);
}

const init = output => {
    if (!output) {
        return undefined;
    }

    return pointUtils.init(output);
};

const cleanup = output => {
    if (!output) {
        return;
    }

    pointUtils.cleanup(output);
};

const utils = {
    createPointTypePredicator,
    init,
    cleanup
};

export default utils;