import pointUtils from './point';
import inputUtils from './input';
import outputUtils from './output';

let counter = 0;

const createIndex = () => `schema-rule-${counter++}`;

const create = () => ({
    id: createIndex(),
    inputs: [
        inputUtils.create()
    ],
    output: pointUtils.create()
});

const init = rule => {
    if (!rule) {
        return undefined;
    }

    return ({
        ...rule,
        id: createIndex(),
        inputs: (rule.inputs || []).map(input => inputUtils.init(input)),
        output: outputUtils.init(rule.output)
    })
};

const cleanup = rule => {
    if (!rule) {
        return;
    }

    delete rule.id;

    rule.inputs?.forEach(input => inputUtils.cleanup(input));

    outputUtils.cleanup(rule.output);
};

const utils = {
    createIndex,
    create,
    init,
    cleanup
};

export default utils;