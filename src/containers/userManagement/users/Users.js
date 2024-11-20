import { useState, useEffect, useMemo } from "react";
import * as React from 'react';
import {
    Container
} from "@mui/material";
import { Link } from "react-router-dom";
import axios from 'axios';
import DataGridWrapper from '../../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../../../PimsAppBar.js';

import MENUS from '../../../navigation/menus';

export default function PimsUsers({
    newUrl, newEntity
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

    return <>
        <PimsAppBar menus={MENUS.USER.children} />
        <Container>
            <DataGridWrapper
                loading={usersLoading}
                columns={columns}
                rows={usersRows}
                breadcrumbs={["Users"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/users/" + id.id}> {id.id}</Link>
    },
    { field: 'login', headerName: 'Login', width: 230 },
    { field: 'firstname', headerName: 'First name', width: 230 },
    { field: 'lastname', headerName: 'Last name', width: 230 },
    { field: 'email', headerName: 'Email', width: 330 },
];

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
