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

import FormControlInput from '../../../FormControlInput';
import SingleSelect from '../../../SingleSelect';

import filterUtils from '../utils/filter';

export default function FilterConfigDialog({
    column = {},
    filter = {},
    onChange = () => {},
    onClose = () => {}
}) {
    const [localFilter, setLocalFilter] = useState(() => {
        const newFilter = {
            ...filter
        };

        if (!newFilter.operator) {
            newFilter.operator = filterUtils.prepareOperators(column.type)[0].id;
        }

        return newFilter;
    });

    const operators = useMemo(() => filterUtils.prepareOperators(column.type), [column.type]);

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
        <DialogTitle>Filter: {column.name}</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <SingleSelect
                    id={`filter-${column.path}-operator`}
                    size="small"
                    label="Operator"
                    menuItems={operators}
                    value={localFilter.operator}
                    onChange={changeOperator} />
                {(localFilter.operator !== filterUtils.OPERATORS.HAS_VALUE.id && localFilter.operator !== filterUtils.OPERATORS.NO_VALUE.id) && <FormControlInput
                    id={`filter-${column.path}-value`}
                    size="small"
                    label="Value"
                    multiline={localFilter.operator === filterUtils.OPERATORS.IN.id}
                    value={localFilter.value}
                    onChange={changeValue} />}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={clear}>Clear</Button>
            <Button
                size="small"
                variant="contained"
                color="primary"
                onClick={search}>Search</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>;
}