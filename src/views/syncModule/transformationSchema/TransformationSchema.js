import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Alert,
    Container,
    Stack,
    Snackbar,
    Button,
    Tabs,
    Tab
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";
import Schema from "./schema/Schema";

import directionUtils from './utils/direction';
import transformationSchemaUtils from './utils/transformationSchema';

export default function TransformationSchema({
    breadcrumbs = [],
    loading = false,
    transformationSchema = {},
    entityTypes = [],
    entityTypeAttributes = [],
    targetEntityTypeAttributes = [],
    converters = [],
    onSave,
    onClose,
    entityTypeAttributesResolver = () => Promise.resolve([])
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedTransformationSchema, setUnsavedTransformationSchema] = useState(
        () => transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema), entityTypes, converters));
    const [localEntityTypeAttributes, setLocalEntityTypeAttributes] = useState(entityTypeAttributes);
    const [localTargetEntityTypeAttributes, setLocalTargetEntityTypeAttributes] = useState(targetEntityTypeAttributes);
    const [validationState, setValidationState] = useState({});
    const [processing, setProcessing] = useState(false);
    const [reviseSchema, setReviseSchema] = useState(false);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    useEffect(() => {
        setUnsavedTransformationSchema(
            transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema), entityTypes, converters));
    }, [transformationSchema, entityTypes, converters]);

    useEffect(() => {
        setLocalEntityTypeAttributes(entityTypeAttributes);
    }, [entityTypeAttributes]);

    useEffect(() => {
        setLocalTargetEntityTypeAttributes(targetEntityTypeAttributes);
    }, [targetEntityTypeAttributes]);

    const inputAvailableAttributes = localEntityTypeAttributes;
    const outputAvailableAttributes = useMemo(
        () => unsavedTransformationSchema.direction === directionUtils.TYPES.INTERNAL.id ? localTargetEntityTypeAttributes : localEntityTypeAttributes,
        [unsavedTransformationSchema.direction, localTargetEntityTypeAttributes, localEntityTypeAttributes]);

    const changeUnsavedTransformationSchema = useCallback(changedProperties => {
        const newTransformationSchema = transformationSchemaUtils.normalizeProperties({
            ...unsavedTransformationSchema,
            ...(changedProperties instanceof Function ? changedProperties(unsavedTransformationSchema) : changedProperties)
        }, entityTypes, converters);

        const directionChanged = newTransformationSchema.direction !== unsavedTransformationSchema.direction;
        const entityTypeIdChanged = newTransformationSchema.entityTypeId !== unsavedTransformationSchema.entityTypeId;
        const targetEntityTypeIdChanged = newTransformationSchema.targetEntityTypeId !== unsavedTransformationSchema.targetEntityTypeId;

        const promises = [];

        if (entityTypeIdChanged) {
            promises.push(entityTypeAttributesResolver(newTransformationSchema.entityTypeId)
                .then(setLocalEntityTypeAttributes)
                .catch(error => console.log(error)));
        }

        if (targetEntityTypeIdChanged) {
            promises.push(entityTypeAttributesResolver(newTransformationSchema.targetEntityTypeId)
                .then(setLocalTargetEntityTypeAttributes)
                .catch(error => console.log(error)));
        }

        if (promises.length > 0) {
            setProcessing(true);

            Promise.allSettled(promises)
                .then(() => setUnsavedTransformationSchema(newTransformationSchema))
                .finally(() => {
                    setProcessing(false);
                    setReviseSchema(directionChanged || entityTypeIdChanged || targetEntityTypeIdChanged);
                });
        } else {
            setUnsavedTransformationSchema(newTransformationSchema);
        }
    }, [unsavedTransformationSchema, entityTypes, converters, entityTypeAttributesResolver]);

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

        setProcessing(true);

        const saveResult = onSave(transformationSchemaUtils.create(unsavedTransformationSchema));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [unsavedTransformationSchema, onSave]);

    const closeRevise = useCallback(() => setReviseSchema(false), []);

    return <>
        <Container>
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
                            disabled={processing}
                            transformationSchema={unsavedTransformationSchema}
                            entityTypes={entityTypes}
                            validationState={validationState}
                            onChange={changeUnsavedTransformationSchema} />}
                        {tabIndex === 1 && <Schema
                            loading={localLoading}
                            disabled={processing}
                            transformationSchema={unsavedTransformationSchema}
                            entityTypes={entityTypes}
                            inputAvailableAttributes={inputAvailableAttributes}
                            outputAvailableAttributes={outputAvailableAttributes}
                            converters={converters}
                            onChange={changeUnsavedTransformationSchema}
                            attributesResolver={entityTypeAttributesResolver} />}
                        <Stack spacing={2}>
                            {onSave || onClose ? <Stack direction="row" spacing={2}>
                                {onSave && <Button variant="contained" disabled={localLoading || processing} onClick={save}>Save</Button>}
                                {onClose && <Button variant="outlined" disabled={processing} onClick={() => onClose()}>Close</Button>}
                            </Stack> : <></>}
                        </Stack>
                    </Stack>
                </GridItem>
            </Stack>
        </Container>
        <Snackbar open={reviseSchema} autoHideDuration={6000} onClose={closeRevise}>
            <Alert severity="warning" variant="filled" onClose={closeRevise}>
                You have changed the direction or one of the entity types. All your rules must be revised
            </Alert>
        </Snackbar>
    </>;
}