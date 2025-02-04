import {
    useMemo
} from 'react';

import CheckBox from '../../../common/CheckBox';
import Autocomplete, {
    createClickableTagRenderer
} from '../../../common/Autocomplete';

import roleUtils from '../utils/role';
import sharedWithUtils from '../utils/sharedWith';

const DEFAULT_OBJECT = {};
const DEFAULT_ARRAY = [];

const SHARED_WITH_TAG_RENDERER = createClickableTagRenderer(option => option.type === sharedWithUtils.TYPES.USER ? `/users/${option.rawId}` : `/roles/${option.rawId}`, {
    color: option => option.type === sharedWithUtils.TYPES.USER ? 'primary' : 'secondary'
});

export default function TypeRelated({
    loading = false,
    disabled = false,
    attributeSet = DEFAULT_OBJECT,
    users = DEFAULT_ARRAY,
    userRoles = DEFAULT_ARRAY,
    onChange = () => {}
}) {
    const sharedWithOptions = useMemo(() => sharedWithUtils.createOptions(users, userRoles), [users, userRoles]);

    return <>
        {roleUtils.isView(attributeSet.role) && <>
            <CheckBox
                label="Default"
                loading={loading}
                disabled={disabled}
                defaultValue={attributeSet.isDefault || false}
                onChange={isDefault => onChange({
                    isDefault
                })} />
            <CheckBox
                label="Private"
                loading={loading}
                disabled={disabled}
                defaultValue={attributeSet.isPrivate || false}
                onChange={isPrivate => onChange({
                    isPrivate
                })} />
            <Autocomplete
                label="Shared with"
                multiple
                loading={loading}
                disabled={disabled || !attributeSet.isPrivate}
                options={sharedWithOptions}
                value={attributeSet.sharedWith || []}
                onChange={sharedWith => onChange({
                    sharedWith
                })}
                tagRenderer={SHARED_WITH_TAG_RENDERER} />
        </>}
    </>;
}