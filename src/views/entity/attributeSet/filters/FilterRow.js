import {
    Stack,
    IconButton,
    Typography,
    Skeleton
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

export default function FilterRow({
    loading = false,
    disabled = false,
    filterRow = {},
    onRemove = () => {}
}) {
    const innerComponent = <Typography flexGrow={1}>
        <Link to={`/filters/${filterRow.id}`}>{filterRow.name || filterRow.id}</Link>
    </Typography>;

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        {loading ? <Skeleton variant="rounded" width="100%">{innerComponent}</Skeleton> : innerComponent}
        <IconButton
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(filterRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}