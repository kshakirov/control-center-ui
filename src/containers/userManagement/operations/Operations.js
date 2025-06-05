import {
    useState,
    useEffect,
    useMemo
} from "react";

import {
    Link
} from "react-router-dom";

import axios from 'axios';

import DataListView from '../../../views/container/DataList';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const columns = [
    {
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({
            id
        }) => <Link to={"/operations/" + id}> {id}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        width: 400
    },
    {
        field: 'resource',
        headerName: 'Resource',
        width: 300
    },
    {
        field: 'description',
        headerName: 'Description',
        minWidth: 400
    }
];

export default function Operations({
    newUrl,
    newEntity
}) {
    const [operationsLoading, setOperationsLoading] = useState(true);
    const [operationsData, setOperationsData] = useState({});

    const operationRows = useMemo(
        () => createTableRows(operationsData.operations || [], operationsData.resources || []), [operationsData]);

    useEffect(() => {
        setOperationsLoading(true);
        axios.get("/user-management/auth-operations")
            .then(res => setOperationsData(res.data))
            .catch(e => console.log(e))
            .finally(() => setOperationsLoading(false));
    }, []);

    useDocumentTitle('Operations');

    return <DataListView
        title="Operations"
        menu={MENU}
        loading={operationsLoading}
        columns={columns}
        rows={operationRows}
        newUrl={newUrl}
        newEntity={newEntity} />;
}

function createTableRows(operations, resources) {
    return operations.map(op => {
        let resourceName = getResourceName(op.resourceId, resources);
        return {
            id: op.id,
            name: getCompositeName(op.name, resourceName),
            resource: resourceName,
            description: op.description
        };
    });
}

function getResourceName(resourceId, resources) {
    let resource = resources.find((r) => r.id === resourceId);
    if (resource !== undefined) {
        return resource.name
    }
    return "";
}

function getCompositeName(name, resourceName) {
    return resourceName + " / " + name;
}
