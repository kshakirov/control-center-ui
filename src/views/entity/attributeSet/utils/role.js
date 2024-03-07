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
    REFERENCE_NAME: {
        id: 'reference_name',
        name: 'Reference Name'
    },
    TABLE: {
        id: 'table',
        name: 'Reference Table Names'
    },
    INDEX: {
        id: 'composite_key',
        name: 'Composite Key',
        maxDtoDepth: 1
    },
    UFEL: {
        id: 'ufel',
        name: 'User Frontend Engines List'
    },
    UFENV: {
        id: 'ufenv',
        name: 'User Frontend Engine View'
    },
    UFENE: {
        id: 'ufene',
        name: 'User Frontend Engine Edit'
    },
    UFVL: {
        id: 'ufvl',
        name: 'User Frontend Vehicles List'
    },
    UFVV: {
        id: 'ufvv',
        name: 'User Frontend Vehicle View'
    },
    UFVE: {
        id: 'ufve',
        name: 'User Frontend Vehicle Edit'
    },
    PART_DETAILS: {
        id: 'part_details',
        name: 'Part Details'
    },
    CRITICAL_DIMENSIONS: {
        id: 'critical_dimensions',
        name: 'Critical Dimensions'
    },
    PART_LIST: {
        id: 'part_list',
        name: 'Part List'
    },
    AGGREGATIONS: {
        id: 'aggregations',
        name: 'Aggregations'
    },
    KIT_TURBO: {
        id: 'kit_turbo',
        name: 'Kit Turbo'
    },
    TURBO_KIT_MAPPING_TABLE: {
        id: 'turbo_kit_mapping_table',
        name: 'Turbo Kit Mapping Table'
    },
    TIMMS_UI_ELASTIC_SEARCH: {
        id: 'timms_ui_elastic_search',
        name: 'TIMMS Elastic Search'
    },
    DIFF_ATTRIBUTE: {
        id: 'diff_attribute',
        name: 'Diff Attribute 2 Render'
    },
    VIEW_EDIT: {
        id: 'view_edit',
        name: 'View-Edit'
    }
};

const ROLES_AS_MAP = Object.values(ROLES).reduce((result, role) => {
    result.set(role.id, role);
    return result;
}, new Map());

const findById = id => ROLES_AS_MAP.get(id);

const utils = {
    findById: findById
};

export default utils;