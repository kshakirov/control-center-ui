const MENUS = {
    HOME: {
        id: 'home',
        name: 'Home',
        url: '/',
        children: [
            {
                id: 'entities',
                name: 'Entities',
                url: '/entities'
            }, {
                id: 'pipes',
                name: 'Sync module',
                url: '/pipes'
            }, {
                id: 'products',
                name: 'Products',
                url: '/products'
            }, {
                id: 'users',
                name: 'Users',
                url: '/users'
            }, {
                id: 'systems',
                name: 'Systems',
                url: '/systems'
            }
        ]
    },
    ENTITY: {
        id: 'entities',
        name: 'Entities',
        url: '/entities',
        children: [
            {
                id: 'entities',
                name: 'Entities',
                url: '/entities'
            }, {
                id: 'entity-types',
                name: 'Types',
                url: '/entity-types'
            }, {
                id: 'attributes',
                name: 'Attributes',
                url: '/attributes'
            }, {
                id: 'attribute-sets',
                name: 'Attribute Sets',
                url: '/attribute-sets'
            }
        ]
    },
    SYNC: {
        id: 'sync-module',
        name: 'Sync module',
        url: '/pipes',
        children: [
            {
                id: 'pipes',
                name: 'Pipes',
                url: '/pipes'
            }, {
                id: 'external-systems',
                name: 'External systems',
                url: '/external-systems'
            }, {
                id: 'converters',
                name: 'Converters',
                url: '/converters'
            }, {
                id: 'filters',
                name: 'Filters',
                url: '/filters'
            }, {
                id: 'transformation-schemas',
                name: 'Transformation schemas',
                url: '/transformation-schemas'
            }, {
                id: 'sync-operations',
                name: 'Sync operations',
                url: '/sync-operations'
            }, {
                id: 'operation-logs',
                name: 'Operation logs',
                url: '/operation-logs'
            }, {
                id: 'audit-logs',
                name: 'Audits',
                url: '/audit-logs'
            }, {
                id: 'error-logs',
                name: 'Error logs',
                url: '/error-logs'
            }, {
                id: 'online-logs',
                name: 'Online logs',
                url: '/online-logs'
            }
        ]
    },
    PRODUCT: {
        id: 'products',
        name: 'Products',
        url: '/products',
        children: [
            {
                id: 'products',
                name: 'Products',
                url: '/products'
            }
        ]
    },
    USER: {
        id: 'users',
        name: 'Users',
        url: '/users',
        children: [
            {
                id: 'users',
                name: 'Users',
                url: '/users'
            }, {
                id: 'groups',
                name: 'Groups',
                url: '/groups'
            }, {
                id: 'roles',
                name: 'Roles',
                url: '/roles'
            }, {
                id: 'resources',
                name: 'Resources',
                url: '/resources'
            }, {
                id: 'operations',
                name: 'Operations',
                url: '/operations'
            }, {
                id: 'rules',
                name: 'Rules',
                url: '/rules'
            }
        ]
    },
    SYSTEM: {
        id: 'systems',
        name: 'Systems',
        url: '/systems',
        children: [
            {
                id: 'topologies',
                name: 'Topologies',
                url: '/topologies'
            }, {
                id: 'about',
                name: 'About',
                url: '/about'
            }
        ]
    }
};

export default MENUS;