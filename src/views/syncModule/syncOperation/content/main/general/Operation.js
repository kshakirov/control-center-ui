import {
    useMemo
} from 'react';

import {
    Stack
} from '@mui/material';

import SingleSelect from '../../../../../common/SingleSelect';
import FormControlInput from '../../../../../common/FormControlInput';

import schemaUtils from '../../../utils/schema';

export default function Operation({
    loading = false,
    disabled = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    schemas = [],
    filters = [],
    validationState = {},
    onChange = () => {}
}) {
    const availableSchemas = useMemo(
        () => schemaUtils.getAllByEntityTypeId(schemas, syncOperation.entityTypeId),
        [schemas, syncOperation.entityTypeId]);

    return <Stack spacing={2}>
        <SingleSelect
            id="sync-operation-pipe"
            label="Pipe"
            loading={loading}
            disabled={disabled}
            error={!!validationState.pipeId}
            helper={validationState.pipeId}
            menuItems={pipes}
            value={syncOperation.pipeId}
            onChange={pipeId => onChange({
                pipeId: pipeId
            })} />
        <SingleSelect
            id="sync-operation-entity-type"
            label="Entity type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.entityTypeId}
            helper={validationState.entityTypeId}
            menuItems={entityTypes}
            value={syncOperation.entityTypeId}
            onChange={entityTypeId => onChange({
                entityTypeId: entityTypeId
            })} />
        <SingleSelect
            id="sync-operation-entity-schema"
            label="Transformation schema"
            multiple
            loading={loading}
            disabled={disabled}
            error={!!validationState.schemaIds}
            helper={validationState.schemaIds}
            menuItems={availableSchemas}
            value={syncOperation.schemaIds}
            onChange={schemaIds => onChange({
                schemaIds: schemaIds
            })} />
        <FormControlInput
            id="sync-operation-batch-size"
            label="Batch size"
            type="number"
            loading={loading}
            disabled={disabled}
            error={!!validationState.batchSize}
            helper={validationState.batchSize}
            value={syncOperation.batchSize}
            onChange={batchSize => onChange({
                batchSize: batchSize
            })} />
        <SingleSelect
            id="sync-operation-entity-filters"
            label="Filters"
            multiple
            loading={loading}
            disabled={disabled}
            menuItems={filters}
            value={syncOperation.filterIds}
            onChange={filterIds => onChange({
                filterIds: filterIds
            })} />
    </Stack>;
}