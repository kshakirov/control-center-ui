import React, {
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

const DEFAULT_ADORNMENT = {
    start: undefined,
    end: undefined
};

const renderInput = (
    parameters = {},
    label,
    error = false,
    highlight = false,
    adornment = DEFAULT_ADORNMENT
) => {
    const inputSx = highlight ? {
		backgroundColor: yellow[100]
	} : {};

    /* const parametersInputProps = parameters.InputProps || {};

    const inputProps = {
        ...parametersInputProps,
        startAdornment: parametersInputProps.startAdornment ? <Stack>
            {parametersInputProps.startAdornment}
            {adornment?.start}
        </Stack> : adornment?.start,
        endAdornment: parametersInputProps.endAdornment ? <Stack>
            {parametersInputProps.endAdornment}
            {adornment?.end}
        </Stack> : adornment?.end
    }; */

    return <TextField
        {...parameters}
        sx={inputSx}
        label={label}
        error={error}
        /* InputProps={inputProps} */ />;
};

const defaultOptionFormatter = option => option.name || option.id?.toString() || 'Unknown';

const defaultOptionRenderer = (
    state = {},
    props = {},
    optionId = undefined
) => <Item {...props}>{state.labels.get(optionId)}</Item>;

const defaultTagRenderer = (
    state = {},
    props = {},
    optionId = undefined
) => <Chip {...props} label={state.labels.get(optionId)} />;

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
        state = {},
        props = {},
        optionId = undefined
    ) => {
        const {
            onDelete,
            ...otherProps
        } = props;
    
        return <Chip
            color={mergedOptions.color}
            onDelete={event => {
                event.stopPropagation();
                event.preventDefault();
                onDelete && onDelete(event);
            }}
            {...otherProps}
            label={state.labels.get(optionId)}
            component={Link}
            to={linkGenerator(state.options.get(optionId))}
            clickable />;
    };
};

export {
    createClickableTagRenderer
};

export default function CustomAutocomplete({
    id = 'custom-autocomplete',
    size = 'medium',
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
	adornment = DEFAULT_ADORNMENT,
    slotProps,
    value,
    defaultValue,
    onChange,
    optionFormatter = defaultOptionFormatter,
    optionRenderer = defaultOptionRenderer,
    tagRenderer = defaultTagRenderer
}) {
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
        parameters => renderInput(parameters, label, error, highlight, adornment), [label, error, highlight, adornment]);
    
    const renderOption = useCallback((props, option) => optionRenderer(state, props, option), [optionRenderer, state]);

    const renderTags = useCallback((values, getTagProps) => values.map((optionId, index) => tagRenderer(state, getTagProps({
        index
    }), optionId)), [tagRenderer, state]);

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
}
