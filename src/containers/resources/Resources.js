import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../.././PimsAppBar.js';

export default function PimsResource(props) {
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/resources")
            .then(res => {
                let rows = createTableRows(res.data);
                setState({ columns: columns, rows: rows });
            }).catch(e => console.log(e));
    }, []);

    return <div >
        <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
        <PimsMain data={state} breadcrumbs={["Resources"]} newUrl={props.newUrl} newEntity={props.newEntity} />
    </div>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/resources/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 300 },
    { field: 'description', headerName: 'Description', width: 500 }
];

function createTableRows(resources) {
    return resources.map(resource => {
        return {
            id: resource.id,
            name: resource.name,
            description: resource.description
        }
    })
}
