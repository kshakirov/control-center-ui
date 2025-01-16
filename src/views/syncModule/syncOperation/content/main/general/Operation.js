import {
    Stack
} from '@mui/material';

import Autocomplete, {
    createClickableTagRenderer
} from '../../../../../common/Autocomplete';
import FormControlInput from '../../../../../common/FormControlInput';

const filterTagRenderer = createClickableTagRenderer(option => `/filters/${option?.id || 'unknown'}`);

export default function Operation({
    loading = false,
    disabled = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    filters = [],
    validationState = {},
    onChange = () => {}
}) {
    return <Stack spacing={1}>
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
            clearable
            loading={loading}
            disabled={disabled}
            error={!!validationState.entityTypeId}
            helper={validationState.entityTypeId}
            options={entityTypes}
            value={syncOperation.entityTypeId || null} // null to prevent component warning
            onChange={entityTypeId => onChange({
                entityTypeId: entityTypeId || undefined // replace null with undefined for clear action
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