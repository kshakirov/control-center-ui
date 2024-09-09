import {
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Box,
    Stack,
    Grid,
    IconButton,
    Card
} from '@mui/material';

import {
    Delete as DeleteIcon,
    DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';

import Inputs from '../input/Inputs';
import Converters from '../converter/Converters';
import Output from '../output/Output';

import directionUtils from '../../utils/direction';

const CardContent = styled('div')(({
    theme
}) => ({
    margin: theme.spacing(1),
    marginTop: theme.spacing(2)
}));

export default function Rule({
    loading = false,
    disabled = false,
    direction = directionUtils.TYPES.IMPORT.id,
    rule = {},
    entityTypes = [],
    entityTypeId = -1,
    targetEntityTypeId = -1,
    inputAvailableAttributes = [],
    outputAvailableAttributes = [],
    converters = [],
    searchState = {},
    onUpdate = () => {},
    onRemove = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const changeInputs = useCallback(changedInputs => onUpdate && onUpdate({
        id: rule.id,
        inputs: changedInputs
    }), [rule.id, onUpdate]);

    const changeConverters = useCallback(changedConverterIds => onUpdate && onUpdate({
        id: rule.id,
        converterIds: changedConverterIds
    }), [rule.id, onUpdate]);

    const changeOutput = useCallback(changedOutput => onUpdate && onUpdate({
        id: rule.id,
        output: changedOutput
    }), [rule.id, onUpdate]);

    return <Card variant="outlined">
        <CardContent>
            <Stack direction="row" spacing={1}>
                <Box flex={1}>
                    <Grid container spacing={1}>
                        <Grid item xs={12} md={6}>
                            <Inputs
                                id={rule.id}
                                loading={loading}
                                disabled={disabled}
                                direction={direction}
                                inputs={rule.inputs || []}
                                entityTypes={entityTypes}
                                entityTypeId={entityTypeId}
                                availableAttributes={inputAvailableAttributes}
                                searchState={searchState.inputs}
                                onChange={changeInputs}
                                attributesResolver={attributesResolver} />
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Converters
                                id={rule.id}
                                loading={loading}
                                disabled={disabled}
                                converterIds={rule.converterIds || []}
                                converters={converters}
                                searchState={searchState.converterIds}
                                onChange={changeConverters} />
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Output
                                loading={loading}
                                disabled={disabled}
                                direction={direction}
                                output={rule.output}
                                entityTypes={entityTypes}
                                entityTypeId={targetEntityTypeId}
                                availableAttributes={outputAvailableAttributes}
                                searchState={searchState.output}
                                onChange={changeOutput}
                                attributesResolver={attributesResolver} />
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
            </Stack>
        </CardContent>
    </Card>;
};