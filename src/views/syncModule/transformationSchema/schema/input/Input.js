import {
    useMemo,
    useCallback
} from 'react';

import {
    Box,
    Grid,
    Stack,
    IconButton
} from '@mui/material';

import {
    Delete as DeleteIcon,
    DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';

import Point from '../point/Point';
import Default from '../default/Default';

import attributeChainUtils from '../../../../common/utils/attributeChain';

import directionUtils from '../../utils/direction';
import inputUtils from '../../utils/input';

export default function Input({
    loading = false,
    disabled = false,
    direction = directionUtils.TYPES.IMPORT.id,
    input = {},
    entityTypes = [],
    entityTypeId = -1,
    availableAttributes = [],
    searchState = {},
    onUpdate = () => {},
    onRemove = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const pointTypePredicator = useMemo(() => inputUtils.createPointTypePredicator(direction), [direction]);
    
    const changeValue = useCallback(changedValue => onUpdate && onUpdate({
        id: input.id,
        value: changedValue
    }), [input.id, onUpdate]);

    const changeDefault = useCallback(changedDefault => onUpdate && onUpdate({
        id: input.id,
        default: changedDefault
    }), [input.id, onUpdate]);

    return <Stack direction="row" spacing={1} flex={1}>
        <Stack spacing={1} alignItems="center" justifyContent="space-between">
            <DragIndicatorIcon fontSize="small" />
            <IconButton
                size="small"
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(input.id)}
            >
                <DeleteIcon fontSize="inherit" />
            </IconButton>
        </Stack>
        <Box flex={1}>
            <Grid container spacing={1}>
                <Grid item xs={6}>
                    <Point
                        loading={loading}
                        disabled={disabled}
                        label="Input"
                        value={input.value}
                        entityTypes={entityTypes}
                        entityTypeId={entityTypeId}
                        availableAttributes={availableAttributes}
                        searchState={searchState.value}
                        onChange={changeValue}
                        attributesResolver={attributesResolver}
                        typePredicator={pointTypePredicator} />
                </Grid>
                <Grid item xs={6}>
                    <Default
                        loading={loading}
                        disabled={disabled}
                        defaultValue={input.default}
                        searchState={searchState.default}
                        onChange={changeDefault} />
                </Grid>
            </Grid>
        </Box>
    </Stack>;
};