import {
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    TableCell
} from '@mui/material';

import HeaderSort from './HeaderSort';

import columnUtils from '../utils/column';
import sortUtils from '../utils/sort';

const TextWrapper = styled('div')(() => ({
    textWrap: 'nowrap'
}));

export default function HeaderTitle({
    size = 'small',
    column = columnUtils.DEFAULT_SINGLE,
    sortDirection = sortUtils.DIRECTION.UNSET,
    onSortDirectionChange = sortUtils.DEFAULT_SINGLE_ON_DIRECTION_CHANGE
}) {
    const sortable = column.sortable !== undefined ? column.sortable : true;

    const changeSortDirection = useCallback(direction => {
        if (!onSortDirectionChange) {
            return;
        }
        
        onSortDirectionChange(column.field, oldDirection => direction instanceof Function ? direction(oldDirection) : direction)
    }, [column.field, onSortDirectionChange]);

    return <TableCell width={column.width}>
        <Stack direction="row" alignItems="center" spacing={0.5}>
            <TextWrapper>{column.headerName}</TextWrapper>
            {sortable && <HeaderSort
                size={size}
                direction={sortDirection}
                onDirectionChange={changeSortDirection} />}
        </Stack>
    </TableCell>;
};