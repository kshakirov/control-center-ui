import React, {
    useCallback,
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../common/dragDropList/DragDropList';

import propertyUtils from '../utils/property';
import CustomAttributeRow from "./CustomAttributeRow";

export default function CustomAttributes({
    customAttributes = [],
    onChange = () => {}
}) {

    const changeCustomAttributes = useCallback((
        customAttributes = []
    ) => {
        onChange(customAttributes);
    }, [onChange]);

    const create = useCallback(() => changeCustomAttributes([
        ...customAttributes,
        {
            id: propertyUtils.createIndex(),
            typeId: propertyUtils.TYPES.AUTO.id
        }
    ]), [customAttributes, changeCustomAttributes]);

    const update = useCallback(newProperty => changeCustomAttributes(
        customAttributes.map(property => property.id === newProperty.id ? newProperty : property)
    ), [customAttributes, changeCustomAttributes]);

    const remove = useCallback(id => changeCustomAttributes(
        customAttributes.filter(property => property.id !== id)), [customAttributes, changeCustomAttributes]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newProperties = [
            ...customAttributes
        ];

        const [customAttributesToMove] = newProperties.splice(sourceIndex, 1);
        newProperties.splice(destinationIndex, 0, customAttributesToMove);

        changeCustomAttributes(newProperties);
    }, [customAttributes, changeCustomAttributes]);

    return <Stack spacing={1}>
        <Box alignSelf="flex-start">
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="small" />}
                onClick={create}>Custom Attribute</Button>
        </Box>
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of customAttributes is empty. Use the button above to add new attribute"
            items={customAttributes}
            itemRenderer={propertyRow => <CustomAttributeRow
                propertyRow={propertyRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
    </Stack>;
}