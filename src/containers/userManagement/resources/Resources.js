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
        }) => <Link to={"/resources/" + id}> {id}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        width: 300
    },
    {
        field: 'description',
        headerName: 'Description',
        minWidth: 500
    }
];

export default function Resource({
    newUrl,
    newEntity
}) {
    const [resourcesLoading, setResourcesLoading] = useState(true);
    const [resources, setResources] = useState([]);

    const resourceRows = useMemo(() => createTableRows(resources), [resources]);

    useEffect(() => {
        setResourcesLoading(true);
        axios.get("/user-management/resources")
            .then(res => setResources(res.data))
            .catch(e => console.log(e))
            .finally(() => setResourcesLoading(false));
    }, []);

    useDocumentTitle('Resources');

    return <DataListView
        title="Resources"
        menu={MENU}
        loading={resourcesLoading}
        columns={columns}
        rows={resourceRows}
        newUrl={newUrl}
        newEntity={newEntity} />;
}

function createTableRows(resources) {
    return resources.map(resource => {
        return {
            id: resource.id,
            name: resource.name,
            description: resource.description
        }
    })
}
