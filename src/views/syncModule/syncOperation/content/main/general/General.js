import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControlInput from '../../../../../common/FormControlInput';
import SingleSelect from '../../../../../common/SingleSelect';

import Operation from './Operation';

import slugifyUtils from '../../../../../common/utils/slugify';

import typeUtils from '../../../utils/type';

const TYPES_AS_MENU_ITEMS = Object.values(typeUtils.TYPES);

export default function General({
    loading = false,
    disabled = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    filters = [],
    validationState = {},
    onChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: slugifyUtils.slugify(syncOperation.name)
    }), [onChange, syncOperation.name]);

    return <Stack spacing={1}>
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
        <FormControlInput
            id="sync-operation-slug"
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
            value={syncOperation.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
            })} />
        {syncOperation.type === typeUtils.TYPES.OPERATION.id && <Operation
            loading={loading}
            disabled={disabled}
            syncOperation={syncOperation}
            pipes={pipes}
            entityTypes={entityTypes}
            filters={filters}
            validationState={validationState}
            onChange={onChange} />}
    </Stack>;
}