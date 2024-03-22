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

const loadingMenuItem = {
    id: 'skeleton',
    name: 'Skeleton'
};

const defaultItemFormatter = item => item.name || item.id;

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
    onChange,
    itemFormatter = defaultItemFormatter
}) {
    const labelId = useMemo(() => `${id}-label`, [id]);
    const helperTextId = useMemo(() => `${id}-helper-text`, [id]);

    const renderedLoadingMenuItem = useMemo(
        () => <MenuItem value={loadingMenuItem.id}>{itemFormatter(loadingMenuItem)}</MenuItem>, [itemFormatter]);

    const renderedItems = useMemo(
        () => (menuItems || []).map(item => <MenuItem key={item.name} value={item.id}>{itemFormatter(item)}</MenuItem>), [menuItems, itemFormatter]);

    const handleSelectChange = useCallback(
        event => onChange && onChange(event.target.value), [onChange]);

	const innerComponents = loading ? <>
        <Skeleton variant="rounded" width="100%">
            <InputLabel id={labelId}>{label}</InputLabel>
            <Select labelId={labelId} label={label} defaultValue={loadingMenuItem.id}>{renderedLoadingMenuItem}</Select>
        </Skeleton>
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
            onChange={e => handleSelectChange(e)}>{renderedItems}</Select>
    </>;

    return <FormControl fullWidth>
        {innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
}
