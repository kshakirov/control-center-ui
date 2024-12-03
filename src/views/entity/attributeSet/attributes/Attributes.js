import {
    useState,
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

import AttributeRow from './AttributeRow';
import AttributesSelectionDialog from './AttributesSelectionDialog';

import attributeUtils from '../utils/attribute';

const attributeChainsForLoading = attributeUtils.createChainsForLoading(2);

export default function Attributes({
    loading = false,
    disabled = false,
    attributeSet = {},
    availableAttributes = [],
    onChange = () => {}
}) {
    const localAvailableAttributes = useMemo(() => attributeUtils.createAvailableAttributes(availableAttributes), [availableAttributes]);
    const attributeChains = useMemo(() => attributeSet.attributeChains || [], [attributeSet.attributeChains]);

    const [selectAttributes, setSelectAttributes] = useState(false);

    const changeAttributeChains = useCallback((attributeChains = []) => onChange({
        attributeChains: attributeChains
    }), [onChange]);

    const add = useCallback(newAttributeIds => attributeUtils.createChains(availableAttributes, newAttributeIds)
        .then(newAttributeChains => changeAttributeChains([
            ...attributeChains,
            ...newAttributeChains
        ]))
        .catch(error => console.log(error)), [attributeChains, availableAttributes, changeAttributeChains]);

    const update = useCallback(newAttributeChain => changeAttributeChains(
        attributeChains.map(attributeChain => attributeChain.id === newAttributeChain.id ? newAttributeChain : attributeChain)), [attributeChains, changeAttributeChains]);

    const remove = useCallback(attributeChainId => changeAttributeChains(
        attributeChains.filter(attributeChain => attributeChain.id !== attributeChainId)), [attributeChains, changeAttributeChains]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newAttributeChains = [
            ...attributeChains
        ];

        const [attributeChainsToMove] = newAttributeChains.splice(sourceIndex, 1);
        newAttributeChains.splice(destinationIndex, 0, attributeChainsToMove);

        changeAttributeChains(newAttributeChains);
    }, [attributeChains, changeAttributeChains]);

    return <Stack spacing={1}>
        <Box alignSelf="flex-start">
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={() => setSelectAttributes(true)}>Attribute</Button>
        </Box>
        <DragDropList
            droppableId="attributes"
            emptyMessage="The list of attributes is empty. Use the button above to add new attribute"
            separator={!loading}
            loading={loading}
            disabled={disabled}
            items={attributeChains}
            itemsForLoading={attributeChainsForLoading}
            itemRenderer={attributeChain => <AttributeRow
                loading={loading}
                disabled={disabled}
                attributeChain={attributeChain}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
        {selectAttributes && <AttributesSelectionDialog
            attributes={localAvailableAttributes}
            onSelect={add}
            onClose={() => setSelectAttributes(false)} />}
    </Stack>;
}