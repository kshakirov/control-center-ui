import columnUtils from './column';
import rowUtils from './row';

const DIRECTION = {
    UNSET: 'unset',
    ASC: 'asc',
    DESC: 'desc'
};

const DEFAULT_ALL = [];

const DEFAULT_ALL_ON_CHANGE = () => {};
const DEFAULT_SINGLE_ON_DIRECTION_CHANGE = () => {};

const evaluateSortComparisonValue = (
    aValue,
    bValue
) => {
    if (aValue === null || aValue === undefined) {
        return bValue === null || bValue === undefined ? 0 : -1;
    }

    if (bValue === null || bValue === undefined) {
        return 1;
    }

    return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
};

const evaluateSortComparison = (
    column = columnUtils.DEFAULT_SINGLE,
    aValue,
    bValue
) => {
    const aRealValue = columnUtils.getRealValue(column, aValue);
    const bRealValue = columnUtils.getRealValue(column, bValue);

    // Specific

    const type = column.type || columnUtils.DEFAULT_SINGLE.type;

    if (type === columnUtils.TYPES.STRING) {
        return evaluateSortComparisonValue(
            columnUtils.getFormattedValue(column, aRealValue),
            columnUtils.getFormattedValue(column, bRealValue));
    }

    return evaluateSortComparisonValue(aRealValue, bRealValue);
};

const evaluateSort = (
    column = columnUtils.DEFAULT_SINGLE,
    direction = DIRECTION.UNSET,
    aValue,
    bValue
) => {
    const comparison = evaluateSortComparison(column, aValue, bValue);
    if (comparison !== 0) {
        return direction === DIRECTION.ASC ? comparison : -comparison;
    }

    return comparison;
};

const sort = (
    columns = new Map(),
    sorts = DEFAULT_ALL,
    source = rowUtils.DEFAULT_ALL
) => {
    if (sorts.length === 0) {
        return source;
    }

    return [
        ...source
    ].sort((a, b) => {
        for (let i = 0; i < sorts.length; i++) {
            const {
                field,
                direction
            } = sorts[i];

            const column = columns.get(field);
            if (!column) {
                return 0;
            }
            
            return evaluateSort(
                column, direction, rowUtils.getValue(a, column.field), rowUtils.getValue(b, column.field))
        }

        return 0;
    });
};

const utils = {
    DIRECTION,
    DEFAULT_ALL,
    DEFAULT_ALL_ON_CHANGE,
    DEFAULT_SINGLE_ON_DIRECTION_CHANGE,
    sort
};

export default utils;