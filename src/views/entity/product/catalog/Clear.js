import * as React from 'react';
import Button from '@mui/material/Button';
import axios from 'axios';

export default function Clear (props) {
    let table = props.table,
        setTableFunc = props.setTableFunc,
        setLoadingFunc = props.setLoadingFunc,
        url = props.url ? props.url : "/entity/products";

    function handleClear(){
        let body = createClearRequestBody(table);
        setLoadingFunc(true);
        return axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {...t};
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));

    }
    
  return (

      <Button  variant="contained" color="warning" fullWidth onClick ={handleClear} >Clear</Button>
    
    
  );
}


function createClearRequestBody(table){
    
    let t = {...table,rows: []};
    t.pagination.page = 0;
    t.columnHeaders = table.columnHeaders.map(c => {
        delete c.search;
        return c;
    });
    return t;
}
