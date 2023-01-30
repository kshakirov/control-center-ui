import React, { useReducer } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

const data = [
   {
      "name":"My view",
      "id":1,
      "default": false
   },
     {
      "name":"Another view",
      "id":2,
      "default": true
   }
];


export default function SelectView(props){
    const {setsetTableFunc, views} = props;
    
    let label = "Open View",
	defaultValue = getDefaultValue(data);
    
    const [view, setView] = React.useState('');
    
    const handleSelectView = (event) => {
        // here will go request to use the new view, requesting products
	setView([event.target.value]);
    };
    
    return (
	<FormControl fullWidth>
	  <InputLabel id="demo-simple-select-label">{label}</InputLabel>
	  <Select
            labelId="select-view-label"
            id="select-view"
            defaultValue={defaultValue}
            label=""
            onChange={(e) => handleSelectView(e)}>
	    {data.map(( m ) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem> )}
	  </Select>
	</FormControl>

    );
    
};


function getDefaultValue(views){
    let by_default = views.find(v => v.default==true);
    if(by_default.hasOwnProperty("id")){
        return by_default.id;
    }
    return -1;
    
    
}
