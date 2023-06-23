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
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import DatePicker from "react-datepicker";
import moment from 'moment';

import "react-datepicker/dist/react-datepicker.css";
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css';
import { DateRangePicker } from 'react-date-range';
export default function ColumnControl (props){

    const url = props.url? props.url :  "/sync-module/operation-logs";
    const [open, setOpen] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState("");
    const [operator, setOperator] =React.useState("equals");
     const [enumValue, setEnumValue] =React.useState("equals");
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const handleClose = () => {
        let body = createSearchRequestBody(props.columnId, props.table, searchValue, operator);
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
              <Button  style={{minWidth: '120px', minHeight: '30px'}}  variant="outlined"   aria-label="resume" onClick={handleClickOpen}  startIcon ={<SearchIcon/>}>
                {props.columnName}
              </Button>
            </Tooltip>
         
          </ButtonGroup>
          <Dialog open={open} onClose={handleClose} fullWidth PaperProps={{ sx: { width: "50%", height: "60%" } }}>
            <DialogTitle>Search</DialogTitle>
            <DialogContent>
              <DialogContentText>{props.columnName}</DialogContentText>
              { props.columnType.name==="string" && <OperatorSelect operator={operator} setOperatorFunc={setOperator}/>}
              { props.columnType.name!="unixtime" && props.columnType.name!="enum" && 
              <TextField
                autoFocus
                margin="dense"
                id="name"
                type="text"
                fullWidth
                variant="standard"
                onChange={handleSearchInput}
              />
              }
              { props.columnType.name==="enum" && <EnumValueSelect enumValue={enumValue} setEnumValueFunc={setSearchValue} values={props.columnType.values}/>  }
              { props.columnType.name==="unixtime" && <DateTimeControl  setSearchValueFunc={setSearchValue} setOperatorFunc={setOperator}/>}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleClose}>Search</Button>
            </DialogActions>
          </Dialog>
        </div>
    );
    function createSearchRequestBody(id, table, value, operator){
        console.log(`createSearchRequestBody: ${id}, ${value}`);
        let requestTable = {...table, rows: []};
        requestTable.pagination = table.pagination;
        table.pagination.page = 0;
        requestTable.columnHeaders = table.columnHeaders.map(c => {
            if(c.id ===id){
                if(c.hasOwnProperty("search")){
                    c.search.value = value;
                    c. search.operator = operator;
                }else{
                    c.search = {value: value, operator: operator};
                }
                return c;
            }else {
                return c;
            }
        });
        return requestTable;
    }
}



export  function OperatorSelect(props) {
  const [operator, setOperator] = React.useState(props.operator);

  const handleChange = (event) => {
      setOperator(event.target.value);
      props.setOperatorFunc(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Operator</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={operator}
          label="Operator"
          onChange={handleChange}
        >
          <MenuItem value={"contains"}>Contains</MenuItem>
          <MenuItem value={"equals"}>Equals</MenuItem>
          <MenuItem value={"not_contains"}>Not Contains</MenuItem>
          <MenuItem value={"starts_with"}>Starts With</MenuItem>
          <MenuItem value={"not_starts_with"}>Not Starts With</MenuItem>
          <MenuItem value={ "ends_with"}>Ends With</MenuItem>
          <MenuItem value={"not_ends_with"}>Not Ends With</MenuItem>
          <MenuItem value={"not_equals"}>Not Equals</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}



export  function EnumValueSelect(props) {
  const [enumValue, setEnumValue] = React.useState(props.enumValue);

  const handleChange = (event) => {
      setEnumValue(event.target.value);
      console.log(event.target.value);
      props.setEnumValueFunc(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Options</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={enumValue}
          label=""
          onChange={handleChange}
        >
          {props.values.map(v=> <MenuItem value={v.id}>{v.name}</MenuItem> )}
       
        </Select>
      </FormControl>
    </Box>
  );
}


export function DateTimeControl(props){
  
    const [selectionRange, setSelectionRange] = React.useState( {
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
    });
    const handleSelect =(ranges) =>{
        console.log(ranges.selection);
        let nd = {
            startDate: ranges.selection.startDate,
            endDate: ranges.selection.endDate ,
            key: 'selection',
        };
        setSelectionRange(nd);
        let searchValue = {
            from: moment(ranges.selection.startDate).unix() * 1000,
            to: moment(ranges.selection.endDate).unix() * 1000
        };
        console.log(searchValue);
        props.setSearchValueFunc(searchValue);
        props.setOperatorFunc('range');
    };
    return (
        <DateRangePicker
        ranges={[selectionRange]}
        onChange={handleSelect}
      />
    );
}
