import {
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

export default function ReferenceDialog({
    value = {},
    onChange = () => {},
    onClose = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const change = useCallback(() => onChange && onChange({
        test: 1
    }), [onChange]);

    return <Dialog open onClose={onClose}>
        <DialogTitle>Reference</DialogTitle>
        <DialogContent dividers>
            TODO
        </DialogContent>
        <DialogActions>
            <Button variant="contained" color="primary" onClick={change}>Ok</Button>
            <Button variant="outlined" onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}