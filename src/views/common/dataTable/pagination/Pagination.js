import {
    useMemo,
    useCallback
} from 'react';

import {
    Pagination as MPagination
} from '@mui/material';

import paginationUtils from '../utils/pagination';

export default function Pagination({
    size = 'small',
    disabled = false,
    pagination = paginationUtils.DEFAULT,
    onChange = paginationUtils.DEFAULT_ON_CHANGE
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

    /* const changeRowsPerPage = useCallback(event => changePagination({
        rowsPerPage: parseInt(event.target.value)
    }), [changePagination]); */

    return <MPagination
        shape="rounded"
        showFirstButton
        showLastButton
        size={size}
        disabled={disabled}
        page={data.page}
        count={data.count}
        onChange={changePage} />;
};