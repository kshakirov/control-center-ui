import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../dragDropList/DragDropList';

import PropertyRow, {
    DEFAULT_NAME_WIDTH
} from './PropertyRow';

import propertyUtils from '../utils/property';

const propertiesForLoading = Array.from({
    length: 2
}, () => ({
    id: propertyUtils.createIndex(),
    typeId: propertyUtils.TYPES.STRING.id
}));

export default function Properties({
    droppableId = 'properties',
    emptyMessage = 'The list of properties is empty. Use the button above to add new property',
    createText = 'Property',
    nameWidth = DEFAULT_NAME_WIDTH,
    loading = false,
    disabled = false,
    properties = [],
    onChange = () => {}
}) {
    const changeProperties = useCallback((
        properties = []
    ) => onChange(properties), [onChange]);

    const create = useCallback(() => changeProperties([
        ...properties,
        {
            id: propertyUtils.createIndex(),
            typeId: propertyUtils.TYPES.NONE.id
        }
    ]), [properties, changeProperties]);

    const update = useCallback(propertyToUpdate => changeProperties(
        properties.map(property => property.id === propertyToUpdate.id ? propertyToUpdate : property)), [properties, changeProperties]);

    const remove = useCallback(id => changeProperties(
        properties.filter(property => property.id !== id)), [properties, changeProperties]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newProperties = [
            ...properties
        ];

        const [
            propertiesToMove
        ] = newProperties.splice(sourceIndex, 1);

        newProperties.splice(destinationIndex, 0, propertiesToMove);

        changeProperties(newProperties);
    }, [properties, changeProperties]);

    return <Stack spacing={1}>
        <Box alignSelf="flex-start">
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={create}>{createText}</Button>
        </Box>
        <DragDropList
            droppableId={droppableId}
            emptyMessage={emptyMessage}
            loading={loading}
            disabled={disabled}
            items={properties}
            itemsForLoading={propertiesForLoading}
            itemRenderer={propertyRow => <PropertyRow
                nameWidth={nameWidth}
                loading={loading}
                disabled={disabled}
                propertyRow={propertyRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
    </Stack>;
}