import {
    useMemo,
    useCallback
} from 'react';

import {
    Stack,
    Paper,
    Button,
    LinearProgress,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow
} from '@mui/material';

import ClearIcon from '@mui/icons-material/Clear';

import LineSeparator from '../LineSeparator';
import Navigation from '../navigation/Navigation';
import Pagination from '../pagination/Pagination';

import HeaderTitle from './header/HeaderTitle';
import HeaderFilter from './header/HeaderFilter';
import BodyRow from './body/BodyRow';

import paginationUtils from '../utils/pagination';

import tableUtils from './utils/table';
import columnUtils from './utils/column';
import rowUtils from './utils/row';
import sortUtils from './utils/sort';
import filterUtils from './utils/filter';

export default function DataTable({
    size = 'small',
    getRowId = rowUtils.getId,
    loading = false,
    disabled = false,
    columns = columnUtils.DEFAULT_ALL,
    rows = rowUtils.DEFAULT_ALL,
    sorts = sortUtils.DEFAULT_ALL,
    onSortsChange = sortUtils.DEFAULT_ALL_ON_CHANGE,
    filters = filterUtils.DEFAULT_ALL,
    onFiltersChange = filterUtils.DEFAULT_ALL_ON_CHANGE,
    pagination = paginationUtils.DEFAULT,
    onPaginationChange = paginationUtils.DEFAULT_ON_CHANGE,
    slots = tableUtils.DEFAULT_SLOTS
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

    const clearAllFilters = useCallback(() => onFiltersChange && onFiltersChange(filterUtils.DEFAULT_ALL), [onFiltersChange]);

    const headFilters = useMemo(() => columns.map(column => <HeaderFilter
        key={column.field}
        size={size}
        disabled={loading || disabled}
        column={column}
        filter={filters[column.field] || filterUtils.DEFAULT_SINGLE}
        onFilterChange={changeFilter} />), [size, loading, disabled, columns, filters, changeFilter]);

    const body = useMemo(() => rows.map(row => {
        const rowId = getRowId(row);

        return <BodyRow
            key={rowId}
            size={size}
            disabled={disabled}
            columns={columns}
            id={rowId}
            row={row} />;
    }), [size, getRowId, disabled, columns, rows]);

    const changePagination = useCallback((
        newPaginationProperties = paginationUtils.DEFAULT
    ) => onPaginationChange && onPaginationChange(oldPaginationProperties => ({
        ...oldPaginationProperties,
        ...(newPaginationProperties instanceof Function ? newPaginationProperties(oldPaginationProperties) : newPaginationProperties)
    })), [onPaginationChange]);

    const hasFilters = useMemo(() => Object.keys(filters).length > 0, [filters]);

    const navigationComponents = [
        ...(slots.navigation || tableUtils.DEFAULT_SLOTS.navigation),
        <Button
            key="clear-all"
            variant="outlined"
            color="error"
            startIcon={<ClearIcon fontSize="inherit" />}
            size={size}
            disabled={loading || disabled || !hasFilters}
            onClick={clearAllFilters}
        >Clear filters</Button>
    ];

    return <Paper>
        <Stack spacing={1} paddingTop={1} paddingBottom={1}>
            <Navigation
                paddingLeft={2}
                paddingRight={2}
            >{navigationComponents}</Navigation>
            <LineSeparator />
            <Pagination
                paddingLeft={2}
                paddingRight={2}
                size={size}
                disabled={loading || disabled}
                pagination={pagination}
                onChange={changePagination} />
            <LineSeparator>
                {loading && <LinearProgress />}
                <TableContainer>
                    <Table size={size}>
                        <TableHead>
                            <TableRow>{headTitles}</TableRow>
                            <TableRow>{headFilters}</TableRow>
                        </TableHead>
                        <TableBody>{body}</TableBody>
                    </Table>
                </TableContainer>
            </LineSeparator>
            <Pagination
                paddingLeft={2}
                paddingRight={2}
                size={size}
                disabled={loading || disabled}
                pagination={pagination}
                onChange={changePagination} />
        </Stack>
    </Paper>;
};