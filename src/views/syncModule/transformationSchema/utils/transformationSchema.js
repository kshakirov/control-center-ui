import dataUtils from '../../../common/utils/data';

import entityPropertyUtils from './entityProperty';
import pointUtils from './point';
import defaultUtils from './default';
import inputUtils from './input';
import ruleUtils from './rule';

const createUnsaved = (
    original
) => {
    const unsaved = JSON.parse(JSON.stringify(original));

    unsaved.schema && (unsaved.schema = unsaved.schema.map(rule => ({
        ...rule,
        inputs: (rule.inputs || []).map(input => ({
            ...input,
            id: inputUtils.createIndex()
        })),
        id: ruleUtils.createIndex()
    })))

    return unsaved;
};

const create = (
    unsaved
) => {
    const forCreate = JSON.parse(JSON.stringify(unsaved));

    forCreate.schema && (forCreate.schema = forCreate.schema.map(rule => {
        delete rule.id;

        rule.inputs = (rule.inputs || []).map(input => {
            delete input.id;
            return input;
        });

        return rule;
    }));

    return forCreate;
};

const normalizePointProperties = (
    value = {}
) => {
    if (value.typeId === pointUtils.TYPES.ATTRIBUTE.id) {
        delete value.value; // TODO
    } else if (value.typeId === pointUtils.TYPES.JSON_PATH.id) {
        value.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, value.value);
    } else if (value.typeId === pointUtils.TYPES.REFERENCE.id) {
        delete value.value; // TODO
    } else if (value.typeId === pointUtils.TYPES.ENTITY_PROPERTY.id) {
        value.value = (entityPropertyUtils.findById(value.value) || entityPropertyUtils.TYPES.UUID).id;
    } else {
        delete value.value;
    }
};

const normalizeProperties = (
    element = {},
    entityTypes = [],
    converters = []
) => {
    !element.name && (element.name = '');

    if (element.entityTypeId) {
        const entityType = entityTypes.find(entityType => entityType.id === element.entityTypeId);
        element.entityTypeId = entityType ? entityType.id : undefined;
    }

    !element.entityTypeId && (element.entityTypeId = entityTypes.length ? entityTypes[0].id : '');

    !element.schema?.length && (element.schema = []);

    element.schema.forEach(rule => {
        // Inputs
        !rule.inputs?.length && (rule.inputs = []);

        rule.inputs.forEach(input => {
            // Value
            !input.value && (input.value = pointUtils.create());
            normalizePointProperties(input.value);

            // Default
            !input.default && (input.default = defaultUtils.create());

            if (input.default.typeId === defaultUtils.TYPES.JSON.id) {
                input.default.value = dataUtils.convert(dataUtils.CONVERT_TYPES.JSON, input.default.value);
            } else if (input.default.typeId === defaultUtils.TYPES.STRING.id) {
                input.default.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, input.default.value);
            } else if (input.default.typeId === defaultUtils.TYPES.NUMBER.id) {
                input.default.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, input.default.value);
            } else if (input.default.typeId === defaultUtils.TYPES.BOOLEAN.id) {
                input.default.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, input.default.value);
            } else {
                delete input.default.value;
            }
        });

        if (!rule.converterIds) {
            rule.converterIds = [];
        } else {
            const availableConverterIds = converters.map(converter => converter.id);
            rule.converterIds = rule.converterIds.filter(converterId => availableConverterIds.includes(converterId));
        }

        // Output
        !rule.output && (rule.output = pointUtils.create());
        normalizePointProperties(rule.output);
    });

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.entityTypeId && (result.entityTypeId = 'Entity type is required');

    return result;
};

const utils = {
    createUnsaved,
    create,
    normalizeProperties,
    validate
};

export default utils;