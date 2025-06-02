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
import CodeEditor from '../../../../common/CodeEditor';

import TypeRelated from './TypeRelated';

import slugifyUtils from '../../../../common/utils/slugify';

import languageUtils from '../../utils/language';
import typeUtils from '../../utils/type';

const LANGUAGES_AS_MENU_ITEMS = Object.values(languageUtils.LANGUAGES);
const TYPES_AS_MENU_ITEMS = Object.values(typeUtils.TYPES);

export default function Settings({
    loading = false,
    disabled = false,
    converter = {},
    validationState = {},
    onChange = () => {}
}) {
    const slugify = useCallback(() => onChange({
        slug: slugifyUtils.slugify(converter.name)
    }), [onChange, converter.name]);

    return <Stack spacing={1}>
        <FormControInput
            id="converter-name"
            label="Name"
            loading={loading}
            disabled={disabled}
            error={!!validationState.name}
            helper={validationState.name}
            value={converter.name}
            onChange={name => onChange({
                name: name
            })} />
        <FormControInput
            id="converter-slug"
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
            value={converter.slug}
            onChange={slug => onChange({
                autofillSlug: false,
                slug: slug
            })} />
        <SingleSelect
            id="converter-language"
            label="Language"
            loading={loading}
            disabled={disabled}
            error={!!validationState.language}
            helper={validationState.language}
            menuItems={LANGUAGES_AS_MENU_ITEMS}
            value={converter.language}
            onChange={language => onChange({
                language: language
            })} />
        <SingleSelect
            id="converter-type"
            label="Type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.type}
            helper={validationState.type}
            menuItems={TYPES_AS_MENU_ITEMS}
            value={converter.type}
            onChange={type => onChange({
                type: type
            })} />
        <TypeRelated
            loading={loading}
            disabled={disabled}
            converter={converter}
            onChange={onChange} />
        <CodeEditor
            name="converter-settings-code-editor"
            readOnly={loading || disabled}
            mode={converter.language}
            maxLines={15}
            error={!!validationState.code}
            helper={validationState.code}
            value={converter.code || ''}
            onChange={code => onChange({
                code: code
            })} />
    </Stack>;
}