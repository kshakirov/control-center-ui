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
        renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
    }
];

export default function TableTransformationSchemas({
    loading = false,
    transformationSchemas = []
}) {
    const rows = useMemo(() => transformationSchemas.map((transformationSchema, index) => ({
        ...transformationSchema,
        number: index + 1
    })), [transformationSchemas]);

    return <DataTable
        loading={loading}
        columns={COLUMNS}
        rows={rows}
        defaultSorts={DEFAULT_SORTS} />;
}