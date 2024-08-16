import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Container,
    Stack,
    Button,
    Tabs,
    Tab
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs";
import GridItem from '../../common/GridItem';

import Main from "./main/Main";
import Properties from "./properties/Properties";
import EntityTypes from "./entityTypes/EntityTypes";
import UrlTemplates from "./urlTemplates/UrlTemplates";
import RequestTemplates from "./requestTemplates/RequestTemplates";

import systemTypeUtils from './utils/systemType';
import externalSystemUtils from './utils/externalSystem';

export default function ExternalSystem({
    breadcrumbs = [],
    loading = false,
    externalSystem = {},
    entityTypes = [],
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedExternalSystem, setUnsavedExternalSystem] = useState(
        () => externalSystemUtils.normalizeProperties(externalSystemUtils.createUnsaved(externalSystem)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    const hasRestTemplates = useMemo(() => systemTypeUtils.hasRestTemplates(unsavedExternalSystem.type), [unsavedExternalSystem.type]);

    useEffect(() => {
        setUnsavedExternalSystem(
            externalSystemUtils.normalizeProperties(externalSystemUtils.createUnsaved(externalSystem)));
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
            
            return externalSystemUtils.normalizeProperties(newExternalSystem);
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

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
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