import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    Tabs,
    Tab
} from '@mui/material';

import SingleElementContainer from "../../container/SingleElement";

import Main from "./main/Main";
import EntityTypes from "./entityTypes/EntityTypes";

import dataUtils from '../../common/utils/data';

import attributeUtils from './utils/attribute';

export default function Attribute({
    parent,
    title = 'Attribute',
    menu,
    loading = false,
    autofillSlug = false,
    attribute = {},
    validators = [],
    entityTypes = [],
    vbrEntityTypes = {},
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedAttribute, setUnsavedAttribute] = useState(() => attributeUtils.normalizeProperties(
        attributeUtils.createUnsavedAttribute(attribute, autofillSlug), entityTypes, vbrEntityTypes));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedAttribute(unsavedAttribute => attributeUtils.normalizeProperties(
            attributeUtils.createUnsavedAttribute(attribute, unsavedAttribute.autofillSlug), entityTypes, vbrEntityTypes));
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
                nameChanged: unsavedAttribute.name !== newAttribute.name,
                typeChanged: unsavedAttribute.type !== newAttribute.type,
                entityTypeIdsChanged: !dataUtils.arePrimitiveArraysEqual(unsavedAttribute.entityTypeIds, newAttribute.entityTypeIds)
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
            <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                <Tab label="Main" />
                <Tab label="Entity types" />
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
        </Stack>
    </SingleElementContainer>;
}