const getAllByEntityTypeId = (
    schemas = [],
    entityTypeId = -1
) => entityTypeId > 0 ? schemas.filter(schema => schema.entityTypeId === entityTypeId) : schemas;

const utils = {
    getAllByEntityTypeId
};

export default utils;