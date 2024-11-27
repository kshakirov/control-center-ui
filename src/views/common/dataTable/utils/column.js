import rowUtils from './row';

const TYPES = {
    STRING: 'string',
    NUMBER: 'number',
    DECIMAL: 'decimal',
    BOOLEAN: 'boolean',
    DATE: 'date',
    SINGLE_SELECT: 'singleSelect',
    ARRAY: 'array'
};

const valueGetter = ({
    value
}) => value;

const valueFormatter = ({
    value
}) => value;

const renderCell = ({
    formattedValue
}) => typeof formattedValue !== 'string' ? JSON.stringify(formattedValue) : formattedValue;

const getOptionValue = option => option?.value;
const getOptionLabel = option => option?.label;

const DEFAULT_SINGLE = {
    type: TYPES.STRING,
    field: 'default',
    headerName: 'Default',
    width: undefined,
    sortable: true,
    filterable: true,
    valueGetter: valueGetter,
    valueFormatter: valueFormatter,
    renderCell: renderCell,
    valueOptions: [],
    getOptionValue: getOptionValue,
    getOptionLabel: getOptionLabel,
};

const DEFAULT_ALL = [
    DEFAULT_SINGLE
];

const resolveGetOptionValue = (
    column = DEFAULT_SINGLE
) => column.getOptionValue || getOptionValue;

const resolveGetOptionLabel = (
    column = DEFAULT_SINGLE
) => column.getOptionLabel || getOptionLabel;

const getRealValue = (
    column = DEFAULT_SINGLE,
    value
) => (column.valueGetter || valueGetter)({
    value
});

const getFormattedValue = (
    column = DEFAULT_SINGLE,
    value
) => {
    if (column.type === TYPES.SINGLE_SELECT && column.valueOptions?.length > 0) {
        const getOptionValue = resolveGetOptionValue(column);
        const getOptionLabel = resolveGetOptionLabel(column);

        const option = column.valueOptions.find(option => getOptionValue(option) === value);

        return option ? getOptionLabel(option) : value;
    }

    return (column.valueFormatter || valueFormatter)({
        value
    });
};

const getRenderedCell = (
    column = DEFAULT_SINGLE,
    row = rowUtils.DEFAULT_SINGLE,
    id,
    value,
    formattedValue
) => (column.renderCell || renderCell)({
    id,
    row,
    value,
    formattedValue
});

const utils = {
    TYPES,
    DEFAULT_SINGLE,
    DEFAULT_ALL,
    resolveGetOptionValue,
    resolveGetOptionLabel,
    getRealValue,
    getFormattedValue,
    getRenderedCell
};

export default utils;