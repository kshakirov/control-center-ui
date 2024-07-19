import {
    styled
} from '@mui/material/styles';

import {
    Draggable
} from 'react-beautiful-dnd';

import Item from './Item';

const ItemsWrapper = styled('div')(() => ({
}));

export default function StandartBody({
    provided,
    separator,
    dragDisabled = false,
    items = [],
    itemRenderer = (item, index) => <span>{index} - {item.id}</span>
}) {
    const renderedItems = items.map((item, index) => <Draggable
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
    </Draggable>);

    return <ItemsWrapper
        {...provided.droppableProps}
        ref={provided.innerRef}
    >
        {renderedItems}
        {provided.placeholder}
    </ItemsWrapper>;
};