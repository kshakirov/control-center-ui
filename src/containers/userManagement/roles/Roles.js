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
        }) => <Link to={"/roles/" + id}> {id}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        width: 300
    },
    {
        field: 'description',
        headerName: 'Description',
        minWidth: 400
    }
];

export default function Roles({
    newUrl,
    newEntity
}) {
    const [rolesLoading, setRolesLoading] = useState(true);
    const [roles, setRoles] = useState([]);

    const roleRows = useMemo(() => createTableRows(roles), [roles]);

    useEffect(() => {
        setRolesLoading(true);
        axios.get("/user-management/roles")
            .then(res => setRoles(res.data))
            .catch(e => console.log(e))
            .finally(() => setRolesLoading(false));
    }, []);

    useDocumentTitle('Roles');

    return <DataListView
        title="Roles"
        menu={MENU}
        loading={rolesLoading}
        columns={columns}
        rows={roleRows}
        newUrl={newUrl}
        newEntity={newEntity} />;
}

function createTableRows(roles) {
    return roles.map(role => {
        return {
            id: role.id,
            name: role.name,
            description: role.properties.description
        };
    });
}
