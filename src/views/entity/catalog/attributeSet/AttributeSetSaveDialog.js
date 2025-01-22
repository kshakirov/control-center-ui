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

import FormControlInput from '../../../common/FormControlInput';

const DEFAULT_CALLBACK = () => {};

export default function AttributeSetSaveDialog({
    onSave = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState(false);

    const save = useCallback(() => {
        const valid = name?.length > 0;

        setNameError(!valid);

        valid && onSave(name);
    }, [onSave, name]);
    
    const close = useCallback(() => onClose(), [onClose]);

    return <Dialog
        open
        fullWidth
        onClose={close}
    >
        <DialogTitle>Save attribute set</DialogTitle>
        <DialogContent dividers>
            <FormControlInput
                label="Name"
                error={nameError}
                helper={nameError ? 'Required' : undefined}
                value={name}
                onChange={setName} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                onClick={save}
            >Save and apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}