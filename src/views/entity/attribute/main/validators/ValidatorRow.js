import {
    Stack,
    IconButton,
    Typography,
    Skeleton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ValidatorRow({
    loading = false,
    disabled = false,
    validatorRow = {},
    onRemove = () => {}
}) {
    const innerComponent = <Typography flexGrow={1}>{validatorRow.name || validatorRow.id}</Typography>;

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon />
        {loading ? <Skeleton variant="rounded" width="100%">{innerComponent}</Skeleton> : innerComponent}
        <IconButton
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(validatorRow.id)}>
            <DeleteIcon />
        </IconButton>
    </Stack>;
}