import React, { useReducer } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';


export default function SelectView(props){
    const url = "";
    const getDefaultValue = (views) => {
        let by_default = views.find(v => v.default==true);
        if(by_default &&  by_default.hasOwnProperty("id")){
           props.setUserViewFunc(by_default);
            return by_default.id;
        }
        props.setUserViewFunc("default");
        return  'default';
    };
   
    let defaultValue = getDefaultValue(props.table.userViews);
    
    const handleSelectView = (event) => {
        // here will go request to use the new view, requesting products
	let userViewId = event.target.value;
        console.log(userViewId);
    };

    
    
    return (
	<FormControl fullWidth>
	  <InputLabel id="input-select-view-label">Open View</InputLabel>
	  <Select
            labelId="select-view-label"
            id="select-view"
            defaultValue=""
            label=""
            onChange={(e) => handleSelectView(e)}>
	    {props.table.userViews.map(( m ) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem> )}
	  </Select>
	</FormControl>

    );
    
};



