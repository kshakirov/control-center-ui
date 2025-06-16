import {
    forwardRef,
    useRef,
    useImperativeHandle,
    useCallback,
    useMemo
} from 'react';

import {
    Typography
} from '@mui/material';

import {
    DragDropContext,
    Droppable
} from 'react-beautiful-dnd';

import Item from './Item';

import StandartBody from './StandartBody';
import VirtualBody, {
    DEFAULT_HEIGHT as VIRTUAL_BODY_DEFAULT_HEIGHT
} from './VirtualBody';

const DraggableList = forwardRef(({
    droppableId = 'droppable',
    emptyMessage = 'The item list is empty',
    virtualize = false,
    separator,
    loading = false,
    disabled = false,
    height = VIRTUAL_BODY_DEFAULT_HEIGHT,
    items = [],
    itemsForLoading = [],
    itemRenderer = (item, index) => <span>{index} - {item.id}</span>,
    onChange = () => {}
}, ref) => {
    const bodyRef = useRef();

    const onDragEnd = useCallback(event => {
        if (!event.source || !event.destination || event.source.droppableId !== event.destination.droppableId) {
            return;
        }

        onChange(event.source.index, event.destination.index);
    }, [onChange]);

    const itemsToUse = useMemo(() => loading ? itemsForLoading : items, [loading, itemsForLoading, items]);

    const scrollToIndex = useCallback(index => bodyRef.current?.scrollToIndex(index), []);

    useImperativeHandle(ref, () => ({
        scrollToIndex
    }), [scrollToIndex]);

    if (!loading && !items.length) {
        return <Typography
            alignContent="center"
            height={virtualize ? height : undefined}
        >
            {emptyMessage}
        </Typography>;
    }

    return <DragDropContext onDragEnd={onDragEnd}>
        <Droppable
            mode={virtualize ? 'virtual' : 'standard'}
            droppableId={droppableId}
            isDropDisabled={loading || disabled}
            renderClone={virtualize ? (provided, _snapshot, rubric) => <Item
                provided={provided}
                separator={separator}
                last={rubric.source.index === itemsToUse.length - 1}
            >
                {itemRenderer(itemsToUse[rubric.source.index], rubric.source.index)}
            </Item> : undefined}
        >
            {provided => {
                if (virtualize) {
                    return <VirtualBody
                        ref={bodyRef}
                        provided={provided}
                        separator={separator}
                        dragDisabled={loading || disabled}
                        height={height}
                        items={itemsToUse}
                        itemRenderer={itemRenderer} />;
                }

                return <StandartBody
                    ref={bodyRef}
                    provided={provided}
                    separator={separator}
                    dragDisabled={loading || disabled}
                    items={itemsToUse}
                    itemRenderer={itemRenderer} />;
            }}
        </Droppable>
    </DragDropContext>;
});

export default DraggableList;