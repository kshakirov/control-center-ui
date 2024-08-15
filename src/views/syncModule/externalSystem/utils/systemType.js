const TYPES = {
    GOLDEN_SOURCE: {
        id: 'goldenSource',
        name: 'Golden source'
    },
    REST: {
        id: 'rest',
        name: 'REST'
    },
    FILE: {
        id: 'file',
        name: 'File'
    },
    VIEW: {
        id: 'view',
        name: 'Elastic view'
    },
    OPEN_ERP: {
        id: 'openerp',
        name: 'OpenERP'
    },
    AMAZON: {
        id: 'amazon',
        name: 'Amazon'
    },
    MQ: {
        id: 'mq',
        name: 'Message broker'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const hasRestTemplates = id => id === TYPES.GOLDEN_SOURCE.id || id === TYPES.REST.id || id === TYPES.FILE.id || id === TYPES.VIEW.id || id === TYPES.MQ.id;

const utils = {
    TYPES,
    findById,
    hasRestTemplates
};

export default utils;