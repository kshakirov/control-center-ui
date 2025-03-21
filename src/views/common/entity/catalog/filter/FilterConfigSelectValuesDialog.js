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

import Autocomplete from '../../../Autocomplete';

export default function FilterConfigSelectValuesDialog({
    valuesData = {
        headers: [],
        values: {}
    },
    onSelect = () => {},
    onClose = () => {}
}) {
    const [valuesId, setValuesId] = useState(() => valuesData.headers[0].id);

    const select = useCallback(() => onSelect && onSelect(valuesData.values[valuesId]), [onSelect, valuesData.values, valuesId]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Select column</DialogTitle>
        <DialogContent dividers>
            <Autocomplete
                size="small"
                label="Column"
                options={valuesData.headers}
                value={valuesId}
                onChange={setValuesId} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="primary"
                onClick={select}>Select</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}