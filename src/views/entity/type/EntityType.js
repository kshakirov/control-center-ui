import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import SingleElementContainer from "../../container/SingleElement";

import Main from "./main/Main";

import entityTypeUtils from './utils/entityType';

export default function EntityType({
    parent,
    title = 'Entity type',
    menu,
    loading = false,
    autofillSlug = false,
    entityType = {},
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedEntityType, setUnsavedEntityType] = useState(
        () => entityTypeUtils.normalizeProperties(entityTypeUtils.createUnsaved(entityType, autofillSlug)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedEntityType(unsavedEntityType => entityTypeUtils.normalizeProperties(
            entityTypeUtils.createUnsaved(entityType, unsavedEntityType.autofillSlug)));
    }, [entityType]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedEntityType = useCallback(changedProperties => {
        setUnsavedEntityType(unsavedEntityType => {
            const newEntityType = {
                ...unsavedEntityType,
                ...(changedProperties instanceof Function ? changedProperties(unsavedEntityType) : changedProperties)
            };
            
            return entityTypeUtils.normalizeProperties(newEntityType, {
                nameChanged: unsavedEntityType.name !== newEntityType.name
            });
        });
    }, []);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = entityTypeUtils.validate(unsavedEntityType);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(entityTypeUtils.create(unsavedEntityType));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedEntityType, onSave]);

    const containerSlots = useMemo(() => ({
        actions: {
            right: !!entityType.id ? [
                {
                    key: 'open-attributes',
                    variant: 'text',
                    color: 'success',
                    text: 'Attributes',
                    endIcon: <OpenInNewIcon fontSize="inherit" />,
                    link: `/attributes?entityTypeId=${entityType.id}`
                },
                {
                    key: 'open-attribute-sets',
                    variant: 'text',
                    color: 'warning',
                    text: 'Attribute sets',
                    endIcon: <OpenInNewIcon fontSize="inherit" />,
                    link: `/attribute-sets?entityTypeId=${entityType.id}`
                }
            ] : []
        }
    }), [entityType.id]);

    return <SingleElementContainer
        parent={parent}
        title={title}
        menu={menu}
        paper
        loading={localLoading}
        disabled={saving}
        onSave={save}
        onClose={onClose}
        slots={containerSlots}
    >
        <Main
            loading={localLoading}
            disabled={saving}
            entityType={unsavedEntityType}
            validationState={validationState}
            onChange={changeUnsavedEntityType} />
    </SingleElementContainer>;
}