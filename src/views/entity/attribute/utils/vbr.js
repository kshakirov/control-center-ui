const getAvailableEntityTypes = (
    entityTypeIds = [],
    entityTypes = {}
) => Object.values((entityTypeIds || []).reduce((result, entityTypeId) => {
    (entityTypes[entityTypeId] || []).forEach(referencedEntityType => {
        if (!result[referencedEntityType.id]) {
            result[referencedEntityType.id] = {
                ...referencedEntityType
            };
        } else {
            result[referencedEntityType.id].attributes = [
                ...result[referencedEntityType.id].attributes,
                ...referencedEntityType.attributes
            ];
        }
    });

    return result;
}, {}));

const getAvailableEntityTypeAttributes = (
    entityTypes = [],
    referencedEntityTypeId
) => referencedEntityTypeId ? ((entityTypes || []).find(entityType => entityType.id === referencedEntityTypeId) || {}).attributes || [] : [];

const utils = {
    getAvailableEntityTypes,
    getAvailableEntityTypeAttributes
};

export default utils;