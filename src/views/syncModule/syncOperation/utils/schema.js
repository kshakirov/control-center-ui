const getAllByEntityTypeId = (
    schemas = [],
    entityTypeId = -1
) => schemas.filter(schema => schema.entityTypeId === entityTypeId);

const utils = {
    getAllByEntityTypeId
};

export default utils;