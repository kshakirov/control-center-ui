import {
    useState,
    useMemo,
    useCallback,
    useEffect
} from 'react';

import DataTable from './DataTable';

import columnUtils from './utils/column';
import rowUtils from './utils/row';
import sortUtils from './utils/sort';
import filterUtils from './utils/filter';
import paginationUtils from './utils/pagination';

const calculateMaxPage = (
    pagination = paginationUtils.DEFAULT
) => pagination.total > 0 ? Math.ceil(pagination.total / pagination.rowsPerPage) - 1 : 0;

export default function DataTableClient({
    size = 'small',
    getRowId = rowUtils.getId,
    loading = false,
    columns = columnUtils.DEFAULT_ALL,
    rows = rowUtils.DEFAULT_ALL
}) {
    const [sorts, setSorts] = useState(sortUtils.DEFAULT_ALL);
    const [filters, setFilters] = useState(filterUtils.DEFAULT_ALL);

    const columnsAsMapByField = useMemo(() => columns.reduce((result, column) => {
        result.set(column.field, column);
        return result;
    }, new Map()), [columns]);
    
    const filteredRows = useMemo(() => filterUtils.filter(columnsAsMapByField, filters, rows), [columnsAsMapByField, filters, rows]);

    const [pagination, setPagination] = useState(() => ({
        ...paginationUtils.DEFAULT,
        total: filteredRows.length
    }));

    const sortedRows = useMemo(() => sortUtils.sort(sorts, filteredRows), [filteredRows, sorts]);

    const currentPageRows = useMemo(() => {
        const start = pagination.page * pagination.rowsPerPage;
        const end = Math.min(start + pagination.rowsPerPage, pagination.total);

        return sortedRows.slice(start, end);
    }, [pagination, sortedRows]);

    const changePagination = useCallback(newPagination => setPagination(pagination => {
        const resultPagination = newPagination instanceof Function ? newPagination(pagination) : newPagination;
        
        const maxPage = calculateMaxPage(resultPagination);
        if (resultPagination.page > maxPage) {
            resultPagination.page = maxPage;
        }

        return resultPagination;
    }), []);

    useEffect(() => {
        changePagination(pagination => ({
            ...pagination,
            total: filteredRows.length
        }));
    }, [changePagination, filteredRows.length]);

    return <DataTable
        size={size}
        getRowId={getRowId}
        loading={loading}
        columns={columns}
        rows={currentPageRows}
        sorts={sorts}
        onSortsChange={setSorts}
        filters={filters}
        onFiltersChange={setFilters}
        pagination={pagination}
        onPaginationChange={changePagination} />
};