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

import config from '../../../../../../config/config';

const Image = styled('img')(() => ({
    width: '100%'
}));

export default function ImageViewerDialog({
    alt = '',
    value = {},
    onClose = () => {}
}) {
    const originalUrl = useMemo(() => value.base64 || config.resolveBackendPath(value.originalUrl), [value.base64, value.originalUrl]);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>Full size</DialogTitle>
        <DialogContent dividers>
            <Image src={originalUrl} alt={alt} />
        </DialogContent>
        <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>;
};