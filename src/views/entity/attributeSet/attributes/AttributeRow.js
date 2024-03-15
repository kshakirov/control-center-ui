import {
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import {
    styled
} from '@mui/material/styles';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import SingleSelect from '../../../common/SingleSelect';

import attributeUtils from '../utils/attribute';

const ChainsWrapper = styled('div')(({
    theme
}) => ({
    flex: 1,
    display: 'flex',
    flexWrap: 'wrap',
    rowGap: theme.spacing(1)
}));

const ChainItemWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center'
}));

export default function AttributeRow({
    loading = false,
    disabled = false,
    attributeChain = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    const update = useCallback((index, newAttributeId) => attributeUtils.updateChain(attributeChain, index, newAttributeId)
        .then(updatedAttributeChain => onUpdate(updatedAttributeChain))
        .catch(error => console.log(error)), [attributeChain, onUpdate]);

    const renderedChains = useMemo(() => attributeChain.chain.reduce((accumulator, attributeChainItem, attributeChainItemIndex) => {
        const id = `${accumulator.idPrefix}-${attributeChainItem.id}`;

        return {
            idPrefix: id,
            result: [
                ...accumulator.result,
                <ChainItemWrapper key={id}>
                    <ChevronRightIcon />
                    <SingleSelect
                        id={id}
                        loading={loading}
                        disabled={disabled}
                        menuItems={attributeChainItem.availableAttributes || []}
                        value={attributeChainItem.attributeId}
                        onChange={newAttributeId => update(attributeChainItemIndex, newAttributeId)} />
                </ChainItemWrapper>
            ]
        };
    }, {
        idPrefix: 'attribute-chain-item',
        result: []
    }).result, [attributeChain.chain, loading, disabled, update]);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon />
        <ChainsWrapper>{loading ? <SingleSelect loading /> : renderedChains}</ChainsWrapper>
        <IconButton
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(attributeChain.id)}>
            <DeleteIcon />
        </IconButton>
    </Stack>;
}