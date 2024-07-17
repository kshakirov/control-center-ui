import inputUtils from './input';
import pointUtils from './point';

let counter = 0;

const createIndex = () => `schema-rule-${counter++}`;

const create = () => ({
    id: createIndex(),
    inputs: [
        inputUtils.create()
    ],
    output: pointUtils.create()
});

const utils = {
    createIndex,
    create
};

export default utils;