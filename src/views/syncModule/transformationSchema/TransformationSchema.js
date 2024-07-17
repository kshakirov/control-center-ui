import {
    useState,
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

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";
import Schema from "./schema/Schema";

import transformationSchemaUtils from './utils/transformationSchema';

export default function TransformationSchema({
    breadcrumbs = [],
    loading = false,
    transformationSchema = {},
    entityTypes = [],
    converters = [],
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedTransformationSchema, setUnsavedTransformationSchema] = useState(
        () => transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema, entityTypes, converters)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedTransformationSchema(
            transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema, entityTypes, converters)));
    }, [transformationSchema, entityTypes, converters]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedTransformationSchema = useCallback(changedProperties => {
        setUnsavedTransformationSchema(unsavedTransformationSchema => {
            const newTransformationSchema = {
                ...unsavedTransformationSchema,
                ...(changedProperties instanceof Function ? changedProperties(unsavedTransformationSchema) : changedProperties)
            };
            
            return transformationSchemaUtils.normalizeProperties(newTransformationSchema, entityTypes, converters);
        });
    }, [entityTypes, converters, setUnsavedTransformationSchema]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        console.log(transformationSchemaUtils.create(unsavedTransformationSchema));

        const validationResult = transformationSchemaUtils.validate(unsavedTransformationSchema);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(transformationSchemaUtils.create(unsavedTransformationSchema));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedTransformationSchema, onSave]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                        <Tab label="Main" />
                        <Tab label="Schema" />
                    </Tabs>
                    {tabIndex === 0 && <Main
                        loading={localLoading}
                        disabled={saving}
                        transformationSchema={unsavedTransformationSchema}
                        entityTypes={entityTypes}
                        validationState={validationState}
                        onChange={changeUnsavedTransformationSchema} />}
                    {tabIndex === 1 && <Schema
                        loading={localLoading}
                        disabled={saving}
                        transformationSchema={unsavedTransformationSchema}
                        converters={converters}
                        onChange={changeUnsavedTransformationSchema} />}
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