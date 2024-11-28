import {
    useCallback
} from 'react';

import {
    Stack
} from '@mui/material';

import Cell from '../common/Cell';
import TextWrapper from '../common/TextWrapper';

import HeaderSort from './HeaderSort';

import columnUtils from '../utils/column';
import sortUtils from '../utils/sort';

export default function HeaderTitle({
    size = 'small',
    column = columnUtils.DEFAULT_SINGLE,
    sortDirection = sortUtils.DIRECTION.UNSET,
    onSortDirectionChange = sortUtils.DEFAULT_SINGLE_ON_DIRECTION_CHANGE
}) {
    const sortable = columnUtils.isSortable(column);

    const changeSortDirection = useCallback(direction => {
        if (!onSortDirectionChange) {
            return;
        }
        
        onSortDirectionChange(column.field, oldDirection => direction instanceof Function ? direction(oldDirection) : direction)
    }, [column.field, onSortDirectionChange]);

    return <Cell column={column}>
        <Stack direction="row" alignItems="center" spacing={0.5}>
            <TextWrapper title={column.headerName}>{column.headerName}</TextWrapper>
            {sortable && <HeaderSort
                size={size}
                direction={sortDirection}
                onDirectionChange={changeSortDirection} />}
        </Stack>
    </Cell>;
};