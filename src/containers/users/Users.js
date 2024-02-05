import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../.././PimsAppBar.js';

export default function PimsUsers(props) {
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/users")
            .then(res => {
                let rows = createTableRows(res.data);
                setState({ columns: columns, rows: rows });
            }).catch(e => console.log(e));
    }, []);

    return <div >
        <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
        <PimsMain data={state} breadcrumbs={["Users"]} newUrl={props.newUrl} newEntity={props.newEntity} />
    </div>;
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
