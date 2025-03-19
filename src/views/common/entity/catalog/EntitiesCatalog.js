import {
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    LinearProgress,
    Checkbox,
    Tooltip,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell
} from '@mui/material';

import ErrorIcon from '@mui/icons-material/Error';

import {
    Link
} from 'react-router-dom';

import LineSeparator from '../../LineSeparator';
import Pagination from '../../pagination/Pagination';

import Filter from './filter/Filter';
import DataValue from './data/DataValue';

import paginationUtils from '../../utils/pagination';

import filterUtils from './utils/filter';

const HeaderTitle = styled('div')(() => ({
    whiteSpace: 'nowrap'
}));

const DEFAULT_PAGINATION = paginationUtils.DEFAULT;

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

const LINK_TYPES = {
    NONE: 'none',
    ID: 'id'
};

export {
    DEFAULT_PAGINATION,
    LINK_TYPES
};

export default function EntitiesCatalog({
    linkType = LINK_TYPES.ID,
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
            <Stack direction="row" alignItems="center" useFlexGap spacing={0.5}>
                {linkType === LINK_TYPES.ID ? <Link to={`/entities/${entityTypeId}/${entity.id}`}>{entity.id}</Link> : entity.id}
                {entity.errors?.length > 0 && <Tooltip title={entity.errors.map(error => error.message).join(', ')}>
                    <ErrorIcon fontSize="small" color="error" />
                </Tooltip>}
            </Stack>
        </TableCell>
        {columns.map(column => {
            const value = entity[column.path];

            return <TableCell key={column.path}>
                <DataValue column={column} value={value} />
            </TableCell>;
        })}
    </TableRow>), [linkType, entityTypeId, selectedIds, columns, entities, onSelect]);

    const changePagination = useCallback(newPaginationProperties => onPaginationChange && onPaginationChange(oldPaginationProperties => ({
        ...oldPaginationProperties,
        ...(newPaginationProperties instanceof Function ? newPaginationProperties(oldPaginationProperties) : newPaginationProperties)
    })), [onPaginationChange]);

    return <Stack spacing={1} paddingTop={1} paddingBottom={1}>
        <Pagination
            paddingLeft={2}
            paddingRight={2}
            size="small"
            disabled={loading}
            pagination={pagination}
            onChange={changePagination} />
        <LineSeparator>
            {loading && <LinearProgress />}
            <TableContainer>
                <Table size="small">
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
            size="small"
            disabled={loading}
            pagination={pagination}
            onChange={changePagination} />
    </Stack>;
};