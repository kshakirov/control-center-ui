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

import MultiSelect from '../../../common/MultiSelect';

export default function TabSelectionDialog({
    tabs = [],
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
        <DialogTitle>Select tabs</DialogTitle>
        <DialogContent dividers>
            <MultiSelect
                label="Tabs"
                roles={tabs}
                ids={selectedIds}
                onSelectChange={setSelectedIds} />
        </DialogContent>
        <DialogActions>
            <Button variant="contained" onClick={handleSelect}>Select</Button>
            <Button variant="outlined" onClick={handleClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}