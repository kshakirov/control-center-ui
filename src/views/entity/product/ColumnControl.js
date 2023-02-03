import React, { useState, useCallback, useEffect } from 'react';
import ButtonGroup from '@mui/material/ButtonGroup';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';





export default function Controls(props) {
    const url = "/entity/products";
    const [open, setOpen] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState("");
    
    let id = props.id,
        setTableFunc = props.setTableFunc,
        table = props.table,
        setLoadingFunc = props.setLoadingFunc,
        name = props.name,
        currentSearchColumnHeader = findColumnHeaderById(id, table.columnHeaders);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    const handleRemoveColumn=(id) =>{
        //columnheaders and reload
        let body = {...props.table,  columnHeaders: props.table.columnHeaders.filter(c => c.id != id)};
        setLoadingFunc(true);
        return axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {...t};
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));
        
        
    };

    const handleClose = () => {
        let body = createSearchRequestBody(id, table, searchValue);
        setOpen(false);
        setLoadingFunc(true);
        return axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {...t};
                setTableFunc(newTable);
                setLoadingFunc(false);
	    }).catch(e => console.log(e));
    };

    const handleSearchInput = (evt) => {
        setSearchValue(evt.target.value);
    };

    
    
    
    function sendCommand (id, segment){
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
        <div>
	  <ButtonGroup variant="contained" aria-label="outlined primary button group">
            <Button variant="text"  disableElevation
                    disableRipple
                    size="small"
                    sx={{
                        ml: 1,
                        "&.MuiButtonBase-root:hover": {
                            bgcolor: "transparent"
                        }
                    }}>
              {name}
            </Button>
            <Tooltip title="Search">
              <IconButton  color="primary" aria-label="resume" onClick={handleClickOpen}>
                <SearchIcon/>
              </IconButton>
            </Tooltip>
            <Tooltip title="Sort">
              <IconButton color="secondary" aria-label="pause" onClick={handleClickOpen}>
                <SortIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Remove Column">
              <IconButton color="secondary" aria-label="pause" onClick={()=>{handleRemoveColumn(props.id)}}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </ButtonGroup>
          <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Search</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Filter by: 
              </DialogContentText>
              <TextField
                autoFocus
                margin="dense"
                id="name"
                label={currentSearchColumnHeader.name}
                type="text"
                fullWidth
                variant="standard"
                onChange={handleSearchInput}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleClose}>Search</Button>
            </DialogActions>
          </Dialog>
        </div>
    );

}


function findColumnHeaderById (id, columnHeaders){
    return columnHeaders.find(c => c.id === id );
};


function createSearchRequestBody(id, table, value){
    console.log("createSearchRequestBody");
    let requestTable = {...table, rows: []};
    requestTable.pagination = table.pagination;
    table.pagination.page = 0;
    requestTable.columnHeaders = table.columnHeaders.map(c => {
        if(c.id ===id){
            if(c.hasOwnProperty("search")){
                c.search.value = value;
            }else{
                c.search = {value: value};
            }
            return c;
        }else {
            return c;
        }
    });
    return requestTable;
}
