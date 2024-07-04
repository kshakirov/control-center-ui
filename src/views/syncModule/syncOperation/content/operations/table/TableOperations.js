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
        renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        flex: 1,
        renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
    }
];

export default function TableOperations({
    loading = false,
    operations = []
}) {
    const [pagination, setPagination] = useState(() => DEFAULT_PAGINATION);
    const rows = useMemo(() => operations.map((operation, index) => ({
        ...operation,
        number: index + 1
    })), [operations]);

    return <DataGrid
        loading={loading}
        initialState={GRID_INITIAL_STATE}
        columns={COLUMNS}
        rows={rows}
        pagination={pagination}
        onPaginationChange={setPagination} />;
}