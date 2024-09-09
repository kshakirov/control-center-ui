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

    const [unsavedTransformationSchema, setUnsavedTransformationSchema] = useState(
        () => transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema), entityTypes, converters));

    const [localLoading, setLocalLoading] = useState(loading);
    const [saving, setSaving] = useState(false);
    const [reviseSchema, setReviseSchema] = useState(false);

    const [dataForLoading, setDataForLoading] = useState({
        entityTypeId: undefined,
        targetEntityTypeId: undefined
    });

    const [localEntityTypeAttributesLoading, setLocalEntityTypeAttributesLoading] = useState(false);
    const [localEntityTypeAttributes, setLocalEntityTypeAttributes] = useState(entityTypeAttributes);

    const [localTargetEntityTypeAttributesLoading, setLocalTargetEntityTypeAttributesLoading] = useState(false);
    const [localTargetEntityTypeAttributes, setLocalTargetEntityTypeAttributes] = useState(targetEntityTypeAttributes);

    const [validationState, setValidationState] = useState({});

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    useEffect(() => {
        setUnsavedTransformationSchema(
            transformationSchemaUtils.normalizeProperties(transformationSchemaUtils.createUnsaved(transformationSchema), entityTypes, converters));
    }, [transformationSchema, entityTypes, converters]);

    // Entity type attributes
    useEffect(() => {
        setLocalEntityTypeAttributes(entityTypeAttributes);
    }, [entityTypeAttributes]);

    useEffect(() => {
        if (dataForLoading.entityTypeId) {
            setLocalEntityTypeAttributesLoading(true);

            entityTypeAttributesResolver(dataForLoading.entityTypeId)
                .then(setLocalEntityTypeAttributes)
                .catch(error => console.log(error))
                .finally(() => setLocalEntityTypeAttributesLoading(false));
        }
    }, [dataForLoading.entityTypeId, entityTypeAttributesResolver]);

    // Target entity type attributes
    useEffect(() => {
        setLocalTargetEntityTypeAttributes(targetEntityTypeAttributes);
    }, [targetEntityTypeAttributes]);

    useEffect(() => {
        if (dataForLoading.targetEntityTypeId) {
            setLocalTargetEntityTypeAttributesLoading(true);

            entityTypeAttributesResolver(dataForLoading.targetEntityTypeId)
                .then(setLocalTargetEntityTypeAttributes)
                .catch(error => console.log(error))
                .finally(() => setLocalTargetEntityTypeAttributesLoading(false));
        }
    }, [dataForLoading.targetEntityTypeId, entityTypeAttributesResolver]);

    const changeUnsavedTransformationSchema = useCallback(changedProperties => setUnsavedTransformationSchema(unsavedTransformationSchema => {
        const newTransformationSchema = transformationSchemaUtils.normalizeProperties({
            ...unsavedTransformationSchema,
            ...(changedProperties instanceof Function ? changedProperties(unsavedTransformationSchema) : changedProperties)
        }, entityTypes, converters);

        const directionChanged = newTransformationSchema.direction !== unsavedTransformationSchema.direction;
        const entityTypeIdChanged = newTransformationSchema.entityTypeId !== unsavedTransformationSchema.entityTypeId;
        const targetEntityTypeIdChanged = newTransformationSchema.targetEntityTypeId !== unsavedTransformationSchema.targetEntityTypeId;

        if (entityTypeIdChanged || targetEntityTypeIdChanged) {
            setDataForLoading({
                entityTypeId: newTransformationSchema.entityTypeId,
                targetEntityTypeId: newTransformationSchema.targetEntityTypeId
            });
        }

        setReviseSchema(directionChanged || entityTypeIdChanged || targetEntityTypeIdChanged);

        return newTransformationSchema;
    }), [entityTypes, converters]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = transformationSchemaUtils.validate(unsavedTransformationSchema);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(transformationSchemaUtils.create(unsavedTransformationSchema), unsavedTransformationSchema);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedTransformationSchema, onSave]);

    const closeRevise = useCallback(() => setReviseSchema(false), []);

    const processing = saving || localEntityTypeAttributesLoading || localTargetEntityTypeAttributesLoading;

    const inputAvailableAttributes = localEntityTypeAttributes;
    const outputAvailableAttributes = useMemo(
        () => unsavedTransformationSchema.direction === directionUtils.TYPES.INTERNAL.id ? localTargetEntityTypeAttributes : localEntityTypeAttributes,
        [unsavedTransformationSchema.direction, localTargetEntityTypeAttributes, localEntityTypeAttributes]);

    useEffect(() => {
        console.log('changeUnsavedTransformationSchema');
    }, [changeUnsavedTransformationSchema]);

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