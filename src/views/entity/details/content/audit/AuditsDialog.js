import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import Audits from './Audits';

export default function AuditsDialog({
    title = 'Audits',
    onLoadAudits,
    onClose
}) {
    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent dividers>
            <Audits onLoadAudits={onLoadAudits} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}
            >Cancel</Button>
        </DialogActions>
    </Dialog>;
}