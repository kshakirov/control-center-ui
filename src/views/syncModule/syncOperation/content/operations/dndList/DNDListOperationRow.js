import {
    Stack,
    IconButton,
    Typography,
    Skeleton
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import {
    styled
} from '@mui/material/styles';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

const NumberWrapper = styled('div')(() => ({
    textAlign: 'left',
    minWidth: '40px',
    maxWidth: '40px'
}));

const OperationLink = styled(Link)(() => ({
    flexGrow: 1
}));

export default function DNDListOperationRow({
    loading = false,
    disabled = false,
    number = 0,
    operationRow = {},
    onRemove = () => {}
}) {
    const innerComponent = <OperationLink to={`/sync-operations/${operationRow.id}`}>
        <Typography>{operationRow.name || operationRow.id}</Typography>
    </OperationLink>;

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        <NumberWrapper>
            <Typography>#{number}</Typography>
        </NumberWrapper>
        {loading ? <Skeleton variant="rounded" width="100%">{innerComponent}</Skeleton> : innerComponent}
        <IconButton
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(operationRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}