import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControlInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';
import Autocomplete from '../../../../common/Autocomplete';

import slugifyUtils from '../../../../common/utils/slugify';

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
    const slugify = useCallback(() => onChange({
        slug: slugifyUtils.slugify(transformationSchema.name)
    }), [onChange, transformationSchema.name]);

    return <Stack spacing={1}>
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
        <FormControlInput
            id="transformation-schema-slug"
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
            value={transformationSchema.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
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