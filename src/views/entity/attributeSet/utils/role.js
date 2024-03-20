const ROLES = {
    BASE_SEARCH: {
        id: 'base_search',
        name: 'Search'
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
    ENTITY_DETAILS_TAB: {
        id: 'entity_details_tab',
        name: 'Entity Details Tab'
    },
    ENTITY_DETAILS_TABS_GROUP: {
        id: 'entity_details_tabs_group',
        name: 'Entity Details Tabs Group'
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