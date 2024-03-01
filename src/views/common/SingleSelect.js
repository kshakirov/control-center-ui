import React from "react";
import {
    useMemo,
    useCallback
} from "react";

import {
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    FormHelperText,
    Skeleton
} from '@mui/material';

export default function SingleSelect({
    id = 'demo-simple-select',
    label,
	helper,
	loading = false,
	disabled = false,
	error = false,
    menuItems,
    value,
    defaultValue,
    onChange
}) {
    const labelId = useMemo(() => `${id}-label`, [id]);
    const helperTextId = useMemo(() => `${id}-helper-text`, [id]);

    const handleSelectChange = useCallback(
        event => onChange && onChange(event.target.value), [onChange]);

    // 56 - current input height
	const innerComponents = loading ? <>
        <Skeleton variant="rounded" height={56} />
    </> : <>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
            labelId={labelId}
            id={id}
			aria-describedby={helperTextId} 
            value={value}
            defaultValue={defaultValue}
            label={label}
            disabled={disabled}
            error={error}
            onChange={e => handleSelectChange(e)}>
            {(menuItems || []).map((m) => <MenuItem key={m.name} value={m.id}>{m.name}</MenuItem>)}
        </Select>
    </>;

    return <FormControl fullWidth>
        {innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
}
