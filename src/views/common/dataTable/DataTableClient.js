import {
    forwardRef,
    useState,
    useMemo,
    useCallback,
    useEffect,
    useImperativeHandle
} from 'react';

import DataTable from './DataTable';

import paginationUtils from '../utils/pagination';

import tableUtils from './utils/table';
import columnUtils from './utils/column';
import rowUtils from './utils/row';
import sortUtils from './utils/sort';
import filterUtils from './utils/filter';

const utils = {
    table: tableUtils,
    column: columnUtils,
    row: rowUtils,
    sort: sortUtils,
    filter: filterUtils,
    pagination: paginationUtils,
};

const DataTableClient = forwardRef(({
    size = 'small',
    getRowId = rowUtils.getId,
    loading = false,
    disabled = false,
    columns = columnUtils.DEFAULT_ALL,
    rows = rowUtils.DEFAULT_ALL,
    defaultSorts = sortUtils.DEFAULT_ALL,
    slots = tableUtils.DEFAULT_SLOTS
}, ref) => {
    const [sorts, setSorts] = useState(defaultSorts);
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

    const sortedRows = useMemo(() => sortUtils.sort(columnsAsMapByField, sorts, filteredRows), [columnsAsMapByField, filteredRows, sorts]);

    const currentPageRows = useMemo(() => {
        const start = pagination.page * pagination.rowsPerPage;
        const end = Math.min(start + pagination.rowsPerPage, pagination.total);

        return sortedRows.slice(start, end);
    }, [pagination, sortedRows]);

    const changeSorts = useCallback((
        sorts = sortUtils.DEFAULT_ALL
    ) => setSorts(sorts), []);

    const changeFilters = useCallback((
        filters = filterUtils.DEFAULT_ALL
    ) => setFilters(filters), []);

    const clearAllFilters = useCallback(() => changeFilters(filterUtils.DEFAULT_ALL), [changeFilters]);

    const changePagination = useCallback((
        newPagination = paginationUtils.DEFAULT
    ) => setPagination(pagination => {
        const resultPagination = newPagination instanceof Function ? newPagination(pagination) : newPagination;
        
        const maxPage = paginationUtils.calculateMaxPage(resultPagination);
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

    useImperativeHandle(ref, () => ({
        changeSorts,
        changeFilters,
        clearAllFilters,
        changePagination
    }), [changeSorts, changeFilters, clearAllFilters, changePagination]);

    return <DataTable
        size={size}
        getRowId={getRowId}
        loading={loading}
        disabled={disabled}
        columns={columns}
        rows={currentPageRows}
        sorts={sorts}
        onSortsChange={changeSorts}
        filters={filters}
        onFiltersChange={changeFilters}
        pagination={pagination}
        onPaginationChange={changePagination}
        slots={slots} />
});

export {
    utils
};

export default DataTableClient;