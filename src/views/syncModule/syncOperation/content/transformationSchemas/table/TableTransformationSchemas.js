import {
    useState,
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataGrid, {
    DEFAULT_PAGINATION
} from '../../../../../common/simpleList/DataGrid';

const GRID_INITIAL_STATE = {
    sorting: {
        sortModel: [
            {
                field: 'number',
                sort: 'asc'
            }
        ]
    }
};

const COLUMNS = [
    {
        type: 'number',
        field: 'number',
        headerName: '#',
        width: 75
    },
    {
        type: 'number',
        field: 'id',
        headerName: 'ID',
        width: 90,
        renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        flex: 1,
        renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
    }
];

export default function TableTransformationSchemas({
    loading = false,
    transformationSchemas = []
}) {
    const [pagination, setPagination] = useState(() => DEFAULT_PAGINATION);
    const rows = useMemo(() => transformationSchemas.map((transformationSchema, index) => ({
        ...transformationSchema,
        number: index + 1
    })), [transformationSchemas]);

    return <DataGrid
        loading={loading}
        initialState={GRID_INITIAL_STATE}
        columns={COLUMNS}
        rows={rows}
        pagination={pagination}
        onPaginationChange={setPagination} />;
}