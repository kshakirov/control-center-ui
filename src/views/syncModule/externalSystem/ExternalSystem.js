import {
    useState,
    useMemo,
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
import Properties from "./properties/Properties";
import EntityTypes from "./entityTypes/EntityTypes";
import UrlTemplates from "./urlTemplates/UrlTemplates";
import RequestTemplates from "./requestTemplates/RequestTemplates";

import systemTypeUtils from './utils/systemType';
import externalSystemUtils from './utils/externalSystem';

export default function ExternalSystem({
    parent,
    title = 'External system',
    menu,
    loading = false,
    autofillSlug = false,
    externalSystem = {},
    entityTypes = [],
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedExternalSystem, setUnsavedExternalSystem] = useState(
        () => externalSystemUtils.normalizeProperties(externalSystemUtils.createUnsaved(externalSystem, autofillSlug)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    const hasRestTemplates = useMemo(() => systemTypeUtils.hasRestTemplates(unsavedExternalSystem.type), [unsavedExternalSystem.type]);

    useEffect(() => {
        setUnsavedExternalSystem(unsavedExternalSystem => externalSystemUtils.normalizeProperties(
            externalSystemUtils.createUnsaved(externalSystem, unsavedExternalSystem.autofillSlug)));
    }, [externalSystem]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedExternalSystem = useCallback(changedProperties => {
        setUnsavedExternalSystem(unsavedExternalSystem => {
            const newExternalSystem = {
                ...unsavedExternalSystem,
                ...(changedProperties instanceof Function ? changedProperties(unsavedExternalSystem) : changedProperties)
            };
            
            return externalSystemUtils.normalizeProperties(newExternalSystem, {
                nameChanged: unsavedExternalSystem.name !== newExternalSystem.name
            });
        });
    }, [setUnsavedExternalSystem]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = externalSystemUtils.validate(unsavedExternalSystem);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(externalSystemUtils.create(unsavedExternalSystem));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedExternalSystem, onSave]);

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
                <Tab label="Properties" />
                <Tab label="Entity types" />
                {hasRestTemplates && <Tab label="URL templates" />}
                {hasRestTemplates && <Tab label="Request templates" />}
            </Tabs>
            {tabIndex === 0 && <Main
                loading={localLoading}
                disabled={saving}
                externalSystem={unsavedExternalSystem}
                validationState={validationState}
                onChange={changeUnsavedExternalSystem} />}
            {tabIndex === 1 && <Properties
                loading={localLoading}
                disabled={saving}
                externalSystem={unsavedExternalSystem}
                validationState={validationState}
                onChange={changeUnsavedExternalSystem} />}
            {tabIndex === 2 && <EntityTypes
                loading={localLoading}
                disabled={saving}
                externalSystem={unsavedExternalSystem}
                entityTypes={entityTypes}
                validationState={validationState}
                onChange={changeUnsavedExternalSystem} />}
            {(hasRestTemplates && tabIndex === 3) && <UrlTemplates />}
            {(hasRestTemplates && tabIndex === 4) && <RequestTemplates />}
        </Stack>
    </SingleElementContainer>;
}