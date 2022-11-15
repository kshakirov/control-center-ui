import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';


export default function DeletedRadioButton(props) {
    let label = props.label;
    let defaultValue = props.defaultValue;
    const [checked, setChecked] = React.useState(defaultValue);

    const handleChange = (event) => {
	props.onChange(event.target.checked);
	setChecked(event.target.checked);
    };
    
    
    return (
	    <FormControl fullWidth>
	    <FormControlLabel
	label={label}
	control={
		<Checkbox
            checked={checked}
            onChange={handleChange}
		/>
	}
	    />
	    </FormControl>
    );
}
