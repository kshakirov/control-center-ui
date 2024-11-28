import { useState, useEffect, useMemo } from "react";
import * as React from 'react';
import {
    Container
} from "@mui/material";
import { Link } from "react-router-dom";
import axios from 'axios';
import SimpleList from '../../../views/common/simpleList/SimpleList.js';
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
        <PimsAppBar menu={MENUS.USER} />
        <Container maxWidth={false}>
            <SimpleList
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
        field: 'id', headerName: 'ID', width: 130,
        renderCell: (id) => <Link to={"/roles/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 300 },
    { field: 'description', headerName: 'Description', minWidth: 400 }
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
