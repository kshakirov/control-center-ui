const MENUS = {
    HOME: {
        name: 'Home',
        url: '',
        children: [
            {
                name: 'Entities',
                url: 'entities'
            },
            {
                name: 'Sync module',
                url: 'pipes'
            },
            {
                name: 'Products',
                url: 'products'
            },
            {
                name: 'Users',
                url: 'users'
            },
            {
                name: 'Systems',
                url: 'systems'
            }
        ]
    },
    ENTITY: {
        name: 'Entities',
        url: 'entities',
        children: [{
            name: 'Entities',
            url: 'entities'
        }, {
            name: 'Types',
            url: 'entity-types'
        }, {
            name: 'Attributes',
            url: 'attributes'
        }, {
            name: 'Attribute Sets',
            url: 'attribute-sets'
        }]
    },
    SYNC: {
        name: 'Sync module',
        url: 'pipes',
        children: [{
            name: 'Pipes',
            url: 'pipes'
        }, {
            name: 'External systems',
            url: 'external-systems'
        }, {
            name: 'Converters',
            url: 'converters'
        }, {
            name: 'Filters',
            url: 'filters'
        }, {
            name: 'Transformation schemas',
            url: 'transformation-schemas'
        }, {
            name: 'Sync operations',
            url: 'sync-operations'
        }, {
            name: 'Operation logs',
            url: 'operation-logs'
        }, {
            name: 'Audits',
            url: 'audit-logs'
        }, {
            name: 'Error logs',
            url: 'error-logs'
        }, {
            name: 'Online logs',
            url: 'online-logs'
        }]
    },
    PRODUCT: {
        name: 'Products',
        url: 'products',
        children: [{
            name: 'Products',
            url: 'products'
        }]
    },
    USER: {
        name: 'Users',
        url: 'users',
        children: [{
            name: 'Users',
            url: 'users'
        }, {
            name: 'Groups',
            url: 'groups'
        }, {
            name: 'Roles',
            url: 'roles'
        }, {
            name: 'Resources',
            url: 'resources'
        }, {
            name: 'Operations',
            url: 'operations'
        }, {
            name: 'Rules',
            url: 'rules'
        }]
    },
    SYSTEM: {
        name: 'Systems',
        url: 'systems',
        children: [{
            name: 'Topologies',
            url: 'topologies'
        }, {
            name: 'About',
            url: 'about'
        }]
    }
};

export default MENUS;