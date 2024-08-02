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
    onUpdate = () => {},
    onRemove = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const pointTypePredicator = useMemo(() => inputUtils.createPointTypePredicator(direction), [direction]);
    
    const changeValue = useCallback(changedValue => onUpdate && onUpdate({
        ...input,
        value: changedValue
    }), [input, onUpdate]);

    const changeDefault = useCallback(changedDefault => onUpdate && onUpdate({
        ...input,
        default: changedDefault
    }), [input, onUpdate]);

    return <Stack direction="row" spacing={1} flex={1}>
        <Stack spacing={1} alignItems="center">
            <DragIndicatorIcon />
            <IconButton
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(input.id)}
            >
                <DeleteIcon />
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
                        onChange={changeValue}
                        attributesResolver={attributesResolver}
                        typePredicator={pointTypePredicator} />
                </Grid>
                <Grid item xs={6}>
                    <Default
                        loading={loading}
                        disabled={disabled}
                        defaultValue={input.default}
                        onChange={changeDefault} />
                </Grid>
            </Grid>
        </Box>
    </Stack>;
};