import {
    useMemo,
    useCallback
} from 'react';

import {
    Stack,
    Typography,
    Pagination as MPagination
} from '@mui/material';

import SingleSelect from '../SingleSelect';

import paginationUtils from '../utils/pagination';

const ROWS_PER_PAGE_OPTIONS = paginationUtils.ROWS_PER_PAGE_OPTIONS.map(option => ({
    id: option,
    name: option.toString()
}));

export default function Pagination({
    size = 'small',
    disabled = false,
    pagination = paginationUtils.DEFAULT,
    onChange = paginationUtils.DEFAULT_ON_CHANGE,
    ...other
}) {
    const data = useMemo(() => {
        const currentPage = pagination.page || paginationUtils.DEFAULT.page;
        const rowsPerPage = pagination.rowsPerPage || paginationUtils.DEFAULT.rowsPerPage;
        const total = pagination.total || paginationUtils.DEFAULT.total;

        const beforeRowsCount = currentPage * rowsPerPage;
        const fromRow = beforeRowsCount + 1;
        const toRow = beforeRowsCount + rowsPerPage > total ? total : beforeRowsCount + rowsPerPage;

        return {
            page: currentPage + 1,
            count: paginationUtils.calculateMaxPage(pagination) + 1,
            label: total > 0 ? `${fromRow}–${toRow} of ${total}` : '0-0 of 0'
        };
    }, [pagination]);

    const changePagination = useCallback(newProperties => onChange && onChange(oldProperties => ({
        ...oldProperties,
        ...newProperties
    })), [onChange]);

    const changePage = useCallback((_event, page) => changePagination({
        page: page - 1
    }), [changePagination]);

    const changeRowsPerPage = useCallback(rowsPerPage => changePagination({
        rowsPerPage: parseInt(rowsPerPage)
    }), [changePagination]);

    return <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        {...other}
    >
        <MPagination
            shape="rounded"
            showFirstButton
            showLastButton
            size={size}
            disabled={disabled}
            page={data.page}
            count={data.count}
            onChange={changePage} />
        <SingleSelect
            fullWidth={false}
            variant="standard"
            size={size}
            disabled={disabled}
            menuItems={ROWS_PER_PAGE_OPTIONS}
            value={pagination.rowsPerPage || paginationUtils.DEFAULT.rowsPerPage}
            onChange={changeRowsPerPage} />
        <Typography variant="body2">{data.label}</Typography>
    </Stack>;
};