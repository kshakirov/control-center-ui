import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../.././PimsAppBar.js';

export default function PimsOperations(props) {
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/auth-operations")
            .then(res => {
                let rows = createTableRows(res.data.operations, res.data.resources);
                setState({ columns: columns, rows: rows });
            }).catch(e => console.log(e));
    }, []);

    return (
        <div >
            <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
            <PimsMain data={state} breadcrumbs={["Operations"]} newUrl={props.newUrl} newEntity={props.newEntity} />
        </div>
    );
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/operations/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 400 },
    { field: 'resource', headerName: 'Resource', width: 300 },
    { field: 'description', headerName: 'Description', width: 400 }
];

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
