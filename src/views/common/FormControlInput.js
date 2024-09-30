import {
	useEffect,
    useRef
} from "react";

import {
	FormControl,
	InputLabel,
	OutlinedInput,
	FormHelperText,
	Skeleton,
	inputBaseClasses
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

const emptyFuction = () => {};

const handleKeyUp = (event, onKeyUp) => onKeyUp && onKeyUp({
	key: event.key,
	keyCode: event.keyCode
});

const handleChange = (event, onChange) => onChange && onChange(event.target.value);

export default function FormControInput({
	id,
	type = 'text',
	size = 'medium',
	multiline = false,
	label,
	helper,
	loading = false,
	disabled = false,
	error = false,
	highlight = false,
	adornment = {
		start: undefined,
		end: undefined
	},
	value,
	defaultValue,
	onFocus = emptyFuction,
	onBlur = emptyFuction,
	onChange = emptyFuction,
	onKeyUp = emptyFuction
}) {
	const realId = id || `input-${label}`;
	const helperTextId = `${realId}-helper-text`;

	const inputRef = useRef(null);

    // Listen to the disabled property (wherever it may come from) and remove the Mui-focused class from the element
    useEffect(() => {
        inputRef.current?.classList?.remove(inputBaseClasses.focused);
    }, [disabled]);

    // In order to restore the original behaviour, as soon as the input is focused, we re-add the class
    const handleFocus = () => {
		inputRef.current?.classList?.add(inputBaseClasses.focused);
		onFocus && onFocus();
	};

	const inputSx = highlight ? {
		backgroundColor: yellow[100]
	} : {};

	const innerComponents = loading ? <>
		<Skeleton variant="rounded" width="100%">
			<InputLabel htmlFor={realId} size={size}>{label}</InputLabel>
			<OutlinedInput
				id={realId}
				sx={inputSx}
				type={type}
				size={size}
				multiline={multiline}
				minRows="3"
				label={label}
				variant="filled"
				startAdornment={adornment?.start}
				endAdornment={adornment?.end} />
		</Skeleton>
	</> : <>
		<InputLabel htmlFor={realId} size={size}>{label}</InputLabel>
		<OutlinedInput
			id={realId}
            ref={inputRef}
			sx={inputSx}
			aria-describedby={helperTextId} 
			type={type}
			size={size}
			multiline={multiline}
			minRows="3"
			label={label}
			value={value}
			defaultValue={defaultValue}
			onFocus={handleFocus}
			onBlur={() => onBlur && onBlur()}
			onChange={e => handleChange(e, onChange)}
			onKeyUp={e => handleKeyUp(e, onKeyUp)}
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
