import {
    useMemo,
    useCallback
} from 'react';

import {
    Paper,
    LinearProgress,
    TableContainer,
    Table,
    TablePagination,
    TableHead,
    TableBody,
    TableFooter,
    TableRow
} from '@mui/material';

import HeaderTitle from './header/HeaderTitle';
import HeaderFilter from './header/HeaderFilter';
import BodyRow from './body/BodyRow';

import columnUtils from './utils/column';
import rowUtils from './utils/row';
import sortUtils from './utils/sort';
import filterUtils from './utils/filter';
import paginationUtils from './utils/pagination';

export default function DataTable({
    size = 'small',
    getRowId = rowUtils.getId,
    loading = false,
    columns = columnUtils.DEFAULT_ALL,
    rows = rowUtils.DEFAULT_ALL,
    sorts = sortUtils.DEFAULT_ALL,
    onSortsChange = sortUtils.DEFAULT_ALL_ON_CHANGE,
    filters = filterUtils.DEFAULT_ALL,
    onFiltersChange = filterUtils.DEFAULT_ALL_ON_CHANGE,
    pagination = paginationUtils.DEFAULT,
    onPaginationChange = paginationUtils.DEFAULT_ON_CHANGE
}) {
    const changeSortDirection = useCallback((
        field,
        direction = sortUtils.DIRECTION.UNSET
    ) => onSortsChange && onSortsChange(oldSorts => {
        const result = oldSorts ? [
            ...oldSorts
        ] : sortUtils.DEFAULT_ALL;
        
        const oldIndex = result.findIndex(sortItem => sortItem.field === field);
        const oldDirection = oldIndex >= 0 ? result[oldIndex].direction : sortUtils.DIRECTION.UNSET;

        const newDirection = direction instanceof Function ? direction(oldDirection) : direction;

        oldIndex >= 0 && result.splice(oldIndex, 1); // Remove prev version

        if (newDirection !== sortUtils.DIRECTION.UNSET) {
            result.push({
                field,
                direction: newDirection
            });
        }

        return result;
    }), [onSortsChange]);

    const sortsAsMapByField = useMemo(() => sorts.reduce((result, sortItem) => {
        result.set(sortItem.field, sortItem.direction);
        return result;
    }, new Map()), [sorts]);

    const headTitles = useMemo(() => columns.map(column => <HeaderTitle
        key={column.field}
        size={size}
        column={column}
        sortDirection={sortsAsMapByField.get(column.field) || sortUtils.DIRECTION.UNSET}
        onSortDirectionChange={changeSortDirection} />), [size, columns, sortsAsMapByField, changeSortDirection]);

    const changeFilter = useCallback((field, filter) => onFiltersChange && onFiltersChange(oldFilters => {
        const result = oldFilters ? {
            ...oldFilters
        } : filterUtils.DEFAULT_ALL;

        const newFilter = filter instanceof Function ? filter(result[field] || filterUtils.DEFAULT_SINGLE) : filter;
        if (newFilter) {
            result[field] = newFilter;
        } else {
            delete result[field];
        }

        return result;
    }), [onFiltersChange]);

    const headFilters = useMemo(() => columns.map(column => <HeaderFilter
        key={column.field}
        size={size}
        disabled={loading}
        column={column}
        filter={filters[column.field] || filterUtils.DEFAULT_SINGLE}
        onFilterChange={changeFilter} />), [size, loading, columns, filters, changeFilter]);

    const body = useMemo(() => rows.map(row => {
        const rowId = getRowId(row);

        return <BodyRow
            key={rowId}
            columns={columns}
            id={rowId}
            row={row} />;
    }), [getRowId, columns, rows]);

    const changePagination = useCallback(newPaginationProperties => onPaginationChange && onPaginationChange(oldPaginationProperties => ({
        ...oldPaginationProperties,
        ...newPaginationProperties
    })), [onPaginationChange]);

    const changePage = useCallback((_event, page) => changePagination({
        page
    }), [changePagination]);

    const changeRowsPerPage = useCallback(event => changePagination({
        rowsPerPage: parseInt(event.target.value)
    }), [changePagination]);

    return <TableContainer component={Paper}>
        {loading && <LinearProgress />}
        <Table size={size}>
            <TableHead>
                <TableRow>
                    <TablePagination
                        showFirstButton
                        showLastButton
                        rowsPerPageOptions={paginationUtils.ROWS_PER_PAGE_OPTIONS}
                        disabled={loading}
                        page={pagination.page || 0}
                        rowsPerPage={pagination.rowsPerPage || 0}
                        count={pagination.total || 0}
                        onPageChange={changePage}
                        onRowsPerPageChange={changeRowsPerPage} />
                </TableRow>
                <TableRow>{headTitles}</TableRow>
                <TableRow>{headFilters}</TableRow>
            </TableHead>
            <TableBody>{body}</TableBody>
            <TableFooter>
                <TableRow>
                    <TablePagination
                        showFirstButton
                        showLastButton
                        rowsPerPageOptions={paginationUtils.ROWS_PER_PAGE_OPTIONS}
                        disabled={loading}
                        page={pagination.page || 0}
                        rowsPerPage={pagination.rowsPerPage || 0}
                        count={pagination.total || 0}
                        onPageChange={changePage}
                        onRowsPerPageChange={changeRowsPerPage} />
                </TableRow>
            </TableFooter>
        </Table>
    </TableContainer>;
};