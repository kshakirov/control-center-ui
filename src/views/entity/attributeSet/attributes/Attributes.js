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

import attributeChainUtils from '../../../common/utils/attributeChain';

const attributeChainsForLoading = attributeChainUtils.createChainsForLoading(2);

export default function Attributes({
    loading = false,
    disabled = false,
    attributeSet = {},
    availableAttributes = [],
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onChange = () => {}
}) {
    const localAvailableAttributes = useMemo(() => attributeChainUtils.createAvailableAttributes(availableAttributes), [availableAttributes]);
    const attributeChains = useMemo(() => attributeSet.attributeChains || [], [attributeSet.attributeChains]);

    const [selectAttributes, setSelectAttributes] = useState(false);

    const changeAttributeChains = useCallback((attributeChains = []) => onChange({
        attributeChains: attributeChains
    }), [onChange]);

    const add = useCallback(newAttributeIds => attributeChainUtils.createChains(attributeChainAttributesResolver, availableAttributes, newAttributeIds)
        .then(newAttributeChains => changeAttributeChains([
            ...attributeChains,
            ...newAttributeChains
        ]))
        .catch(error => console.log(error)), [attributeChainAttributesResolver, attributeChains, availableAttributes, changeAttributeChains]);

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
                attributeChainAttributesResolver={attributeChainAttributesResolver}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
        {selectAttributes && <AttributesSelectionDialog
            attributes={localAvailableAttributes}
            onSelect={add}
            onClose={() => setSelectAttributes(false)} />}
    </Stack>;
}