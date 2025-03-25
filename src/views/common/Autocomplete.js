import {
    useCallback,
    useMemo
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import {
    Autocomplete,
    Chip,
    FormControl,
    FormHelperText,
    Skeleton,
    TextField
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

const Item = styled('div')(() => ({
    textAlign: 'left'
}));

const renderInput = (
    parameters = {},
    label,
    error = false,
    highlight = false
) => {
    const inputSx = highlight ? {
		backgroundColor: yellow[100]
	} : {};
    return <TextField
        {...parameters}
        sx={inputSx}
        label={label}
        error={error} />;
};

const defaultOptionFormatter = option => option.name || option.id?.toString() || 'Unknown';


const optionsGroupeBy = (options) =>{
    return options.map((option) => {
        return {
            group: (option.id == 'has_value' || option.id =='no_value' || option.id == 'any')  ? 'System' : 'Other',
            ...option,
        };
      });
    
}; 


const defaultOptionRenderer = (
    state = {},
    props = {},
    optionId = undefined
) => <Item {...props}>{state.labels.get(optionId)}</Item>;

const defaultTagRenderer = (
    size = 'small',
    state = {},
    props = {},
    optionId = undefined
) => <Chip {...props} size={size} label={state.labels.get(optionId)} />;

const CLICKABLE_TAG_RENDERER_OPTIONS = {
    color: 'primary'
};

const createClickableTagRenderer = (
    linkGenerator = option => `/${option?.id || 'unknown'}`,
    options = CLICKABLE_TAG_RENDERER_OPTIONS
) => {
    const mergedOptions = {
        ...CLICKABLE_TAG_RENDERER_OPTIONS,
        ...options
    };

    return (
        size = 'small',
        state = {},
        props = {},
        optionId = undefined
    ) => {
        const {
            onDelete,
            ...otherProps
        } = props;

        const option = state.options.get(optionId);
    
        return <Chip
            color={mergedOptions.color instanceof Function ? mergedOptions.color(option) : mergedOptions.color}
            onDelete={event => {
                event.stopPropagation();
                event.preventDefault();
                onDelete && onDelete(event);
            }}
            {...otherProps}
            size={size}
            label={state.labels.get(optionId)}
            component={Link}
            to={linkGenerator(option)}
            clickable />;
    };
};

export {
    createClickableTagRenderer
};

const CustomAutocomplete = ({
    id = 'custom-autocomplete',
    size = 'small',
    className = undefined,
    label,
	helper,
    multiple = false,
    clearable = false,
	loading = false,
	disabled = false,
	error = false,
	highlight = false,
    options,
    slotProps,
    value,
    defaultValue,
    onChange,
    optionFormatter = defaultOptionFormatter,
    optionRenderer = defaultOptionRenderer,
    tagRenderer = defaultTagRenderer
}) => {
    const helperTextId = useMemo(() => `${id}-helper-text`, [id]);

    const state = useMemo(() => ({
        options: (options || []).reduce((result, option) => {
            result.set(option.id, option);
            return result;
        }, new Map()),
        ids: (options || []).map(option => option.id),
        labels: (options || []).reduce((result, option) => {
            result.set(option.id, optionFormatter(option));
            return result;
        }, new Map()),
    }), [options, optionFormatter]);

    const renderInputLocal = useCallback(
        parameters => renderInput(parameters, label, error, highlight), [label, error, highlight]);
    
    const renderOption = useCallback((props, option) => optionRenderer(state, props, option), [optionRenderer, state]);

    const renderTags = useCallback((values, getTagProps) => values.map((optionId, index) => tagRenderer(size, state, getTagProps({
        index
    }), optionId)), [tagRenderer, size, state]);

    const handleChange = useCallback(
        value => onChange && onChange(value), [onChange]);

	const innerComponents = loading ? <Skeleton variant="rounded" width="100%">
        <Autocomplete size={size} options={state.ids} renderInput={renderInputLocal} />
    </Skeleton> : <Autocomplete
        disableListWrap
        filterSelectedOptions
        id={id}
        size={size}
        multiple={multiple}
        disableClearable={!clearable}
        disabled={disabled}
        options={state.ids}
        getOptionLabel={optionId => state.labels.get(optionId)}
        getOptionKey={optionId => optionId}
        value={value}
        defaultValue={defaultValue}
        onChange={(_event, value) => handleChange(value)}
        renderInput={renderInputLocal}
        renderOption={renderOption}
        renderTags={renderTags}
        slotProps={slotProps} />;

    return <FormControl fullWidth className={className}>
        {innerComponents}
        {helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
};

export default CustomAutocomplete;
