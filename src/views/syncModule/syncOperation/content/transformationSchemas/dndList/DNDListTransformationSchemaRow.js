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

const TransformationSchemaLink = styled(Link)(() => ({
    flexGrow: 1
}));

export default function DNDListTransformationSchemaRow({
    loading = false,
    disabled = false,
    number = 0,
    transformationSchemaRow = {},
    onRemove = () => {}
}) {
    const innerComponent = <TransformationSchemaLink to={`/transformation-schemas/${transformationSchemaRow.id}`}>
        <Typography>{transformationSchemaRow.name || transformationSchemaRow.id}</Typography>
    </TransformationSchemaLink>;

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
            onClick={() => onRemove(transformationSchemaRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}