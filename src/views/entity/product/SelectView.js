import React, { useReducer } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';


export default function SelectView(props){
    const url = "";
    
    
    const handleSelectView = (event) => {
        // here will go request to use the new view, requesting products
	let userViewId = event.target.value;
        console.log(userViewId);
        let view = props.table.userViews.find(u => u.id == userViewId);
        console.log(view);
        props.setCurrentUserViewFunc(view);
    };

    
    
    return (
	<FormControl fullWidth>
	  <InputLabel id="input-select-view-label">Open View</InputLabel>
	  <Select
            labelId="select-view-label"
            id="select-view"
            defaultValue={props.currentUserView| ''}
            label=""
            onChange={(e) => handleSelectView(e)}>
	    {props.table.userViews.map(( m ) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem> )}
	  </Select>
	</FormControl>

    );
    
};



