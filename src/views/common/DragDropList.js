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
    theme,
    separator = false
}) => ({
    background: 'white',
    marginBottom: theme.spacing(1),
    ...(separator && {
        borderBottom: '1px solid lightgray',
        paddingBottom: theme.spacing(1),
    })
}));

export default function DraggableList({
    droppableId = 'droppable',
    emptyMessage = 'The item list is empty',
    separator = false,
    loading = false,
    disabled = false,
    items = [],
    itemsForLoading = [],
    itemRenderer = (item, index) => <span>{index} - {item.id}</span>,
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
                                    separator={separator}
                                >
                                    {itemRenderer(item, index)}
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