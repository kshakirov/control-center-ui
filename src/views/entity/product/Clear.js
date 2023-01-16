import * as React from 'react';
import Button from '@mui/material/Button';
import axios from 'axios';

export default function Clear (props) {
    let table = props.table,
        setTableFunc = props.setTableFunc,
        setLoadingFunc = props.setLoadingFunc;

    function handleClear(){
        let body = createClearRequestBody(table);
        setLoadingFunc(true);
        return axios.post("/entity/products",body)
	    .then(res => {
                let t = res.data;
                let newTable = {};
                newTable.columnHeaders= t.columnHeaders; 
                newTable.rows = t.rows;
                newTable.pagination = t.pagination;
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));

    }
    
  return (

      <Button  variant="contained" color="warning" fullWidth onClick ={handleClear} >Clear</Button>
    
    
  );
}


function createClearRequestBody(table){
    let t = {};
    t.pagination = table.pagination;
    t.pagination.page = 0;
    t.columnHeaders = table.columnHeaders.map(c => {
        
        delete c.search;
        return c;
        
    });
    t.rows = [];
    return t;
}
