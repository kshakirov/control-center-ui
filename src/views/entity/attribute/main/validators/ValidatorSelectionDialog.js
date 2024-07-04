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

import MultiSelect from '../../../../common/MultiSelect';

export default function ValidatorSelectionDialog({
    validators = [],
    onSelect = () => {},
    onClose = () => {}
}) {
    const [selectedIds, setSelectedIds] = useState([]);

    const handleClose = useCallback(() => onClose(), [onClose]);
    const handleSelect = useCallback(() => {
        onSelect(selectedIds);
        handleClose();
    }, [selectedIds, onSelect, handleClose]);

    return <Dialog open fullWidth onClose={handleClose}>
        <DialogTitle>Select validators</DialogTitle>
        <DialogContent dividers>
            <MultiSelect
                label="Validators"
                roles={validators}
                ids={selectedIds}
                onSelectChange={setSelectedIds} />
        </DialogContent>
        <DialogActions>
            <Button variant="contained" onClick={handleSelect}>Select</Button>
            <Button variant="outlined" onClick={handleClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}