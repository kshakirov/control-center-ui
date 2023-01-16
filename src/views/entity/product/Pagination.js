import * as React from 'react';

import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import axios from 'axios';

export default function Pagination (props){
    const {table, setTableFunc, setLoadingFunc } = props;
    const url = "/entity/products";

    function handleChangePage(event, newPage){
        let body =createChangePageRequestBody(newPage, table);
        setLoadingFunc(true);
	axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {};
                newTable.columnHeaders= t.columnHeaders; 
                newTable.rows = t.rows;
                newTable.pagination = t.pagination;
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));
        ;
        
       
    }

    function handleChangeRowsPerPage(event){
        let perPage =  parseInt(event.target.value);
        let body =createRowsPerPagehRequestBody(perPage, table);
        setLoadingFunc(true);
	axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {};
                newTable.columnHeaders= t.columnHeaders; 
                newTable.rows = t.rows;
                newTable.pagination = t.pagination;
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));
        ;
    }
    
    return (
	<TablePagination
          rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
          colSpan={3}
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

function createRowsPerPagehRequestBody(perPage, table){
    let requestTable = {rows: []};
    requestTable.pagination = table.pagination;
    table.pagination.page = 0;
    table.pagination.rowsPerPage = perPage;
    requestTable.columnHeaders = table.columnHeaders;
    return requestTable;
}

function createChangePageRequestBody(newPage, table){
    let requestTable = {rows: []};
    requestTable.pagination = table.pagination;
    table.pagination.page = newPage;
    requestTable.columnHeaders = table.columnHeaders;
    return requestTable;
}
