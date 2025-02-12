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
import CheckBox from '../../../common/CheckBox';

const DEFAULT_INITIAL_DATA = {
    new: true
};

const DEFAULT_CALLBACK = () => {};

export default function AttributeSetSaveDialog({
    initialData = DEFAULT_INITIAL_DATA,
    onSave = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [name, setName] = useState(() => initialData.name || '');
    const [nameError, setNameError] = useState(false);

    const [isDefault, setIsDefault] = useState(() => initialData.isDefault || false);

    const save = useCallback(() => {
        const valid = name?.length > 0;

        setNameError(!valid);

        valid && onSave(initialData.new, name, isDefault);
    }, [onSave, initialData.new, name, isDefault]);
    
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
            <CheckBox
                label="Default"
                defaultValue={isDefault}
                onChange={setIsDefault} />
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