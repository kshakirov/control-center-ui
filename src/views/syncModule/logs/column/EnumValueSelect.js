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

export default function EnumValueSelect({
    values = [],
    enumValue = '',
    setEnumValueFunc = () => {}
}) {
    const [localEnumValue, setLocalEnumValue] = useState(() => enumValue);

    const handleChange = useCallback(event => {
        setLocalEnumValue(event.target.value);
        setEnumValueFunc(event.target.value);
    }, [setEnumValueFunc]);

    return <FormControl fullWidth margin="dense">
        <InputLabel id="enum-value-select-label" size="small">Options</InputLabel>
        <Select
            labelId="enum-value-select-label"
            label="Options"
            size="small"
            value={localEnumValue}
            onChange={handleChange}
        >
            {values.map(availableValue => <MenuItem
                key={availableValue.id}
                value={availableValue.id}
            >
                {availableValue.name}
            </MenuItem>)}
        </Select>
    </FormControl>;
}