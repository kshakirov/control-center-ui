import {
    useCallback
} from 'react';

import {
    Typography
} from '@mui/material';

import {
    DragDropContext,
    Droppable,
    Draggable
} from 'react-beautiful-dnd';

import {
    styled
} from '@mui/material/styles';

const ItemsWrapper = styled('div')(() => ({
}));

const ItemWrapper = styled('div')(({
    theme
}) => ({
    background: 'white',
    marginBottom: theme.spacing(1)
}));

export default function DraggableList({
    droppableId = 'droppable',
    emptyMessage = 'The item list is empty',
    loading = false,
    disabled = false,
    items = [],
    itemsForLoading = [],
    itemRenderer = item => <span>{item.id}</span>,
    onChange = () => {}
}) {
    const onDragEnd = useCallback(event => {
        if (!event.source || !event.destination || event.source.droppableId !== event.destination.droppableId) {
            return;
        }

        onChange(event.source.index, event.destination.index);
    }, [onChange]);

    if (!loading && !items.length) {
        return <Typography>{emptyMessage}</Typography>;
    }

    return <DragDropContext onDragEnd={onDragEnd}>
        <Droppable
            droppableId={droppableId}
            isDropDisabled={loading || disabled}>
            {provided => (
                <ItemsWrapper
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                >
                    {(loading ? itemsForLoading : items).map((item, index) => (
                        <Draggable
                            key={item.id}
                            draggableId={item.id?.toString()}
                            index={index}
                            isDragDisabled={loading || disabled}>
                            {provided => (
                                <ItemWrapper
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                    ref={provided.innerRef}
                                >
                                    {itemRenderer(item)}
                                </ItemWrapper>
                            )}
                        </Draggable>
                    ))}
                    {provided.placeholder}
                </ItemsWrapper>
            )}
        </Droppable>
    </DragDropContext>;
}