import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Button,
    Container,
    Stack,
    Tabs,
    Tab
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";
import EntityTypes from "./entityTypes/EntityTypes";
import AdvancedSearch from "./advancedSearch/AdvancedSearch";

import attributeUtils from './utils/attribute';

export default function Attribute({
    breadcrumbs,
    loading = false,
    attribute = {},
    validators = [],
    entityTypes = [],
    vbrEntityTypes = {},
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedAttribute, setUnsavedAttribute] = useState(
        () => attributeUtils.normalizeProperties(attributeUtils.createUnsavedAttribute(attribute), entityTypes, vbrEntityTypes));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedAttribute(attributeUtils.normalizeProperties(attributeUtils.createUnsavedAttribute(attribute), entityTypes, vbrEntityTypes));
    }, [attribute, entityTypes, vbrEntityTypes]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedAttribute = useCallback(changedProperties => {
        setUnsavedAttribute(unsavedAttribute => {
            const newAttribute = {
                ...unsavedAttribute,
                ...(changedProperties instanceof Function ? changedProperties(unsavedAttribute) : changedProperties)
            };
            
            return attributeUtils.normalizeProperties(newAttribute, entityTypes, vbrEntityTypes, {
                typeChanged: newAttribute.type !== unsavedAttribute.type
            });
        });
    }, [entityTypes, vbrEntityTypes, setUnsavedAttribute]);

    const changeTab = useCallback(tabIdentifier => {
        tabIdentifier === 'entity-types' && setTabIndex(1);
    }, []);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = attributeUtils.validate(unsavedAttribute);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(attributeUtils.createAttribute(unsavedAttribute));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedAttribute, onSave]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                        <Tab label="Main" />
                        <Tab label="Entity types" />
                        <Tab label="Advanced search" />
                    </Tabs>
                    {tabIndex === 0 && <Main
                        loading={localLoading}
                        disabled={saving}
                        attribute={unsavedAttribute}
                        validators={validators}
                        entityTypes={entityTypes}
                        vbrEntityTypes={vbrEntityTypes}
                        validationState={validationState}
                        onChange={changeUnsavedAttribute}
                        onTabChange={changeTab} />}
                    {tabIndex === 1 && <EntityTypes
                        loading={localLoading}
                        disabled={saving}
                        attribute={unsavedAttribute}
                        entityTypes={entityTypes}
                        onChange={changeUnsavedAttribute} />}
                    {tabIndex === 2 && <AdvancedSearch />}
                    {onSave || onClose ? <Stack direction="row" spacing={2}>
                        {onSave && <Button variant="contained" disabled={localLoading || saving} onClick={save}>Save</Button>}
                        {onClose && <Button variant="outlined" disabled={saving} onClick={() => onClose()}>Close</Button>}
                    </Stack> : <></>}
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}