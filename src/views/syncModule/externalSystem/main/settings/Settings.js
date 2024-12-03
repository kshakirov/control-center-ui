import {
    Stack
} from '@mui/material';

import FormControInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';

import TypeRelated from './TypeRelated';

import systemTypeUtils from '../../utils/systemType';

const SYSTEM_TYPES_AS_MENU_ITEMS = Object.values(systemTypeUtils.TYPES);

export default function Settings({
    loading = false,
    disabled = false,
    externalSystem = {},
    validationState = {},
    onChange = () => {}
}) {
    return <Stack spacing={1}>
        <FormControInput
            id="external-system-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={externalSystem.name}
            onChange={name => onChange({
                name: name
            })} />
        <SingleSelect
            id="external-system-type"
            label="Type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.type}
            helper={validationState.type}
            menuItems={SYSTEM_TYPES_AS_MENU_ITEMS}
            value={externalSystem.type}
            onChange={type => onChange({
                type: type
            })} />
        <TypeRelated
            loading={loading}
            disabled={disabled}
            externalSystem={externalSystem}
            validationState={validationState}
            onChange={onChange} />
    </Stack>;
}