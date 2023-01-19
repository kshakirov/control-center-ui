import * as React from 'react';

import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import axios from 'axios';

export default function Pagination (props){
    const { pagination, setRowsFunc, setPaginationFunc } = props;
    function handleChangePage(){
        console.log("hi");
    }

    function handleChangeRowsPerPage(event){
        let nv =  parseInt(event.target.value);
        console.log(nv);
        const url = "/user-management/groups";
	axios.get(url)
	    .then(res => {
                setRowsFunc([1,2,3,4,5,6,7,8,9,10].map(i => ([{value:1}, {value: "Generated " + i }])));
                setPaginationFunc({page: 0, rowsPerPage: nv, total: 100});
	    }).catch(e => console.log(e));
        ;
    }
    
    return (
	<TablePagination
          rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
          colSpan={3}
          count={pagination.total}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.page}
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
