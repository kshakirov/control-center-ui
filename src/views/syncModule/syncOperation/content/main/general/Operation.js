import {
    useMemo
} from 'react';

import {
    Stack
} from '@mui/material';

import Autocomplete, {
    createClickableTagRenderer
} from '../../../../../common/Autocomplete';
import FormControlInput from '../../../../../common/FormControlInput';

import schemaUtils from '../../../utils/schema';

const transformationSchemaTagRenderer = createClickableTagRenderer(option => `/transformation-schemas/${option?.id || 'unknown'}`);
const filterTagRenderer = createClickableTagRenderer(option => `/filters/${option?.id || 'unknown'}`);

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
        <Autocomplete
            id="sync-operation-pipe"
            label="Pipe"
            loading={loading}
            disabled={disabled}
            error={!!validationState.pipeId}
            helper={validationState.pipeId}
            options={pipes}
            value={syncOperation.pipeId}
            onChange={pipeId => onChange({
                pipeId: pipeId
            })} />
        <Autocomplete
            id="sync-operation-entity-type"
            label="Entity type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.entityTypeId}
            helper={validationState.entityTypeId}
            options={entityTypes}
            value={syncOperation.entityTypeId}
            onChange={entityTypeId => onChange({
                entityTypeId: entityTypeId
            })} />
        <Autocomplete
            id="sync-operation-entity-schema"
            label="Transformation schema"
            multiple
            clearable
            loading={loading}
            disabled={disabled}
            error={!!validationState.schemaIds}
            helper={validationState.schemaIds}
            options={availableSchemas}
            value={syncOperation.schemaIds}
            onChange={schemaIds => onChange({
                schemaIds: schemaIds
            })}
            tagRenderer={transformationSchemaTagRenderer} />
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
        <Autocomplete
            id="sync-operation-entity-filters"
            label="Filters"
            multiple
            clearable
            loading={loading}
            disabled={disabled}
            options={filters}
            value={syncOperation.filterIds}
            onChange={filterIds => onChange({
                filterIds: filterIds
            })}
            tagRenderer={filterTagRenderer} />
    </Stack>;
}