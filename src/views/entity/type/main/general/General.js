import {
    Stack
} from '@mui/material';

import FormControInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';

export default function General({
    loading = false,
    disabled = false,
    entityType = {},
    validationState = {},
    onChange = () => {}
}) {
    return <Stack spacing={1}>
        <FormControInput
            id="entity-type-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={entityType.name}
            onChange={name => onChange({
                name: name
            })} />
        <CheckBox
            label="Default type"
            loading={loading}
            disabled={disabled}
            defaultValue={entityType.defaultType || false}
            onChange={defaultType => onChange({
                defaultType: defaultType
            })} />
        <CheckBox
            label="Visible"
            loading={loading}
            disabled={disabled}
            defaultValue={entityType.visible || false}
            onChange={visible => onChange({
                visible: visible
            })} />
    </Stack>;
}