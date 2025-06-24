import dataUtils from '../../../common/utils/data';
import slugifyUtils from '../../../common/utils/slugify';

import directionUtils from './direction';
import pointUtils from './point';
import defaultUtils from './default';
import inputUtils from './input';
import outputUtils from './output';
import ruleUtils from './rule';

const createUnsaved = (
    original,
    autofillSlug = false
) => {
    const unsaved = JSON.parse(JSON.stringify(original));

    unsaved.autofillSlug = autofillSlug;

    unsaved.schema && (unsaved.schema = unsaved.schema.map(rule => ruleUtils.init(rule)))

    return unsaved;
};

const create = (
    unsaved
) => {
    const forCreate = JSON.parse(JSON.stringify(unsaved));

    delete forCreate.autofillSlug;

    forCreate.schema?.forEach(rule => ruleUtils.cleanup(rule));

    return forCreate;
};

const createCopy = (
    element = {}
) => {
    const copy = JSON.parse(JSON.stringify(element));

    delete copy.id;

    copy.name += ' Copy';
    copy.slug = slugifyUtils.slugify(copy.name);

    return copy;
};

const normalizeProperties = (
    element = {},
    entityTypes = [],
    converters = [],
    metadata = {}
) => {
    !element.name && (element.name = '');
    !element.slug && (element.slug = '');

    if (element.autofillSlug && metadata.nameChanged) {
        element.slug = slugifyUtils.slugify(element.name);
    }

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

    const inputPointTypePredicator = inputUtils.createPointTypePredicator(element.direction);
    const outputPointTypePredicator = outputUtils.createPointTypePredicator(element.direction);

    const availableConverterIds = converters.map(converter => converter.id);

    element.schema.forEach(rule => {
        // Inputs
        !rule.inputs?.length && (rule.inputs = []);

        rule.inputs.forEach(input => {
            // Value
            input.value = input.value ? pointUtils.normalize(input.value, inputPointTypePredicator) : pointUtils.create();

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
            rule.converterIds = rule.converterIds.filter(converterId => availableConverterIds.includes(converterId));
        }

        // Output
        rule.output = rule.output ? pointUtils.normalize(rule.output, outputPointTypePredicator) : pointUtils.create();
    });

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.slug && (result.slug = 'Slug is required');
    !element.direction && (result.direction = 'Direction is required');

    !element.entityTypeId && (result.entityTypeId = 'Entity type is required');

    if (element.direction === directionUtils.TYPES.INTERNAL.id) {
        !element.targetEntityTypeId && (result.targetEntityTypeId = 'Target entity type is required');
    }

    return result;
};

const search = (
    element = {},
    searchText = '',
    entityTypes = [],
    converters = []
) => {
    if (!searchText) {
        return {};
    }

    const preparedSearchText = searchText.toLowerCase();

    const entityTypesAsMapById = entityTypes.reduce((result, entityType) => {
        result.set(entityType.id, entityType);
        return result;
    }, new Map());

    const convertersAsMapById = converters.reduce((result, converter) => {
        result.set(converter.id, converter);
        return result;
    }, new Map());

    const result = {};

    element.schema?.forEach((rule, index) => {
        const ruleResult = ruleUtils.search(rule, preparedSearchText, entityTypesAsMapById, convertersAsMapById);

        Object.keys(ruleResult).length > 0 && (result[rule.id] = {
            ...ruleResult,
            index
        });
    });

    return result;
};

const utils = {
    createUnsaved,
    create,
    createCopy,
    normalizeProperties,
    validate,
    search
};

export default utils;