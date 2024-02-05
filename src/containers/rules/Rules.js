import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../.././PimsAppBar.js';

export default function PimsRules(props) {
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/rules")
            .then(res => {
                let rows = createTableRows(res.data);
                setState({ columns: columns, rows: rows });
            }).catch(e => console.log(e));
    }, []);

    return <div >
        <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
        <PimsMain data={state} breadcrumbs={["Rules"]} newUrl={props.newUrl} newEntity={props.newEntity} />
    </div>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/rules/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 500 },
    { field: 'role', headerName: 'Role', width: 200 },
    { field: 'resource', headerName: 'Resource', width: 500 },
    { field: 'operation', headerName: 'Operation', width: 500 }
];

function createTableRows(rules) {
    return rules.map(r => {
        return {
            id: r.id,
            name: r.role + "/ " + r.resource + "/ " + r.operation + "/ " + r.name,
            role: r.role,
            resource: r.resource,
            operation: r.operation
        };
    });
}
