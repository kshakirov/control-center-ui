import slugifyUtils from '../../../common/utils/slugify';
import propertyUtils from '../../../common/utils/property';

import valueTypeUtils from './valueType';
import arrayDataTypeUtils from './arrayDataType';
import frontendTypeUtils from './frontendType';
import enumValueUtils from './enumValue';
import vbrUtils from './vbr';

const createUnsavedAttribute = (
    attribute,
    autofillSlug = false
) => {
    const unsavedAttribute = JSON.parse(JSON.stringify(attribute));

    unsavedAttribute.autofillSlug = autofillSlug;

    unsavedAttribute.enumValues && (unsavedAttribute.enumValues = unsavedAttribute.enumValues.map(enumValue => ({
        id: enumValueUtils.createIndex(),
        value: enumValue
    })));

    unsavedAttribute.customProperties && (unsavedAttribute.customProperties = Object.entries(unsavedAttribute.customProperties).map(([name, value]) => ({
        id: propertyUtils.createIndex(),
        typeId: (propertyUtils.parseType(value) || propertyUtils.TYPES.NONE).id,
        name: name,
        value: value
    })));

    return unsavedAttribute;
};

const createAttribute = (
    unsavedAttribute
) => {
    const attribute = JSON.parse(JSON.stringify(unsavedAttribute));

    delete attribute.autofillSlug;

    attribute.enumValues && (attribute.enumValues = attribute.enumValues.map(enumValue => enumValue.value));

    attribute.customProperties && (attribute.customProperties = attribute.customProperties.reduce((result, property) => {
        result[property.name] = propertyUtils.convertValueToType(
            propertyUtils.findTypeById(property.typeId), property.value);
        return result;
    }, {}));

    return attribute;
};

const slugify = (
    type = valueTypeUtils.TYPES.STRING.id,
    firstEntityType = undefined,
    name = ''
) => slugifyUtils.slugify([type, firstEntityType?.slug, name]
    .filter(slugifyDataItem => !!slugifyDataItem)
    .join(slugifyUtils.SEPARATOR));

const normalizeProperties = (
    attribute = {},
    entityTypes = [],
    vbrEntityTypes = {},
    metadata = {}
) => {
    !attribute.name && (attribute.name = '');
    !attribute.slug && (attribute.slug = '');
    !attribute.description && (attribute.description = '');
    !attribute.type && (attribute.type = valueTypeUtils.TYPES.STRING.id);

    if (!attribute.frontend || !!metadata.typeChanged) {
        attribute.frontend = (valueTypeUtils.findById(attribute.type)?.frontendType || frontendTypeUtils.TYPES.TEXT).id;
    }

    const arrayType = attribute.type === valueTypeUtils.TYPES.ARRAY.id;
    if (arrayType) {
        !attribute.arrayDataType && (attribute.arrayDataType = arrayDataTypeUtils.TYPES.BINARY_BASE64.id);
    } else {
        delete attribute.arrayDataType;
    }

    const referenceType = valueTypeUtils.isReferenceType(attribute.type, attribute.arrayDataType);
    if (!referenceType && attribute.type !== valueTypeUtils.TYPES.VIRTUAL_BACK_REFERENCE.id) {
        delete attribute.referencedEntityTypeId;
    }

    if (referenceType) {
        if (attribute.referencedEntityTypeId) {
            const referencedEntityType = entityTypes.find(entityType => entityType.id === attribute.referencedEntityTypeId);
            attribute.referencedEntityTypeId = referencedEntityType ? referencedEntityType.id : undefined;
        }

        !attribute.referencedEntityTypeId && (attribute.referencedEntityTypeId = entityTypes.length ? entityTypes[0].id : '');
    }
    
    if (attribute.type === valueTypeUtils.TYPES.VIRTUAL_BACK_REFERENCE.id) {
        const vbrAvailableEntityTypes = vbrUtils.getAvailableEntityTypes(attribute.entityTypeIds, vbrEntityTypes);

        // Entity type
        if (attribute.referencedEntityTypeId) {
            const vbrReferencedEntityType = vbrAvailableEntityTypes.find(vbrEntityType => vbrEntityType.id === attribute.referencedEntityTypeId);
            attribute.referencedEntityTypeId = vbrReferencedEntityType ? vbrReferencedEntityType.id : undefined;
        }

        !attribute.referencedEntityTypeId && (attribute.referencedEntityTypeId = vbrAvailableEntityTypes.length ? vbrAvailableEntityTypes[0].id : '');
        
        // Attribute
        const vbrReferencedEntityTypeAttributes = vbrUtils.getAvailableEntityTypeAttributes(vbrAvailableEntityTypes, attribute.referencedEntityTypeId);
        if (attribute.referencedAttributeId) {
            const vbrReferencedEntityTypeAttribute = vbrReferencedEntityTypeAttributes.find(
                vbrReferencedEntityTypeAttribute => vbrReferencedEntityTypeAttribute.id === attribute.referencedAttributeId);
            attribute.referencedAttributeId = vbrReferencedEntityTypeAttribute ? vbrReferencedEntityTypeAttribute.id : undefined;
        }

        !attribute.referencedAttributeId && (attribute.referencedAttributeId = vbrReferencedEntityTypeAttributes.length ? vbrReferencedEntityTypeAttributes[0].id : '');
    } else {
        delete attribute.referencedAttributeId;
    }
    
    !attribute.entityTypeIds && (attribute.entityTypeIds = []);

    if (attribute.validatorIds && !attribute.validatorIds.length) {
        delete attribute.validatorIds;
    }

    const arrayOfEnumsType = arrayType && attribute.arrayDataType === arrayDataTypeUtils.TYPES.ENUM.id;
    if (attribute.type === valueTypeUtils.TYPES.ENUM.id || arrayOfEnumsType) {
        if (attribute.enumValues && !attribute.enumValues.length) {
            delete attribute.enumValues;
        }
    } else {
        delete attribute.enumValues;
    }

    if (attribute.customProperties?.length > 0) {
        attribute.customProperties = propertyUtils.normalize(attribute.customProperties);
    } else {
        delete attribute.customProperties;
    }

    if (attribute.autofillSlug && (metadata.nameChanged || metadata.typeChanged || metadata.entityTypeIdsChanged)) {
        attribute.slug = slugify(
            attribute.type,
            attribute.entityTypeIds?.length > 0 ? entityTypes.find(entityType => attribute.entityTypeIds.includes(entityType.id)) : undefined,
            attribute.name);
    }

    return attribute;
};

const validate = (
    attribute = {}
) => {
    const result = {};

    !attribute.name && (result.name = 'Name is required');
    !attribute.slug && (result.slug = 'Slug is required');
    !attribute.type && (result.type = 'Type is required');
    !attribute.frontend && (result.frontend = 'Frontend is required');

    const arrayType = attribute.type === valueTypeUtils.TYPES.ARRAY.id;
    if (arrayType) {
        !attribute.arrayDataType && (result.arrayDataType = 'Array data type is required');
    }

    if (valueTypeUtils.isReferenceType(attribute.type, attribute.arrayDataType)) {
        !attribute.referencedEntityTypeId && (result.referencedEntityType = 'Referenced entity type is required');
    }

    if (attribute.type === valueTypeUtils.TYPES.VIRTUAL_BACK_REFERENCE.id) {
        !attribute.referencedEntityTypeId && (result.vbrReferencedEntityType = 'Referenced entity type is required');
        !attribute.referencedAttributeId && (result.vbrReferencedAttribute = 'Referenced attribute is required');
    }

    const arrayOfEnumsType = arrayType && attribute.arrayDataType === arrayDataTypeUtils.TYPES.ENUM.id;
    if ((attribute.type === valueTypeUtils.TYPES.ENUM.id || arrayOfEnumsType) && attribute.enumValues) {
        const hasEmpty = attribute.enumValues.some(enumValue => (enumValue.value?.length || 0) === 0);

        const enumValuesDuplicates = Object
            .entries(attribute.enumValues.reduce((result, enumValue) => {
                result[enumValue.value] = (result[enumValue.value] || 0) + 1
                return result;
            }, []))
            .filter(([_value, count]) => count > 1)
            .map(([value, count]) => ({
                value,
                count
            }));
        
        let enumValuesMessages = [];

        hasEmpty && (enumValuesMessages.push('An empty value is not allowed'));

        enumValuesDuplicates.length > 0 && (enumValuesMessages.push(`Values duplicates found (${enumValuesDuplicates.map(({
            value
        }) => value).join(', ')})`));

        enumValuesMessages.length > 0 && (result.enumValues = enumValuesMessages.join('. '));
    }

    return result;
};

const utils = {
    createUnsavedAttribute,
    createAttribute,
    slugify,
    normalizeProperties,
    validate
};

export default utils;