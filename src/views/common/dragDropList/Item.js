import {
    styled
} from '@mui/material/styles';

const Wrapper = styled('div')(({
    style
}) => ({
    ...style,
    display: 'flex',
    flexDirection: 'column',
    background: 'white',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
}));

const Main = styled('div')(({
    theme
}) => ({
    marginBottom: theme.spacing(0)
}));

const Separator = styled('div')(({
    theme,
    separator = 'normal'
}) => ({
    borderTop: separator === 'primary' ? '1px solid gray' : '1px solid lightgray',
    marginBottom: theme.spacing(1)
}));

export default function Item({
    provided,
    separator,
    children
}) {
    return <Wrapper
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        style={provided.draggableProps.style}
        ref={provided.innerRef}
    >
        <Main>{children}</Main>
        {separator && (<Separator separator={separator} />)}
    </Wrapper>;
};