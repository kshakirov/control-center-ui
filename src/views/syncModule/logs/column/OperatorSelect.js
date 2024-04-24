import {
    useState,
    useCallback
} from 'react';

import {
    InputLabel,
    FormControl,
    Select,
    MenuItem
} from '@mui/material';

export default function OperatorSelect({
    operator = '',
    setOperatorFunc = () => {}
}) {
    const [localOperator, setLocalOperator] = useState(() => operator);

    const handleChange = useCallback(event => {
        setLocalOperator(event.target.value);
        setOperatorFunc(event.target.value);
    }, [setOperatorFunc]);

    return <FormControl fullWidth>
        <InputLabel id="operator-select-label">Operator</InputLabel>
        <Select
            labelId="operator-select-label"
            value={localOperator}
            label="Operator"
            onChange={handleChange}
        >
            <MenuItem value="contains">Contains</MenuItem>
            <MenuItem value="equals">Equals</MenuItem>
            <MenuItem value="not_contains">Not Contains</MenuItem>
            <MenuItem value="starts_with">Starts With</MenuItem>
            <MenuItem value="not_starts_with">Not Starts With</MenuItem>
            <MenuItem value="ends_with">Ends With</MenuItem>
            <MenuItem value="not_ends_with">Not Ends With</MenuItem>
            <MenuItem value="not_equals">Not Equals</MenuItem>
        </Select>
    </FormControl>;
}