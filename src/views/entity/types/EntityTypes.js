import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import SimpleList from '../../common/simpleList/SimpleList';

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

    return <SimpleList
        loading={loading}
        columns={columns}
        rows={entityTypes}
        breadcrumbs={breadcrumbs}
        newUrl="entity-types/new"
        newEntity="Entity type" />;
};