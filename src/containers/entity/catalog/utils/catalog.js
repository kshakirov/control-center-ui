import axios from 'axios';

import {
    DEFAULT_PAGINATION
} from '../../../../views/common/entity/catalog/EntitiesCatalog';

import attributeChainUtils from '../../../../views/common/utils/attributeChain';
import attributeSetRoleUtils from '../../../../views/entity/attributeSet/utils/role';

const getSearchParams = (
    keys = []
) => {
    const url = new URL(window.location.href);

    return keys.reduce((result, key) => {
        result[key] = url.searchParams.get(key);
        return result;
    }, {});
}

const changeSearchParams = (params = {}) => {
    const url = new URL(window.location.href);

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            url.searchParams.set(key, value);
        } else {
            url.searchParams.delete(key);
        }
    });

    window.history.replaceState(window.history.state, '', url.href);
};

const parse = (
    value,
    transformer = value => value,
    defaultValue
) => {
    try {
        return value !== undefined && value !== null ? transformer(value) : defaultValue;
    } catch (error) {
        console.warn(`Can't parse value`, error); 
        return defaultValue;
    }
};

const getInitialEntityTypeId = () => parse(getSearchParams([
    'entityTypeId'
]).entityTypeId, parseInt, -1);

const getInitialAttributeSetId = () => parse(getSearchParams([
    'attributeSetId'
]).attributeSetId, parseInt, -1);

const getInitialMasks = () => parse(getSearchParams([
    'masks'
]).masks, JSON.parse, []);

const getInitialData = () => {
    const {
        entityTypeId,
        attributeSetId,
        masks,
        page,
        rowsPerPage,
        filters
    } = getSearchParams([
        'entityTypeId',
        'attributeSetId',
        'masks',
        'page',
        'rowsPerPage',
        'filters'
    ]);

    return {
        entityTypeId: parse(entityTypeId, parseInt, undefined),
        attributeSetId: parse(attributeSetId, parseInt, undefined),
        masks: parse(masks, JSON.parse, []),
        columns: [],
        filters: parse(filters, JSON.parse, {}),
        entities: [],
        pagination: {
            ...DEFAULT_PAGINATION,
            page: parse(page, parseInt, DEFAULT_PAGINATION.page),
            rowsPerPage: parse(rowsPerPage, parseInt, DEFAULT_PAGINATION.rowsPerPage)
        }
    };
};

const loadEntityTypes = () => axios.get('/entity-types')
    .then(({
        data
    }) => data || []);

const loadAttributeSets = entityTypeId => axios.get(`/entity/entity-type/${entityTypeId}/attribute-sets/entities`)
    .then(({
        data
    }) => data || []);

const loadData = async (
    entityTypeId = undefined,
    attributeSetId = undefined,
    masks = [],
    filters = {},
    pagination = DEFAULT_PAGINATION
) => axios.post(`/entity/entity-type/${entityTypeId}/entities`, {
    entityTypeId,
    attributeSetId,
    masks,
    filters,
    pagination
})
    .then(({
        data
    }) => data || {});

const loadEntityTypeAttributes = entityTypeId => axios.get(`/attributes/entity-type/${entityTypeId}`)
    .then(({
        data
    }) => data || []);

const loadMasksData = (
    entityTypeId = undefined,
    attributeSetId = undefined,
    masks = []
) => axios.post(`/attributeSets/entity-type/${entityTypeId}/masks-data`, {
    attributeSetId,
    masks
}).then(({
    data
}) => data);

const createAttributeSet = (
    entityTypeId = undefined,
    name = 'Custom',
    slug = 'custom',
    isDefault = false,
    attributeChains = []
) => axios.post('/attributeSets/new', {
    role: attributeSetRoleUtils.ROLES.ENTITY_CATALOG_VIEW.id,
    isPrivate: true,
    order: 0,
    version: 0,
    entityTypeIds: entityTypeId ? [
        entityTypeId
    ] : [],
    name,
    slug,
    isDefault,
    attributeChains: attributeChains.map(attributeChainUtils.cleanup)
}).then(({
    data
}) => data.attributeSet);

const updateAttributeSet = (
    attributeSetId = undefined,
    name = 'Custom',
    slug = 'custom',
    isDefault = false,
    attributeChains = []
) => axios.get(`/attributeSets/${attributeSetId}`).then(({
    data
}) => axios.put(`/attributeSets/${attributeSetId}`, {
    ...data.attributeSet,
    name,
    slug,
    isDefault,
    attributeChains: attributeChains.map(attributeChainUtils.cleanup)
})).then(({
    data
}) => data.attributeSet);

const saveAttributeSet = (
    attributeSetId = undefined,
    entityTypeId = undefined,
    name = 'Custom',
    slug = 'custom',
    isDefault = false,
    attributeChains = []
) => attributeSetId >= 0 ?
    updateAttributeSet(attributeSetId, name, slug, isDefault, attributeChains) :
    createAttributeSet(entityTypeId, name, slug, isDefault, attributeChains);

const prepareMasks = (
    attributeChains = []
) => attributeChains
    .map(attributeChain => (attributeChain.chain || [])
        .map(chainItem => chainItem?.attributeId)
        .filter(attributeId => !!attributeId && attributeId !== attributeChainUtils.ID_ATTRIBUTE.id)
        .join('_'))
    .filter(mask => mask.length > 0);

const runCSVExport = (
    entityTypeId = undefined,
    request = {}
) => axios.post(`/operations/${entityTypeId}/csv-export/run`, {
    ...request,
    entityTypeId
}).then(({
    data
}) => data?.operationId);

const loadCSVExports = entityTypeId => axios.get(`/operations/${entityTypeId}/csv-export/files?entityTypeId=${entityTypeId}`)
    .then(({
        data
    }) => data?.files || []);

const downloadCSVExport = (
    entityTypeId = undefined,
    fileName
) => {
    if (!fileName) {
        return Promise.reject('File name is required');
    }

    return axios.post(`/operations/${entityTypeId}/csv-export/files`, {
        fileName
    }, {
        responseType: 'blob'
    }).then(({
        data
    }) => ({
        data: data,
        fileName: fileName
    }));
};

const deleteCSVExport = (
    entityTypeId = undefined,
    fileName
) => {
    if (!fileName) {
        return Promise.reject('File name is required');
    }

    return axios.delete(`/operations/${entityTypeId}/csv-export/files`, {
        data: {
            fileName: fileName
        }
    });
};

const runCSVImport = (
    entityTypeId = undefined,
    file,
    request = {}
) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('request', JSON.stringify({
        ...request,
        entityTypeId
    }));

    return axios.post(`/operations/${entityTypeId}/csv-import/run`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        }
    }).then(({
        data
    }) => data?.operationId);
};

const createFavoriteContextData = (
    entityTypes = [],
    entityTypeId = -1,
    attributeSetId = -1,
    masks = [],
    filters = {}
) => {
    if (entityTypeId >= 0) {
        const entityType = entityTypes.find(entityType => entityType.id === entityTypeId);

        return {
            viewId: `entity/entities/entity-type-${entityTypeId}`,
            name: `Entities (${entityType?.name || entityTypeId})`,
            routeId: 'entities',
            routeSearchParameters: {
                entityTypeId,
                attributeSetId: attributeSetId >= 0 ? attributeSetId : undefined,
                masks: masks.length > 0 ? JSON.stringify(masks) : undefined,
                filters: Object.keys(filters).length > 0 ? JSON.stringify(filters) : undefined
            }
        };
    }

    return {
        viewId: 'entity/entities',
        name: 'Entities',
        routeId: 'entities'
    };
};

const utils = {
    getSearchParams,
    changeSearchParams,
    parse,
    getInitialEntityTypeId,
    getInitialAttributeSetId,
    getInitialMasks,
    getInitialData,
    loadEntityTypes,
    loadAttributeSets,
    loadData,
    loadEntityTypeAttributes,
    loadMasksData,
    saveAttributeSet,
    prepareMasks,
    runCSVExport,
    loadCSVExports,
    downloadCSVExport,
    deleteCSVExport,
    runCSVImport,
    createFavoriteContextData
};

export default utils;