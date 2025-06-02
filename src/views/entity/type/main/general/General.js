import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';

import slugifyUtils from '../../../../common/utils/slugify';

export default function General({
    loading = false,
    disabled = false,
    entityType = {},
    validationState = {},
    onChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: slugifyUtils.slugify(entityType.name)
    }), [onChange, entityType.name]);

    return <Stack>
        <Stack spacing={1}>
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
            <FormControInput
                id="entity-type-slug"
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
                value={entityType.slug}
                onChange={slug => onChange({
                    autofillSlug: false,
                    slug: slug
                })} />
        </Stack>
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