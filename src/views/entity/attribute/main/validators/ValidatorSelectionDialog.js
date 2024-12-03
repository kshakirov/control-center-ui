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

import Autocomplete from '../../../../common/Autocomplete';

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
            <Autocomplete
                multiple
                label="Validators"
                options={validators}
                value={selectedIds}
                onChange={setSelectedIds} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                onClick={handleSelect}
            >Select</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={handleClose}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}