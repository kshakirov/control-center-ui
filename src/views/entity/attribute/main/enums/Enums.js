import {
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import FileUploadButton from '../../../../common/FileUploadButton';
import DragDropList from '../../../../common/dragDropList/DragDropList';

import EnumRow from './EnumRow';

import fileUtils from '../../../../common/utils/file';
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

    const uploadFromCSVFile = useCallback(file => fileUtils
        .readFile(file)
        .then(csvAsText => fileUtils.parseCSV(csvAsText, false))
        .then(csvResult => {
            const existEnumValues = new Set(enumValues.map(enumValue => enumValue.value));
            changeEnumValues([
                ...enumValues,
                ...(Object.values(csvResult)[0] || []).filter(csvValue => !existEnumValues.has(csvValue)).map(csvValue => ({
                    id: enumValueUtils.createIndex(),
                    value: csvValue
                }))
            ]);
        })
        .catch(error => console.error(error)), [enumValues, changeEnumValues]);

    return <Stack spacing={2}>
        <Stack spacing={1} direction="row">
            <Button
                disabled={loading || disabled}
                startIcon={<AddIcon />}
                onClick={create}>Enum value</Button>
            <FileUploadButton
                disabled={loading || disabled}
                label="Upload enum values (CSV)"
                variant="outlined"
                accept=".csv"
                onSelect={uploadFromCSVFile} />
        </Stack>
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