import {
    useEffect
} from 'react';

import {
    Draggable
} from 'react-beautiful-dnd';

import {
    Virtuoso
} from "react-virtuoso";

import Item from './Item';
import HeightPreservingItem from './HeightPreservingItem';

const HEIGHT = '500px';

// Virtuoso's resize observer can this error, which is caught by DnD and aborts dragging.
const handleResizeError = error => {
    if (error.message === 'ResizeObserver loop completed with undelivered notifications.' || error.message === 'ResizeObserver loop limit exceeded') {
        error.stopImmediatePropagation();
    }
};

export default function StandartBody({
    provided,
    separator,
    dragDisabled = false,
    items = [],
    itemRenderer = (item, index) => <span>{index} - {item.id}</span>
}) {
    useEffect(() => {
        window.addEventListener('error', handleResizeError);
        return () => window.removeEventListener('error', handleResizeError)
    }, []);

    return <Virtuoso
        components={{
            Item: HeightPreservingItem
        }}
        scrollerRef={provided.innerRef}
        data={items}
        style={{
            height: HEIGHT
        }}
        itemContent={(index, item) => <Draggable
            key={item.id}
            draggableId={item.id?.toString()}
            index={index}
            isDragDisabled={dragDisabled}
        >
            {provided => <Item
                provided={provided}
                separator={separator}
                last={index === items.length - 1}
            >
                {itemRenderer(item, index)}
            </Item>}
        </Draggable>}
    />;
};

export {
    HEIGHT
};