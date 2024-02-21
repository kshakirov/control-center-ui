import React from "react";
import { useMemo, useCallback } from "react";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

export default function SingleSelect({
    id = 'demo-simple-select',
    label,
    menuItems,
    defaultValue,
    onChange
}) {
    const labelId = useMemo(() => `${id}-label`, [id]);
    const handleSelectChange = useCallback(
        event => onChange && onChange([event.target.value]), [onChange]);

    return <FormControl fullWidth>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
            labelId={labelId}
            id={id}
            defaultValue={defaultValue}
            label={label}
            onChange={e => handleSelectChange(e)}>
            {(menuItems || []).map((m) => <MenuItem key={m.name} value={m.id}>{m.name}</MenuItem>)}
        </Select>
    </FormControl>;
}
