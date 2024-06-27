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

export default function CheckBox({
	loading = false,
	disabled = false,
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

	const innerComponent = loading ? <>
		<Skeleton>
			<FormControlLabel label={label} control={
				<Checkbox />
			} />
		</Skeleton>
	</> : <>
		<FormControlLabel label={label} title={title} control={
			<Checkbox disabled={disabled} checked={checked} onChange={handleChange} />
		} />
	</>;

	return <FormControl fullWidth>{innerComponent}</FormControl>;
}
