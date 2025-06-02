import slugifyUtils from '../../../common/utils/slugify';

import propertyUtils from './property';

const createUnsaved = (
    element,
    autofillSlug = false
) => {
    const unsavedElement = JSON.parse(JSON.stringify(element));
    
    unsavedElement.autofillSlug = autofillSlug;

    unsavedElement.customProperties && (unsavedElement.customProperties = Object.entries(unsavedElement.customProperties).map(([name, value]) => ({
        id: propertyUtils.createIndex(),
        name: name,
        value: value?.toString()
    })));

    return unsavedElement;
};

const create = (
    unsavedElement
) => {
    const element = JSON.parse(JSON.stringify(unsavedElement));

    delete element.autofillSlug;

    element.customProperties && (element.customProperties = element.customProperties.reduce((result, property) => {
        result[property.name] = propertyUtils.convertValueToType(property.value);
        return result;
    }, {}));

    return element;
};

const normalizeProperties = (
    element = {},
    metadata = {}
) => {
    !element.name && (element.name = '');
    !element.slug && (element.slug = '');

    if (element.autofillSlug && metadata.nameChanged) {
        element.slug = slugifyUtils.slugify(element.name);
    }

    if (element.customProperties && !element.customProperties.length) {
        delete element.customProperties;
    }

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.slug && (result.slug = 'Slug is required');

    return result;
};

const utils = {
    createUnsaved,
    create,
    normalizeProperties,
    validate
};

export default utils;