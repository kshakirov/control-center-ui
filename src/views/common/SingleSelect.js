import {
    useMemo,
    useCallback,
    useEffect,
    useRef
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    Box,
    Chip,
    Select,
    MenuItem,
    InputLabel,
    FormControl as MFormControl,
    FormHelperText,
    Skeleton,
    inputBaseClasses
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

const FormControl = styled(MFormControl)(() => ({
    minWidth: '60px'
}));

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
	size = 'medium',
    variant = 'outlined',
    label,
	helper,
    multiple = false,
	loading = false,
	disabled = false,
	highlight = false,
	error = false,
    fullWidth = true,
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

    const selectRef = useRef(null);

    // Listen to the disabled property (wherever it may come from) and remove the Mui-focused class from the element
    useEffect(() => {
        selectRef.current?.classList?.remove(inputBaseClasses.focused);
    }, [disabled]);

    // In order to restore the original behaviour, as soon as the select is opened, we re-add the class
    const handleOpen = () => selectRef.current?.classList?.add(inputBaseClasses.focused);

	const selectSx = highlight ? {
		backgroundColor: yellow[100]
	} : {};

	const innerComponents = loading ? <>
        <Skeleton variant="rounded" width="100%">
            {label && <InputLabel id={labelId} size={size}>{label}</InputLabel>}
            <Select
                sx={selectSx}
                size={size}
                variant={variant}
                labelId={labelId}
                label={label}
                defaultValue={loadingMenuItem.id}
            >{renderedLoadingMenuItem}</Select>
        </Skeleton>
    </> : <>
        {label && <InputLabel id={labelId} size={size}>{label}</InputLabel>}
        <Select
            id={id}
            ref={selectRef}
            sx={selectSx}
            size={size}
            variant={variant}
            labelId={labelId}
			aria-describedby={helperTextId} 
            label={label}
            multiple={multiple}
            disabled={disabled}
            error={error}
            renderValue={valueRenderer}
            value={value}
            defaultValue={defaultValue}
            onChange={e => handleSelectChange(e)}
            onOpen={handleOpen}>{renderedItems}</Select>
    </>;

    return <FormControl fullWidth={fullWidth}>
        {innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
}
