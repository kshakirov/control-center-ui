import * as React from 'react';

import TablePagination from '@mui/material/TablePagination';
import axios from 'axios';

export default function Pagination(props) {
    const { table, setTableFunc, setLoadingFunc } = props;
    const url = props.url ? props.url : "/entity/products";

    function handleChangePage(event, newPage) {
        let body = createChangePageRequestBody(newPage, table);

        setLoadingFunc(true);

        axios.post(url, body)
            .then(res => {
                let t = res.data;
                let newTable = { ...t };
                setTableFunc(newTable);
                setLoadingFunc(false);
            }).catch(e => console.log(e));
    }

    function handleChangeRowsPerPage(event) {
        let perPage = parseInt(event.target.value);
        let body = createRowsPerPagehRequestBody(perPage, table);

        setLoadingFunc(true);

        axios.post(url, body)
            .then(res => {
                let t = res.data;
                let newTable = { ...t };
                setTableFunc(newTable);
                setLoadingFunc(false);
            }).catch(e => console.log(e));
    }

    return (
        <TablePagination
            rowsPerPageOptions={[10, 25, 50, 100]}
            colSpan={12}
            count={table.pagination.total}
            rowsPerPage={table.pagination.rowsPerPage}
            page={table.pagination.page}
            SelectProps={{
                inputProps: {
                    'aria-label': 'rows per page',
                },
                native: true,
            }}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
        />
    );
}

function createRowsPerPagehRequestBody(perPage, table) {
    let pagination = {
        ...table.pagination,
        page: 0,
        rowsPerPage: perPage
    };

    let requestTable = {
        ...table,
        pagination: pagination,
        rows: []
    };

    return requestTable;
}

function createChangePageRequestBody(newPage, table) {
    let pagination = {
        ...table.pagination,
        page: newPage
    };

    let requestTable = {
        ...table,
        rows: [],
        pagination: pagination
    };

    return requestTable;
}
