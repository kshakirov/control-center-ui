import * as React from 'react';

import {
	FormControl,
	InputLabel,
	OutlinedInput,
	FormHelperText,
	Skeleton
} from '@mui/material';

const handleTextInput = (evt, onChange) => {
	const newValue = evt.target.value;
	onChange(newValue);
};

export default function FormControInput({
	id,
	type = 'text',
	multiline = false,
	label,
	helper,
	loading = false,
	disabled = false,
	error = false,
	adornment = {
		start: undefined,
		end: undefined
	},
	value,
	defaultValue,
	onChange = () => {}
}) {
	const realId = id || `input-${label}`;
	const helperTextId = `${realId}-helper-text`;

	const innerComponents = loading ? <>
		<Skeleton variant="rounded" width="100%">
			<InputLabel htmlFor={realId}>{label}</InputLabel>
			<OutlinedInput
				id={realId}
				type={type}
				multiline={multiline}
				minRows="3"
				label={label}
				variant="filled"
				startAdornment={adornment?.start}
				endAdornment={adornment?.end} />
		</Skeleton>
	</> : <>
		<InputLabel htmlFor={realId}>{label}</InputLabel>
		<OutlinedInput
			id={realId}
			aria-describedby={helperTextId} 
			type={type}
			multiline={multiline}
			minRows="3"
			label={label}
			value={value}
			defaultValue={defaultValue}
			onChange={e => handleTextInput(e, onChange)}
			disabled={disabled}
			error={error}
			variant="filled"
			startAdornment={adornment?.start}
			endAdornment={adornment?.end} />
	</>;

	return <FormControl fullWidth>
		{innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
	</FormControl>;
}
