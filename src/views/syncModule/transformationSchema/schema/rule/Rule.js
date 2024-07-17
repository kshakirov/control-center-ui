import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Grid,
    IconButton
} from '@mui/material';

import {
    Delete as DeleteIcon,
    DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';

import Inputs from '../input/Inputs';
import Converters from '../converter/Converters';
import Output from '../output/Output';

export default function Rule({
    loading = false,
    disabled = false,
    rule = {},
    converters = [],
    onUpdate = () => {},
    onRemove = () => {}
}) {
    const changeInputs = useCallback(changedInputs => onUpdate && onUpdate({
        ...rule,
        inputs: changedInputs
    }), [rule, onUpdate]);

    const changeConverters = useCallback(changedConverterIds => onUpdate && onUpdate({
        ...rule,
        converterIds: changedConverterIds
    }), [rule, onUpdate]);

    const changeOutput = useCallback(changedOutput => onUpdate && onUpdate({
        ...rule,
        output: changedOutput
    }), [rule, onUpdate]);

    return <Stack direction="row" spacing={1}>
        <Box flex={1}>
            <Grid container spacing={1}>
                <Grid item xs={12} md={6}>
                    <Inputs
                        id={rule.id}
                        loading={loading}
                        disabled={disabled}
                        inputs={rule.inputs || []}
                        onChange={changeInputs} />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Converters
                        id={rule.id}
                        loading={loading}
                        disabled={disabled}
                        converterIds={rule.converterIds || []}
                        converters={converters}
                        onChange={changeConverters} />
                </Grid>
                <Grid item xs={12} md={3}>
                    <Output
                        loading={loading}
                        disabled={disabled}
                        output={rule.output}
                        onChange={changeOutput} />
                </Grid>
            </Grid>
        </Box>
        <Stack spacing={1} alignItems="center">
            <DragIndicatorIcon />
            <IconButton
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(rule.id)}
            >
                <DeleteIcon />
            </IconButton>
        </Stack>
    </Stack>;
};