import languageUtils from './language';
import typeUtils from './type';
import testUtils from './test';

const createUnsavedConverter = (
    converter = {}
) => {
    const unsavedConverter = JSON.parse(JSON.stringify(converter));

    unsavedConverter.testArgs && (unsavedConverter.testArgs = unsavedConverter.testArgs.map(testArg => ({
        ...testArg,
        id: testUtils.createArgsIndex()
    })));

    return unsavedConverter;
};

const createConverter = (
    unsavedConverter = {}
) => {
    const converter = JSON.parse(JSON.stringify(unsavedConverter));

    converter.testArgs && (converter.testArgs = converter.testArgs.map(testArg => {
        delete testArg.id;
        return testArg;
    }));

    delete converter.testResults;

    return converter;
};

const convertTestArgValue = (
    converter = () => undefined,
    defaultValue = undefined
) => {
    try {
        return converter();
    } catch (error) {
        return defaultValue;
    }
};

const normalizeProperties = (
    converter = {}
) => {
    !converter.name && (converter.name = '');
    !converter.language && (converter.language = languageUtils.LANGUAGES.JAVASCRIPT.id);
    !converter.type && (converter.type = typeUtils.TYPES.CONVERTER.id);
    
    converter.testArgs && converter.testArgs.forEach(testArg => {
        if (testArg.typeId === testUtils.TYPES.STRING.id || testArg.typeId === testUtils.TYPES.JSON.id) {
            testArg.value = convertTestArgValue(() => testArg.value.toString(), '');
        } else if (testArg.typeId === testUtils.TYPES.NUMBER.id) {
            testArg.value = convertTestArgValue(() => parseInt(testArg.value), 0);
            isNaN(testArg.value) && (testArg.value = 0);
        } else if (testArg.typeId === testUtils.TYPES.BOOLEAN.id) {
            testArg.value = convertTestArgValue(() => testArg.value.toString().toLowerCase() === 'true', false);
        } else {
            delete testArg.value;
        }
    });

    return converter;
};

const validate = (
    converter = {}
) => {
    const result = {};

    !converter.name && (result.name = 'Name is required');
    !converter.language && (result.language = 'Language is required');
    !converter.type && (result.type = 'Type is required');
    !converter.code && (result.code = 'Code is required');

    return result;
};

const utils = {
    createUnsavedConverter,
    createConverter,
    normalizeProperties,
    validate
};

export default utils;