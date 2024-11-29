import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataList from '../../container/DataList';

import typeUtils from '../filter/utils/type';

const createColumns = () => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/filters/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 250,
            renderCell: ({ id, formattedValue }) => <Link to={`/filters/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'type',
            headerName: 'Type',
            width: 250,
            valueFormatter: ({ value }) => typeUtils.findById(value)?.name || value
        }
    ];
};

export default function Filters({
    title = 'Filters',
    menu,
    loading = false,
    filters = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <DataList
        title={title}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={filters}
        newUrl="filters/new"
        newEntity="Filter" />;
};