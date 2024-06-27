import React from "react";
import {
    useMemo,
    useCallback
} from "react";

import {
    Box,
    Chip,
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
const defaultValueFormatter = value => value.name || value.id;

const renderValue = (
    multiple = false,
    menuItems = [],
    value,
    valueFormatter = defaultValueFormatter
) => {
    if (multiple) {
        const valueItems = (menuItems || []).filter(menuItem => value.includes(menuItem.id));
    
        return <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {valueItems.map(valueItem => <Chip
                key={valueItem.id}
                label={valueFormatter(valueItem)} />)}
        </Box>;
    }
    
    const valueItem = (menuItems || []).find(menuItem => value === menuItem.id);
    return valueItem ? valueFormatter(valueItem) : undefined;
};

export default function SingleSelect({
    id = 'demo-simple-select',
    label,
	helper,
    multiple = false,
	loading = false,
	disabled = false,
	error = false,
    menuItems,
    value,
    defaultValue,
    onChange,
    itemFormatter = defaultItemFormatter,
    valueFormatter = defaultValueFormatter
}) {
    const labelId = useMemo(() => `${id}-label`, [id]);
    const helperTextId = useMemo(() => `${id}-helper-text`, [id]);

    const valueRenderer = useCallback(
        value => renderValue(multiple, menuItems, value, valueFormatter), [multiple, menuItems, valueFormatter]);

    const renderedLoadingMenuItem = useMemo(
        () => <MenuItem value={loadingMenuItem.id}>{itemFormatter(loadingMenuItem)}</MenuItem>, [itemFormatter]);

    const renderedItems = useMemo(
        () => (menuItems || []).map(item => <MenuItem key={item.id} value={item.id}>{itemFormatter(item)}</MenuItem>), [menuItems, itemFormatter]);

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
            id={id}
            labelId={labelId}
			aria-describedby={helperTextId} 
            label={label}
            multiple={multiple}
            disabled={disabled}
            error={error}
            renderValue={valueRenderer}
            value={value}
            defaultValue={defaultValue}
            onChange={e => handleSelectChange(e)}>{renderedItems}</Select>
    </>;

    return <FormControl fullWidth>
        {innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
}
