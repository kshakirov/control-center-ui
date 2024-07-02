import dateUtils from '../../../common/utils/date';

const TYPES = {
    FROM_BEGINNING: {
        id: 'from-beginning',
        name: 'From beginning'
    },
    LAST_RUN: {
        id: 'last-run',
        name: 'Last run'
    },
    MANUAL: {
        id: 'manual',
        name: 'Manual'
    },
    LAST_15_MINUTES: {
        id: 'last-15-minutes',
        name: 'Last 15 minutes'
    },
    LAST_30_MINUTES: {
        id: 'last-30-minutes',
        name: 'Last 30 minutes'
    },
    LAST_HOUR: {
        id: 'last-hour',
        name: 'Last hour'
    },
    LAST_DAY: {
        id: 'last-day',
        name: 'Last day'
    },
    TODAY: {
        id: 'today',
        name: 'Today'
    },
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findTypeById = id => TYPES_AS_MAP.get(id);

const resolveType = (
    lastRun = undefined,
    oldTypeId = undefined,
    newTypeId = undefined
) => {
    const newType = newTypeId ? findTypeById(newTypeId) : undefined;
    if (newType) {
        return newType;
    }

    const oldType = oldTypeId ? findTypeById(oldTypeId) : undefined;
    if (oldType) {
        return oldType;
    }

    return lastRun ? TYPES.LAST_RUN : TYPES.FROM_BEGINNING;
};

const HOURS_24_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

const resolveDate = (
    lastRun = undefined,
    type = TYPES.FROM_BEGINNING,
    oldDate = undefined,
    newDate = undefined
) => {
    switch (type) {
        case TYPES.FROM_BEGINNING:
            return dateUtils.UNIX_START_DATE;
        case TYPES.LAST_RUN:
            return lastRun ? dateUtils.parse(lastRun) : dateUtils.UNIX_START_DATE;
        case TYPES.MANUAL:
            return dateUtils.parse(newDate) || dateUtils.parse(oldDate) || dateUtils.now();
        case TYPES.LAST_15_MINUTES:
            return dateUtils.now().subtract(15, 'minutes');
        case TYPES.LAST_30_MINUTES:
            return dateUtils.now().subtract(30, 'minutes');
        case TYPES.LAST_HOUR:
            return dateUtils.now().subtract(1, 'hour');
        case TYPES.LAST_DAY:
            return dateUtils.now().subtract(1, 'day');
        case TYPES.TODAY:
            const now = dateUtils.now();
            return now.subtract(dateUtils.valueOf(now) % HOURS_24_IN_MILLISECONDS, 'milliseconds');
        default:
            return dateUtils.UNIX_START_DATE;
    }
};

const create = (
    lastRun = undefined,
    oldData = {},
    newDate = {}
) => {
    const type = resolveType(lastRun, oldData?.typeId, newDate?.typeId);

    return {
        typeId: type.id,
        date: resolveDate(lastRun, type, oldData?.date, newDate?.date)
    };
};

const utils = {
    TYPES,
    findTypeById,
    create
};

export default utils;