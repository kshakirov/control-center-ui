import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import FormControInput from '../../../../common/FormControlInput';

export default function EnumRow({
    loading = false,
    disabled = false,
    enumRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon />
        <FormControInput
            loading={loading}
            disabled={disabled}
            value={enumRow.value}
            onChange={newValue => onUpdate({
                ...enumRow,
                value: newValue
            })} />
        <IconButton
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(enumRow.id)}>
            <DeleteIcon />
        </IconButton>
    </Stack>;
}