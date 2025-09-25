import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import DragDropList from '../../../../common/dragDropList/DragDropList';

import Input from './Input';

import attributeChainUtils from '../../../../common/utils/attributeChain';

import directionUtils from '../../utils/direction';
import inputUtils from '../../utils/input';

const inputsForLoading = Array.from({
    length: 2
}, () => inputUtils.create());

export default function Inputs({
    id = 'unknown',
    loading = false,
    disabled = false,
    direction = directionUtils.TYPES.IMPORT.id,
    inputs = [],
    entityTypes = [],
    entityTypeId = -1,
    availableAttributes = [],
    searchState = {},
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const changeInputs = useCallback(
        changeInputsFunction => onChange && onChange(changeInputsFunction(inputs || [])), [inputs, onChange]);

    const create = useCallback(() => changeInputs(inputs => [
        ...inputs,
        inputUtils.create()
    ]), [changeInputs]);

    const update = useCallback(({
        id,
        ...changedProperties
    }) => changeInputs(inputs => inputs.map(input => input.id === id ? {
        ...input,
        ...changedProperties
    } : input)), [changeInputs]);

    const remove = useCallback(
        id => changeInputs(inputs => inputs.filter(input => input.id !== id)), [changeInputs]);

    const reorder = useCallback((sourceIndex, destinationIndex) => changeInputs(inputs => {
        const newInputs = [
            ...inputs
        ];

        const [inputsToMove] = newInputs.splice(sourceIndex, 1);
        newInputs.splice(destinationIndex, 0, inputsToMove);

        return newInputs;
    }), [changeInputs]);

    const itemRenderer = useCallback(
        input => <Input
            loading={loading}
            disabled={disabled}
            direction={direction}
            input={input}
            entityTypes={entityTypes}
            entityTypeId={entityTypeId}
            availableAttributes={availableAttributes}
            searchState={searchState[input.id]}
            onUpdate={update}
            onRemove={remove}
            attributesResolver={attributesResolver} />,
        [
            loading,
            disabled,
            direction,
            entityTypes,
            entityTypeId,
            availableAttributes,
            searchState,
            update,
            remove,
            attributesResolver
        ]);

    return <Stack spacing={inputs?.length ? 0 : 1}>
        <DragDropList
            droppableId={`inputs-${id}`}
            emptyMessage="The list of inputs is empty. Use the button below to add new input"
            separator={false}
            loading={loading}
            disabled={disabled}
            items={inputs || []}
            itemsForLoading={inputsForLoading}
            itemRenderer={itemRenderer}
            onChange={reorder} />
        <Box key="add" alignSelf="flex-start">
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={create}>Input</Button>
        </Box>
    </Stack>;
};