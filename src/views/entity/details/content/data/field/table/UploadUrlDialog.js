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
    onApply,
    onClose
}) {
    const [result, setResult] = useState(null);

    const apply = useCallback(() => (onApply && result) && onApply(result), [onApply, result]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Upload from URL</DialogTitle>
        <DialogContent dividers>
            <FormControlInput
                size="small"
                label="URL"
                value={result || ''}
                onChange={setResult} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="primary"
                disabled={!result}
                onClick={apply}>Apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
};