import {
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    Button,
    FormHelperText
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../../common/dragDropList/DragDropList';

import UploadFromCSVFile from './UploadFromCSVFile';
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
    validationState = {},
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

    const uploadFromCSVFile = useCallback(newEnumValues => {
        const existEnumValues = new Set(enumValues.map(enumValue => enumValue.value));
        changeEnumValues([
            ...enumValues,
            ...newEnumValues.filter(newEnumValue => !existEnumValues.has(newEnumValue)).map(newEnumValue => ({
                id: enumValueUtils.createIndex(),
                value: newEnumValue
            }))
        ]);
    }, [enumValues, changeEnumValues]);

    return <Stack spacing={1}>
        <Stack spacing={1} direction="row">
            <Button
                size="small"
                variant="outlined"
                disabled={loading || disabled}
                startIcon={<AddIcon fontSize="inherit" />}
                onClick={create}>Enum value</Button>
            <UploadFromCSVFile
                disabled={loading || disabled}
                searchHeaderName={attribute.name}
                onUpload={uploadFromCSVFile} />
        </Stack>
        {validationState.enumValues && <FormHelperText error>{validationState.enumValues}</FormHelperText>}
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of enum values is empty. Use the button above to add new value"
            virtualize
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