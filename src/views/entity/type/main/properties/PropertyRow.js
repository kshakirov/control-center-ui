import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import FormControInput from '../../../../common/FormControlInput';

export default function PropertyRow({
    loading = false,
    disabled = false,
    propertyRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        <FormControInput
            loading={loading}
            disabled={disabled}
            value={propertyRow.name}
            onChange={newName => onUpdate({
                ...propertyRow,
                name: newName
            })} />
        <FormControInput
            loading={loading}
            disabled={disabled}
            value={propertyRow.value}
            onChange={newValue => onUpdate({
                ...propertyRow,
                value: newValue
            })} />
        <IconButton
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(propertyRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}