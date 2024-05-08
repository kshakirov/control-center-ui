import typeUtils from './type';

const createUnsavedFilter = (
    filter = {}
) => {
    const unsavedFilter = JSON.parse(JSON.stringify(filter));

    filter.conditions && (unsavedFilter.conditions = JSON.stringify(filter.conditions, undefined, ' '.repeat(4)));

    return unsavedFilter;
};

const createFilter = (
    unsavedFilter = {}
) => {
    const filter = JSON.parse(JSON.stringify(unsavedFilter));

    unsavedFilter.conditions && (filter.conditions = JSON.parse(unsavedFilter.conditions));

    return filter;
};

const normalizeProperties = (
    filter = {}
) => {
    !filter.name && (filter.name = '');
    !filter.type && (filter.type = typeUtils.TYPES.OTHER.id);
    !filter.conditions && (filter.conditions = '{}');

    return filter;
};

const validate = (
    filter = {}
) => {
    const result = {};

    !filter.name && (result.name = 'Name is required');
    !filter.type && (result.type = 'Type is required');

    try {
        JSON.parse(filter.conditions);
    } catch (error) {
        result.conditions = error.message;
    }

    return result;
};

const utils = {
    createUnsavedFilter,
    createFilter,
    normalizeProperties,
    validate
};

export default utils;