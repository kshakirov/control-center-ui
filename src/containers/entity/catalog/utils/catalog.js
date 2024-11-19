import axios from 'axios';

import {
    DEFAULT_PAGINATION
} from '../../../../views/common/entity/catalog/EntitiesCatalog';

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

const getInitialData = () => {
    const {
        entityTypeId,
        attributeSetId,
        page,
        rowsPerPage,
        filters
    } = getSearchParams([
        'entityTypeId',
        'attributeSetId',
        'page',
        'rowsPerPage',
        'filters'
    ]);

    return {
        entityTypeId: parse(entityTypeId, parseInt, undefined),
        attributeSetId: parse(attributeSetId, parseInt, undefined),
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

const loadEntityTypes = () => axios.get('/entity-types/shorten')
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
) => axios.post('/entity/entities', {
    entityTypeId,
    attributeSetId,
    masks,
    filters,
    pagination
})
    .then(({
        data
    }) => data || []);

const utils = {
    getSearchParams,
    changeSearchParams,
    parse,
    getInitialEntityTypeId,
    getInitialAttributeSetId,
    getInitialData,
    loadEntityTypes,
    loadAttributeSets,
    loadData
};

export default utils;