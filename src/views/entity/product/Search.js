import * as React from 'react';
import Button from '@mui/material/Button';
import axios from 'axios';

export default function Search (props) {
    let table = props.table,
        setTableFunc = props.setTableFunc,
        setLoadingFunc = props.setLoadingFunc;

    function handleSearch(){
        let body = createSearchRequestBody(table);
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

      <Button  variant="contained" color="info" fullWidth onClick ={handleSearch} >Search</Button>
    
    
  );
}


function createSearchRequestBody(table){
    let t = {};
    t.pagination = table.pagination;
    t.columnHeaders = table.columnHeaders;
    t.rows = [];
    return t;
}
