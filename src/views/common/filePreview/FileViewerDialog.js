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
    Button,
} from '@mui/material';

import config from '../../../config/config';

const Image = styled('img')(() => ({
    width: '100%'
}));

export default function FileViewerDialog({
    fileInfo = {},
    onClose = () => {}
}) {
    const originalUrl = useMemo(() => fileInfo.base64 || config.resolveBackendPath(fileInfo.originalUrl), [fileInfo.base64, fileInfo.originalUrl]);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>Full size</DialogTitle>
        <DialogContent dividers>
            <Image src={originalUrl} alt={fileInfo.fileName} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}
            >Cancel</Button>
        </DialogActions>
    </Dialog>;
};