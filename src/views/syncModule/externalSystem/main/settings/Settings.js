import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';

import TypeRelated from './TypeRelated';

import slugifyUtils from '../../../../common/utils/slugify';

import systemTypeUtils from '../../utils/systemType';

const SYSTEM_TYPES_AS_MENU_ITEMS = Object.values(systemTypeUtils.TYPES);

export default function Settings({
    loading = false,
    disabled = false,
    externalSystem = {},
    validationState = {},
    onChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: slugifyUtils.slugify(externalSystem.name)
    }), [onChange, externalSystem.name]);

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
        <FormControInput
            id="external-system-slug"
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
            value={externalSystem.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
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