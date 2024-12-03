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

export default function DeleteDialog({
    entityType = {},
    onDelete = () => {},
    onClose = () => {}
}) {
    const doDelete = useCallback(() => onDelete && onDelete(entityType), [onDelete, entityType]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Delete '{entityType.name}'</DialogTitle>
        <DialogContent dividers>
            <DialogContentText>Are you sure you want to delete the '{entityType.name}' entity?</DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="error"
                onClick={doDelete}>Delete</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={() => onClose && onClose()}>Close</Button>
        </DialogActions>
    </Dialog>;
}