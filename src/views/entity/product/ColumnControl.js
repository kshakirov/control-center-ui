import React, { useState, useCallback, useEffect } from 'react';
import ButtonGroup from '@mui/material/ButtonGroup';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';


export default function Controls(props) {
    let id = props.id,
        setTableFunc = props.setTableFunc,
        table = props.table;

    function sendCommand (id, segment){
        console.log(id);
        return axios.get("/user-management/groups")
	    .then(res => {
                let newTable = {};
                newTable.columnHeaders= table.columnHeaders; 
                let rows = [11,22,33,44,55,66,77,8,9,10].map(i => ([{value:1}, {value: "Searched " + i }]));
                let pagination = {page: 0, rowsPerPage: table.pagination.rowsPerPage , total: 100};
                newTable.rows = rows;
                newTable.pagination = pagination;
                setTableFunc(newTable);
	    }).catch(e => console.log(e));
    };

  

    return (
	<ButtonGroup variant="contained" aria-label="outlined primary button group">
          <Tooltip title="Resume">
            <IconButton  color="primary" aria-label="resume" onClick={(e)=>sendCommand(id, "resume")}>
              <SearchIcon/>
            </IconButton>
          </Tooltip>
          <Tooltip title="Pause">
            <IconButton color="secondary" aria-label="pause">
              <SortIcon />
            </IconButton>
          </Tooltip>
        
        </ButtonGroup>
    );

}
