import { useState, useEffect, useMemo } from "react";
import * as React from 'react';
import {
    Container
} from "@mui/material";
import { Link } from "react-router-dom";
import axios from 'axios';
import DataGridWrapper from '../../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../../.././PimsAppBar.js';

import MENUS from '../../../navigation/menus';

export default function PimsGroups({
    newUrl, newEntity
}) {
    const [groupsLoading, setGroupsLoading] = useState(true);
    const [groups, setGroups] = useState([]);

    const groupRows = useMemo(() => createTableRows(groups), [groups]);

    useEffect(() => {
        setGroupsLoading(true);
        axios.get("/user-management/groups")
            .then(res => setGroups(res.data))
            .catch(e => console.log(e))
            .finally(() => setGroupsLoading(false));
    }, []);

    return <>
        <PimsAppBar menus={MENUS.USER.children} />
        <Container>
            <DataGridWrapper
                loading={groupsLoading}
                columns={columns}
                rows={groupRows}
                breadcrumbs={["Groups"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 70,
        renderCell: (id) => <Link to={"/groups/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 130 },
    { field: 'deleted', headerName: 'Deleted', width: 130 },
];

function createTableRows(groups) {
    return groups.map(group => {
        return {
            id: group.id,
            name: group.name,
        };
    });
}
