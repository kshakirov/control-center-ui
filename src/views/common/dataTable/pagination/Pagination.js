import {
    useMemo,
    useCallback
} from 'react';

import {
    Stack,
    Pagination as MPagination
} from '@mui/material';

import SingleSelect from '../../SingleSelect';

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
    const data = useMemo(() => ({
        page: (pagination.page || 0) + 1,
        count: paginationUtils.calculateMaxPage(pagination) + 1
    }), [pagination]);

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
    </Stack>;
};