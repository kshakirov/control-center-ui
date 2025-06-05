import {
    useState,
    useEffect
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
        }) => <Link to={"/groups/" + id}> {id}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 130
    },
    {
        field: 'deleted',
        headerName: 'Deleted',
        width: 130
    },
];

export default function Groups({
    newUrl,
    newEntity
}) {
    const [groupsLoading, setGroupsLoading] = useState(true);
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        setGroupsLoading(true);
        axios.get("/user-management/groups")
            .then(res => setGroups(res.data))
            .catch(e => console.log(e))
            .finally(() => setGroupsLoading(false));
    }, []);

    useDocumentTitle('Groups');

    return <DataListView
        title="Groups"
        menu={MENU}
        loading={groupsLoading}
        columns={columns}
        rows={groups}
        newUrl={newUrl}
        newEntity={newEntity} />;
}
