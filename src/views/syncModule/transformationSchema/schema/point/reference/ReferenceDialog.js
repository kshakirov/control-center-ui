import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Stack,
    Typography
} from '@mui/material';

import Autocomplete from '../../../../../common/Autocomplete';
import AttributeChain from '../../../../../common/attributeChain/AttributeChain';

import ReferenceCriterias from './ReferenceCriterias';

import attributeChainUtils from '../../../../../common/utils/attributeChain';

import referenceUtils from '../../../utils/reference';

export default function ReferenceDialog({
    value = {},
    entityTypes = [],
    inputEntityTypeId = -1,
    inputAttributes = [],
    onChange = () => {},
    onClose = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const [reference, setReference] = useState(() => value || {});
    const [validationState, setValidationState] = useState({});
    const [entityTypeIdChanging, setEntityTypeIdChanging] = useState(false);

    const inputEntityTypeName = useMemo(
        () => entityTypes.find(entityType => entityType.id === inputEntityTypeId)?.name, [entityTypes, inputEntityTypeId]);
    const referenceEntityTypeName = useMemo(
        () => entityTypes.find(entityType => entityType.id === reference.entityTypeId)?.name, [entityTypes, reference.entityTypeId]);

    const changeEntityTypeId = useCallback(newEntityTypeId => {
        setEntityTypeIdChanging(true);

        attributesResolver(newEntityTypeId)
            .then(async (attributes) => {
                const referenceReturn = await attributeChainUtils.createChain(attributesResolver, attributes);
                const referenceCriteria = await referenceUtils.createCriteria(attributesResolver, attributes);

                setReference({
                    entityTypeId: newEntityTypeId,
                    entityTypeAttributes: attributes,
                    criterias: [
                        referenceCriteria
                    ],
                    return: referenceReturn
                });
            })
            .catch(error => console.error(error))
            .finally(() => setEntityTypeIdChanging(false));
    }, [attributesResolver]);

    const changeCriterias = useCallback(newCriterias => setReference(reference => ({
        ...reference,
        criterias: newCriterias
    })), []);

    const changeReturn = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributesResolver, chain, index, newAttributeId)
            .then(referenceReturn => setReference(reference => ({
                ...reference,
                return: referenceReturn
            })))
            .catch(error => console.log(error));
    }, [attributesResolver]);

    const apply = useCallback(() => {
        const validationResult = referenceUtils.validate(reference);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        onChange && onChange(reference);
    }, [reference, onChange]);

    return <Dialog open maxWidth="md" fullWidth onClose={onClose}>
        <DialogTitle>Reference</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <Typography textAlign="left" variant="subtitle2">Entity type to search</Typography>
                <Autocomplete
                    id="reference-entity-type-id"
                    disabled={entityTypeIdChanging}
                    error={!!validationState.entityTypeId}
                    helper={validationState.entityTypeId}
                    options={entityTypes || []}
                    value={reference.entityTypeId || null}
                    onChange={changeEntityTypeId} />
                {reference.entityTypeId && <>
                    <ReferenceCriterias
                        disabled={entityTypeIdChanging}
                        criterias={reference.criterias}
                        inputEntityTypeName={referenceEntityTypeName}
                        outputEntityTypeName={inputEntityTypeName}
                        inputAttributes={reference.entityTypeAttributes}
                        outputAttributes={inputAttributes}
                        validationState={validationState.criterias || {}}
                        onChange={changeCriterias}
                        attributesResolver={attributesResolver} />
                    <Typography textAlign="left" variant="subtitle2">Return attribute value</Typography>
                    <AttributeChain
                        disabled={entityTypeIdChanging}
                        value={reference.return}
                        onChange={changeReturn} />
                </>}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="primary"
                disabled={entityTypeIdChanging}
                onClick={apply}>Apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}