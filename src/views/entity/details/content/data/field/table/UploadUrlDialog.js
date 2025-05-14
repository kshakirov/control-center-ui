import {
    useState,
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import FormControlInput from '../../../../../../common/FormControlInput';

export default function UploadUrlDialog({
    onDownloadFromExternalUrl,
    onApply,
    onClose
}) {
    const [url, setUrl] = useState(undefined);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(undefined);

    const apply = useCallback(() => {
        if (!onDownloadFromExternalUrl || !onApply || !url) {
            return;
        }

        setLoading(true);
        setError(undefined);

        onDownloadFromExternalUrl(url)
            .then(({
                data
            }) => onApply(data))
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setLoading(false));
    }, [onDownloadFromExternalUrl, onApply, url]);

    return <Dialog open fullWidth onClose={!loading ? onClose : undefined}>
        <DialogTitle>Upload from URL</DialogTitle>
        <DialogContent dividers>
            <FormControlInput
                size="small"
                label="URL"
                disabled={loading}
                error={!!error}
                helper={error}
                value={url || ''}
                onChange={setUrl} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="primary"
                disabled={!url || loading}
                onClick={apply}>Import</Button>
            <Button
                size="small"
                variant="outlined"
                disabled={loading}
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
};