import rowUtils from './row';

const DIRECTION = {
    UNSET: 'unset',
    ASC: 'asc',
    DESC: 'desc'
};

const DEFAULT_ALL = [];

const DEFAULT_ALL_ON_CHANGE = () => {};
const DEFAULT_SINGLE_ON_DIRECTION_CHANGE = () => {};

const sort = (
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
            
            const comparison = a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0;
            if (comparison !== 0) {
                return direction === DIRECTION.ASC ? comparison : -comparison;
            }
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