import {
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Paper,
    LinearProgress,
    Checkbox,
    TableContainer,
    Table,
    TablePagination,
    TableHead,
    TableBody,
    TableFooter,
    TableRow,
    TableCell
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import Filter from './filter/Filter';
import DataValue from './data/DataValue';

import filterUtils from './utils/filter';

const HeaderTitle = styled('div')(() => ({
    whiteSpace: 'nowrap'
}));

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

const DEFAULT_PAGINATION = {
    page: 0,
    rowsPerPage: ROWS_PER_PAGE_OPTIONS[0],
    total: 0
};

const SELECT_COLUMN = {
    path: '___select___',
    name: '',
    type: filterUtils.TYPES.NONE.id
};

const ID_COLUMN = {
    path: 'id',
    name: 'Id',
    type: filterUtils.TYPES.INTEGER.id
};

const DEFAULT_SELECTED_IDS = new Set();

export {
    DEFAULT_PAGINATION
};

export default function EntitiesCatalog({
    paper = false,
    loading = false,
    entityTypeId = -1,
    selectedIds = DEFAULT_SELECTED_IDS,
    columns = [],
    filters = {},
    entities = [],
    pagination = DEFAULT_PAGINATION,
    onSelect,
    onFiltersChange = () => {},
    onPaginationChange = () => {}
}) {
    const changeFilter = useCallback((path, filter) => onFiltersChange && onFiltersChange(oldFilters => {
        const newFilters = {
            ...oldFilters
        };

        const newFilter = filter instanceof Function ? filter(oldFilters[path] ?? {}) : filter;
        
        if (newFilter) {
            newFilters[path] = newFilter;
        } else {
            delete newFilters[path];
        }

        return newFilters;
    }), [onFiltersChange]);

    const headTitles = useMemo(() => {
        const titles = columns.map(column => <TableCell key={column.path}>
            <HeaderTitle>{column.name}</HeaderTitle>
        </TableCell>);

        titles.unshift(<TableCell key={ID_COLUMN.path}>
            <HeaderTitle>{ID_COLUMN.name}</HeaderTitle>
        </TableCell>);

        if (onSelect) {
            titles.unshift(<TableCell key={SELECT_COLUMN.path} />);
        }

        return titles;
    }, [columns, onSelect]);

    const headFilters = useMemo(() => {
        const filterCells = columns.map(column => <TableCell key={column.path}>
            <Filter
                disabled={loading}
                column={column}
                filter={filters[column.path] ?? {}}
                onFilterChange={changeFilter} />
        </TableCell>);

        filterCells.unshift(<TableCell key={ID_COLUMN.path}>
            <Filter
                disabled={loading}
                column={ID_COLUMN}
                filter={filters[ID_COLUMN.path] ?? {}}
                onFilterChange={changeFilter} />
        </TableCell>);

        if (onSelect) {
            filterCells.unshift(<TableCell key={SELECT_COLUMN.path} />);
        }

        return filterCells;
    }, [loading, columns, filters, onSelect, changeFilter]);

    const body = useMemo(() => entities.map(entity => <TableRow key={entity.id}>
        {onSelect && <TableCell padding="checkbox" key={SELECT_COLUMN.path}>
            <Checkbox
                size="small"
                checked={selectedIds.has(entity.id)}
                onChange={event => onSelect(entity, event.target.checked)} />
        </TableCell>}
        <TableCell key={ID_COLUMN.path}>
            <Link to={`/entities/${entityTypeId}/${entity.id}`}>{entity.id}</Link>
        </TableCell>
        {columns.map(column => {
            const value = entity[column.path];

            return <TableCell key={column.path}>
                <DataValue column={column} value={value} />
            </TableCell>;
        })}
    </TableRow>), [entityTypeId, selectedIds, columns, entities, onSelect]);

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

    return <TableContainer component={paper ? Paper : undefined}>
        {loading && <LinearProgress />}
        <Table size="small">
            <TableHead>
                <TableRow>
                    <TablePagination
                        showFirstButton
                        showLastButton
                        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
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
                        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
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