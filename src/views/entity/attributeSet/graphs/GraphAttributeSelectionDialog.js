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

import Autocomplete from '../../../common/Autocomplete';

export default function GraphAttributeSelectionDialog({
    attributes = [],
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
        <DialogTitle>Select graph attributes</DialogTitle>
        <DialogContent dividers>
            <Autocomplete
                multiple
                label="Graph attributes"
                options={attributes}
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