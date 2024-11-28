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

export default function PimsOperations({
    newUrl, newEntity
}) {
    const [operationsLoading, setOperationsLoading] = useState(true);
    const [operationsData, setOperationsData] = useState({});

    const operationRows = useMemo(
        () => createTableRows(operationsData.operations || [], operationsData.resources || []), [operationsData]);

    useEffect(() => {
        setOperationsLoading(true);
        axios.get("/user-management/auth-operations")
            .then(res => setOperationsData(res.data))
            .catch(e => console.log(e))
            .finally(() => setOperationsLoading(false));
    }, []);

    return <>
        <PimsAppBar menu={MENUS.USER} />
        <Container maxWidth={false}>
            <SimpleList
                loading={operationsLoading}
                columns={columns}
                rows={operationRows}
                breadcrumbs={["Operations"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
}

const columns = [
    {
        field: 'id', headerName: 'ID', width: 130,
        renderCell: (id) => <Link to={"/operations/" + id.id}> {id.id}</Link>
    },
    { field: 'name', headerName: 'Name', width: 400 },
    { field: 'resource', headerName: 'Resource', width: 300 },
    { field: 'description', headerName: 'Description', minWidth: 400 }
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
