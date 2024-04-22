import {
    styled
} from '@mui/material/styles';

const Wrapper = styled('div')(({
    style
}) => ({
    ...style,
    display: 'flex',
    flexDirection: 'column',
    background: 'white'
}));

const Main = styled('div')(({
    theme
}) => ({
    marginBottom: theme.spacing(1)
}));

const Separator = styled('div')(({
    theme
}) => ({
    borderTop: '1px solid lightgray',
    marginBottom: theme.spacing(1)
}));

export default function Item({
    provided,
    separator = false,
    children
}) {
    return <Wrapper
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        style={provided.draggableProps.style}
        ref={provided.innerRef}
    >
        <Main>{children}</Main>
        {separator && (<Separator />)}
    </Wrapper>;
};