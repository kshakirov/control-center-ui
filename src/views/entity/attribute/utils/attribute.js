import valueTypeUtils from './valueType';
import arrayDataTypeUtils from './arrayDataType';
import frontendTypeUtils from './frontendType';
import enumValueUtils from './enumValue';
import propertyUtils from './property';
import vbrUtils from './vbr';

const createUnsavedAttribute = (
    attribute
) => {
    const unsavedAttribute = JSON.parse(JSON.stringify(attribute));

    unsavedAttribute.enumValues && (unsavedAttribute.enumValues = unsavedAttribute.enumValues.map(enumValue => ({
        id: enumValueUtils.createIndex(),
        value: enumValue
    })));

    unsavedAttribute.customProperties && (unsavedAttribute.customProperties = Object.entries(unsavedAttribute.customProperties).map(([name, value]) => ({
        id: propertyUtils.createIndex(),
        name: name,
        value: value?.toString()
    })));

    return unsavedAttribute;
};

const createAttribute = (
    unsavedAttribute
) => {
    const attribute = JSON.parse(JSON.stringify(unsavedAttribute));

    attribute.enumValues && (attribute.enumValues = attribute.enumValues.map(enumValue => enumValue.value));

    attribute.customProperties && (attribute.customProperties = attribute.customProperties.reduce((result, property) => {
        result[property.name] = propertyUtils.convertValueToType(property.value);
        return result;
    }, {}));

    return attribute;
};

const normalizeProperties = (
    attribute = {},
    entityTypes = [],
    vbrEntityTypes = {},
    metadata = {}
) => {
    !attribute.name && (attribute.name = '');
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

    if (attribute.customProperties && !attribute.customProperties.length) {
        delete attribute.customProperties;
    }

    return attribute;
};

const validate = (
    attribute = {}
) => {
    const result = {};

    !attribute.name && (result.name = 'Name is required');
    !attribute.type && (result.type = 'Type is required');
    !attribute.frontend && (result.frontend = 'Frontend is required');

    if (attribute.type === valueTypeUtils.TYPES.ARRAY.id) {
        !attribute.arrayDataType && (result.arrayDataType = 'Array data type is required');
    }

    if (valueTypeUtils.isReferenceType(attribute.type, attribute.arrayDataType)) {
        !attribute.referencedEntityTypeId && (result.referencedEntityType = 'Referenced entity type is required');
    }

    if (attribute.type === valueTypeUtils.TYPES.VIRTUAL_BACK_REFERENCE.id) {
        !attribute.referencedEntityTypeId && (result.vbrReferencedEntityType = 'Referenced entity type is required');
        !attribute.referencedAttributeId && (result.vbrReferencedAttribute = 'Referenced attribute is required');
    }

    return result;
};

const utils = {
    createUnsavedAttribute,
    createAttribute,
    normalizeProperties,
    validate
};

export default utils;