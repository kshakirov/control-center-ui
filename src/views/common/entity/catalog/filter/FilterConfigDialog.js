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

import {
    DateRangePicker
} from 'react-date-range';

import FormControlInput from '../../../FormControlInput';
import SingleSelect from '../../../SingleSelect';

import filterUtils from '../utils/filter';

import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css';

const prepareValue = (
    typeId = filterUtils.TYPES.STRING.id,
    operator,
    value
) => {
    if (typeId === filterUtils.TYPES.DATE.id && operator === filterUtils.OPERATORS.RANGE.id) {
        return {
            from: value?.from || new Date(),
            to: value?.to || new Date()
        };
    }

    return value;
};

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

        newFilter.value = prepareValue(column.type, newFilter.operator, newFilter.value);

        return newFilter;
    });

    const operators = useMemo(() => filterUtils.prepareOperators(column.type), [column.type]);

    const dateRanges = useMemo(() => [{
        key: 'selection',
        startDate: localFilter.value?.from || new Date(),
        endDate: localFilter.value?.to || new Date()
    }], [localFilter.value?.from, localFilter.value?.to]);

    const changeOperator = useCallback(operator => setLocalFilter(localFilter => ({
        ...localFilter,
        operator,
        value: prepareValue(column.type, operator, localFilter.value)
    })), [column.type]);

    const changeValue = useCallback(value => setLocalFilter(localFilter => ({
        ...localFilter,
        value: prepareValue(column.type, localFilter.operator, value)
    })), [column.type]);

    const changeDateRanges = useCallback(ranges => changeValue({
        from: ranges.selection.startDate,
        to: ranges.selection.endDate
    }), [changeValue]);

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
                {(localFilter.operator === filterUtils.OPERATORS.EQUALS.id || localFilter.operator === filterUtils.OPERATORS.CONTAINS.id || localFilter.operator === filterUtils.OPERATORS.IN.id) && <FormControlInput
                    id={`filter-${column.path}-value`}
                    size="small"
                    label="Value"
                    multiline={localFilter.operator === filterUtils.OPERATORS.IN.id}
                    value={localFilter.value}
                    onChange={changeValue} />}
                {localFilter.operator === filterUtils.OPERATORS.RANGE.id && <DateRangePicker
                    ranges={dateRanges}
                    onChange={changeDateRanges} />}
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
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}