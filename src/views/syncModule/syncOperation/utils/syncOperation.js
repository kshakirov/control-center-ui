import dataUtils from '../../../common/utils/data';
import slugifyUtils from '../../../common/utils/slugify';

import argumentUtils from './argument';
import pipeUtils from './pipe';
import schemaUtils from './schema';
import sinceUtils from './since';
import typeUtils from './type';

const createUnsaved = (
    original,
    autofillSlug = false
) => {
    const unsaved = JSON.parse(JSON.stringify(original));

    unsaved.autofillSlug = autofillSlug;

    unsaved.customArgs && (unsaved.customArgs = Object.entries(unsaved.customArgs).map(([name, value]) => ({
        id: argumentUtils.createIndex(),
        typeId: (argumentUtils.parseType(value) || argumentUtils.TYPES.NONE).id,
        name: name,
        value: value
    })));

    unsaved.runSince = sinceUtils.create(unsaved.lastRun, unsaved.runSince);

    return unsaved;
};

const create = (
    unsaved
) => {
    const forCreate = JSON.parse(JSON.stringify(unsaved));

    delete forCreate.autofillSlug;

    forCreate.customArgs && (forCreate.customArgs = forCreate.customArgs.reduce((result, argument) => {
        result[argument.name] = argumentUtils.convertValueToType(
            argumentUtils.findTypeById(argument.typeId), argument.value);
        return result;
    }, {}));

    delete forCreate.lastRun;
    delete forCreate.runSince;
    delete forCreate.files;
    delete forCreate.fileValidations;

    return forCreate;
};

const createCopy = (
    element = {}
) => {
    const copy = JSON.parse(JSON.stringify(element));

    delete copy.id;
    delete copy.schedule;

    copy.name += ' Copy';
    copy.slug = slugifyUtils.slugify(copy.name);

    return copy;
};

const normalizeProperties = (
    element = {},
    pipes = [],
    entityTypes = [],
    schemas = [],
    filters = [],
    fileValidators = [],
    metadata = {}
) => {
    !element.type && (element.type = typeUtils.TYPES.OPERATION.id);
    !element.name && (element.name = '');
    !element.slug && (element.slug = '');

    if (element.autofillSlug && metadata.nameChanged) {
        element.slug = slugifyUtils.slugify(element.name);
    }
    
    // Operation
    if (element.type === typeUtils.TYPES.OPERATION.id) {
        let pipe = pipeUtils.getOneById(pipes, element.pipeId);
        if (!pipe && pipes.length > 0) {
            pipe = pipes[0];
        }
    
        element.pipeId = pipe ? pipe.id : '';

        if (element.entityTypeId) {
            const entityType = entityTypes.find(entityType => entityType.id === element.entityTypeId);
            element.entityTypeId = entityType ? entityType.id : undefined;
        }

        if (!element.schemaIds) {
            element.schemaIds = [];
        } else {
            const availableSchemaIds = schemaUtils.getAllByEntityTypeId(schemas, element.entityTypeId).map(schema => schema.id);
            element.schemaIds = element.schemaIds.filter(schemaId => availableSchemaIds.includes(schemaId));
        }

        (!element.batchSize || element.batchSize <= 0) && (element.batchSize = 1);

        if (!element.filterIds) {
            element.filterIds = [];
        } else {
            const availableFilterIds = filters.map(filter => filter.id);
            element.filterIds = element.filterIds.filter(filterId => availableFilterIds.includes(filterId));
        }

        // We allow these options for all types (temporary solution)
        /* if (!pipe || pipe.direction !== pipeUtils.DIRECTIONS.IMPORT.id) {
            delete element.updateOnly;
            delete element.joinArrays;
            delete element.requireApproval;
        } */

        // Attachments
        if (pipe && pipe.hasAttachments) {
            if (pipe.direction === pipeUtils.DIRECTIONS.IMPORT.id) {
                if (element.uploadValidatorId) {
                    const fileValidator = fileValidators.find(fileValidator => fileValidator.id === element.uploadValidatorId);
                    element.uploadValidatorId = fileValidator ? fileValidator.id : undefined;
                }

                if (!element.uploadValidatorId) {
                    delete element.useValidatedFile;
                }
            } else {
                delete element.uploadValidatorId;
                delete element.useValidatedFile;
                delete element.fileValidations;
            }
        } else {
            delete element.fileName;
            delete element.fileSheet;
            delete element.fileStartCell;
            delete element.files;
            delete element.uploadValidatorId;
            delete element.useValidatedFile;
            delete element.fileValidations;
        }
    } else {
        delete element.pipeId;
        delete element.entityTypeId;
        delete element.schemaIds;
        delete element.batchSize;
        delete element.filterIds;
        delete element.updateOnly;
        delete element.joinArrays;
        delete element.requireApproval;
        
        // Attachments
        delete element.fileName;
        delete element.fileSheet;
        delete element.fileStartCell;
        delete element.files;
        delete element.uploadValidatorId;
        delete element.useValidatedFile;
        delete element.fileValidations;
    }

    // Operations
    if (element.type === typeUtils.TYPES.OPERATIONS_LIST.id) {
        !element.operationIds && (element.operationIds = []);
    } else {
        delete element.operationIds;
    }

    element.customArgs && element.customArgs.forEach(argument => {
        if (argument.typeId === argumentUtils.TYPES.JSON.id) {
            argument.value = dataUtils.convert(dataUtils.CONVERT_TYPES.JSON, argument.value);
        } else if (argument.typeId === argumentUtils.TYPES.STRING.id) {
            argument.value = dataUtils.convert(dataUtils.CONVERT_TYPES.STRING, argument.value);
        } else if (argument.typeId === argumentUtils.TYPES.NUMBER.id) {
            argument.value = dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, argument.value);
        } else if (argument.typeId === argumentUtils.TYPES.BOOLEAN.id) {
            argument.value = dataUtils.convert(dataUtils.CONVERT_TYPES.BOOLEAN, argument.value);
        } else {
            delete argument.value;
        }
    });

    // Schedule
    !element.schedule && (element.schedule = {});
    !element.schedule.cron && (element.schedule.cron = '');
    !element.schedule.scheduled && (element.schedule.scheduled = false);
    !element.schedule.incremental && (element.schedule.incremental = false);

    return element;
};

const validate = (
    element = {},
    validateSchedule = false
) => {
    const result = {};

    !element.type && (result.type = 'Type is required');
    !element.name && (result.name = 'Name is required');
    !element.slug && (result.slug = 'Slug is required');

    // Operation
    if (element.type === typeUtils.TYPES.OPERATION.id) {
        !element.pipeId && (result.pipeId = 'Pipe is required');
        (!element.schemaIds || element.schemaIds.length === 0) && (result.schemaIds = 'At least one transformation schema is required');
        (!element.batchSize || element.batchSize <= 0) && (result.batchSize = 'Batch size must be greater than 0');
    }

    // Schedule
    if (validateSchedule) {
        !element.schedule?.cron && (result.schedule = {
            cron: 'Cron is required'
        });
    }

    return result;
};

const utils = {
    createUnsaved,
    create,
    createCopy,
    normalizeProperties,
    validate
};

export default utils;