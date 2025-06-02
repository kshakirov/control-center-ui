import dataUtils from '../../../common/utils/data';
import slugifyUtils from '../../../common/utils/slugify';

import systemTypeUtils from './systemType';
import propertyUtils from './property';

const createUnsaved = (
    original,
    autofillSlug = false
) => {
    const unsaved = JSON.parse(JSON.stringify(original));

    unsaved.autofillSlug = autofillSlug;

    unsaved.properties && (unsaved.properties = unsaved.properties.map(property => ({
        ...property,
        id: propertyUtils.createIndex()
    })));

    return unsaved;
};

const create = (
    unsaved
) => {
    const forCreate = JSON.parse(JSON.stringify(unsaved));

    delete forCreate.autofillSlug;

    forCreate.properties?.forEach(property => delete property.id);

    return forCreate;
};

const normalizeProperties = (
    element = {},
    metadata = {}
) => {
    !element.name && (element.name = '');
    !element.slug && (element.slug = '');

    if (element.autofillSlug && metadata.nameChanged) {
        element.slug = slugifyUtils.slugify(element.name);
    }

    !element.type && (element.type = systemTypeUtils.TYPES.GOLDEN_SOURCE.id);

    if (element.type !== systemTypeUtils.TYPES.AMAZON.id) {
        !element.baseUrl && (element.baseUrl = '');
    } else {
        delete element.baseUrl;
    }

    if (element.type === systemTypeUtils.TYPES.OPEN_ERP.id) {
        !element.openERP && (element.openERP = {});
        !element.openERP.login && (element.openERP.login = '');
        !element.openERP.password && (element.openERP.password = '');
        !element.openERP.database && (element.openERP.database = '');

        try {
            element.openERP.batchSize = element.openERP.batchSize ? parseInt(element.openERP.batchSize) : 0;
            element.openERP.batchSize < 0 && (element.openERP.batchSize = 0);
        } catch (error) {
            element.openERP.batchSize = 0;
        }
    } else {
        delete element.openERP;
    }

    if (element.type === systemTypeUtils.TYPES.AMAZON.id) {
        !element.amazon && (element.amazon = {});
        !element.amazon.accessKey && (element.amazon.accessKey = '');
        !element.amazon.secretKey && (element.amazon.secretKey = '');
        !element.amazon.applicationName && (element.amazon.applicationName = '');
        !element.amazon.applicationVersion && (element.amazon.applicationVersion = '');
        !element.amazon.serviceUrl && (element.amazon.serviceUrl = '');
        !element.amazon.sellerId && (element.amazon.sellerId = '');
        !element.amazon.authToken && (element.amazon.authToken = '');
    } else {
        delete element.amazon;
    }

    if (element.type === systemTypeUtils.TYPES.MQ.id) {
        !element.mq && (element.mq = {});
        !element.mq.login && (element.mq.login = '');
        !element.mq.password && (element.mq.password = '');
        !element.mq.queue && (element.mq.queue = '');
    } else {
        delete element.mq;
    }

    element.properties && element.properties.forEach(property => {
        if (property.typeId === propertyUtils.TYPES.AUTO.id) {
            // Nothing to do
        } else if (property.typeId === propertyUtils.TYPES.STRING.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, property.value);
        } else if (property.typeId === propertyUtils.TYPES.NUMBER.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, property.value);
        } else if (property.typeId === propertyUtils.TYPES.BOOLEAN.id) {
            property.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, property.value);
        }
    });

    element.entityTypes && element.entityTypes.forEach(entityType => {
        entityType.customAttributes && entityType.customAttributes.forEach(customAttribute => {
            if (customAttribute.typeId === propertyUtils.TYPES.AUTO.id) {
                // Nothing to do
            } else if (customAttribute.typeId === propertyUtils.TYPES.STRING.id) {
                customAttribute.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, customAttribute.value);
            } else if (customAttribute.typeId === propertyUtils.TYPES.NUMBER.id) {
                customAttribute.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, customAttribute.value);
            } else if (customAttribute.typeId === propertyUtils.TYPES.BOOLEAN.id) {
                customAttribute.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, customAttribute.value);
            }
        });
    })

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.slug && (result.slug = 'Slug is required');
    !element.type && (result.type = 'System type is required');

    if (element.type !== systemTypeUtils.TYPES.AMAZON.id) {
        !element.baseUrl && (result.baseUrl = 'Base URL is required');
    }

    if (element.type === systemTypeUtils.TYPES.OPEN_ERP.id) {
        const openERPResult = {};

        !element.openERP?.login && (openERPResult.login = 'Login is required');
        !element.openERP?.password && (openERPResult.password = 'Password is required');
        !element.openERP?.database && (openERPResult.database = 'Database is required');
        (element.openERP?.batchSize || 0) <= 0 && (openERPResult.batchSize = 'Batch size is required');

        if (Object.keys(openERPResult).length > 0) {
            result.openERP = openERPResult;
        }
    }

    if (element.type === systemTypeUtils.TYPES.AMAZON.id) {
        const amazonResult = {};

        !element.amazon?.accessKey && (amazonResult.accessKey = 'Access key is required');
        !element.amazon?.secretKey && (amazonResult.secretKey = 'Secret key is required');
        !element.amazon?.applicationName && (amazonResult.applicationName = 'Application name is required');
        !element.amazon?.applicationVersion && (amazonResult.applicationVersion = 'Application version is required');
        !element.amazon?.serviceUrl && (amazonResult.serviceUrl = 'Service url is required');
        !element.amazon?.sellerId && (amazonResult.sellerId = 'Seller id is required');
        !element.amazon?.authToken && (amazonResult.authToken = 'Auth token is required');

        if (Object.keys(amazonResult).length > 0) {
            result.amazon = amazonResult;
        }
    }

    if (element.type === systemTypeUtils.TYPES.MQ.id) {
        const mqResult = {};

        !element.mq?.login && (mqResult.login = 'Login is required');
        !element.mq?.password && (mqResult.password = 'Password is required');
        !element.mq?.queue && (mqResult.queue = 'Queue is required');

        if (Object.keys(mqResult).length > 0) {
            result.mq = mqResult;
        }
    }

    return result;
};

const utils = {
    createUnsaved,
    create,
    normalizeProperties,
    validate
};

export default utils;