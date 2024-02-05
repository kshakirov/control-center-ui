import React from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

export default function SingleSelect(props) {
    let label = props.label,
        menuItems = props.menuItems,
        defaultValue = props.defaultValue,
        onChange = props.onChange;

    const handleSelectChange = (event) => onChange([event.target.value]);

    return <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">{label}</InputLabel>
        <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            defaultValue={defaultValue}
            label="dfdfd"
            onChange={(e) => handleSelectChange(e)}>
            {menuItems.map((m) => <MenuItem key={m.name} value={m.id} >{m.name}</MenuItem>)}
        </Select>
    </FormControl>;
}
