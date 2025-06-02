import slugifyUtils from '../../../common/utils/slugify';

const createUnsaved = (
    original,
    autofillSlug = false
) => {
    const unsaved = JSON.parse(JSON.stringify(original));

    unsaved.autofillSlug = autofillSlug;

    return unsaved;
};

const create = (
    unsaved
) => {
    const forCreate = JSON.parse(JSON.stringify(unsaved));

    delete forCreate.autofillSlug;

    return forCreate;
};

const normalizeProperties = (
    element = {},
    systems = [],
    directions = [],
    topologies = [],
    metadata = {}
) => {
    !element.name && (element.name = '');
    !element.slug && (element.slug = '');

    if (element.autofillSlug && metadata.nameChanged) {
        element.slug = slugifyUtils.slugify(element.name);
    }

    if (element.sourceSystemId) {
        const system = systems.find(system => system.id === element.sourceSystemId);
        element.sourceSystemId = system ? system.id : undefined;
    }

    !element.sourceSystemId && (element.sourceSystemId = systems.length ? systems[0].id : '');

    if (element.targetSystemId) {
        const system = systems.find(system => system.id === element.targetSystemId);
        element.targetSystemId = system ? system.id : undefined;
    }

    !element.targetSystemId && (element.targetSystemId = systems.length ? systems[0].id : '');

    if (element.direction) {
        const direction = directions.find(direction => direction.value === element.direction);
        element.direction = direction ? direction.value : undefined;
    }

    !element.direction && (element.direction = directions.length ? directions[0].value : '');

    if (element.topologyId) {
        const topology = topologies.find(topology => topology.id === element.topologyId);
        element.topologyId = topology ? topology.id : undefined;
    }

    !element.topologyId && (element.topologyId = topologies.length ? topologies[0].id : '');

    return element;
};

const validate = (
    element = {}
) => {
    const result = {};

    !element.name && (result.name = 'Name is required');
    !element.slug && (result.slug = 'Slug is required');
    !element.sourceSystemId && (result.sourceSystemId = 'Source system is required');
    !element.targetSystemId && (result.targetSystemId = 'Target system is required');
    !element.direction && (result.direction = 'Direction is required');
    !element.topologyId && (result.topologyId = 'Topology is required');

    return result;
};

const utils = {
    createUnsaved,
    create,
    normalizeProperties,
    validate
};

export default utils;