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

const cleanup = reference => {
    if (!reference) {
        return;
    }

    delete reference.entityTypeAttributes;

    attributeUtils.cleanup(reference.return);

    reference.criterias?.forEach(criteria => {
        delete criteria.id;

        attributeUtils.cleanup(criteria.key);

        if (criteria.operator === CRITERIA_OPERATORS.ATTRIBUTE.id) {
            attributeUtils.cleanup(criteria.value);
        }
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