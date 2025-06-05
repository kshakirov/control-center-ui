import {
    useState,
    useEffect,
    useMemo
} from "react";

import {
    Link
} from "react-router-dom";

import axios from 'axios';

import DataListView from '../../../views/container/DataList';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const columns = [
    {
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({
            id
        }) => <Link to={"/rules/" + id}>{id}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 500
    },
    {
        field: 'role',
        headerName: 'Role',
        width: 200
    },
    {
        field: 'resource',
        headerName: 'Resource',
        width: 500
    },
    {
        field: 'operation',
        headerName: 'Operation',
        width: 500
    }
];

export default function Rules({
    newUrl,
    newEntity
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

    useDocumentTitle('Rules');

    return <DataListView
        title="Rules"
        menu={MENU}
        loading={rulesLoading}
        columns={columns}
        rows={ruleRows}
        newUrl={newUrl}
        newEntity={newEntity} />;
}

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
