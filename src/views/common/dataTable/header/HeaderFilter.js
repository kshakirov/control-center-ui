import {
    styled
} from '@mui/material/styles';

import {
    TableCell
} from '@mui/material';

import HeaderFilterComponent from './HeaderFilterComponent';

import columnUtils from '../utils/column';
import filterUtils from '../utils/filter';

const Wrapper = styled('div')(() => ({
    minWidth: '150px'
}));

export default function HeaderFilterContainer({
    size = 'small',
    disabled = false,
    column = columnUtils.DEFAULT_SINGLE,
    filter = filterUtils.DEFAULT_SINGLE,
    onFilterChange = filterUtils.DEFAULT_SINGLE_ON_CHANGE
}) {
    const filterable = column.filterable !== undefined ? column.filterable : true;

    return <TableCell>
        <Wrapper>
            {filterable && <HeaderFilterComponent
                size={size}
                disabled={disabled}
                column={column}
                filter={filter}
                onFilterChange={onFilterChange} />}
        </Wrapper>
    </TableCell>;
};