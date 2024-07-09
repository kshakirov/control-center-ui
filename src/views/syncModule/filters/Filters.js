import {
    useState,
    useEffect,
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import axios from 'axios';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

import typeUtils from '../filter/utils/type';

const createColumns = () => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={`/filters/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 250,
            flex: 1,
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
    breadcrumbs = []
}) {
    const [filtersLoading, setFiltersLoading] = useState(true);
    const [filters, setFilters] = useState([]);

    const columns = useMemo(() => createColumns(), []);

    useEffect(() => {
        setFiltersLoading(true);
        axios.get('/sync-module/filters')
            .then(res => setFilters(res.data))
            .catch(e => console.log(e))
            .finally(() => setFiltersLoading(false));
    }, []);

    return <DataGridWrapper
        loading={filtersLoading}
        columns={columns}
        rows={filters}
        breadcrumbs={breadcrumbs}
        newUrl="filters/new"
        newEntity="Filter" />;
};