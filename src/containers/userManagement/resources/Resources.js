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

export default function PimsResource({
    newUrl, newEntity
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

    return <>
        <PimsAppBar menus={MENUS.USER.children} />
        <Container>
            <DataGridWrapper
                loading={resourcesLoading}
                columns={columns}
                rows={resourceRows}
                breadcrumbs={["Resources"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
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
