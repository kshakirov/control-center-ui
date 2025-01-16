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
    open = false,
    onRun,
    onClose
}) {
    const run = useCallback(() => onRun && onRun(), [onRun]);
    const close = useCallback(() => onClose && onClose(), [onClose]);

    return <Dialog open={open} onClose={close}>
        <DialogTitle>Run full operation?</DialogTitle>
        <DialogContent dividers>
            <DialogContentText>Operation will synchronize all the entities, which can be time consuming</DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="error"
                onClick={run}
            >Yes, run full</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}