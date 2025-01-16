import {
    useMemo
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

const ErrorMessage = styled('div')(({
    theme
}) => ({
    color: theme.palette.error.main,
    textAlign: 'left'
}));

const DEFAULT_STATE = {};

const extractMessages = (
    state = DEFAULT_STATE
) => Object.values(state)
    .map(value => value instanceof Object ? extractMessages(value) : value)
    .flat();

export default function ValidationStateDialog({
    open = false,
    state = DEFAULT_STATE,
    onClose
}) {
    const messages = useMemo(() => extractMessages(state), [state]);

    return <Dialog open={open} onClose={onClose}>
        <DialogTitle>Resolve the following issues before continuing</DialogTitle>
        <DialogContent dividers>
            {messages.map(message => <ErrorMessage
                key={message}
            >{message}</ErrorMessage>)}
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}