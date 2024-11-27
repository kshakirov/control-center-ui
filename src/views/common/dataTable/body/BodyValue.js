import {
    styled
} from '@mui/material/styles';

import columnUtils from '../utils/column';
import rowUtils from '../utils/row';

const Wrapper = styled('div')(() => ({
    textWrap: 'nowrap'
}));

export default function BodyValue({
    column = columnUtils.DEFAULT_SINGLE,
    row = rowUtils.DEFAULT_SINGLE,
    id,
    value
}) {
    const realValue = columnUtils.getRealValue(column, value);
    const formattedValue = columnUtils.getFormattedValue(column, realValue);
    const renderedCell = columnUtils.getRenderedCell(column, row, id, realValue, formattedValue);

    return <Wrapper>{renderedCell}</Wrapper>;
};