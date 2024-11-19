import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

const createColumns = () => [
    {
        field: 'id',
        headerName: 'ID',
        width: 90,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 150,
        flex: 1,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'defaultType',
        type: 'boolean',
        headerName: 'Default',
        width: 100
    }
];

export default function EntityTypes({
    breadcrumbs = [],
    loading = false,
    entityTypes = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <DataGridWrapper
        loading={loading}
        columns={columns}
        rows={entityTypes}
        breadcrumbs={breadcrumbs}
        newUrl="entity-types/new"
        newEntity="Entity type" />;
};