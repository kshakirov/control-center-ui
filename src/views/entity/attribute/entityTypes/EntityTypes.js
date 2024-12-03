import {
    useCallback,
    useMemo
} from "react";

import {
    Box,
    Grid,
    Stack,
    Button
} from '@mui/material';

import CheckBox from '../../../common/CheckBox';

export default function EntityTypes({
    loading = false,
    disabled = false,
    attribute = {},
    entityTypes = [],
    onChange = () => {}
}) {
    const selectedEntityTypeIds = useMemo(() => attribute.entityTypeIds || [], [attribute.entityTypeIds]);

    const onEntityTypeIdChange = useCallback((entityTypeId, status) => onChange({
        entityTypeIds: status ? [
            ...selectedEntityTypeIds,
            entityTypeId
        ] : selectedEntityTypeIds.filter(selectedEntityTypeId => selectedEntityTypeId !== entityTypeId)
    }), [selectedEntityTypeIds, onChange]);

    const selectAll = useCallback(() => onChange({
        entityTypeIds: entityTypes.map(entityType => entityType.id)
    }), [entityTypes, onChange]);

    const unselectAll = useCallback(() => onChange({
        entityTypeIds: []
    }), [onChange]);

    const renderedEntityTypes = useMemo(() => {
        return entityTypes.map(entityType => <Grid key={entityType.id} item xs={12} sm={6} md={4}>
            <CheckBox
                label={entityType.name}
                loading={loading}
                disabled={disabled}
                defaultValue={selectedEntityTypeIds.includes(entityType.id)}
                onChange={status => onEntityTypeIdChange(entityType.id, status)} />
            </Grid>)
    }, [loading, disabled, entityTypes, selectedEntityTypeIds, onEntityTypeIdChange]);

    return <Stack spacing={1}>
        <Stack direction="row" spacing={1}>
            <Button
                size="small"
                variant="outlined"
                disabled={loading || disabled}
                onClick={selectAll}
            >Select all</Button>
            <Button
                size="small"
                variant="outlined"
                disabled={loading || disabled}
                onClick={unselectAll}
            >Unselect all</Button>
        </Stack>
        <Box>
            <Grid container>{renderedEntityTypes}</Grid>
        </Box>
    </Stack>;
}