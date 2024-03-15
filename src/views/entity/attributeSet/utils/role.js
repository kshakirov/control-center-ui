const ROLES = {
    BASE_SEARCH: {
        id: 'base_search',
        name: 'Search'
    },
    SEARCH: {
        id: 'search',
        name: 'Advanced Search'
    },
    TAB: {
        id: 'tab',
        name: 'Catalog Tab'
    },
    INDEX: {
        id: 'composite_key',
        name: 'Composite Key',
        maxDepth: 1
    },
    ENTITY_CATALOG_VIEW: {
        id: 'entity_catalog_view',
        name: 'Entity Catalog View'
    },
    ENTITY_DETAILS_VIEW: {
        id: 'entity_details_view',
        name: 'Entity Details View'
    }
};

const ROLES_AS_MAP = Object.values(ROLES).reduce((result, role) => {
    result.set(role.id, role);
    return result;
}, new Map());

const findById = id => ROLES_AS_MAP.get(id);

const utils = {
    ROLES,
    findById
};

export default utils;