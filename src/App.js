import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { Routes, Route } from "react-router-dom";
import HomeContainer from './containers/Home.js';
import UsersContainer from './containers/users/Users.js';
import UserContainer from './containers/user/User.js';
import NewUserContainer from './containers/user/NewUser.js';
import GroupsContainer from './containers/userManagement/groups/Groups.js';
import GroupContainer from './containers/userManagement/group/Group.js';
import NewGroupContainer from './containers/userManagement/group/NewGroup.js';
import RolesContainer from './containers/roles/Roles.js';
import RoleContainer from './containers/role/Role.js';
import NewRoleContainer from './containers/role/NewRole.js';
import ResourcesContainer from './containers/resources/Resources.js';
import ResourceContainer from './containers/userManagement/resource/Resource.js';
import NewResourceContainer from './containers/userManagement/resource/NewResource.js';
import OperationsContainer from './containers/operations/Operations.js';
import OperationContainer from './containers/operation/Operation.js';
import NewOperationContainer from './containers/operations/NewOperation';
import RulesContainer from './containers/rules/Rules.js';
import RuleContainer from './containers/rule/Rule.js';
import NewRuleContainer from './containers/rule/NewRule.js';
import TopologiesContainer from './containers/system/topologies/Topologies.js';
import AboutContainer from './containers/system/topologies/About.js';
import ConvertersContainer from './containers/syncModule/converters/Converters.js';
import NewConverterContainer from './containers/syncModule/converters/NewConverter.js';
import ConverterContainer from './containers/syncModule/converter/Converter.js';
import FiltersContainer from './containers/syncModule/filters/Filters.js';
import NewFilterContainer from './containers/syncModule/filters/NewFilter.js';
import FilterContainer from './containers/syncModule/filter/Filter.js';
import SyncOperationsContainer from './containers/syncModule/syncOperations/SyncOperations';
import NewSyncOperationContainer from './containers/syncModule/syncOperations/NewSyncOperation';
import SyncOperationContainer from './containers/syncModule/syncOperation/SyncOperation';
import OperationLogsContainer from './containers/syncModule/logs/OperationLogs';
import AuditLogsContainer from './containers/syncModule/logs/AuditLogs';
import ErrorLogsContainer from './containers/syncModule/logs/ErrorLogs';
import UnapprovedUpdatesContainer from './containers/syncModule/unapprovedUpdates/UnapprovedUpdates';
import OnlineLogsContainer from './containers/syncModule/onlineLogs/OnlineLogs';
import './App.css';
import './config/axiosConfig';
import Login from './Login';
import Unauthorized from './Unauthorized';
import AttributesContainer from './containers/entity/attributes/Attributes';
import NewAttributeContainer from './containers/entity/attributes/NewAttribute';
import AttributeContainer from './containers/entity/attribute/Attribute';
import AttributeSetsContainer from './containers/entity/attributeSets/AttributeSets';
import NewAttributeSetContainer from './containers/entity/attributeSets/NewAttributeSet';
import AttributeSetContainer from './containers/entity/attributeSet/AttributeSet';
import ProductsContainer from './containers/entity/product/catalog/Product.js';
import ProductContainer from './containers/entity/product/single/Product.js';

const App = () => {
    return <div className="App">
        <CssBaseline />
        {/* <PimsAppBar/> */}
        <Routes>
            <Route path="/" element={<HomeContainer data='test data' />} />
            <Route path="/users/:id" element={<UserContainer />} />
            <Route path="/users/new" element={<NewUserContainer />} />
            <Route path="/users" element={<UsersContainer newUrl={"users/new"} newEntity={"USER"} />} />
            <Route path="/groups" element={<GroupsContainer newUrl={"groups/new"} newEntity={"GROUP"} />} />
            <Route path="/groups/new" element={<NewGroupContainer />} />
            <Route path="/groups/:id" element={<GroupContainer />} />
            <Route path="/roles" element={<RolesContainer newUrl={"roles/new"} newEntity={"ROLE"} />} />
            <Route path="/roles/new" element={<NewRoleContainer />} />
            <Route path="/roles/:id" element={<RoleContainer />} />
            <Route path="/resources" element={<ResourcesContainer newUrl={"resources/new"} newEntity={"RESOURCE"} />} />
            <Route path="/resources/:id" element={<ResourceContainer />} />
            <Route path="/resources/new" element={<NewResourceContainer />} />
            <Route path="/operations" element={<OperationsContainer newUrl={"operations/new"} newEntity={"OPERATION"} />} />
            <Route path="/operations/new" element={<NewOperationContainer />} />
            <Route path="/operations/:id" element={<OperationContainer />} />
            <Route path="/rules" element={<RulesContainer newUrl={"rules/new"} newEntity={"RULE"} />} />
            <Route path="/rules/:id" element={<RuleContainer />} />
            <Route path="/rules/new" element={<NewRuleContainer />} />
            <Route path="/login" element={<Login />} />
            <Route path="/systems" element={<TopologiesContainer />} />
            <Route path="/topologies" element={<TopologiesContainer />} />
            <Route path="/about" element={<AboutContainer />} />
            <Route path="/attributes" element={<AttributesContainer />} />
            <Route path="/attributes/new" element={<NewAttributeContainer />} />
            <Route path="/attributes/:id" element={<AttributeContainer />} />
            <Route path="/attribute-sets" element={<AttributeSetsContainer />} />
            <Route path="/attribute-sets/new" element={<NewAttributeSetContainer />} />
            <Route path="/attribute-sets/:id" element={<AttributeSetContainer />} />
            <Route path="/products" element={<ProductsContainer newUrl={"product/new"} newEntity={"PRODUCT"} />} />
            <Route path="/products/:id" element={<ProductContainer />} />
            <Route path="/converters" element={<ConvertersContainer />} />
            <Route path="/converters/new" element={<NewConverterContainer />} />
            <Route path="/converters/:id" element={<ConverterContainer />} />
            <Route path="/filters" element={<FiltersContainer />} />
            <Route path="/filters/new" element={<NewFilterContainer />} />
            <Route path="/filters/:id" element={<FilterContainer />} />
            <Route path="/sync-operations" element={<SyncOperationsContainer />} />
            <Route path="/sync-operations/new" element={<NewSyncOperationContainer />} />
            <Route path="/sync-operations/:id" element={<SyncOperationContainer />} />
            <Route path="/operation-logs" element={<OperationLogsContainer />} />
            <Route path="/audit-logs" element={<AuditLogsContainer />} />
            <Route path="/error-logs" element={<ErrorLogsContainer />} />
            <Route path="/unapproved-updates/:id" element={<UnapprovedUpdatesContainer />} />
            <Route path="/online-logs" element={<OnlineLogsContainer />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
    </div>;
}

export default App;
