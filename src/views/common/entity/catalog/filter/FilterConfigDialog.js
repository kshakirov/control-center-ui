import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    Tooltip
} from '@mui/material';

import {
    DateRangePicker
} from 'react-date-range';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../Message';

import FormControlInput from '../../../FormControlInput';
import SingleSelect from '../../../SingleSelect';
import FileUploadButton from '../../../fileUpload/FileUploadButton';

import FilterConfigSelectValuesDialog from './FilterConfigSelectValuesDialog';

import fileUtils from '../../../utils/file';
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

const shouldShowTextValueField = (
    filter = {}
) => filter.operator === filterUtils.OPERATORS.EQUALS.id ||
    filter.operator === filterUtils.OPERATORS.CONTAINS.id ||
    filter.operator === filterUtils.OPERATORS.IN.id ||
    filter.operator === filterUtils.OPERATORS.DESCENDANTS_OF.id;

const createCSVValuesData = (
    csv
) => {
    if (!csv) {
        return undefined;
    }

    const columns = Object.entries(csv).map(([index, csvRow]) => {
        return ({
            id: parseInt(index),
            name: csvRow && csvRow.length > 0 ? csvRow[0] : '',
            values: (csvRow?.splice(1) || [])
                .filter(value => !!value)
                .map(value => `${value}`.trim())
                .filter(value => value.length > 0),
        });
    });

    if (columns.length === 0) {
        return undefined;
    }

    return {
        headers: columns.map(column => ({
            id: column.id,
            name: column.name
        })),
        values: columns.reduce((result, column) => {
            result[column.id] = column.values;
            return result;
        }, {})
    };
};

const readAndParseValuesFromFile = file => {
    if (file?.type === 'application/vnd.ms-excel' || file?.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {

        return fileUtils.parseXLSX(file, false)
            .then(createCSVValuesData);
    }

    if (file?.type === 'text/csv') {
        return fileUtils
            .readFile(file)
            .then(csvAsText => fileUtils.parseCSV(csvAsText, false))
            .then(createCSVValuesData);
    }

    return Promise.resolve();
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

    const [valuesDataToSelect, setValuesDataToSelect] = useState(undefined);
    const [messageData, setMessageData] = useState(undefined);

    const operators = useMemo(() => filterUtils.prepareOperators(column.type), [column.type]);
    const hasInOperator = useMemo(() => operators.includes(filterUtils.OPERATORS.IN), [operators])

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

    const applyValues = useCallback((
        values = []
    ) => {
        setLocalFilter(localFilter => ({
            ...localFilter,
            operator: filterUtils.OPERATORS.IN.id,
            value: prepareValue(column.type, localFilter.operator, values.join('\n'))
        }));

        setValuesDataToSelect(undefined);
    }, [column.type]);

    const uploadValuesFromFile = useCallback(file => readAndParseValuesFromFile(file)
        .then(result => {
            if (result?.headers?.length > 1) {
                setValuesDataToSelect(result);
            } else if (result?.headers?.length === 1) {
                applyValues(result.values[result.headers[0].id]);
            } else {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: 'Unsupported file format'
                });
            }
        }).catch(error => setMessageData({
            severity: MESSAGE_SEVERITY.ERROR,
            text: error.response?.data?.error || error.message || error
        })), [applyValues]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    const clear = useCallback(() => onChange && onChange(undefined), [onChange]);
    const search = useCallback(() => onChange && onChange(localFilter), [onChange, localFilter]);

    const valueAdornment = {
        end: hasInOperator ? <Box alignSelf={localFilter.operator === filterUtils.OPERATORS.IN.id ? 'start' : 'auto'}>
            <Tooltip title="Upload values from file">
                <FileUploadButton
                    mode="icon"
                    accept=".csv, .xls, .xlsx"
                    onSelect={uploadValuesFromFile} />
            </Tooltip>
        </Box> : undefined
    };

    return <>
        <Dialog open fullWidth onClose={onClose}>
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
                    {shouldShowTextValueField(localFilter) && <FormControlInput
                        id={`filter-${column.path}-value`}
                        size="small"
                        label="Value"
                        multiline={localFilter.operator === filterUtils.OPERATORS.IN.id}
                        value={localFilter.value}
                        onChange={changeValue}
                        adornment={valueAdornment} />}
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
        </Dialog>
        {valuesDataToSelect && <FilterConfigSelectValuesDialog
            valuesData={valuesDataToSelect}
            onSelect={applyValues}
            onClose={() => setValuesDataToSelect(undefined)} />}
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}