import {
    useState,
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

import SingleSelect from '../../../../../common/SingleSelect';
import AttributeChain from '../../../../../common/attributeChain/AttributeChain';

import ReferenceCriterias from './ReferenceCriterias';

import attributeUtils from '../../../utils/attribute';
import referenceUtils from '../../../utils/reference';

export default function ReferenceDialog({
    value = {},
    entityTypes = [],
    criteriaInputAttributes = [],
    onChange = () => {},
    onClose = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const [reference, setReference] = useState(() => value || {});
    const [validationState, setValidationState] = useState({});
    const [entityTypeIdChanging, setEntityTypeIdChanging] = useState(false);

    const changeEntityTypeId = useCallback(newEntityTypeId => {
        setEntityTypeIdChanging(true);

        attributesResolver(newEntityTypeId)
            .then(async (attributes) => {
                const referenceReturn = await attributeUtils.createChain(attributesResolver, attributes);
                const referenceCriteria = await referenceUtils.createCriteria(attributesResolver, criteriaInputAttributes);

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
    }, [criteriaInputAttributes, attributesResolver]);

    const changeCriterias = useCallback(newCriterias => setReference(reference => ({
        ...reference,
        criterias: newCriterias
    })), []);

    const changeReturn = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeUtils.updateChain(attributesResolver, chain, index, newAttributeId)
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
                <SingleSelect
                    id="reference-entity-type-id"
                    disabled={entityTypeIdChanging}
                    error={!!validationState.entityTypeId}
                    helper={validationState.entityTypeId}
                    menuItems={entityTypes || []}
                    value={reference.entityTypeId || ''}
                    onChange={changeEntityTypeId} />
                {reference.entityTypeAttributes?.length && <>
                    <ReferenceCriterias
                        disabled={entityTypeIdChanging}
                        criterias={reference.criterias}
                        inputAttributes={criteriaInputAttributes}
                        outputAttributes={reference.entityTypeAttributes}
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
                variant="contained"
                color="primary"
                disabled={entityTypeIdChanging}
                onClick={apply}>Apply</Button>
            <Button
                variant="outlined"
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
}