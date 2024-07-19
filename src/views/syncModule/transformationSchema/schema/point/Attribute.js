import {
    useState,
    useMemo,
    useCallback
} from 'react';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import {
    styled
} from '@mui/material/styles';

import SingleSelect from '../../../../common/SingleSelect';

import attributeUtils from '../../utils/attribute';

const ChainsWrapper = styled('div')(({
    theme
}) => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    rowGap: theme.spacing(1)
}));

const ChainItemWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center'
}));

export default function Attribute({
    loading = false,
    disabled = false,
    value = {},
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const [processing, setProcessing] = useState(false);

    const change = useCallback((index, newAttributeId) => {
        setProcessing(true);

        attributeUtils.updateChain(attributesResolver, value, index, newAttributeId)
            .then(updatedChain => onChange && onChange(updatedChain))
            .catch(error => console.log(error))
            .finally(() => setProcessing(false));
    }, [attributesResolver, value, onChange]);

    const renderedChains = useMemo(() => (value.chain || []).reduce((accumulator, chainItem, chainItemIndex) => {
        const id = `${accumulator.idPrefix}-${chainItem.id}`;

        return {
            idPrefix: id,
            result: [
                ...accumulator.result,
                <ChainItemWrapper key={id}>
                    <ChevronRightIcon />
                    <SingleSelect
                        id={id}
                        loading={loading}
                        disabled={disabled || processing}
                        menuItems={chainItem.availableAttributes || []}
                        value={chainItem.attributeId}
                        onChange={newAttributeId => change(chainItemIndex, newAttributeId)} />
                </ChainItemWrapper>
            ]
        };
    }, {
        idPrefix: 'attribute-chain-item',
        result: []
    }).result, [value.chain, loading, disabled, processing, change]);

    return <ChainsWrapper>{loading ? <SingleSelect loading /> : renderedChains}</ChainsWrapper>;
}