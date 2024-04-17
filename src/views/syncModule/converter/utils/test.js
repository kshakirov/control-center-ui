import axios from 'axios';

import languageUtils from './language';

const TYPES = {
    NONE: {
        id: 'none',
        name: 'None'
    },
    STRING: {
        id: 'string',
        name: 'String'
    },
    NUMBER: {
        id: 'number',
        name: 'Number'
    },
    BOOLEAN: {
        id: 'boolean',
        name: 'Boolean'
    },
    JSON: {
        id: 'json',
        name: 'JSON'
    },
    EMPTY_STRING: {
        id: 'emptyString',
        name: 'Empty String'
    },
    NULL: {
        id: 'null',
        name: 'Null'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

let argsCounter = 0;
let resultsCounter = 0;

const findById = id => TYPES_AS_MAP.get(id);

const createArgsIndex = () => `test-arg-${argsCounter++}`;
const createResultIndex = () => `test-result-${resultsCounter++}`;

const convertArg = (type, value) => {
    switch (type) {
        case TYPES.NONE:
            return undefined;
        case TYPES.STRING:
            return value.toString();
        case TYPES.NUMBER:
            return Number(value.toString().replace(",", "."));
        case TYPES.BOOLEAN:
            return Boolean(value);
        case TYPES.JSON:
            return JSON.parse(value);
        case TYPES.EMPTY_STRING:
            return "";
        case TYPES.NULL:
            return null;
        default:
            if (value === undefined || !type) return undefined;
            if (value === null) return null;

            return undefined;
    }
};

const parseType = value => {
    if (value === undefined) return TYPES.NONE;
    if (value === null) return TYPES.NULL;
    if (value === "") return TYPES.EMPTY_STRING;
    
    if (typeof value === "string") return TYPES.STRING;
    if (typeof value === "boolean") return TYPES.BOOLEAN;
    if (typeof value === "number") return TYPES.NUMBER;
    if (typeof value === "object" || value.constructor === Array) return TYPES.JSON;

    return undefined;
};

const run = async (
    language = languageUtils.LANGUAGES.JAVASCRIPT.id,
    name = undefined,
    code = undefined,
    args = []
) => {
    let convertedArgs;

    try {
        convertedArgs = args.map(arg => convertArg(findById(arg.typeId), arg.value))
    } catch (error) {
        return {
            id: createResultIndex(),
            success: false,
            value: `Problem with arguments: ${error.message}`
        };
    }

    return axios.post('/sync-module/converters/test', {
        converter: {
            language: language,
            name: name,
            code: code
        },
        arguments: convertedArgs
    }).then(({
        data
    }) => {
        let value;

        if (data.status === 200) {
            switch (parseType(data.result)) {
                case undefined:
                    value = 'undefined';
                    break;
                case TYPES.NULL:
                    value = 'null';
                    break;
                case TYPES.JSON:
                    value = JSON.stringify(data.result);
                    break;
                default:
                    value = String(data.result);
            }
        } else {
            value = data.errors && data.errors.length ? data.errors[0] : 'Failed to execute the script';
        }

        return {
            id: createResultIndex(),
            success: data.status === 200,
            value: value
        };
    });
};

const utils = {
    TYPES,
    findById,
    createArgsIndex,
    createResultIndex,
    run
};

export default utils;