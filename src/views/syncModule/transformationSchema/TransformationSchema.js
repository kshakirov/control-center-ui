import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    Tabs,
    Tab, Paper
} from '@mui/material';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../common/Message';

import SingleElementContainer from '../../container/SingleElement';

import Main from './main/Main';
import Schema from './schema/Schema';

import attributeChainUtils from '../../common/utils/attributeChain';

import directionUtils from './utils/direction';
import transformationSchemaUtils from './utils/transformationSchema';

export default function TransformationSchema({
    parent,
    title = 'Transformation schema',
    menu,
    loading = false,
    autofillSlug = false,
    transformationSchema = {},
    entityTypes = [],
    entityTypeAttributes = [],
    targetEntityTypeAttributes = [],
    converters = [],
    onSave,
    onCopy,
    onClose,
    entityTypeAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const [tabIndex, setTabIndex] = useState(0);

    const [unsavedTransformationSchema, setUnsavedTransformationSchema] = useState(() => transformationSchemaUtils.normalizeProperties(
        transformationSchemaUtils.createUnsaved(transformationSchema, autofillSlug), entityTypes, converters));

    const [messageData, setMessageData] = useState(undefined);
    const [localLoading, setLocalLoading] = useState(loading);
    const [processing, setProcessing] = useState(false);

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
        setUnsavedTransformationSchema(unsavedTransformationSchema => transformationSchemaUtils.normalizeProperties(
            transformationSchemaUtils.createUnsaved(transformationSchema, unsavedTransformationSchema.autofillSlug), entityTypes, converters));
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
        const newTransformationSchema = {
            ...unsavedTransformationSchema,
            ...(changedProperties instanceof Function ? changedProperties(unsavedTransformationSchema) : changedProperties)
        };

        const newNormalizedTransformationSchema = transformationSchemaUtils.normalizeProperties(newTransformationSchema, entityTypes, converters, {
            nameChanged: unsavedTransformationSchema.name !== newTransformationSchema.name
        });

        const directionChanged = newNormalizedTransformationSchema.direction !== unsavedTransformationSchema.direction;
        const entityTypeIdChanged = newNormalizedTransformationSchema.entityTypeId !== unsavedTransformationSchema.entityTypeId;
        const targetEntityTypeIdChanged = newNormalizedTransformationSchema.targetEntityTypeId !== unsavedTransformationSchema.targetEntityTypeId;

        if (entityTypeIdChanged || targetEntityTypeIdChanged) {
            setDataForLoading({
                entityTypeId: newNormalizedTransformationSchema.entityTypeId,
                targetEntityTypeId: newNormalizedTransformationSchema.targetEntityTypeId
            });
        }

        if (directionChanged || entityTypeIdChanged || targetEntityTypeIdChanged) {
            setMessageData({
                severity: MESSAGE_SEVERITY.WARNING,
                text: 'You have changed the direction or one of the entity types. All your rules must be revised'
            });
        }

        return newNormalizedTransformationSchema;
    }), [entityTypes, converters]);

    const validate = useCallback(() => {
        const validationResult = transformationSchemaUtils.validate(unsavedTransformationSchema);
        setValidationState(validationResult);

        return Object.keys(validationResult).length === 0;
    }, [unsavedTransformationSchema]);

    const save = useCallback(() => {
        if (!onSave || !validate()) {
            return;
        }

        setProcessing(true);

        const saveResult = onSave(transformationSchemaUtils.create(unsavedTransformationSchema), unsavedTransformationSchema);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [unsavedTransformationSchema, validate, onSave]);

    const copy = useCallback(() => {
        if (!onCopy || !validate()) {
            return;
        }

        setProcessing(true);

        const copyResult = onCopy(transformationSchemaUtils.createCopy(transformationSchemaUtils.create(unsavedTransformationSchema)));
        if (copyResult instanceof Promise) {
            copyResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [unsavedTransformationSchema, validate, onCopy]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    const disabled = processing || localEntityTypeAttributesLoading || localTargetEntityTypeAttributesLoading;

    const inputAvailableAttributes = localEntityTypeAttributes;
    const outputAvailableAttributes = useMemo(
        () => unsavedTransformationSchema.direction === directionUtils.TYPES.INTERNAL.id ? localTargetEntityTypeAttributes : localEntityTypeAttributes,
        [unsavedTransformationSchema.direction, localTargetEntityTypeAttributes, localEntityTypeAttributes]);

    const containerSlots = useMemo(() => ({
        actions: {
            middle: onCopy ? [
                {
                    key: 'copy',
                    color: 'warning',
                    disabled: loading || disabled,
                    text: 'Copy',
                    onAction: copy
                }
            ] : []
        }
    }), [loading, disabled, onCopy, copy]);

    return <>
        <SingleElementContainer
            parent={parent}
            title={title}
            menu={menu}
            paper={false}
            loading={localLoading}
            disabled={disabled}
            onSave={save}
            onClose={onClose}
            slots={containerSlots}
            maxWidth={false}
            centered
        >
            <Stack spacing={2}  >
                <Paper elevation={2}>
                    <Stack direction="row" justifyContent="center">
                        <Tabs
                            value={tabIndex}
                            onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}
                        >
                            <Tab label="Main" />
                            <Tab label="Transformation Rules" />
                        </Tabs>
                    </Stack>
                </Paper>

                {tabIndex === 0 && <Main
                    loading={localLoading}
                    disabled={disabled}
                    transformationSchema={unsavedTransformationSchema}
                    entityTypes={entityTypes}
                    validationState={validationState}
                    onChange={changeUnsavedTransformationSchema}/>}
                {tabIndex === 1 && <Schema
                    loading={localLoading}
                    disabled={disabled}
                    transformationSchema={unsavedTransformationSchema}
                    entityTypes={entityTypes}
                    inputAvailableAttributes={inputAvailableAttributes}
                    outputAvailableAttributes={outputAvailableAttributes}
                    converters={converters}
                    onChange={changeUnsavedTransformationSchema}
                    attributesResolver={entityTypeAttributesResolver}/>}
            </Stack>
        </SingleElementContainer>
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage}/>
    </>;
}