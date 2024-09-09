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

const search = (
    rule,
    searchText = '',
    entityTypes = new Map(),
    converters = new Map()
) => {
    if (!rule) {
        return {};
    }

    const result = {};

    if (rule.converterIds?.length > 0) {
        const foundConverter = rule.converterIds.find(converterId => {
            const converter = converters.get(converterId);
            if (converter) {
                return converter.name?.toLowerCase()?.includes(searchText);
            }

            return false;
        });

        if (!!foundConverter) {
            result.converterIds = true;
        }
    }

    const inputsResult = {};

    rule.inputs?.forEach(input => {
        const inputResult = inputUtils.search(input, searchText, entityTypes);
        Object.keys(inputResult).length > 0 && (inputsResult[input.id] = inputResult);
    });

    Object.keys(inputsResult).length > 0 && (result.inputs = inputsResult);

    const outputResult = outputUtils.search(rule.output, searchText, entityTypes);
    Object.keys(outputResult).length > 0 && (result.output = outputResult);

    return result;
};

const utils = {
    createIndex,
    create,
    init,
    cleanup,
    search
};

export default utils;