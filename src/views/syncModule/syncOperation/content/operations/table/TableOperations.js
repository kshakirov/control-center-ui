import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataTable, {
    utils as dataTableUtils
} from '../../../../../common/dataTable/DataTableClient';

const DEFAULT_SORTS = [
    {
        field: 'number',
        direction: dataTableUtils.sort.DIRECTION.ASC
    }
];

const COLUMNS = [
    {
        type: dataTableUtils.column.TYPES.NUMBER,
        field: 'number',
        headerName: '#',
        width: 130
    },
    {
        type: dataTableUtils.column.TYPES.NUMBER,
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
    }
];

export default function TableOperations({
    loading = false,
    operations = []
}) {
    const rows = useMemo(() => operations.map((operation, index) => ({
        ...operation,
        number: index + 1
    })), [operations]);

    return <DataTable
        loading={loading}
        columns={COLUMNS}
        rows={rows}
        defaultSorts={DEFAULT_SORTS} />;
}