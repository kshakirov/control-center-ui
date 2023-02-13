import React, { useReducer } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import axios from 'axios';

export default function SelectView(props){
    const url =  "/entity/products";
    const handleSelectView = (event) => {
        // here will go request to use the new view, requesting products
        let body = {viewId: event.target.value};
        let view = props.table.userViews.find(u => u.id == body.viewId);
        props.setLoadingFunc(true);
        axios.post(url, body)
	    .then(res => {
                let newTable = {...res.data, attributes: res.data.attributes};
                props.setTableFunc(newTable);
                props.setLoadingFunc(false);
	    }).catch(e => {
                console.log(e);
                props.setLoadingFunc(false);
            });
        props.setCurrentUserViewFunc(view);
    };

    
    
    return (
	<FormControl    size="small" fullWidth>
	  <InputLabel id="input-select-view-label" size='small' margin="dense">Select View</InputLabel>
	  <Select  
            labelId="select-view-label"
            id="select-view"
            defaultValue={props.currentUserView? props.currentUserView.id : ''}
            label=""
            onChange={(e) => handleSelectView(e)}>
	    {props.table.userViews.map(( m ) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem> )}
	  </Select>
	</FormControl>

    );
    
};



