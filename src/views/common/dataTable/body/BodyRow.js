import {
    TableRow,
    TableCell
} from '@mui/material';

import BodyValue from './BodyValue';

import columnUtils from '../utils/column';
import rowUtils from '../utils/row';

export default function BodyRow({
    columns = columnUtils.DEFAULT_ALL,
    row = rowUtils.DEFAULT_SINGLE,
    id
}) {
    return <TableRow>
        {columns.map(column => <TableCell key={column.field}>
            <BodyValue
                column={column}
                row={row}
                id={id}
                value={row[column.field]} />
        </TableCell>)}
    </TableRow>;
};