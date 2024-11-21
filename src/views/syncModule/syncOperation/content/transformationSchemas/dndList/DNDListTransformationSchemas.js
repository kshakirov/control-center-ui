import {
    useCallback
} from 'react';

import DragDropList from '../../../../../common/dragDropList/DragDropList';

import DNDListTransformationSchemaRow from './DNDListTransformationSchemaRow';

const transformationSchemasForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `transformation-schema-for-loading-${index}`
}));

export default function DNDListTransformationSchemas({
    loading = false,
    disabled = false,
    transformationSchemas = [],
    onRemove = () => {},
    onReorder = () => {}
}) {
    const remove = useCallback(id => onRemove && onRemove(id), [onRemove]);
    const reorder = useCallback(
        (sourceIndex, destinationIndex) => onReorder && onReorder(sourceIndex, destinationIndex), [onReorder]);

    return <DragDropList
        droppableId="transformationSchemas"
        emptyMessage="The list of transformation schemas is empty. Use the button above to add transformation schema"
        virtualize
        loading={loading}
        disabled={disabled}
        items={transformationSchemas}
        itemsForLoading={transformationSchemasForLoading}
        itemRenderer={(transformationSchemaRow, index) => <DNDListTransformationSchemaRow
            loading={loading}
            disabled={disabled}
            number={index + 1}
            transformationSchemaRow={transformationSchemaRow}
            onRemove={remove} />}
        onChange={reorder} />;
}