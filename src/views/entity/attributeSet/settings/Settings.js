import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControInput from '../../../common/FormControlInput';
import SingleSelect from '../../../common/SingleSelect';

import ConstraintsUniqueStatus from './ConstraintsUniqueStatus';
import TypeRelated from './TypeRelated';

import attributeSetUtils from '../utils/attributeSet';
import roleUtils from '../utils/role';

const ROLES_AS_MENU_ITEMS = Object.values(roleUtils.ROLES);

const DEFAULT_OBJECT = {};
const DEFAULT_ARRAY = [];

export default function Settings({
    loading = false,
    disabled = false,
    attributeSet = DEFAULT_OBJECT,
    entityType = undefined,
    users = DEFAULT_ARRAY,
    userRoles = DEFAULT_ARRAY,
    validationState = DEFAULT_OBJECT,
    onChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: attributeSetUtils.slugify(
            attributeSet.role,
            entityType,
            attributeSet.name)
    }), [onChange, attributeSet.role, entityType, attributeSet.name]);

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
            id="attribute-set-slug"
            label="Slug"
            loading={loading}
            disabled={disabled}
            error={!!validationState.slug}
            helper={validationState.slug}
            adornment={{
                end: <IconButton
                    size="small"
                    title="Regenerate"
                    disabled={loading || disabled}
                    onClick={slugify}
                >
                    <RefreshIcon fontSize="small" />
                </IconButton>
            }}
            value={attributeSet.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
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