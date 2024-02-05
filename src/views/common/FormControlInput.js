import * as React from 'react';
import { FormControl } from '@mui/material';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

const handleTextInput = (evt, onChange) => {
    const newValue = evt.target.value;
    onChange(newValue);
};

export default function FormControInput(props ){
    let label = props.label,
	defaultValue = props.defaultValue,
	onChange = props.onChange,
	helper = props.helper,
	disabled = props.disabled ? props.disabled : false,
	type = props.type ? props.type : "text";
    return (
	<FormControl fullWidth >
	  <InputLabel htmlFor="my-input">{label}</InputLabel>
	  <OutlinedInput type={type} defaultValue ={defaultValue} id={`my-input-${label}`} aria-describedby="my-helper-text" onChange={(e) => handleTextInput(e, onChange)}  disabled={disabled} variant="filled"/>
	  <FormHelperText id={`my-helper-text-${label}`}>{helper}</FormHelperText>
	</FormControl>
	
    );
}
