import {
    Stack
} from '@mui/material';

import typeUtils from '../../../utils/type';

import FormControlInput from '../../../../../common/FormControlInput';
import SingleSelect from '../../../../../common/SingleSelect';

import Operation from './Operation';

const TYPES_AS_MENU_ITEMS = Object.values(typeUtils.TYPES);

export default function General({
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
    return <Stack spacing={2}>
        <SingleSelect
            id="sync-operation-type"
            label="Type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.type}
            helper={validationState.type}
            menuItems={TYPES_AS_MENU_ITEMS}
            value={syncOperation.type}
            onChange={type => onChange({
                type: type
            })} />
        <FormControlInput
            id="sync-operation-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={syncOperation.name}
            onChange={name => onChange({
                name: name
            })} />
        {syncOperation.type === typeUtils.TYPES.OPERATION.id && <Operation
            loading={loading}
            disabled={disabled}
            syncOperation={syncOperation}
            pipes={pipes}
            entityTypes={entityTypes}
            schemas={schemas}
            filters={filters}
            validationState={validationState}
            onChange={onChange} />}
    </Stack>;
}