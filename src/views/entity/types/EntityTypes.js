import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import SimpleList, {
    utils as simpleListUtils
} from '../../common/simpleList/SimpleList';

const createColumns = () => [
    {
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 150,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        type: simpleListUtils.column.TYPES.BOOLEAN,
        field: 'defaultType',
        headerName: 'Default',
        width: 130
    }
];

export default function EntityTypes({
    breadcrumbs = [],
    loading = false,
    entityTypes = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <SimpleList
        loading={loading}
        columns={columns}
        rows={entityTypes}
        breadcrumbs={breadcrumbs}
        newUrl="entity-types/new"
        newEntity="Entity type" />;
};