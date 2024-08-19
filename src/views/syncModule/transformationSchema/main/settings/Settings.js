import {
    Stack
} from '@mui/material';

import FormControlInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';
import Autocomplete from '../../../../common/Autocomplete';

import directionUtils from '../../utils/direction';

const TYPES_AS_MENU_ITEMS = Object.values(directionUtils.TYPES);

export default function Settings({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    validationState = {},
    onChange = () => {}
}) {
    return <Stack spacing={2}>
        <FormControlInput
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
            id="transformation-schema-direction"
            label="Direction"
            loading={loading}
            disabled={disabled}
            error={!!validationState.direction}
            helper={validationState.direction}
            menuItems={TYPES_AS_MENU_ITEMS}
            value={transformationSchema.direction}
            onChange={direction => onChange({
                direction: direction
            })} />
        <Autocomplete
            id="transformation-schema-entity-type"
            label={transformationSchema.direction === directionUtils.TYPES.INTERNAL.id ? "Source entity type" : "Entity type"}
            loading={loading}
            disabled={disabled}
            error={!!validationState.entityTypeId}
            helper={validationState.entityTypeId}
            options={entityTypes}
            value={transformationSchema.entityTypeId}
            onChange={entityTypeId => onChange({
                entityTypeId: entityTypeId
            })} />
        {transformationSchema.direction === directionUtils.TYPES.INTERNAL.id && <Autocomplete
            id="transformation-schema-target-entity-type"
            label="Target entity type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.targetEntityTypeId}
            helper={validationState.targetEntityTypeId}
            options={entityTypes}
            value={transformationSchema.targetEntityTypeId}
            onChange={targetEntityTypeId => onChange({
                targetEntityTypeId: targetEntityTypeId
            })} />}
    </Stack>;
}