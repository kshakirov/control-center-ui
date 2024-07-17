import pointUtils from './point';
import defaultUtils from './default';

let counter = 0;

const createIndex = () => `schema-input-${counter++}`;

const create = () => ({
    id: createIndex(),
    value: pointUtils.create(),
    default: defaultUtils.create()
});

const utils = {
    createIndex,
    create
};

export default utils;