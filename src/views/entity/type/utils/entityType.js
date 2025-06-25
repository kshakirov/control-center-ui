import slugifyUtils from '../../../common/utils/slugify';
import propertyUtils from '../../../common/utils/property';

const createUnsaved = (
    element,
    autofillSlug = false
) => {
    const unsavedElement = JSON.parse(JSON.stringify(element));
    
    unsavedElement.autofillSlug = autofillSlug;

    unsavedElement.customProperties && (unsavedElement.customProperties = Object.entries(unsavedElement.customProperties).map(([name, value]) => ({
        id: propertyUtils.createIndex(),
        typeId: (propertyUtils.parseType(value) || propertyUtils.TYPES.NONE).id,
        name: name,
        value: value
    })));

    return unsavedElement;
};

const create = (
    unsavedElement
) => {
    const element = JSON.parse(JSON.stringify(unsavedElement));

    delete element.autofillSlug;

    element.customProperties && (element.customProperties = element.customProperties.reduce((result, property) => {
        result[property.name] = propertyUtils.convertValueToType(
            propertyUtils.findTypeById(property.typeId), property.value);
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

    if (element.customProperties?.length > 0) {
        element.customProperties = propertyUtils.normalize(element.customProperties);
    } else {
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