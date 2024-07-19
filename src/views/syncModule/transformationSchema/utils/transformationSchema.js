import dataUtils from '../../../common/utils/data';

import directionUtils from './direction';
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

const normalizeProperties = (
    element = {},
    entityTypes = [],
    converters = []
) => {
    !element.name && (element.name = '');
    !element.direction && (element.direction = directionUtils.TYPES.IMPORT.id);

    if (element.entityTypeId) {
        const entityType = entityTypes.find(entityType => entityType.id === element.entityTypeId);
        element.entityTypeId = entityType ? entityType.id : undefined;
    }

    !element.entityTypeId && (element.entityTypeId = entityTypes.length ? entityTypes[0].id : '');

    if (element.direction === directionUtils.TYPES.INTERNAL.id) {
        if (element.targetEntityTypeId) {
            const entityType = entityTypes.find(entityType => entityType.id === element.targetEntityTypeId);
            element.targetEntityTypeId = entityType ? entityType.id : undefined;
        }
    
        !element.targetEntityTypeId && (element.targetEntityTypeId = entityTypes.length ? entityTypes[0].id : '');
    } else {
        delete element.targetEntityTypeId;
    }
    
    !element.schema?.length && (element.schema = []);

    const isEntityTypesAvailableForInput = 
        element.direction === directionUtils.TYPES.EXPORT.id || element.direction === directionUtils.TYPES.INTERNAL.id;
    const isEntityTypesAvailableForOutput = 
        element.direction === directionUtils.TYPES.IMPORT.id || element.direction === directionUtils.TYPES.INTERNAL.id;

    element.schema.forEach(rule => {
        // Inputs
        !rule.inputs?.length && (rule.inputs = []);

        rule.inputs.forEach(input => {
            // Value
            input.value = input.value ? pointUtils.normalize(input.value, isEntityTypesAvailableForInput) : pointUtils.create();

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
        rule.output = rule.output ? pointUtils.normalize(rule.output, isEntityTypesAvailableForOutput) : pointUtils.create();
    });

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.direction && (result.direction = 'Direction is required');

    !element.entityTypeId && (result.entityTypeId = 'Entity type is required');

    if (element.direction === directionUtils.TYPES.INTERNAL.id) {
        !element.targetEntityTypeId && (result.targetEntityTypeId = 'Target entity type is required');
    }

    return result;
};

const utils = {
    createUnsaved,
    create,
    normalizeProperties,
    validate
};

export default utils;