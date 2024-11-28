import {
    TableRow
} from '@mui/material';

import Cell from '../common/Cell';
import BodyValue from './BodyValue';

import columnUtils from '../utils/column';
import rowUtils from '../utils/row';

export default function BodyRow({
    size = 'small',
    disabled = false,
    columns = columnUtils.DEFAULT_ALL,
    row = rowUtils.DEFAULT_SINGLE,
    id
}) {
    return <TableRow>
        {columns.map(column => <Cell
            key={column.field}
            column={column}
        >
            <BodyValue
                size={size}
                disabled={disabled}
                column={column}
                row={row}
                id={id}
                value={row[column.field]} />
        </Cell>)}
    </TableRow>;
};