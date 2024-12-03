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

export default function AddDialog({
    entityTypes = [],
    onAdd = () => {},
    onClose = () => {}
}) {
    const [selectedId, setSelectedId] = useState(null);

    const add = useCallback(
        () => onAdd && onAdd(entityTypes.find(entityType => entityType.id === selectedId)), [onAdd, entityTypes, selectedId]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Add</DialogTitle>
        <DialogContent dividers>
            <Autocomplete
                id="add-enity-type-autocomplete"
                label="Entity type"
                clearable
                options={entityTypes}
                value={selectedId}
                onChange={setSelectedId} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                disabled={!selectedId}
                onClick={add}>Add</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={() => onClose && onClose()}>Close</Button>
        </DialogActions>
    </Dialog>;
}