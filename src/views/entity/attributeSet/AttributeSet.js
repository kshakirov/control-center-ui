import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Box,
    Container,
    Stack,
    Grid,
    Button
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Settings from "./settings/Settings";
import Attributes from "./attributes/Attributes";

import attributeSetUtils from './utils/attributeSet';

export default function AttributeSet({
    breadcrumbs = [],
    loading = false,
    attributeSet = {},
    attributes = [],
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedAttributeSet, setUnsavedAttributeSet] = useState(
        () => attributeSetUtils.normalizeProperties(attributeSetUtils.createUnsavedAttributeSet(attributeSet)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedAttributeSet(
            attributeSetUtils.normalizeProperties(attributeSetUtils.createUnsavedAttributeSet(attributeSet)));
    }, [attributeSet]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedAttributeSet = useCallback(changedProperties => {
        setUnsavedAttributeSet(unsavedAttributeSet => {
            const newAttributeSet = {
                ...unsavedAttributeSet,
                ...(changedProperties instanceof Function ? changedProperties(unsavedAttributeSet) : changedProperties)
            };
            
            return attributeSetUtils.normalizeProperties(newAttributeSet, {
                roleChanged: newAttributeSet.role !== unsavedAttributeSet.role
            });
        });
    }, [setUnsavedAttributeSet]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = attributeSetUtils.validate(unsavedAttributeSet);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(attributeSetUtils.createAttributeSet(unsavedAttributeSet), unsavedAttributeSet);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedAttributeSet, onSave]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Box>
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                                <GridItem>
                                    <Settings
                                        loading={localLoading}
                                        disabled={saving}
                                        attributeSet={unsavedAttributeSet}
                                        validationState={validationState}
                                        onChange={changeUnsavedAttributeSet} />
                                </GridItem>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <GridItem>
                                    <Attributes
                                        loading={localLoading}
                                        disabled={saving}
                                        attributeSet={unsavedAttributeSet}
                                        availableAttributes={attributes}
                                        onChange={changeUnsavedAttributeSet} />
                                </GridItem>
                            </Grid>
                        </Grid>
                    </Box>
                    <Stack spacing={2}>
                        {onSave || onClose ? <Stack direction="row" spacing={2}>
                            {onSave && <Button variant="contained" disabled={localLoading || saving} onClick={save}>Save</Button>}
                            {onClose && <Button variant="outlined" disabled={saving} onClick={() => onClose()}>Close</Button>}
                        </Stack> : <></>}
                    </Stack>
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}