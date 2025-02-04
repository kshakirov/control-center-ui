import {
    Stack
} from '@mui/material';

import roleUtils from '../utils/role';

import FormControInput from '../../../common/FormControlInput';
import SingleSelect from '../../../common/SingleSelect';

import ConstraintsUniqueStatus from './ConstraintsUniqueStatus';
import TypeRelated from './TypeRelated';

const ROLES_AS_MENU_ITEMS = Object.values(roleUtils.ROLES);

const DEFAULT_OBJECT = {};
const DEFAULT_ARRAY = [];

export default function Settings({
    loading = false,
    disabled = false,
    attributeSet = DEFAULT_OBJECT,
    users = DEFAULT_ARRAY,
    userRoles = DEFAULT_ARRAY,
    validationState = DEFAULT_OBJECT,
    onChange = () => {}
}) {
    return <Stack spacing={1}>
        <FormControInput
            id="attribute-set-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={attributeSet.name}
            onChange={name => onChange({
                name: name
            })} />
        <FormControInput
            id="attribute-set-version"
            type="number"
            label="Version"
            loading={loading}
            disabled={disabled}
            error={!!validationState.version}
            helper={validationState.version}
            value={attributeSet.version}
            onChange={version => onChange({
                version: version
            })} />
        <SingleSelect
            id="attribute-set-role"
            label="Role"
            loading={loading}
            disabled={disabled}
            error={!!validationState.role}
            helper={validationState.role}
            menuItems={ROLES_AS_MENU_ITEMS}
            value={attributeSet.role}
            onChange={role => onChange({
                role: role
            })} />
        <ConstraintsUniqueStatus attributeSet={attributeSet} />
        <FormControInput
            id="attribute-set-order"
            type="number"
            label="Order"
            loading={loading}
            disabled={disabled}
            error={!!validationState.order}
            helper={validationState.order}
            value={attributeSet.order}
            onChange={order => onChange({
                order: order
            })} />
        <TypeRelated
            loading={loading}
            disabled={disabled}
            attributeSet={attributeSet}
            users={users}
            userRoles={userRoles}
            onChange={onChange} />
    </Stack>;
}