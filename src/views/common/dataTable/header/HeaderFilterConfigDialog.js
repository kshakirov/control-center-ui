import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Stack
} from '@mui/material';

import FormControlInput from '../../FormControlInput';
import SingleSelect from '../../SingleSelect';

import columnUtils from '../utils/column';
import filterUtils from '../utils/filter';

export default function HeaderFilterConfigDialog({
    size = 'small',
    column = columnUtils.DEFAULT_SINGLE,
    filter = filterUtils.DEFAULT_SINGLE,
    onChange = filterUtils.DEFAULT_SINGLE_ON_CHANGE,
    onClose = () => {}
}) {
    const type = column.type || columnUtils.DEFAULT_SINGLE.type;

    const [localFilter, setLocalFilter] = useState(() => {
        const newFilter = {
            ...filter
        };

        if (!newFilter.operator) {
            newFilter.operator = filterUtils.prepareOperators(type)[0].id;
        }

        return newFilter;
    });

    const operators = useMemo(() => filterUtils.prepareOperators(type), [type]);

    const changeOperator = useCallback(operator => setLocalFilter(localFilter => ({
        ...localFilter,
        operator
    })), []);

    const changeValue = useCallback(value => setLocalFilter(localFilter => ({
        ...localFilter,
        value
    })), []);

    const clear = useCallback(() => onChange && onChange(undefined), [onChange]);
    const search = useCallback(() => onChange && onChange(localFilter), [onChange, localFilter]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Filter: {column.headerName || column.field}</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <SingleSelect
                    size={size}
                    label="Operator"
                    menuItems={operators}
                    value={localFilter.operator}
                    onChange={changeOperator} />
                {(localFilter.operator !== filterUtils.OPERATORS.HAS_VALUE.id && localFilter.operator !== filterUtils.OPERATORS.NO_VALUE.id) && <FormControlInput
                    size={size}
                    label="Value"
                    multiline={localFilter.operator === filterUtils.OPERATORS.IN.id}
                    value={localFilter.value}
                    onChange={changeValue} />}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                variant="outlined"
                color="error"
                size={size}
                onClick={clear}>Clear</Button>
            <Button
                variant="outlined"
                size={size}
                onClick={onClose}>Cancel</Button>
            <Button
                variant="contained"
                color="primary"
                size={size}
                onClick={search}>Search</Button>
        </DialogActions>
    </Dialog>;
}