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

import DragDropList from '../dragDropList/DragDropList';

import AttributeChainsRow, {
    UNLIMITED_MAX_DEPTH
} from './AttributeChainsRow';

import AttributeChainsSelectionDialog from './AttributeChainsSelectionDialog';

import attributeChainUtils from '../utils/attributeChain';

const attributeChainsForLoading = attributeChainUtils.createChainsForLoading(2);

export {
    UNLIMITED_MAX_DEPTH
};

export default function AttributeChains({
    loading = false,
    disabled = false,
    maxDepth = UNLIMITED_MAX_DEPTH,
    attributeChains = [],
    availableAttributes = [],
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onChange = () => {}
}) {
    const localAvailableAttributes = useMemo(() => attributeChainUtils.createAvailableAttributes(availableAttributes), [availableAttributes]);

    const [selectAttributes, setSelectAttributes] = useState(false);

    const changeAttributeChains = useCallback((attributeChains = []) => onChange && onChange(attributeChains), [onChange]);

    const add = useCallback(newAttributeIds => attributeChainUtils.createChains(attributesResolver, availableAttributes, newAttributeIds)
        .then(newAttributeChains => changeAttributeChains([
            ...attributeChains,
            ...newAttributeChains
        ]))
        .catch(error => console.log(error)), [attributesResolver, attributeChains, availableAttributes, changeAttributeChains]);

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
            droppableId="attribute-chains"
            emptyMessage="The list of attributes is empty. Use the button above to add new attribute"
            separator={!loading}
            loading={loading}
            disabled={disabled}
            items={attributeChains}
            itemsForLoading={attributeChainsForLoading}
            itemRenderer={attributeChain => <AttributeChainsRow
                loading={loading}
                disabled={disabled}
                maxDepth={maxDepth}
                attributeChain={attributeChain}
                attributesResolver={attributesResolver}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
        {selectAttributes && <AttributeChainsSelectionDialog
            attributes={localAvailableAttributes}
            onSelect={add}
            onClose={() => setSelectAttributes(false)} />}
    </Stack>;
}