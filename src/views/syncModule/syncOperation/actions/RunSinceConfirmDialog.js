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

export default function RunFullApproveDialog({
    onConfirm,
    onClose,
    isOpen = false
}) {
    const run = useCallback(() => onConfirm && onConfirm
    (), [onConfirm]);
    const close = useCallback(() => onClose && onClose(), [onClose]);

    return <Dialog open={isOpen} onClose={close}>
        <DialogTitle>Run operation using "Run since"?</DialogTitle>
        <DialogContent dividers>
            <DialogContentText>Be sure to check operation setup before running.</DialogContentText>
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