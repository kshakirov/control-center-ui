import {
    useMemo,
    useCallback
} from 'react';

import {
    IconButton,
    Stack,
    Typography
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import DragDropList from '../../../../../common/dragDropList/DragDropList';

import ReferenceCriteriaHeader from './ReferenceCriteriaHeader';
import ReferenceCriteria from './ReferenceCriteria';

import attributeChainUtils from '../../../../../common/utils/attributeChain';

import referenceUtils from '../../../utils/reference';

export default function ReferenceCriterias({
    disabled = false,
    criterias = [],
    inputEntityTypeName = undefined,
    outputEntityTypeName = undefined,
    inputAttributes = [],
    outputAttributes = [],
    validationState = {},
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const showCriteriasOutputHeader = useMemo(
        () => outputEntityTypeName && criterias?.some(criteria => criteria.operator === referenceUtils.CRITERIA_OPERATORS.ATTRIBUTE.id),
        [outputEntityTypeName, criterias]);

    const showCriteriasHeader = useMemo(
        () => criterias?.length > 0 && (inputEntityTypeName || showCriteriasOutputHeader),
        [criterias, showCriteriasOutputHeader, inputEntityTypeName]);
    
    const changeCriterias = useCallback(
        changeCriteriasFunction => onChange && onChange(changeCriteriasFunction(criterias || [])), [criterias, onChange]);

    const create = useCallback(() => referenceUtils.createCriteria(attributesResolver, inputAttributes)
        .then(newCriteria => changeCriterias(criterias => [
            ...criterias,
            newCriteria
        ]))
        .catch(error => console.error(error)), [changeCriterias, attributesResolver, inputAttributes]);

    const update = useCallback(
        changedCriteria => changeCriterias(criterias => criterias.map(criteria => criteria.id === changedCriteria.id ? changedCriteria : criteria)), [changeCriterias]);

    const remove = useCallback(
        id => changeCriterias(criterias => criterias.filter(criteria => criteria.id !== id)), [changeCriterias]);

    const reorder = useCallback((sourceIndex, destinationIndex) => changeCriterias(criterias => {
        const newCriterias = [
            ...criterias
        ];

        const [criteriasToMove] = newCriterias.splice(sourceIndex, 1);
        newCriterias.splice(destinationIndex, 0, criteriasToMove);

        return newCriterias;
    }), [changeCriterias]);

    return <>
        <Stack direction="row" spacing={1} alignItems="center">
            <Typography textAlign="left" variant="subtitle2">Find an entity by attributes & values</Typography>
            <IconButton
                size="small"
                color="primary"
                disabled={disabled}
                onClick={create}
            >
                <AddIcon fontSize="inherit" />
            </IconButton>
        </Stack>
        {showCriteriasHeader && <ReferenceCriteriaHeader
            inputName={inputEntityTypeName}
            outputName={showCriteriasOutputHeader ? outputEntityTypeName : undefined} />}
        <DragDropList
            droppableId='reference-criterias'
            emptyMessage="The list of criterias is empty. Use the button above to add new"
            disabled={disabled}
            items={criterias || []}
            itemRenderer={criteria => <ReferenceCriteria
                disabled={disabled}
                criteria={criteria}
                availableAttributes={outputAttributes}
                validationState={validationState[criteria.id] || {}}
                onUpdate={update}
                onRemove={remove}
                attributesResolver={attributesResolver} />}
            onChange={reorder} />
    </>;
}