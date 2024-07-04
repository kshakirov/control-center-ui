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

import {
    Save as SaveIcon,
    SaveAs as SaveAsIcon,
    Search as SearchIcon
} from '@mui/icons-material';

import FormControlInput from '../../../../../common/FormControlInput';

export default function FileAlreadyExistsDialog({
    fileName = 'unknown',
    onUploadFile = () => {},
    onClose = () => {}
}) {
    const [newFileName, setNewFileName] = useState(() => fileName || '');

    const overwrite = useCallback(() => onUploadFile({
        overwrite: true
    }), [onUploadFile]);

    const saveAs = useCallback(() => onUploadFile({
        saveAs: newFileName
    }), [onUploadFile, newFileName]);

    const useExisting = useCallback(() => onUploadFile({
        useExisting: true,
        fileName: fileName
    }), [onUploadFile, fileName]);

    return <Dialog open onClose={onClose}>
        <DialogTitle>File '{fileName}' already exists</DialogTitle>
        <DialogContent dividers>
            <FormControlInput
                id="sync-operation-attachments-import-fae-new-name"
                label="Save as"
                value={newFileName}
                onChange={setNewFileName} />
        </DialogContent>
        <DialogActions>
            <Button color="warning" onClick={overwrite} startIcon={<SaveIcon />}>Overwrite</Button>
            <Button color="primary" onClick={saveAs} startIcon={<SaveAsIcon />}>Save as</Button>
            <Button color="success" onClick={useExisting} startIcon={<SearchIcon />}>Use existing file</Button>
            <Button onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}