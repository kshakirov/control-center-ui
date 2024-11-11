import {
    useMemo
} from "react";

import {
    Button,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent
} from '@mui/material';

import CodeEditor from './CodeEditor';

export default function JsonViewer({
    maxWidth = 'sm',
    json,
    onClose = () => {}
}) {
    const formattedJson = useMemo(() => JSON.stringify(json, null, '\t'), [json]);

    return <Dialog
        open
        fullWidth
        maxWidth={maxWidth}
        onClose={onClose}
    >
        <DialogTitle>JSON Viewer</DialogTitle>
        <DialogContent dividers>
            <CodeEditor
                readOnly
                mode='json'
                value={formattedJson} />
        </DialogContent>
        <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>
};