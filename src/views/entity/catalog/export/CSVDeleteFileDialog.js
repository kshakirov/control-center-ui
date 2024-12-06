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

export default function CSVDeleteFileDialog({
    fileName = 'unknown',
    onDelete,
    onClose
}) {
    const delette = useCallback(() => onDelete && onDelete(), [onDelete]);
    const close = useCallback(() => onClose && onClose(), [onClose]);

    return <Dialog open onClose={close}>
        <DialogTitle>Delete file?</DialogTitle>
        <DialogContent dividers>
            <DialogContentText>Are you sure you want to delete the "{fileName}" file?</DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="error"
                onClick={delette}
            >Yes</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}