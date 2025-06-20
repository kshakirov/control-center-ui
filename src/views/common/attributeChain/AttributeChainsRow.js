import {
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import AttributeChain, {
    UNLIMITED_MAX_DEPTH
} from './AttributeChain';

import attributeChainUtils from '../utils/attributeChain';

export {
    UNLIMITED_MAX_DEPTH
};

export default function AttributeChainsRow({
    loading = false,
    disabled = false,
    maxDepth = UNLIMITED_MAX_DEPTH,
    attributeChain = {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onUpdate = () => {},
    onRemove = () => {}
}) {
    const update = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributesResolver, chain, index, newAttributeId)
            .then(updatedAttributeChain => onUpdate(updatedAttributeChain))
            .catch(error => console.log(error));
    }, [attributesResolver, onUpdate]);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        <AttributeChain
            loading={loading}
            disabled={disabled}
            inline
            maxDepth={maxDepth}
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