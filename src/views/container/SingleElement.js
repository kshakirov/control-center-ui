import {
    Link
} from 'react-router-dom';

import {
    Box,
    Container,
    Paper,
    Stack,
    Typography,
    Button
} from '@mui/material';

import AppBar from '../common/appBar/AppBar';
import Navigation from '../common/navigation/Navigation';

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
) => actions.map(action => {
    const button = <Button
        key={action.key}
        variant={action.variant || 'outlined'}
        size={size}
        color={action.color}
        disabled={action.disabled}
        startIcon={action.startIcon}
        endIcon={action.endIcon}
        onClick={action.onAction}
    >{action.text}</Button>;

    return action.link ? <Link key={action.key} to={action.link}>{button}</Link> : button;
});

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
    saveText = 'Save',
    onSave,
    deleteColor = 'warning',
    deleteText = 'Delete',
    onDelete,
    onClose,
    slots = DEFAULT_SLOTS,
    centered = false,
}) {
    const hasLeftActions = slots.actions?.left?.length > 0;
    const hasMiddleActions = slots.actions?.middle?.length > 0;
    const hasRightActions = slots.actions?.right?.length > 0;
    const hasActions = onSave || onDelete || onClose || hasLeftActions || hasMiddleActions || hasRightActions;

    const titleAlign = centered ? 'center' : 'left';

    const body = (
        <Stack
            spacing={2}
            paddingLeft={paper ? 2 : 0}
            paddingRight={paper ? 2 : 0}
            paddingTop={paper ? 1 : 0}
            paddingBottom={paper ? 1 : 0}
            sx={centered ? { width: '100%' } : undefined}
        >
            <Navigation sx={centered ? { justifyContent: 'center' } : undefined}>
                {parent && (
                    <>
                        <Link to={parent.url}>
                            <Typography variant="h5" textAlign={titleAlign}>
                                {parent.title}
                            </Typography>
                        </Link>
                        <Typography variant="h5" textAlign={titleAlign}>
                            &#62;
                        </Typography>
                    </>
                )}
                <Typography key="title" variant="h5" textAlign={titleAlign}>
                    {title}
                </Typography>
            </Navigation>

            {children}

            {hasActions ? (
                <SingleElementActions
                    sx={centered ? { justifyContent: 'center' } : undefined}
                >
                    {hasLeftActions && renderActions(size, slots.actions?.left)}

                    {onSave && (
                        <Button
                            variant="contained"
                            size={size}
                            color={saveColor}
                            disabled={loading || disabled || !canSave}
                            onClick={onSave}
                        >
                            {saveText}
                        </Button>
                    )}

                    {onDelete && (
                        <Button variant="contained" size={size} color={deleteColor} onClick={onDelete}>
                            {deleteText}
                        </Button>
                    )}

                    {hasMiddleActions && renderActions(size, slots.actions?.middle)}

                    {onClose && (
                        <Button variant="outlined" size={size} disabled={disabled} onClick={onClose}>
                            Close
                        </Button>
                    )}

                    {hasRightActions && renderActions(size, slots.actions?.right)}
                </SingleElementActions>
            ) : null}
        </Stack>
    );

    const content = paper ? <Paper>{body}</Paper> : body;

    return (
        <Stack spacing={1} marginBottom={1}>
            <AppBar menu={menu}/>
            <Box>
                <Container maxWidth={maxWidth}>
                    {( content )}
                </Container>
            </Box>
        </Stack>
    );
}
