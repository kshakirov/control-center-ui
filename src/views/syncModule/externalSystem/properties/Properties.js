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

import DragDropList from '../../../common/dragDropList/DragDropList';

import PropertyRow from './PropertyRow';

import propertyUtils from '../utils/property';

const propertiesForLoading = Array.from({
    length: 2
}, () => ({
    id: propertyUtils.createIndex(),
    typeId: propertyUtils.TYPES.AUTO.id
}));

export default function Properties({
    loading = false,
    disabled = false,
    externalSystem = {},
    validationState = {},
    onChange = () => {}
}) {
    const properties = useMemo(() => externalSystem.properties || [], [externalSystem.properties]);

    const changeProperties = useCallback((
        properties = []
    ) => {
        onChange({
            properties: properties
        });
    }, [onChange]);

    const create = useCallback(() => changeProperties([
        ...properties,
        {
            id: propertyUtils.createIndex(),
            typeId: propertyUtils.TYPES.AUTO.id
        }
    ]), [properties, changeProperties]);

    const update = useCallback(newProperty => changeProperties(
        properties.map(property => property.id === newProperty.id ? newProperty : property)), [properties, changeProperties]);

    const remove = useCallback(id => changeProperties(
        properties.filter(property => property.id !== id)), [properties, changeProperties]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newProperties = [
            ...properties
        ];

        const [propertiesToMove] = newProperties.splice(sourceIndex, 1);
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
                onClick={create}>Property</Button>
        </Box>
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of properties is empty. Use the button above to add new property"
            loading={loading}
            disabled={disabled}
            items={properties}
            itemsForLoading={propertiesForLoading}
            itemRenderer={propertyRow => <PropertyRow
                loading={loading}
                disabled={disabled}
                propertyRow={propertyRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
    </Stack>;
}