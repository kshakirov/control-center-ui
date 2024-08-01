import HomeContainer from '../containers/Home.js';

import Login from '../Login';
import Unauthorized from '../Unauthorized';

import UsersContainer from '../containers/users/Users.js';
import NewUserContainer from '../containers/user/NewUser.js';
import UserContainer from '../containers/user/User.js';

import GroupsContainer from '../containers/userManagement/groups/Groups.js';
import NewGroupContainer from '../containers/userManagement/group/NewGroup.js';
import GroupContainer from '../containers/userManagement/group/Group.js';

import RolesContainer from '../containers/roles/Roles.js';
import NewRoleContainer from '../containers/role/NewRole.js';
import RoleContainer from '../containers/role/Role.js';

import ResourcesContainer from '../containers/resources/Resources.js';
import NewResourceContainer from '../containers/userManagement/resource/NewResource.js';
import ResourceContainer from '../containers/userManagement/resource/Resource.js';

import OperationsContainer from '../containers/operations/Operations.js';
import NewOperationContainer from '../containers/operations/NewOperation';
import OperationContainer from '../containers/operation/Operation.js';

import RulesContainer from '../containers/rules/Rules.js';
import NewRuleContainer from '../containers/rule/NewRule.js';
import RuleContainer from '../containers/rule/Rule.js';

import ProductsContainer from '../containers/entity/product/catalog/Product.js';
import ProductContainer from '../containers/entity/product/single/Product.js';

import AttributesContainer from '../containers/entity/attributes/Attributes';
import NewAttributeContainer from '../containers/entity/attributes/NewAttribute';
import AttributeContainer from '../containers/entity/attribute/Attribute';

import AttributeSetsContainer from '../containers/entity/attributeSets/AttributeSets';
import NewAttributeSetContainer from '../containers/entity/attributeSets/NewAttributeSet';
import AttributeSetContainer from '../containers/entity/attributeSet/AttributeSet';

import ConvertersContainer from '../containers/syncModule/converters/Converters.js';
import NewConverterContainer from '../containers/syncModule/converters/NewConverter.js';
import ConverterContainer from '../containers/syncModule/converter/Converter.js';

import FiltersContainer from '../containers/syncModule/filters/Filters.js';
import NewFilterContainer from '../containers/syncModule/filters/NewFilter.js';
import FilterContainer from '../containers/syncModule/filter/Filter.js';

import TransformationSchemasContainer from '../containers/syncModule/transformationSchemas/TransformationSchemas';
import NewTransformationSchemaContainer from '../containers/syncModule/transformationSchemas/NewTransformationSchema';
import TransformationSchemaContainer from '../containers/syncModule/transformationSchema/TransformationSchema';

import SyncOperationsContainer from '../containers/syncModule/syncOperations/SyncOperations';
import NewSyncOperationContainer from '../containers/syncModule/syncOperations/NewSyncOperation';
import SyncOperationContainer from '../containers/syncModule/syncOperation/SyncOperation';

import OperationLogsContainer from '../containers/syncModule/logs/OperationLogs';
import AuditLogsContainer from '../containers/syncModule/logs/AuditLogs';
import ErrorLogsContainer from '../containers/syncModule/logs/ErrorLogs';
import OnlineLogsContainer from '../containers/syncModule/onlineLogs/OnlineLogs';

import UnapprovedUpdatesContainer from '../containers/syncModule/unapprovedUpdates/UnapprovedUpdates';

import TopologiesContainer from '../containers/system/topologies/Topologies.js';
import AboutContainer from '../containers/system/topologies/About.js';

const ROUTES = [
    {
        id: 'home',
        path: '/',
        component: <HomeContainer />
    },
    {
        id: 'login',
        path: '/login',
        component: <Login />
    },
    {
        id: 'unauthorized',
        path: '/unauthorized',
        component: <Unauthorized />
    },
    {
        id: 'users',
        path: '/users',
        component: <UsersContainer newUrl="users/new" newEntity="USER" />
    },
    {
        id: 'user-new',
        path: '/users/new',
        component: <NewUserContainer />
    },
    {
        id: 'user',
        path: '/users/:id',
        component: <UserContainer />
    },
    {
        id: 'groups',
        path: '/groups',
        component: <GroupsContainer newUrl="groups/new" newEntity="GROUP" />
    },
    {
        id: 'group-new',
        path: '/groups/new',
        component: <NewGroupContainer />
    },
    {
        id: 'group',
        path: '/groups/:id',
        component: <GroupContainer />
    },
    {
        id: 'roles',
        path: '/roles',
        component: <RolesContainer newUrl="roles/new" newEntity="ROLE" />
    },
    {
        id: 'role-new',
        path: '/roles/new',
        component: <NewRoleContainer />
    },
    {
        id: 'role',
        path: '/roles/:id',
        component: <RoleContainer />
    },
    {
        id: 'resources',
        path: '/resources',
        component: <ResourcesContainer newUrl="resources/new" newEntity="RESOURCE" />
    },
    {
        id: 'resource-new',
        path: '/resources/new',
        component: <NewResourceContainer />
    },
    {
        id: 'resource',
        path: '/resources/:id',
        component: <ResourceContainer />
    },
    {
        id: 'operations',
        path: '/operations',
        component: <OperationsContainer newUrl="operations/new" newEntity="OPERATION" />
    },
    {
        id: 'operation-new',
        path: '/operations/new',
        component: <NewOperationContainer />
    },
    {
        id: 'operation',
        path: '/operations/:id',
        component: <OperationContainer />
    },
    {
        id: 'rules',
        path: '/rules',
        component: <RulesContainer newUrl="rules/new" newEntity="RULE" />
    },
    {
        id: 'rule-new',
        path: '/rules/new',
        component: <NewRuleContainer />
    },
    {
        id: 'rule',
        path: '/rules/:id',
        component: <RuleContainer />
    },
    {
        id: 'products',
        path: '/products',
        component: <ProductsContainer newUrl="product/new" newEntity="PRODUCT" />
    },
    {
        id: 'product',
        path: '/products/:id',
        component: <ProductContainer />
    },
    {
        id: 'attributes',
        path: '/attributes',
        component: <AttributesContainer />
    },
    {
        id: 'attribute-new',
        path: '/attributes/new',
        component: <NewAttributeContainer />
    },
    {
        id: 'attribute',
        path: '/attributes/:id',
        component: <AttributeContainer />
    },
    {
        id: 'attribute-sets',
        path: '/attribute-sets',
        component: <AttributeSetsContainer />
    },
    {
        id: 'attribute-set-new',
        path: '/attribute-sets/new',
        component: <NewAttributeSetContainer />
    },
    {
        id: 'attribute-set',
        path: '/attribute-sets/:id',
        component: <AttributeSetContainer />
    },
    {
        id: 'converters',
        path: '/converters',
        component: <ConvertersContainer />
    },
    {
        id: 'converter-new',
        path: '/converters/new',
        component: <NewConverterContainer />
    },
    {
        id: 'converter',
        path: '/converters/:id',
        component: <ConverterContainer />
    },
    {
        id: 'filters',
        path: '/filters',
        component: <FiltersContainer />
    },
    {
        id: 'filter-new',
        path: '/filters/new',
        component: <NewFilterContainer />
    },
    {
        id: 'filter',
        path: '/filters/:id',
        component: <FilterContainer />
    },
    {
        id: 'transformation-schemas',
        path: '/transformation-schemas',
        component: <TransformationSchemasContainer />
    },
    {
        id: 'transformation-schemas-new',
        path: '/transformation-schemas/new',
        component: <NewTransformationSchemaContainer />
    },
    {
        id: 'transformation-schema',
        path: '/transformation-schemas/:id',
        component: <TransformationSchemaContainer />
    },
    {
        id: 'sync-operations',
        path: '/sync-operations',
        component: <SyncOperationsContainer />
    },
    {
        id: 'sync-operation-new',
        path: '/sync-operations/new',
        component: <NewSyncOperationContainer />
    },
    {
        id: 'sync-operation',
        path: '/sync-operations/:id',
        component: <SyncOperationContainer />
    },
    {
        id: 'operation-logs',
        path: '/operation-logs',
        component: <OperationLogsContainer />
    },
    {
        id: 'audit-logs',
        path: '/audit-logs',
        component: <AuditLogsContainer />
    },
    {
        id: 'error-logs',
        path: '/error-logs',
        component: <ErrorLogsContainer />
    },
    {
        id: 'online-logs',
        path: '/online-logs',
        component: <OnlineLogsContainer />
    },
    {
        id: 'unapproved-updates',
        path: '/unapproved-updates/:id',
        component: <UnapprovedUpdatesContainer />
    },
    {
        id: 'systems',
        path: '/systems',
        component: <TopologiesContainer />
    },
    {
        id: 'topologies',
        path: '/topologies',
        component: <TopologiesContainer />
    },
    {
        id: 'about',
        path: '/about',
        component: <AboutContainer />
    }
];

const ROUTES_AS_MAP = Object.values(ROUTES).reduce((result, route) => {
    result.set(route.id, route);
    return result;
}, new Map());

const findById = id => ROUTES_AS_MAP.get(id);

const utils = {
    findById
};

export {
    ROUTES
};

export default utils;