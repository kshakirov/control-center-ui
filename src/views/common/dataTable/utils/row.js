const DEFAULT_SINGLE = {
    id: 'default'
};

const DEFAULT_ALL = [
];

const getId = row => row.id;

const getValue = (
    row = DEFAULT_SINGLE,
    field = undefined
) => {
    if (field?.includes('.')) {
        return field.split('.').reduce((value, fieldPath) => value && value[fieldPath], row);
    }
    
    return row[field];
};

const utils = {
    DEFAULT_SINGLE,
    DEFAULT_ALL,
    getId,
    getValue
};

export default utils;