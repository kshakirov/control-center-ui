import {
    generatePath
} from "react-router-dom";

import HomeContainer from '../containers/home/Home';

import Login from '../Login';
import Unauthorized from '../Unauthorized';
import MustChangePassword from '../MustChangePassword';
import ResetPassword from '../ResetPassword';

import UsersContainer from '../containers/userManagement/users/Users';
import NewUserContainer from '../containers/userManagement/user/NewUser';
import UserContainer from '../containers/userManagement/user/User';

import GroupsContainer from '../containers/userManagement/groups/Groups';
import NewGroupContainer from '../containers/userManagement/group/NewGroup';
import GroupContainer from '../containers/userManagement/group/Group';

import RolesContainer from '../containers/userManagement/roles/Roles';
import NewRoleContainer from '../containers/userManagement/role/NewRole';
import RoleContainer from '../containers/userManagement/role/Role';

import ResourcesContainer from '../containers/userManagement/resources/Resources';
import NewResourceContainer from '../containers/userManagement/resource/NewResource';
import ResourceContainer from '../containers/userManagement/resource/Resource';

import OperationsContainer from '../containers/userManagement/operations/Operations';
import NewOperationContainer from '../containers/userManagement/operations/NewOperation';
import OperationContainer from '../containers/userManagement/operation/Operation';

import RulesContainer from '../containers/userManagement/rules/Rules';
import NewRuleContainer from '../containers/userManagement/rule/NewRule';
import RuleContainer from '../containers/userManagement/rule/Rule';

import ProductsContainer from '../containers/entity/product/catalog/Product';
import ProductContainer from '../containers/entity/product/single/Product';

import EntitiesCatalogContainer from '../containers/entity/catalog/EntitiesCatalog';
import NewEntityDetailsContainer from '../containers/entity/details/NewEntityDetails';
import EntityDetailsContainer from '../containers/entity/details/EntityDetails';

import EntityTypesContainer from '../containers/entity/types/EntityTypes';
import NewEntityTypeContainer from '../containers/entity/types/NewEntityType';
import EntityTypeContainer from '../containers/entity/type/EntityType';

import AttributesContainer from '../containers/entity/attributes/Attributes';
import NewAttributeContainer from '../containers/entity/attributes/NewAttribute';
import AttributeContainer from '../containers/entity/attribute/Attribute';

import AttributeSetsContainer from '../containers/entity/attributeSets/AttributeSets';
import NewAttributeSetContainer from '../containers/entity/attributeSets/NewAttributeSet';
import AttributeSetContainer from '../containers/entity/attributeSet/AttributeSet';

import ExternalSystemsContainer from '../containers/syncModule/externalSystems/ExternalSystems';
import NewExternalSystemContainer from '../containers/syncModule/externalSystems/NewExternalSystem';
import ExternalSystemContainer from '../containers/syncModule/externalSystem/ExternalSystem';

import PipesContainer from '../containers/syncModule/pipes/Pipes';
import NewPipeContainer from '../containers/syncModule/pipes/NewPipe';
import PipeContainer from '../containers/syncModule/pipe/Pipe';

import ConvertersContainer from '../containers/syncModule/converters/Converters';
import NewConverterContainer from '../containers/syncModule/converters/NewConverter';
import ConverterContainer from '../containers/syncModule/converter/Converter';

import FiltersContainer from '../containers/syncModule/filters/Filters';
import NewFilterContainer from '../containers/syncModule/filters/NewFilter';
import FilterContainer from '../containers/syncModule/filter/Filter';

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

import TopologiesContainer from '../containers/system/topologies/Topologies';
import AboutContainer from '../containers/system/topologies/About';

const HOME_ROUTE = {
    id: 'home',
    path: '/',
    component: <HomeContainer />
};

const ROUTES = [
    HOME_ROUTE,
    {
        id: 'login',
        path: '/login',
        special: true,
        component: <Login />
    },
    {
        id: 'unauthorized',
        path: '/unauthorized',
        special: true,
        component: <Unauthorized />
    },
    {
        id: 'must-change-password',
        path: '/must-change-password',
        special: true,
        component: <MustChangePassword />
    },
    {
        id: 'reset-password',
        path: '/auth/pwd-reset', // Keep same with old UI
        special: true,
        component: <ResetPassword />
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
        id: 'entities',
        path: '/entities',
        component: <EntitiesCatalogContainer />
    },
    {
        id: 'entity-details-new',
        path: '/entities/:entityTypeId/new',
        component: <NewEntityDetailsContainer />
    },
    {
        id: 'entity-details',
        path: '/entities/:entityTypeId/:id',
        component: <EntityDetailsContainer />
    },
    {
        id: 'entity-types',
        path: '/entity-types',
        component: <EntityTypesContainer />
    },
    {
        id: 'entity-type-new',
        path: '/entity-types/new',
        component: <NewEntityTypeContainer />
    },
    {
        id: 'entity-type',
        path: '/entity-types/:id',
        component: <EntityTypeContainer />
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
        id: 'pipes',
        path: '/pipes',
        component: <PipesContainer />
    },
    {
        id: 'pipe-new',
        path: '/pipes/new',
        component: <NewPipeContainer />
    },
    {
        id: 'pipe',
        path: '/pipes/:id',
        component: <PipeContainer />
    },
    {
        id: 'external-systems',
        path: '/external-systems',
        component: <ExternalSystemsContainer />
    },
    {
        id: 'external-system-new',
        path: '/external-systems/new',
        component: <NewExternalSystemContainer />
    },
    {
        id: 'external-system',
        path: '/external-systems/:id',
        component: <ExternalSystemContainer />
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
        id: 'about',
        path: '/about',
        component: <AboutContainer />
    },
    {
        id: 'topologies',
        path: '/topologies',
        component: <TopologiesContainer />
    }
];

const ROUTES_AS_MAP = Object.values(ROUTES).reduce((result, route) => {
    result.set(route.id, route);
    return result;
}, new Map());

const findById = id => ROUTES_AS_MAP.get(id);

const createPath = (
    routeId,
    routeParameters = {},
    routeSearchParameters = {}
) => {
    const route = findById(routeId);
    if (!route) {
        return undefined;
    }

    try {
        const path = generatePath(route.path, routeParameters);

        if (Object.keys(routeSearchParameters).length > 0) {
            const urlSearchParams = Object.entries(routeSearchParameters).reduce((result, [key, value]) => {
                result.set(key, value);
                return result;
            }, new URLSearchParams());
            
            return path + '?' + urlSearchParams.toString();
        }

        return path;
    } catch (error) {
        console.warn(`Can't generate link due to error '${error.message}'`);
        return HOME_ROUTE.path;
    }
};

export {
    ROUTES
};

const utils = {
    findById,
    createPath
};

export default utils;