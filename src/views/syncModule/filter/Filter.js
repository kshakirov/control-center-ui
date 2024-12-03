import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Stack
} from '@mui/material';

import SingleElementContainer from "../../container/SingleElement";
import FormControInput from '../../common/FormControlInput';
import SingleSelect from '../../common/SingleSelect';
import CodeEditor from '../../common/CodeEditor';

import typeUtils from './utils/type';
import filterUtils from './utils/filter';

const TYPES_AS_MENU_ITEMS = Object.values(typeUtils.TYPES);

export default function Filter({
    parent,
    title = 'Filter',
    menu,
    loading = false,
    filter = {},
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedFilter, setUnsavedFilter] = useState(
        () => filterUtils.normalizeProperties(filterUtils.createUnsavedFilter(filter)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedFilter(
            filterUtils.normalizeProperties(filterUtils.createUnsavedFilter(filter)));
    }, [filter]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedFilter = useCallback(changedProperties => {
        setUnsavedFilter(unsavedFilter => {
            const newFilter = {
                ...unsavedFilter,
                ...(changedProperties instanceof Function ? changedProperties(unsavedFilter) : changedProperties)
            };
            
            return filterUtils.normalizeProperties(newFilter);
        });
    }, [setUnsavedFilter]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = filterUtils.validate(unsavedFilter);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(filterUtils.createFilter(unsavedFilter));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedFilter, onSave]);

    return <SingleElementContainer
        parent={parent}
        title={title}
        menu={menu}
        paper
        loading={localLoading}
        disabled={saving}
        onSave={save}
        onClose={onClose}
    >
        <Stack spacing={1}>
            <FormControInput
                id="filter-name"
                label="Name"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.name}
                helper={validationState.name}
                value={unsavedFilter.name}
                onChange={name => changeUnsavedFilter({
                    name: name
                })} />
            <SingleSelect
                id="filter-type"
                label="Type"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.type}
                helper={validationState.type}
                menuItems={TYPES_AS_MENU_ITEMS}
                value={unsavedFilter.type}
                onChange={type => changeUnsavedFilter({
                    type: type
                })} />
            <CodeEditor
                name="filter-conditions-editor"
                readOnly={localLoading || saving}
                mode="json"
                minLines={20}
                error={!!validationState.conditions}
                helper={validationState.conditions}
                value={unsavedFilter.conditions || ''}
                onChange={conditions => changeUnsavedFilter({
                    conditions: conditions
                })} />
        </Stack>
    </SingleElementContainer>;
}