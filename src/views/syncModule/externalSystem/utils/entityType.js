import systemTypeUtils from './systemType';

const TRIGGER_TYPES = {
    ON_DEMAND: {
        id: 'ON_DEMAND',
        name: 'On demand'
    },
    CRON: {
        id: 'CRON',
        name: 'Cron'
    },
    AUTOMATIC: {
        id: 'AUTOMATIC',
        name: 'Automatic'
    },
    NEVER: {
        id: 'NEVER',
        name: 'Never'
    }
};

const validate = (
    _type = systemTypeUtils.TYPES.AMAZON.id,
    element = {}
) => {
    const result = {};

    !element.id && (result.id = 'Id is required');
    !element.name && (result.name = 'Name is required');

    return result;
};

const utils = {
    TRIGGER_TYPES,
    validate
};

export default utils;