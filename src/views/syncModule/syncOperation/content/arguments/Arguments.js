import {
    useCallback,
    useMemo
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../../common/dragDropList/DragDropList';

import ArgumentRow from './ArgumentRow';

import argumentUtils from '../../utils/argument';

const argumentsForLoading = Array.from({
    length: 2
}, () => ({
    id: argumentUtils.createIndex(),
    typeId: argumentUtils.TYPES.STRING.id
}));

export default function Arguments({
    loading = false,
    disabled = false,
    syncOperation = {},
    validationState = {},
    onChange = () => {}
}) {
    const customArguments = useMemo(() => syncOperation.customArgs || [], [syncOperation.customArgs]);

    const changeArguments = useCallback((
        customArguments = []
    ) => {
        onChange({
            customArgs: customArguments
        });
    }, [onChange]);

    const create = useCallback(() => changeArguments([
        ...customArguments,
        {
            id: argumentUtils.createIndex(),
            typeId: argumentUtils.TYPES.NONE.id
        }
    ]), [customArguments, changeArguments]);

    const update = useCallback(newArgument => changeArguments(
        customArguments.map(argument => argument.id === newArgument.id ? newArgument : argument)), [customArguments, changeArguments]);

    const remove = useCallback(id => changeArguments(
        customArguments.filter(argument => argument.id !== id)), [customArguments, changeArguments]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newArguments = [
            ...customArguments
        ];

        const [argumentsToMove] = newArguments.splice(sourceIndex, 1);
        newArguments.splice(destinationIndex, 0, argumentsToMove);

        changeArguments(newArguments);
    }, [customArguments, changeArguments]);

    return <Stack spacing={1}>
        <Box alignSelf="flex-start">
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={create}>Argument</Button>
        </Box>
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of arguments is empty. Use the button above to add new argument"
            loading={loading}
            disabled={disabled}
            items={customArguments}
            itemsForLoading={argumentsForLoading}
            itemRenderer={argumentRow => <ArgumentRow
                loading={loading}
                disabled={disabled}
                argumentRow={argumentRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
    </Stack>;
}