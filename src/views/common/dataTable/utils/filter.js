import dataUtils from '../../utils/data';

import columnUtils from './column';
import rowUtils from './row';

const OPERATORS = {
    EQUALS: {
        id: 'equals',
        name: 'Equals'
    },
    HAS_VALUE: {
        id: 'has-value',
        name: 'Has Value'
    },
    NO_VALUE: {
        id: 'no-value',
        name: 'No Value'
    },
    CONTAINS: {
        id: 'contains',
        name: 'Contains'
    },
    IN: {
        id: 'in',
        name: 'In'
    }
};

const BOOLEAN_OPTIONS = {
    ANY: {
        id: 'any',
        name: 'Any'
    },
    TRUE: {
        id: 'true',
        name: 'Yes'
    },
    FALSE: {
        id: 'false',
        name: 'No'
    }
};

const SINGLE_SELECT_ANY_OPTION = {
    id: 'any',
    name: 'Any'
};

const DEFAULT_SINGLE = {};
const DEFAULT_ALL = {};

const DEFAULT_SINGLE_ON_CHANGE = () => {};
const DEFAULT_ALL_ON_CHANGE = () => {};

const isFilterable = (
    column = columnUtils.DEFAULT_SINGLE
) => {
    if (column.type === columnUtils.TYPES.ACTIONS) {
        return false;
    }

    return column.filterable !== undefined ? column.filterable : true;
};

const prepareOperators = (type = columnUtils.TYPES.STRING) => {
    if (type === columnUtils.TYPES.STRING) {
        return [
            OPERATORS.CONTAINS,
            OPERATORS.EQUALS,
            OPERATORS.IN,
            OPERATORS.HAS_VALUE,
            OPERATORS.NO_VALUE
        ];
    }

    if (type === columnUtils.TYPES.ARRAY) {
        return [
            OPERATORS.CONTAINS,
            OPERATORS.HAS_VALUE,
            OPERATORS.NO_VALUE
        ];
    }

    return [
        OPERATORS.EQUALS,
        OPERATORS.IN,
        OPERATORS.HAS_VALUE,
        OPERATORS.NO_VALUE
    ];
};

const prepareSingleSelectOptions = (
    column = columnUtils.DEFAULT_SINGLE
) => {
    const getOptionValue = columnUtils.resolveGetOptionValue(column);
    const getOptionLabel = columnUtils.resolveGetOptionLabel(column);

    const result = (column.valueOptions || []).map(valueOption => ({
        id: getOptionValue(valueOption),
        name: getOptionLabel(valueOption)
    }));

    result.unshift(SINGLE_SELECT_ANY_OPTION);

    return result;
};

const prepareInValues = (
    operator,
    value,
    transformer = value => value
) => {
    if (operator === OPERATORS.IN.id && Array.isArray(value)) {
        return value
            .map(transformer)
            .filter(inValue => !!inValue)
            .join('\n');
    }

    return transformer(value);
};

const prepareValue = (
    type = columnUtils.TYPES.STRING,
    operator,
    value
) => {
    if (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id) {
        return undefined;
    }

    if (type === columnUtils.TYPES.STRING || type === columnUtils.TYPES.ARRAY) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, inValue));
    }

    if (type === columnUtils.TYPES.NUMBER) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, inValue, ''));
    }

    if (type === columnUtils.TYPES.DECIMAL) {
        return prepareInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, inValue, ''));
    }

    if (type === columnUtils.TYPES.BOOLEAN) {
        if (value === true) {
            return BOOLEAN_OPTIONS.TRUE.id;
        }
    
        if (value === false) {
            return BOOLEAN_OPTIONS.FALSE.id;
        }
    
        return BOOLEAN_OPTIONS.ANY.id;
    }

    if (type === columnUtils.TYPES.DATE) {
        return {}; // TODO
    }

    if (type === columnUtils.TYPES.SINGLE_SELECT) {
        return value || SINGLE_SELECT_ANY_OPTION.id;
    }

    return value;
};

const prepare = (
    type = columnUtils.TYPES.STRING,
    filter = DEFAULT_SINGLE
) => ({
    ...filter,
    type: type,
    value: prepareValue(type, filter?.operator, filter?.value)
});

const extractInValues = (
    operator,
    value,
    transformer = value => value
) => {
    if (operator === OPERATORS.IN.id && typeof value === 'string') {
        return value.split('\n')
            .map(transformer)
            .filter(inValue => !!inValue);
    }

    return transformer(value);
};

const extractValue = (
    type = columnUtils.TYPES.STRING,
    operator,
    value
) => {
    if (operator === OPERATORS.HAS_VALUE.id || operator === OPERATORS.NO_VALUE.id) {
        return undefined;
    }

    if (type === columnUtils.TYPES.STRING || type === columnUtils.TYPES.ARRAY) {
        return extractInValues(operator, value);
    }

    if (type === columnUtils.TYPES.NUMBER) {
        return extractInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, inValue, null));
    }

    if (type === columnUtils.TYPES.DECIMAL) {
        return extractInValues(operator, value, inValue => dataUtils.convert(dataUtils.CONVERT_TYPES.DECIMAL, inValue, null));
    }

    if (type === columnUtils.TYPES.BOOLEAN) {
        if (value === BOOLEAN_OPTIONS.TRUE.id) {
            return true;
        }
    
        if (value === BOOLEAN_OPTIONS.FALSE.id) {
            return false;
        }
    
        return undefined;
    }

    if (type === columnUtils.TYPES.DATE) {
        return {}; // TODO
    }

    if (type === columnUtils.TYPES.SINGLE_SELECT) {
        return value === SINGLE_SELECT_ANY_OPTION.id ? undefined : value;
    }

    return value;
};

const isEmptyValue = (
    type = columnUtils.TYPES.STRING,
    value
) => {
    if (type === columnUtils.TYPES.BOOLEAN) {
        return value === undefined;
    }

    return !value;
};

const extract = (
    type = columnUtils.TYPES.STRING,
    filter = DEFAULT_SINGLE
) => {
    const extractedValue = extractValue(type, filter?.operator, filter?.value);
    if (isEmptyValue(type, extractedValue) && !filter?.operator) {
        return undefined;
    }

    return {
        ...filter,
        value: extractedValue
    };
};

const evaluateStringFilter = (
    filter = DEFAULT_SINGLE,
    value
) => {
    const operator = filter.operator || OPERATORS.CONTAINS.id;

    if (operator === OPERATORS.EQUALS.id) {
        return value === filter.value;
    }

    if (operator === OPERATORS.CONTAINS.id) {
        return value?.toString()?.toLowerCase()?.includes(filter.value?.toLowerCase());
    }
    
    if (operator === OPERATORS.IN.id) {
        return filter.value?.includes(value);
    }

    return false;
};

const evaluateNumberFilter = (
    filter = DEFAULT_SINGLE,
    value
) => {
    const operator = filter.operator || OPERATORS.EQUALS.id;

    if (operator === OPERATORS.EQUALS.id) {
        return value === filter.value;
    }
    
    if (operator === OPERATORS.IN.id) {
        return filter.value?.includes(value);
    }

    return false;
};

const evaluateArrayFilter = (
    filter = DEFAULT_SINGLE,
    value
) => {
    const operator = filter.operator || OPERATORS.CONTAINS.id;

    if (operator === OPERATORS.CONTAINS.id) {
        return value?.includes(filter.value);
    }

    return false;
};

const evaluateFilter = (
    column = columnUtils.DEFAULT_SINGLE,
    filter = DEFAULT_SINGLE,
    value
) => {
    const realValue = columnUtils.getRealValue(column, value);

    // General

    if (filter.operator === OPERATORS.HAS_VALUE.id) {
        return !!realValue;
    }

    if (filter.operator === OPERATORS.NO_VALUE.id) {
        return !realValue;
    }
    
    // Specific

    const type = column.type || columnUtils.DEFAULT_SINGLE.type;

    if (type === columnUtils.TYPES.STRING) {
        return evaluateStringFilter(filter, columnUtils.getFormattedValue(column, realValue));
    }

    if (type === columnUtils.TYPES.NUMBER || type === columnUtils.TYPES.DECIMAL) {
        return evaluateNumberFilter(filter, realValue);
    }

    if (type === columnUtils.TYPES.BOOLEAN) {
        return realValue === filter.value;
    }

    if (type === columnUtils.TYPES.DATE) {
        // TODO
    }

    if (type === columnUtils.TYPES.SINGLE_SELECT) {
        if (Array.isArray(realValue)) {
            return evaluateArrayFilter(filter, realValue);
        }

        return realValue === filter.value;
    }

    if (type === columnUtils.TYPES.ARRAY) {
        return evaluateArrayFilter(filter, realValue);
    }

    return true;
};

const filter = (
    columns = new Map(),
    filters = DEFAULT_ALL,
    source = rowUtils.DEFAULT_ALL
) => {
    const parsedFilters = Object.entries(filters);
    if (parsedFilters.length === 0) {
        return source;
    }

    return [
        ...source
    ].filter(sourceItem => {
        for (let i = 0; i < parsedFilters.length; i++) {
            const [
                field,
                filter
            ] = parsedFilters[i];

            const column = columns.get(field);
            if (column && !evaluateFilter(column, filter, rowUtils.getValue(sourceItem, column.field))) {
                return false;
            }
        }

        return true;
    });
};

const utils = {
    OPERATORS,
    BOOLEAN_OPTIONS,
    DEFAULT_SINGLE,
    DEFAULT_ALL,
    DEFAULT_SINGLE_ON_CHANGE,
    DEFAULT_ALL_ON_CHANGE,
    isFilterable,
    prepareOperators,
    prepareSingleSelectOptions,
    prepare,
    extract,
    filter
};

export default utils;