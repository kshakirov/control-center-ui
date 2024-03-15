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

import DragDropList from '../../../../common/DragDropList';

import EnumRow from './EnumRow';

import enumValueUtils from '../../utils/enumValue';

const enumValuesForLoading = Array.from({
    length: 2
}, () => ({
    id: enumValueUtils.createIndex(),
    value: ''
}));

export default function Enums({
    loading = false,
    disabled = false,
    attribute = {},
    onChange = () => {}
}) {
    const enumValues = useMemo(() => attribute.enumValues || [], [attribute.enumValues]);

    const changeEnumValues = useCallback((
        enumValues = []
    ) => {
        onChange({
            enumValues: enumValues
        });
    }, [onChange]);

    const create = useCallback(() => changeEnumValues([
        ...enumValues,
        {
            id: enumValueUtils.createIndex(),
            value: ''
        }
    ]), [enumValues, changeEnumValues]);

    const update = useCallback(newEnumValue => changeEnumValues(
        enumValues.map(enumValue => enumValue.id === newEnumValue.id ? newEnumValue : enumValue)), [enumValues, changeEnumValues]);

    const remove = useCallback(id => changeEnumValues(
        enumValues.filter(enumValue => enumValue.id !== id)), [enumValues, changeEnumValues]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newEnumValues = [
            ...enumValues
        ];

        const [enumValuesToMove] = newEnumValues.splice(sourceIndex, 1);
        newEnumValues.splice(destinationIndex, 0, enumValuesToMove);

        changeEnumValues(newEnumValues);
    }, [enumValues, changeEnumValues]);

    return <Stack spacing={2}>
        <Box alignSelf="flex-start">
            <Button
                startIcon={<AddIcon />}
                disabled={loading || disabled}
                onClick={create}>Enum value</Button>
        </Box>
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of enum values is empty. Use the button above to add new value"
            loading={loading}
            disabled={disabled}
            items={enumValues}
            itemsForLoading={enumValuesForLoading}
            itemRenderer={enumRow => <EnumRow
                loading={loading}
                disabled={disabled}
                enumRow={enumRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
    </Stack>;
}