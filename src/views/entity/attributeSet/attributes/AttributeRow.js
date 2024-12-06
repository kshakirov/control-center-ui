import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import AttributeChain from '../../../common/attributeChain/AttributeChain';

import attributeChainUtils from '../../../common/utils/attributeChain';

export default function AttributeRow({
    loading = false,
    disabled = false,
    attributeChain = {},
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onUpdate = () => {},
    onRemove = () => {}
}) {
    const update = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributeChainAttributesResolver, chain, index, newAttributeId)
            .then(updatedAttributeChain => onUpdate(updatedAttributeChain))
            .catch(error => console.log(error));
    }, [attributeChainAttributesResolver, onUpdate]);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        <AttributeChain
            loading={loading}
            disabled={disabled}
            inline
            value={attributeChain}
            onChange={update} />
        <IconButton
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(attributeChain.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}