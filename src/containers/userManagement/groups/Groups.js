import { useState, useEffect, useMemo } from "react";
import * as React from 'react';
import {
    Container
} from "@mui/material";
import { Link } from "react-router-dom";
import axios from 'axios';
import SimpleList from '../../../views/common/simpleList/SimpleList.js';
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
        <PimsAppBar menu={MENUS.USER} />
        <Container maxWidth={false}>
            <SimpleList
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
        field: 'id', headerName: 'ID', width: 130,
        renderCell: (id) => <Link to={"/groups/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', minWidth: 130 },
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
