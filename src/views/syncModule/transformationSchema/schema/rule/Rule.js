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
    Card, Typography
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

import {
    Delete as DeleteIcon,
    DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';

import Inputs from '../input/Inputs';
import Converters from '../converter/Converters';
import Output from '../output/Output';

import attributeChainUtils from '../../../../common/utils/attributeChain';

import directionUtils from '../../utils/direction';

const RuleCard = styled(Card, {
    shouldForwardProp: prop => prop !== 'focus'
})(({
    theme,
    focus = false
}) => ({
    padding: theme.spacing(1),
    paddingTop: theme.spacing(2),
    ...(focus ? {
        borderColor: yellow[900]
    } : {})
}));

export default function Rule({
    loading = false,
    disabled = false,
    focus = false,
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
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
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

    return <Box sx={{ p: 0.5 }}>
        <RuleCard
            elevation={focus ? 6 : 0}
            focus={focus}
            sx={{
                p: 1,
                borderRadius: 2,
                overflow: 'hidden',
                border: (t) => `1px solid ${t.palette.divider}`,
            }}
        >
            <Stack direction="row" spacing={1} sx={{ p: 0 }}>
                <Box flex={1}>
                    <Grid container spacing={1}>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={(t) => ({
                                    p: 1,
                                    borderRadius: 1.5,
                                    backgroundColor: t.palette.action.hover,
                                })}
                            >
                                <Typography
                                    variant="overline"
                                    sx={{ opacity: 0.8, display: 'block', mb: 0.5 }}
                                >
                                    Inputs
                                </Typography>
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
                                    attributesResolver={attributesResolver}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={3}>
                            <Box
                                sx={(t) => ({
                                    p: 1,
                                    borderRadius: 1.5,
                                    backgroundColor: t.palette.action.hover,
                                    height: '100%',
                                })}
                            >
                                <Typography
                                    variant="overline"
                                    sx={{ opacity: 0.8, display: 'block', mb: 0.5 }}
                                >
                                    Converters
                                </Typography>
                                <Converters
                                    id={rule.id}
                                    loading={loading}
                                    disabled={disabled}
                                    converterIds={rule.converterIds || []}
                                    converters={converters}
                                    searchState={searchState.converterIds}
                                    onChange={changeConverters}
                                />
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={3}>
                            <Box
                                sx={(t) => ({
                                    p: 1,
                                    borderRadius: 1.5,
                                    backgroundColor: t.palette.action.hover,
                                    height: '100%',
                                })}
                            >
                                <Typography
                                    variant="overline"
                                    sx={{ opacity: 0.8, display: 'block', mb: 0.5 }}
                                >
                                    Output
                                </Typography>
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
                                    attributesResolver={attributesResolver}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
                <Stack
                    spacing={1}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={(t) => ({
                        p: 1,
                        borderLeft: `1px dashed ${t.palette.divider}`,
                        minWidth: 40,
                    })}
                >
                    <DragIndicatorIcon fontSize="small" />
                    <IconButton
                        size="small"
                        color="error"
                        disabled={loading || disabled}
                        onClick={() => onRemove(rule.id)}
                    >
                        <DeleteIcon fontSize="inherit" />
                    </IconButton>
                </Stack>
            </Stack>
        </RuleCard>
    </Box>

};