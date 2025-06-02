import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import valueTypeUtils from '../../utils/valueType';
import frontendTypeUtils from '../../utils/frontendType';

import FormControInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';

import TypeRelated from './TypeRelated';

import attributeUtils from '../../utils/attribute';

const VALUE_TYPES_AS_MENU_ITEMS = Object.values(valueTypeUtils.TYPES);
const FRONTEND_TYPES_AS_MENU_ITEMS = Object.values(frontendTypeUtils.TYPES);

export default function General({
    loading = false,
    disabled = false,
    attribute = {},
    entityTypes = [],
    vbrEntityTypes = {},
    validationState = {},
    onChange = () => {},
    onTabChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: attributeUtils.slugify(
            attribute.type,
            attribute.entityTypeIds?.length > 0 ? entityTypes.find(entityType => attribute.entityTypeIds.includes(entityType.id)) : undefined,
            attribute.name)
    }), [onChange, attribute.type, attribute.entityTypeIds, attribute.name, entityTypes]);

    return <Stack spacing={1}>
        <FormControInput
            id="attribute-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={attribute.name}
            onChange={name => onChange({
                name: name
            })} />
        <FormControInput
            id="attribute-slug"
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
            value={attribute.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
            })} />
        <SingleSelect
            id="attribute-value-type"
            label="Value type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.type}
            helper={validationState.type}
            menuItems={VALUE_TYPES_AS_MENU_ITEMS}
            value={attribute.type}
            onChange={type => onChange({
                type: type
            })} />
        <TypeRelated
            loading={loading}
            disabled={disabled}
            attribute={attribute}
            entityTypes={entityTypes}
            vbrEntityTypes={vbrEntityTypes}
            validationState={validationState}
            onChange={onChange}
            onTabChange={onTabChange} />
        <SingleSelect
            id="attribute-frontend"
            label="Frontend"
            loading={loading}
            disabled={disabled}
            error={!!validationState.frontend}
            helper={validationState.frontend}
            menuItems={FRONTEND_TYPES_AS_MENU_ITEMS}
            value={attribute.frontend}
            onChange={frontend => onChange({
                frontend: frontend
            })} />
        <FormControInput
            id="attribute-description"
            multiline
            label="Description"
            loading={loading}
            disabled={disabled}
            value={attribute.description}
            onChange={description => onChange({
                description: description
            })} />
    </Stack>;
}