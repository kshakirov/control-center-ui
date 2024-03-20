import {
    Stack,
    IconButton,
    Typography,
    Skeleton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

export default function TabRow({
    loading = false,
    disabled = false,
    tabRow = {},
    onRemove = () => {}
}) {
    const innerComponent = <Typography flexGrow={1}>{tabRow.name || tabRow.id}</Typography>;

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon />
        {loading ? <Skeleton variant="rounded" width="100%">{innerComponent}</Skeleton> : innerComponent}
        <IconButton
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(tabRow.id)}>
            <DeleteIcon />
        </IconButton>
    </Stack>;
}