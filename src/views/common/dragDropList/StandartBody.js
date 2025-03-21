import {
    forwardRef,
    useImperativeHandle,
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Draggable
} from 'react-beautiful-dnd';

import Item from './Item';

const ItemsWrapper = styled('div')(() => ({
}));

const StandartBody = forwardRef(({
    provided,
    separator,
    dragDisabled = false,
    items = [],
    itemRenderer = (item, index) => <span>{index} - {item.id}</span>
}, ref) => {
    const renderedItems = useMemo(() => items.map((item, index) => <Draggable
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
    </Draggable>), [items, separator, dragDisabled, itemRenderer]);

    const scrollToIndex = useCallback(() => {
        console.error('Not implemented');
    }, []);

    useImperativeHandle(ref, () => ({
        scrollToIndex
    }), [scrollToIndex]);

    return <ItemsWrapper
        {...provided.droppableProps}
        ref={provided.innerRef}
    >
        {renderedItems}
        {provided.placeholder}
    </ItemsWrapper>;
});

export default StandartBody;