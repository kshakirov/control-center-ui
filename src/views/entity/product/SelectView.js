import React, { useReducer } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';


export default function SelectView(props){
    let label = "Open View",
	defaultValue = getDefaultValue(props.table.userViews);
    
    const [view, setView] = React.useState('');
    
    const handleSelectView = (event) => {
        // here will go request to use the new view, requesting products
	setView([event.target.value]);
    };
    
    return (
	<FormControl fullWidth>
	  <InputLabel id="input-select-view-label">{label}</InputLabel>
	  <Select
            labelId="select-view-label"
            id="select-view"
            defaultValue={defaultValue}
            label=""
            onChange={(e) => handleSelectView(e)}>
	    {props.table.userViews.map(( m ) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem> )}
	  </Select>
	</FormControl>

    );
    
};


function getDefaultValue(views){
    let by_default = views.find(v => v.default==true);
    if(by_default &&  by_default.hasOwnProperty("id")){
        return by_default.id;
    }
    return  '';
    
    
}
