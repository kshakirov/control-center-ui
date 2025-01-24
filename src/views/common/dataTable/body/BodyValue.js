import {
    Stack,
    IconButton
} from '@mui/material';

import TextWrapper from '../common/TextWrapper';

import columnUtils from '../utils/column';
import rowUtils from '../utils/row';

export default function BodyValue({
    size = 'small',
    disabled = false,
    column = columnUtils.DEFAULT_SINGLE,
    row = rowUtils.DEFAULT_SINGLE,
    id
}) {
    const type = column.type || columnUtils.DEFAULT_SINGLE.type;

    if (type === columnUtils.TYPES.ACTIONS) {
        const actions = columnUtils.getComputedActions(column, row, id);

        return <Stack direction="row" spacing={0.5}>{actions.map((action, index) => <IconButton
            key={action.key || action.label || index.toString()}
            size={size}
            title={action.label}
            disabled={disabled}
            onClick={action.onClick}
        >{action.icon}</IconButton>)}</Stack>;
    }

    const value = rowUtils.getValue(row, column.field);
    const realValue = columnUtils.getRealValue(column, value);
    const formattedValue = columnUtils.getFormattedValue(column, realValue);
    const renderedCell = columnUtils.getRenderedCell(column, row, id, realValue, formattedValue);

    return <TextWrapper
        title={columnUtils.isShowTitle(column) ? formattedValue?.toString() : undefined}
    >{renderedCell}</TextWrapper>;
};