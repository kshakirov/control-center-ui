import React, { useState, useCallback, useEffect } from 'react';
import ButtonGroup from '@mui/material/ButtonGroup';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import Tooltip from '@mui/material/Tooltip';
import SearchIcon from '@mui/icons-material/Search';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';

export default function ColumnControl (props){

    const url = props.url? props.url :  "/sync-module/operation-logs";
    const [open, setOpen] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState("");
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const handleClose = () => {
        let body = createSearchRequestBody(props.columnId, props.table, searchValue);
        console.log(body);
        console.log(searchValue);
        setOpen(false);
        props.setLoadingFunc(true);
        return axios.post(url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {...t};
                props.setTableFunc(newTable);
                props.setLoadingFunc(false);
	    }).catch(e => console.log(e));
    };


    const handleSearchInput = (evt) => {
        
        setSearchValue(evt.target.value);
    };
    return (
        <div>
	  <ButtonGroup variant="contained" aria-label="outlined primary button group">
           
            <Tooltip title="Search">
              <IconButton  color="primary" aria-label="resume" onClick={handleClickOpen}>
                <SearchIcon/>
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
                label={props.columnName}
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
    function createSearchRequestBody(id, table, value){
        console.log(`createSearchRequestBody: ${id}, ${value}`);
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
}
