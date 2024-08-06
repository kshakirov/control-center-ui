import dataUtils from '../../../common/utils/data';
import attributeValueTypeUtils from '../../../entity/attribute/utils/valueType';

import attributeUtils from './attribute';

const CRITERIA_OPERATORS = {
    JSON_PATH: {
        id: 'json-path',
        name: 'JSONPath'
    },
    VALUE: {
        id: 'value',
        name: 'Value'
    },
    ATTRIBUTE: {
        id: 'attribute',
        name: 'Attribute'
    }
};

const CRITERIA_OPERATORS_AS_MAP = Object.values(CRITERIA_OPERATORS).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findCriteriaOperatorById = id => CRITERIA_OPERATORS_AS_MAP.get(id);

let counter = 0;

const createCriteriaIndex = () => `schema-reference-criteria-${counter++}`;

const createCriteria = async (
    attributesResolver = () => Promise.resolve([]),
    availableAttributes = []
) => ({
    id: createCriteriaIndex(),
    key: await attributeUtils.createChain(attributesResolver, availableAttributes),
    operator: CRITERIA_OPERATORS.JSON_PATH.id,
    value: ''
});

const normalizeCriteria = async (
    attributesResolver = () => Promise.resolve([]),
    availableAttributes = [],
    criteria = {},
    oldCriteria = {}
) => {
    if (oldCriteria.operator !== criteria.operator) {
        if (criteria.operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
            return {
                ...criteria,
                value: await attributeUtils.createChain(attributesResolver, availableAttributes)
            };
        }
        
        if (oldCriteria.operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
            return {
                ...criteria,
                value: ''
            };
        }
    }

    return criteria;
};

const validate = (
    reference = {}
) => {
    const result = {};

    !reference.entityTypeId && (result.entityTypeId = 'Entity type is required');

    const criteriasResult = {};

    (reference.criterias || []).forEach(criteria => {
        const criteriaResult = {};

        (criteria.operator === CRITERIA_OPERATORS.JSON_PATH.id && !criteria.value) && (criteriaResult.value = 'Path is required');
        (criteria.operator === CRITERIA_OPERATORS.VALUE.id && !criteria.value) && (criteriaResult.value = 'Value is required');

        if (Object.keys(criteriaResult).length > 0) {
            criteriasResult[criteria.id] = criteriaResult;
        }
    });

    if (Object.keys(criteriasResult).length > 0) {
        result.criterias = criteriasResult;
    }

    return result;
};

const init = reference => {
    if (!reference) {
        return undefined;
    }

    return {
        ...reference,
        criterias: (reference.criterias || []).map(criteria => ({
            ...criteria,
            id: createCriteriaIndex()
        })),
    };
};

const cleanupCriteriaValue = (
    keyAttribute,
    operator = CRITERIA_OPERATORS.JSON_PATH.id,
    value
) => {
    if (operator === CRITERIA_OPERATORS.VALUE.id) {
        if (!keyAttribute) {
            return value;
        }

        if (keyAttribute.type === attributeValueTypeUtils.TYPES.INTEGER.id || keyAttribute.type === attributeValueTypeUtils.TYPES.REFERENCE.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, value);
        } else if (keyAttribute.type === attributeValueTypeUtils.TYPES.DECIMAL.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, value);
        } else if (keyAttribute.type === attributeValueTypeUtils.TYPES.BOOLEAN.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, value);
        }

        return value;
    } else if (operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
        attributeUtils.cleanup(value);
    }

    return value;
};

const cleanup = reference => {
    if (!reference) {
        return;
    }

    delete reference.entityTypeAttributes;

    attributeUtils.cleanup(reference.return);

    reference.criterias?.forEach(criteria => {
        const criteriaKeyAttributeId = criteria.key?.chain[0]?.attributeId;
        const criteriaKeyAttribute = criteria.key?.chain[0]?.availableAttributes?.find(attributeId => attributeId.id === criteriaKeyAttributeId);

        delete criteria.id;

        attributeUtils.cleanup(criteria.key);

        criteria.value = cleanupCriteriaValue(criteriaKeyAttribute, criteria.operator, criteria.value);
    });
};

const utils = {
    CRITERIA_OPERATORS,
    findCriteriaOperatorById,
    createCriteriaIndex,
    createCriteria,
    normalizeCriteria,
    validate,
    init,
    cleanup
};

export default utils;