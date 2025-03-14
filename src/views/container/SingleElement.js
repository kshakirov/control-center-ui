import {
    Link
} from "react-router-dom";

import {
    Box,
    Container,
    Paper,
    Stack,
    Typography,
    Button
} from "@mui/material";

import AppBar from "../common/appBar/AppBar";
import Navigation from "../common/navigation/Navigation";

import SingleElementActions from './SingleElementActions';

const DEFAULT_SLOTS = {
    actions: {
        left: [],
        middle: [],
        right: []
    }
};

const renderActions = (
    size = 'small',
    actions = []
) => actions.map(action => <Button
    key={action.key}
    variant="outlined"
    size={size}
    color={action.color}
    disabled={action.disabled}
    onClick={action.onAction}
>{action.text}</Button>);

export default function SingleElement({
    maxWidth = 'lg',
    size = 'small',
    parent,
    title = 'Element',
    menu,
    paper = false,
    loading = false,
    disabled = false,
    canSave = true,
    children,
    saveColor = 'primary',
    deleteColor = 'warning',
    saveText = 'Save',
    deleteText = 'Delete',
    onSave,
    onClose,
    onDelete,
    slots = DEFAULT_SLOTS
}) {
    const hasLeftActions = slots.actions?.left?.length > 0;
    const hasMiddleActions = slots.actions?.middle?.length > 0;
    const hasRightActions = slots.actions?.right?.length > 0;
    const hasActions = onSave || onClose || hasLeftActions || hasMiddleActions || hasRightActions;

    const body = <Stack
        spacing={2}
        paddingLeft={paper ? 2 : 0}
        paddingRight={paper ? 2 : 0}
        paddingTop={paper ? 1 : 0}
        paddingBottom={paper ? 1 : 0}
    >
        <Navigation>
            {parent && <>
                <Link to={parent.url}>
                    <Typography
                        variant="h5"
                        textAlign="left"
                    >{parent.title}</Typography>
                </Link>
                <Typography
                    variant="h5"
                    textAlign="left"
                >&#62;</Typography>
            </>}
            <Typography
                key="title"
                variant="h5"
                textAlign="left"
            >{title}</Typography>
        </Navigation>
        {children}
        {hasActions ? <SingleElementActions>
            {hasLeftActions && renderActions(size, slots.actions?.left)}
            {onSave && <Button
                variant="contained"
                size={size}
                color={saveColor}
                disabled={loading || disabled || !canSave }
                onClick={onSave}
            >{saveText}</Button>}
             {onDelete && <Button
                variant="contained"
                size={size}
                color={deleteColor}
                disabled={false}
                onClick={onDelete}
            >{deleteText}</Button>}            
            {hasMiddleActions && renderActions(size, slots.actions?.middle)}
            {onClose && <Button
                variant="outlined"
                size={size}
                disabled={disabled}
                onClick={onClose}
            >Close</Button>}
            {hasRightActions && renderActions(size, slots.actions?.right)}
        </SingleElementActions> : <></>}
    </Stack>;

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Box>
            <Container maxWidth={maxWidth}>
                {paper ? <Paper>{body}</Paper> : body}
            </Container>
        </Box>
    </Stack>;
};
