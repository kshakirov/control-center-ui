import attributeChainUtils from '../../../common/utils/attributeChain';
import dataUtils from '../../../common/utils/data';
import attributeValueTypeUtils from '../../../entity/attribute/utils/valueType';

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
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    availableAttributes = []
) => ({
    id: createCriteriaIndex(),
    key: await attributeChainUtils.createChain(attributesResolver, availableAttributes),
    operator: CRITERIA_OPERATORS.JSON_PATH.id,
    value: ''
});

const normalizeCriteria = async (
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    availableAttributes = [],
    criteria = {},
    oldCriteria = {}
) => {
    if (oldCriteria.operator !== criteria.operator) {
        if (criteria.operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
            return {
                ...criteria,
                value: await attributeChainUtils.createChain(attributesResolver, availableAttributes)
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
        criterias: (reference.criterias || []).map(({
            valueType, // Ignore
            ...criteria
        }) => ({
            ...criteria,
            id: createCriteriaIndex()
        })),
    };
};

const cleanupCriteriaValue = (
    attributeType = attributeValueTypeUtils.TYPES.STRING.id,
    operator = CRITERIA_OPERATORS.JSON_PATH.id,
    value
) => {
    if (operator === CRITERIA_OPERATORS.VALUE.id) {
        if (attributeType === attributeValueTypeUtils.TYPES.INTEGER.id || attributeType === attributeValueTypeUtils.TYPES.REFERENCE.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, value);
        } else if (attributeType === attributeValueTypeUtils.TYPES.DECIMAL.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, value);
        } else if (attributeType === attributeValueTypeUtils.TYPES.BOOLEAN.id) {
            return dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, value);
        }

        return value;
    } else if (operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
        attributeChainUtils.cleanup(value);
    }

    return value;
};

const extractCriteriaKeyAttributeType = (
    criteriaKey
) => {
    if (!criteriaKey || !criteriaKey.chain?.length) {
        return attributeValueTypeUtils.TYPES.STRING.id;
    }

    // First we try to take last chain item
    let criteriaKeyChainItem = criteriaKey.chain[criteriaKey.chain.length - 1];

    // If this is an ID attribute and this is not the last in the chain, then the previous item in the chain is taken
    if (criteriaKeyChainItem.attributeId === attributeChainUtils.ID_ATTRIBUTE.id && criteriaKey.chain.length > 1) {
        criteriaKeyChainItem = criteriaKey.chain[criteriaKey.chain.length - 2];
    }

    const criteriaKeyAttribute = criteriaKeyChainItem.availableAttributes?.find(attributeId => attributeId.id === criteriaKeyChainItem.attributeId);

    return criteriaKeyAttribute?.type || attributeValueTypeUtils.TYPES.STRING.id;
};

const cleanup = reference => {
    if (!reference) {
        return;
    }

    delete reference.entityTypeAttributes;

    attributeChainUtils.cleanup(reference.return);

    reference.criterias?.forEach(criteria => {
        const criteriaKeyAttributeType = extractCriteriaKeyAttributeType(criteria.key);

        delete criteria.id;

        attributeChainUtils.cleanup(criteria.key);

        criteria.value = cleanupCriteriaValue(criteriaKeyAttributeType, criteria.operator, criteria.value);

        if (criteria.operator === CRITERIA_OPERATORS.JSON_PATH.id || criteria.operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
            criteria.valueType = criteriaKeyAttributeType;
        }
    });
};

const search = (
    reference,
    searchText = '',
    entityTypes = new Map()
) => {
    if (!reference) {
        return false;
    }

    return entityTypes.get(reference.entityTypeId)
        ?.name
        ?.toLowerCase()
        ?.includes(searchText);
};

const utils = {
    CRITERIA_OPERATORS,
    findCriteriaOperatorById,
    createCriteriaIndex,
    createCriteria,
    normalizeCriteria,
    validate,
    init,
    cleanup,
    search
};

export default utils;