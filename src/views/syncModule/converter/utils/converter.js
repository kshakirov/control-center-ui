import dataUtils from '../../../common/utils/data';
import slugifyUtils from '../../../common/utils/slugify';

import languageUtils from './language';
import typeUtils from './type';
import testUtils from './test';

const createUnsavedConverter = (
    converter = {},
    autofillSlug = false
) => {
    const unsavedConverter = JSON.parse(JSON.stringify(converter));

    unsavedConverter.autofillSlug = autofillSlug;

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

    delete converter.autofillSlug;

    converter.testArgs && (converter.testArgs = converter.testArgs.map(testArg => {
        delete testArg.id;
        return testArg;
    }));

    delete converter.testResults;
    delete converter.fileValidations;

    return converter;
};

const normalizeProperties = (
    converter = {},
    metadata = {}
) => {
    !converter.name && (converter.name = '');
    !converter.slug && (converter.slug = '');

    if (converter.autofillSlug && metadata.nameChanged) {
        converter.slug = slugifyUtils.slugify(converter.name);
    }

    !converter.language && (converter.language = languageUtils.LANGUAGES.JAVASCRIPT.id);
    !converter.type && (converter.type = typeUtils.TYPES.CONVERTER.id);
    
    if (converter.type === typeUtils.TYPES.FILE_VALIDATOR.id) {
        delete converter.testArgs;
        delete converter.testResults;
    } else {
        converter.testArgs && converter.testArgs.forEach(testArg => {
            if (testArg.typeId === testUtils.TYPES.JSON.id) {
                testArg.value = dataUtils.convert(dataUtils.CONVERT_TYPES.JSON, testArg.value);
            } else if (testArg.typeId === testUtils.TYPES.STRING.id) {
                testArg.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, testArg.value);
            } else if (testArg.typeId === testUtils.TYPES.NUMBER.id) {
                testArg.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, testArg.value);
            } else if (testArg.typeId === testUtils.TYPES.BOOLEAN.id) {
                testArg.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, testArg.value);
            } else {
                delete testArg.value;
            }
        });

        delete converter.fileName;
        delete converter.fileValidations;
    }

    return converter;
};

const validate = (
    converter = {}
) => {
    const result = {};

    !converter.name && (result.name = 'Name is required');
    !converter.slug && (result.slug = 'Slug is required');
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