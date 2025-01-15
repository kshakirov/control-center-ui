import {
    useMemo
} from "react";

import {
    Skeleton
} from '@mui/material';

import {
    LocalizationProvider,
    DatePicker,
    DateTimePicker
} from '@mui/x-date-pickers';

import {
    AdapterMoment
} from '@mui/x-date-pickers/AdapterMoment';

const TYPES = {
    DATE: 'date',
    DATE_TIME: 'date-time'
};

const DATE_TIME_PICKER_SX = {
    width: '100%'
};

const renderLoading = (
    type = TYPES.DATE_TIME,
    label,
    slotProps = {}
) => {
    if (type === TYPES.DATE) {
        return <DatePicker
            sx={DATE_TIME_PICKER_SX}
            label={label}
            slotProps={slotProps} />;
    }

    return <DateTimePicker
        sx={DATE_TIME_PICKER_SX}
        label={label}
        slotProps={slotProps} />;
};

const render = (
    type = TYPES.DATE_TIME,
    label,
    loading = false,
	disabled = false,
    value,
    defaultValue,
    onChange,
    slotProps = {}
) => {
    if (type === TYPES.DATE) {
        return <DatePicker
            sx={DATE_TIME_PICKER_SX}
            label={label}
            loading={loading}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            slotProps={slotProps} />;
    }

    return <DateTimePicker
        sx={DATE_TIME_PICKER_SX}
        label={label}
        loading={loading}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        slotProps={slotProps} />;
};

export default function CustomDateTimePicker({
    id = 'date-time-picker',
	type = TYPES.DATE_TIME,
    size = 'small',
    label,
	helper,
	loading = false,
	disabled = false,
	error = false,
    value,
    defaultValue,
    onChange
}) {
    const slotProps = useMemo(() => ({
        textField: {
            id: id,
            size: size,
            error: error,
            helperText: helper
        }
    }), [id, size, error, helper]);

    return <LocalizationProvider dateAdapter={AdapterMoment}>
        {loading && <Skeleton
            variant="rounded"
            width="100%"
        >{renderLoading(type, label, slotProps)}</Skeleton>}
        {!loading && render(
            type, label,
            loading, disabled,
            value, defaultValue, onChange,
            slotProps)}
    </LocalizationProvider>;
};

export {
    TYPES
};
