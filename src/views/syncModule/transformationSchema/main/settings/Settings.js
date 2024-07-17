import {
    Stack
} from '@mui/material';

import FormControInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';

export default function Settings({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    validationState = {},
    onChange = () => {}
}) {
    return <Stack spacing={2}>
        <FormControInput
            id="transformation-schema-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={transformationSchema.name}
            onChange={name => onChange({
                name: name
            })} />
        <SingleSelect
            id="transformation-echema-entity-type"
            label="Entity type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.entityTypeId}
            helper={validationState.entityTypeId}
            menuItems={entityTypes}
            value={transformationSchema.entityTypeId}
            onChange={entityTypeId => onChange({
                entityTypeId: entityTypeId
            })} />
    </Stack>;
}