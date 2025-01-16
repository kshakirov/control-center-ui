import {
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button
} from '@mui/material';

export default function ConfirmDialog({
    open = false,
    title = '',
    description = '',
    onConfirm,
    onClose
}) {
    const run = useCallback(() => onConfirm && onConfirm(), [onConfirm]);
    const close = useCallback(() => onClose && onClose(), [onClose]);

    return <Dialog open={open} onClose={close}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent dividers>
            <DialogContentText>{description}</DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="error"
                onClick={run}
            >Yes</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}