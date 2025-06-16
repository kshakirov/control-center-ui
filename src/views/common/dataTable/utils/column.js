import dateUtils from '../../utils/date';

import rowUtils from './row';

const TYPES = {
    STRING: 'string',
    NUMBER: 'number',
    DECIMAL: 'decimal',
    BOOLEAN: 'boolean',
    DATE: 'date',
    SINGLE_SELECT: 'singleSelect',
    ARRAY: 'array',
    ACTIONS: 'actions'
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

const getActions = () => [];

const DEFAULT_SINGLE = {
    type: TYPES.STRING,
    field: 'default',
    headerName: 'Default',
    width: undefined,
    sortable: true,
    filterable: true,
    showTitle: true,
    valueGetter: valueGetter,
    valueFormatter: valueFormatter,
    renderCell: renderCell,
    valueOptions: [],
    getOptionValue: getOptionValue,
    getOptionLabel: getOptionLabel,
    getActions: getActions
};

const DEFAULT_ALL = [
    DEFAULT_SINGLE
];

const isSortable = (
    column = DEFAULT_SINGLE
) => {
    if (column.type === TYPES.ACTIONS) {
        return false;
    }

    return column.sortable !== undefined ? column.sortable : true;
};

const isShowTitle = (
    column = DEFAULT_SINGLE
) => column.showTitle !== undefined ? column.showTitle : true;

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

const formatValue = (
    column = DEFAULT_SINGLE,
    value
) => (column.valueFormatter || valueFormatter)({
    value
});

const getFormattedValue = (
    column = DEFAULT_SINGLE,
    value
) => {
    const type = column.type || DEFAULT_SINGLE.type;

    if (type === TYPES.SINGLE_SELECT && column.valueOptions?.length > 0) {
        const getOptionValue = resolveGetOptionValue(column);
        const getOptionLabel = resolveGetOptionLabel(column);

        if (Array.isArray(value)) {
            return formatValue(column, column.valueOptions
                .filter(option => value.includes(getOptionValue(option)))
                .map(getOptionLabel));
        }

        const option = column.valueOptions.find(option => getOptionValue(option) === value);

        return formatValue(column, option ? getOptionLabel(option) : value);
    }

    if (type === TYPES.BOOLEAN && (!column.valueFormatter || column.valueFormatter === valueFormatter)) {
        if (value === true) {
            return 'Yes';
        }

        if (value === false) {
            return 'No';
        }

        return undefined;
    }

    if (type === TYPES.DATE && (!column.valueFormatter || column.valueFormatter === valueFormatter)) {
        return dateUtils.formatDateTime(value);
    }

    return formatValue(column, value);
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

const getComputedActions = (
    column = DEFAULT_SINGLE,
    row = rowUtils.DEFAULT_SINGLE,
    id
) => (column.getActions || getActions)({
    row,
    id
});

const utils = {
    TYPES,
    DEFAULT_SINGLE,
    DEFAULT_ALL,
    isSortable,
    isShowTitle,
    resolveGetOptionValue,
    resolveGetOptionLabel,
    getRealValue,
    getFormattedValue,
    getRenderedCell,
    getComputedActions
};

export default utils;