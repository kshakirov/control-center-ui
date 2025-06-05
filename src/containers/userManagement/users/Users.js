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
        }) => <Link to={"/users/" + id}>{id}</Link>
    },
    {
        field: 'login',
        headerName: 'Login',
        minWidth: 230
    },
    {
        field: 'firstname',
        headerName: 'First name',
        width: 230
    },
    {
        field: 'lastname',
        headerName: 'Last name',
        width: 230
    },
    {
        field: 'email',
        headerName: 'Email',
        width: 330
    },
];

export default function Users({
    newUrl,
    newEntity
}) {
    const [usersLoading, setUsersLoading] = useState(true);
    const [users, setUsers] = useState([]);

    const usersRows = useMemo(() => createTableRows(users), [users]);

    useEffect(() => {
        setUsersLoading(true);
        axios.get("/user-management/users")
            .then(res => setUsers(res.data))
            .catch(e => console.log(e))
            .finally(() => setUsersLoading(false));
    }, []);

    useDocumentTitle('Users');

    return <DataListView
        title="Users"
        menu={MENU}
        loading={usersLoading}
        columns={columns}
        rows={usersRows}
        newUrl={newUrl}
        newEntity={newEntity} />;
}

function createTableRows(users) {
    return users.map(user => {
        return {
            id: user.id,
            login: user.login,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email
        };
    });
}
