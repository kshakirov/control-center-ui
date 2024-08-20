import {
    useCallback
} from 'react';

import DragDropList from '../../../../../common/dragDropList/DragDropList';

import DNDListOperationRow from './DNDListOperationRow';

const operationsForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `operation-for-loading-${index}`
}));

export default function DNDListOperations({
    loading = false,
    disabled = false,
    operations = [],
    onRemove = () => {},
    onReorder = () => {}
}) {
    const remove = useCallback(id => onRemove && onRemove(id), [onRemove]);
    const reorder = useCallback(
        (sourceIndex, destinationIndex) => onReorder && onReorder(sourceIndex, destinationIndex), [onReorder]);

    return <DragDropList
        droppableId="operations"
        emptyMessage="The list of operations is empty. Use the button above to add operation"
        virtualize
        loading={loading}
        disabled={disabled}
        items={operations}
        itemsForLoading={operationsForLoading}
        itemRenderer={(operationRow, index) => <DNDListOperationRow
            loading={loading}
            disabled={disabled}
            number={index + 1}
            operationRow={operationRow}
            onRemove={remove} />}
        onChange={reorder} />;
}