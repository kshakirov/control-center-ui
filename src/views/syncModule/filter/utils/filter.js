import slugifyUtils from '../../../common/utils/slugify';

import typeUtils from './type';

const createUnsavedFilter = (
    filter = {},
    autofillSlug = false
) => {
    const unsavedFilter = JSON.parse(JSON.stringify(filter));

    unsavedFilter.autofillSlug = autofillSlug;

    filter.conditions && (unsavedFilter.conditions = JSON.stringify(filter.conditions, undefined, ' '.repeat(4)));

    return unsavedFilter;
};

const createFilter = (
    unsavedFilter = {}
) => {
    const filter = JSON.parse(JSON.stringify(unsavedFilter));

    delete filter.autofillSlug;

    unsavedFilter.conditions && (filter.conditions = JSON.parse(unsavedFilter.conditions));

    return filter;
};

const normalizeProperties = (
    filter = {},
    metadata = {}
) => {
    !filter.name && (filter.name = '');
    !filter.slug && (filter.slug = '');

    if (filter.autofillSlug && metadata.nameChanged) {
        filter.slug = slugifyUtils.slugify(filter.name);
    }

    !filter.type && (filter.type = typeUtils.TYPES.OTHER.id);
    !filter.conditions && (filter.conditions = '{}');

    return filter;
};

const validate = (
    filter = {}
) => {
    const result = {};

    !filter.name && (result.name = 'Name is required');
    !filter.slug && (result.slug = 'Slug is required');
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