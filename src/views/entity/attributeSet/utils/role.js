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
    ENTITY_DETAILS_TABS_COLLECTION: {
        id: 'entity_details_tabs_collection',
        name: 'Entity Details Tabs Collection'
    },
    DIFF_ATTRIBUTE: {
        id: 'diff_attribute',
        name: 'Pending Diff Attribute Resolver'
    },
    ATTRIBUTES_REQUIRED_BY_GRAPH: {
        id: 'attributes_required_by_graph',
        name: 'Attributes Required by Graph'
    }
};

const ROLES_AS_MAP = Object.values(ROLES).reduce((result, role) => {
    result.set(role.id, role);
    return result;
}, new Map());

const findById = id => ROLES_AS_MAP.get(id);

const isView = id => id === ROLES.ENTITY_CATALOG_VIEW.id || id === ROLES.ENTITY_DETAILS_TAB.id || id === ROLES.ENTITY_DETAILS_TABS_COLLECTION.id;

const utils = {
    ROLES,
    findById,
    isView
};

export default utils;
