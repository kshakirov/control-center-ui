import * as React from 'react';

import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import axios from 'axios';

export default function Pagination (props){
    const {table, setTableFunc } = props;
    function handleChangePage(event, newPage){
        console.log("hi");
       
    }

    function handleChangeRowsPerPage(event){
        let perPage =  parseInt(event.target.value);
        console.log(perPage);
        const url = "/entity/products";
        let body =createRowsPerPagehRequestBody(perPage, table);
	axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {};
                newTable.columnHeaders= t.columnHeaders; 
                newTable.rows = t.rows;
                newTable.pagination = t.pagination;
                setTableFunc(newTable);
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
