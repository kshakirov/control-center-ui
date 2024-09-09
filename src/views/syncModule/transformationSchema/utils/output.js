import attributeValueTypeUtils from '../../../entity/attribute/utils/valueType';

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

const init = ({
    valueType, // Ignore
    ...output
}) => {
    if (!output) {
        return undefined;
    }

    return pointUtils.init(output);
};

const getLastAttributeType = output => {
    if (output.typeId !== pointUtils.TYPES.ATTRIBUTE.id) {
        return undefined;
    }

    const chainLastItem = output.value.chain.at(-1);
    const outputAttributeId = chainLastItem?.attributeId;
    const outputAttribute = chainLastItem?.availableAttributes?.find(attributeId => attributeId.id === outputAttributeId);
    
    if (!outputAttribute) {
        return undefined;
    }

    if (outputAttribute.type === attributeValueTypeUtils.TYPES.ARRAY.id) {
        if (outputAttribute.referencedEntityTypeId) {
            return attributeValueTypeUtils.TYPES.INTEGER.id;
        }

        return undefined;
    }

    return outputAttribute.type;
};

const cleanup = output => {
    if (!output) {
        return;
    }

    const outputAttributeType = getLastAttributeType(output);

    pointUtils.cleanup(output);

    output.valueType = outputAttributeType;
};

const search = (
    output,
    searchText = '',
    entityTypes = new Map()
) => pointUtils.search(output, searchText, entityTypes);

const utils = {
    createPointTypePredicator,
    init,
    cleanup,
    search
};

export default utils;