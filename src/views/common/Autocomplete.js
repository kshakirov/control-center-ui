import React, {
    useCallback,
    useMemo
} from "react";

import {
    Autocomplete,
    Chip,
    FormControl,
    FormHelperText,
    Skeleton,
    TextField
} from '@mui/material';

const renderInput = (
    parameters = {},
    label,
    error = false
) => <TextField {...parameters} label={label} error={error} />

const defaultOptionFormatter = item => item.name || item.id?.toString() || 'Unknown';

const defaultTagRenderer = (
    tagProps = {},
    _option = undefined,
    optionLabel = ''
) => {
    const {
        key,
        ...otherTagProps
    } = tagProps;

    return <Chip key={key} {...otherTagProps} label={optionLabel} />;
};

export default function CustomAutocomplete({
    id = 'custom-autocomplete',
    label,
	helper,
    multiple = false,
	loading = false,
	disabled = false,
	error = false,
    options,
    value,
    defaultValue,
    onChange,
    optionFormatter = defaultOptionFormatter,
    tagRenderer = defaultTagRenderer
}) {
    const helperTextId = useMemo(() => `${id}-helper-text`, [id]);

    const renderedOptions = useMemo(() => ({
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
        parameters => renderInput(parameters, label, error), [label, error]);
    
    const renderTags = useCallback((values, getTagProps) => values.map((optionId, index) => tagRenderer(getTagProps({
        index
    }), renderedOptions.options.get(optionId), renderedOptions.labels.get(optionId))), [tagRenderer, renderedOptions]);

    const handleChange = useCallback(
        value => onChange && onChange(value), [onChange]);

	const innerComponents = loading ? <Skeleton variant="rounded" width="100%">
        <Autocomplete options={renderedOptions.ids} renderInput={renderInputLocal} />
    </Skeleton> : <Autocomplete
        disableListWrap
        filterSelectedOptions
        id={id}
        multiple={multiple}
        disabled={disabled}
        options={renderedOptions.ids}
        getOptionLabel={optionId => renderedOptions.labels.get(optionId)}
        value={value}
        defaultValue={defaultValue}
        onChange={(_event, value) => handleChange(value)}
        renderInput={renderInputLocal}
        renderTags={renderTags} />;

    return <FormControl fullWidth>
        {innerComponents}
        {helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
    </FormControl>;
}
