import {
    useMemo,
    useCallback
} from "react";

import {
    Skeleton
} from '@mui/material';

import {
    LocalizationProvider
} from '@mui/x-date-pickers/LocalizationProvider';

import {
    AdapterMoment
} from '@mui/x-date-pickers/AdapterMoment';

import {
    DateTimePicker
} from '@mui/x-date-pickers/DateTimePicker';

const DATE_TIME_PICKER_SX = {
    width: '100%'
};

export default function CustomDateTimePicker({
    id = 'date-time-picker',
    size = 'small',
    label,
	helper,
	loading = false,
	disabled = false,
	error = false,
    minDateTime = undefined,
    maxDateTime = undefined,
    value,
    defaultValue,
    onChange
}) {
    const slotProps = useMemo(() => ({
        field: {
            size: size
        }
    }), [size]);

    const handleChange = useCallback(
        newValue => onChange && onChange(newValue), [onChange]);

    const innerComponents = loading ? <>
		<Skeleton variant="rounded" width="100%">
            <DateTimePicker
                sx={DATE_TIME_PICKER_SX}
                label={label}
                slotProps={slotProps} />
		</Skeleton>
	</> : <>
        <DateTimePicker
            sx={DATE_TIME_PICKER_SX}
            label={label}
            loading={loading}
            disabled={disabled}
            minDateTime={minDateTime}
            maxDateTime={maxDateTime}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            slotProps={slotProps} />
	</>;

    return <LocalizationProvider dateAdapter={AdapterMoment}>
        {innerComponents}
    </LocalizationProvider>;
}
