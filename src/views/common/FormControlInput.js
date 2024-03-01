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
	value,
	defaultValue,
	onChange = () => {}
}) {
	const realId = id || `input-${label}`;
	const helperTextId = `${realId}-helper-text`;

	// 56 - current input height
	const innerComponents = loading ? <>
		<Skeleton variant="rounded" height={56} />
	</> : <>
		<InputLabel htmlFor={realId}>{label}</InputLabel>
		<OutlinedInput
			id={realId}
			aria-describedby={helperTextId} 
			type={type}
			multiline={multiline}
			label={label}
			value={value}
			defaultValue={defaultValue}
			onChange={e => handleTextInput(e, onChange)}
			disabled={disabled}
			error={error}
			variant="filled" />
	</>;

	return <FormControl fullWidth>
		{innerComponents}
		{helper && <FormHelperText id={helperTextId} error={error}>{helper}</FormHelperText>}
	</FormControl>;
}
