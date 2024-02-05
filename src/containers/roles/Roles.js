import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../.././PimsAppBar.js';

export default function PimsRoles(props) {
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/roles")
            .then(res => {
                let rows = createTableRows(res.data);
                setState({ columns: columns, rows: rows });
            }).catch(e => console.log(e));
    }, []);

    return <div >
        <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
        <PimsMain data={state} breadcrumbs={["Roles"]} newUrl={props.newUrl} newEntity={props.newEntity} />
    </div>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/roles/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 300 },
    { field: 'description', headerName: 'Description', width: 400 }
];

function createTableRows(roles) {
    return roles.map(role => {
        return {
            id: role.id,
            name: role.name,
            description: role.properties.description
        };
    });
}
