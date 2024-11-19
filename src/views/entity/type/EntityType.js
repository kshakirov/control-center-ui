import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Button,
    Container,
    Stack
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";

import entityTypeUtils from './utils/entityType';

export default function EntityType({
    breadcrumbs = [],
    loading = false,
    entityType = {},
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedEntityType, setUnsavedEntityType] = useState(
        () => entityTypeUtils.normalizeProperties(entityTypeUtils.createUnsaved(entityType)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedEntityType(entityTypeUtils.normalizeProperties(entityTypeUtils.createUnsaved(entityType)));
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
            
            return entityTypeUtils.normalizeProperties(newEntityType);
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

    return <Container>
        <Stack spacing={1}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={1}>
                    <Main
                        loading={localLoading}
                        disabled={saving}
                        entityType={unsavedEntityType}
                        validationState={validationState}
                        onChange={changeUnsavedEntityType} />
                    {onSave || onClose ? <Stack direction="row" spacing={1}>
                        {onSave && <Button variant="contained" disabled={localLoading || saving} onClick={save}>Save</Button>}
                        {onClose && <Button variant="outlined" disabled={saving} onClick={() => onClose()}>Close</Button>}
                    </Stack> : <></>}
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}