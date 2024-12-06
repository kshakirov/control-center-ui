import {
    useCallback,
    useEffect,
    useRef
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
    const cardRef = useRef(null);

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

    useEffect(() => {
        if (focus && cardRef.current) {
            cardRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }, [focus]);

    return <RuleCard
        variant="outlined"
        ref={cardRef}
        focus={focus}
    >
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
    </RuleCard>;
};