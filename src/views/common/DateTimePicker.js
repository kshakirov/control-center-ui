import {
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

import dateUtils from './utils/date';

const DATE_TIME_PICKER_SX = {
    width: '100%'
};

export default function CustomDateTimePicker({
    id = 'date-time-picker',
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
    const handleChange = useCallback(
        newValue => onChange && onChange(newValue), [onChange]);

    const innerComponents = loading ? <>
		<Skeleton variant="rounded" width="100%">
            <DateTimePicker
                sx={DATE_TIME_PICKER_SX}
                format={dateUtils.DATE_TIME_FORMAT}
                label={label} />
		</Skeleton>
	</> : <>
        <DateTimePicker
            sx={DATE_TIME_PICKER_SX}
            format={dateUtils.DATE_TIME_FORMAT}
            label={label}
            loading={loading}
            disabled={disabled}
            minDateTime={minDateTime}
            maxDateTime={maxDateTime}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange} />
	</>;

    // TODO Auto localize or custom
    return <LocalizationProvider dateAdapter={AdapterMoment}>
        {innerComponents}
    </LocalizationProvider>;
}
