import Cell from '../common/Cell';
import HeaderFilterComponent from './HeaderFilterComponent';

import columnUtils from '../utils/column';
import filterUtils from '../utils/filter';

export default function HeaderFilterContainer({
    size = 'small',
    disabled = false,
    column = columnUtils.DEFAULT_SINGLE,
    filter = filterUtils.DEFAULT_SINGLE,
    onFilterChange = filterUtils.DEFAULT_SINGLE_ON_CHANGE
}) {
    const filterable = filterUtils.isFilterable(column);

    return <Cell column={column}>
        {filterable && <HeaderFilterComponent
            size={size}
            disabled={disabled}
            column={column}
            filter={filter}
            onFilterChange={onFilterChange} />}
    </Cell>;
};