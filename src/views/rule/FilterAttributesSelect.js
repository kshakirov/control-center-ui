import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function FilterAttributesSelect(props){
    let attributeValue= props.attributeValue,
        attributesOptions = props.attributesOptions,
        setValueFunction = props.setValueFunction;

    const [attribute, setAttribute] = React.useState(props.attributeValue);
    const handleAtribute = (event) => {
        let item  = attributesOptions.find(a => a.id ==event.target.value);
        setValueFunction(event.target.value, item.name );
	setAttribute(event.target.value);
    };
    return (

	<FormControl  sx={{ p: 1 }} fullWidth>
	  <InputLabel id="demo-simple-select-helper-label-1">Attribute</InputLabel>
	  <Select
	    value={attribute}
	    onChange={handleAtribute}
	    displayEmpty
	    inputProps={{ 'aria-label': 'Without label' }}
	  >
            {attributesOptions.map((o) => <MenuItem key={o.id} value={o.id}>{o.name}</MenuItem> )}
	  </Select>
	  <FormHelperText>Choose which attributes to filter</FormHelperText>
	</FormControl>
    );
}
