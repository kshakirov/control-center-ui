import {
    Stack,
    IconButton,
    Typography,
    Skeleton
} from '@mui/material';

import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import FormControlInput from '../../../common/FormControlInput';

const ValueWrapper = styled('div')(() => ({
    minWidth: '200px',
    maxWidth: '200px'
}));

const DEFAULT_CALLBACK = () => {};

export default function GraphConfigurationRow({
    loading = false,
    disabled = false,
    graphConfigurationRow = {},
    onValueChange = DEFAULT_CALLBACK,
    onRemove = DEFAULT_CALLBACK
}) {
    const attributeComponent = <Typography flexGrow={1} textAlign="left">
        <Link to={`/attributes/${graphConfigurationRow.attributeId}`}>{graphConfigurationRow.attribute?.name || graphConfigurationRow.attributeId}</Link>
    </Typography>;

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        {loading ? <Skeleton variant="rounded" width="100%">{attributeComponent}</Skeleton> : attributeComponent}
        <ValueWrapper>
            <FormControlInput
                loading={loading}
                disabled={disabled}
                value={graphConfigurationRow.value || ''}
                onChange={value => onValueChange(graphConfigurationRow.attributeId, value)} />
        </ValueWrapper>
        <IconButton
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(graphConfigurationRow.attributeId)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}