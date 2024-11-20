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

export default function PimsRoles({
    newUrl, newEntity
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

    return <>
        <PimsAppBar menus={MENUS.USER.children} />
        <Container>
            <DataGridWrapper
                loading={rolesLoading}
                columns={columns}
                rows={roleRows}
                breadcrumbs={["Roles"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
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
