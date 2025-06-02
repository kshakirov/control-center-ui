import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import FormControlInput from '../../../common/FormControlInput';
import CheckBox from '../../../common/CheckBox';

import attributeSetUtils from '../../attributeSet/utils/attributeSet';
import attributeSetRoleUtils from '../../attributeSet/utils/role';

const DEFAULT_INITIAL_DATA = {
    new: true,
    entityType: undefined
};

const DEFAULT_CALLBACK = () => {};

export default function AttributeSetSaveDialog({
    initialData = DEFAULT_INITIAL_DATA,
    onSave = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [name, setName] = useState(() => initialData.name || '');
    const [nameError, setNameError] = useState(false);

    const [slug, setSlug] = useState(() => initialData.slug || '');
    const [slugError, setSlugError] = useState(false);
    const [autofillSlug, setAutofillSlug] = useState(initialData.new);

    const [isDefault, setIsDefault] = useState(() => initialData.isDefault || false);

    const slugify = useCallback(name => setSlug(attributeSetUtils.slugify(
        attributeSetRoleUtils.ROLES.ENTITY_CATALOG_VIEW.id, initialData.entityType, name)), [initialData.entityType]);

    const slugifyWithCurrentName = useCallback(() => slugify(name), [slugify, name]);

    const changeName = useCallback(name => {
        setName(name);

        if (autofillSlug) {
            slugify(name);
        }
    }, [autofillSlug, slugify]);

    const changeSlug = useCallback(slug => {
        setSlug(slug);
        setAutofillSlug(false);
    }, []);

    const save = useCallback(() => {
        const validName = name?.length > 0;
        const validSlug = slug?.length > 0;

        setNameError(!validName);
        setSlugError(!validSlug);

        if (validName && validSlug) {
            onSave(initialData.new, name, slug, isDefault);
        }
    }, [onSave, initialData.new, name, slug, isDefault]);
    
    const close = useCallback(() => onClose(), [onClose]);

    return <Dialog
        open
        fullWidth
        onClose={close}
    >
        <DialogTitle>Save attribute set</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <FormControlInput
                    label="Name"
                    error={nameError}
                    helper={nameError ? 'Required' : undefined}
                    value={name}
                    onChange={changeName} />
                <FormControlInput
                    label="Slug"
                    error={slugError}
                    helper={slugError ? 'Required' : undefined}
                    adornment={{
                        end: <IconButton
                            size="small"
                            title="Regenerate"
                            onClick={slugifyWithCurrentName}
                        >
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    }}
                    value={slug}
                    onChange={changeSlug} />
            </Stack>
            <CheckBox
                label="Default"
                defaultValue={isDefault}
                onChange={setIsDefault} />
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                onClick={save}
            >Save and apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}