import {
	useState,
	useEffect
} from 'react';

import {
	FormControlLabel,
	FormControl,
	Checkbox,
	Skeleton
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

export default function CheckBox({
	size = 'medium',
	fullWidth = true,
	loading = false,
	disabled = false,
	highlight = false,
	label,
	title,
	defaultValue,
	onChange = () => {}
}) {
	const [checked, setChecked] = useState(defaultValue);

	useEffect(() => {
		setChecked(defaultValue);
	}, [defaultValue]);

	const handleChange = event => {
		onChange && onChange(event.target.checked);
		setChecked(event.target.checked);
	};

	const labelSx = highlight ? {
		backgroundColor: yellow[100]
	} : {};

	const innerComponent = loading ? <Skeleton>
		<FormControlLabel sx={labelSx} label={label} control={
			<Checkbox size={size} />
		} />
	</Skeleton> : <FormControlLabel sx={labelSx} label={label} title={title} control={
		<Checkbox size={size} disabled={disabled} checked={checked} onChange={handleChange} />
	} />;

	return <FormControl fullWidth={fullWidth}>{innerComponent}</FormControl>;
}
