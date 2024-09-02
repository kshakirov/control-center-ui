import {
    useMemo
} from "react";

import {
    Button,
    Typography,
    Stack,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent
} from '@mui/material';

import CodeEditor from '../../../common/CodeEditor';

export default function AuditDetailsDialog({
    field = {
        id: 'unknown',
        name: 'Unknown'
    },
    cell = {
        current: undefined,
        from: undefined,
        to: undefined
    },
    onClose = () => {}
}) {
    const formattedCell = useMemo(() => ({
        current: field.settings?.showCurrent && cell.current ? JSON.stringify(cell.current, null, '\t') : '',
        from: field.settings?.showFrom && cell.from ? JSON.stringify(cell.from, null, '\t') : '',
        to: field.settings?.showTo && cell.to ? JSON.stringify(cell.to, null, '\t') : ''
    }), [field.settings, cell]);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>'{field.name}' details</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1} direction="row">
                {field.settings?.showCurrent && <Stack spacing={1} flex={1}>
                    <Typography>Current</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={formattedCell.current} />
                </Stack>}
                {field.settings?.showFrom && <Stack spacing={1} flex={1}>
                    <Typography>From</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={formattedCell.from} />
                </Stack>}
                {field.settings?.showTo && <Stack spacing={1} flex={1}>
                    <Typography>To</Typography>
                    <CodeEditor
                        readOnly
                        mode='json'
                        value={formattedCell.to} />
                </Stack>}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>
};