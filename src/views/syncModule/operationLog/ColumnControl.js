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


    const [open, setOpen] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState("");
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const handleClose = () => {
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
}
