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
    const [localEnumValue, setLocalEnumValue] = useState(() => enumValue /*() => values.length > 0 ? values[0].id : undefined*/);

    const handleChange = useCallback(event => {
        setLocalEnumValue(event.target.value);
        setEnumValueFunc(event.target.value);
    }, [setEnumValueFunc]);

    return <FormControl fullWidth>
        <InputLabel id="enum-value-select-label">Options</InputLabel>
        <Select
            labelId="enum-value-select-label"
            label="Options"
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