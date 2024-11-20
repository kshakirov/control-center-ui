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

export default function PimsRules({
    newUrl, newEntity
}) {
    const [rulesLoading, setRulesLoading] = useState(true);
    const [rules, setRules] = useState([]);

    const ruleRows = useMemo(() => createTableRows(rules), [rules]);

    useEffect(() => {
        setRulesLoading(true);
        axios.get("/user-management/rules")
            .then(res => setRules(res.data))
            .catch(e => console.log(e))
            .finally(() => setRulesLoading(false));
    }, []);

    return <>
        <PimsAppBar menus={MENUS.USER.children} />
        <Container>
            <DataGridWrapper
                loading={rulesLoading}
                columns={columns}
                rows={ruleRows}
                breadcrumbs={["Rules"]}
                newUrl={newUrl}
                newEntity={newEntity} />
        </Container>
    </>;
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
