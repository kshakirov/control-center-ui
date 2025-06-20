import {
    useState,
    useMemo,
    useCallback
} from 'react';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import {
    styled
} from '@mui/material/styles';

import Autocomplete from '../Autocomplete';

const ChainsWrapper = styled('div')(({
    inline = false,
    theme
}) => {
    const result = {
        flex: 1,
        display: 'flex',
        rowGap: theme.spacing(1)
    };

    if (inline) {
        result.flexWrap = 'wrap';
    } else {
        result.flexDirection = 'column';
    }

    return result;
});

const ChainItemWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center'
}));

const ChainItemAutocomplete = styled(Autocomplete)(({
    inline = false
}) => inline ? {
    minWidth: '150px'
} : {});

const UNLIMITED_MAX_DEPTH = 0;

export {
    UNLIMITED_MAX_DEPTH
};

export default function AttributeChain({
    size = 'small',
    className = undefined,
    loading = false,
    disabled = false,
	highlight = {},
    inline = false,
    maxDepth = UNLIMITED_MAX_DEPTH,
    value = {},
    onChange = () => {}
}) {
    const [processing, setProcessing] = useState(false);

    const change = useCallback((index, newAttributeId) => {
        setProcessing(true);

        const changeResult = onChange({
            chain: value,
            index,
            newAttributeId
        });

        if (changeResult instanceof Promise) {
            changeResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [value, onChange]);

    const renderedChains = useMemo(() => (value?.chain || []).reduce((accumulator, chainItem, chainItemIndex) => {
        if (maxDepth > UNLIMITED_MAX_DEPTH && accumulator.result.length >= maxDepth) {
            return accumulator;
        }

        const id = `${accumulator.idPrefix}-${chainItem.attributeId}`;

        return {
            idPrefix: id,
            result: [
                ...accumulator.result,
                <ChainItemWrapper key={id}>
                    <ChevronRightIcon fontSize={size} />
                    <ChainItemAutocomplete
                        id={id}
                        size={size}
                        loading={loading}
                        disabled={disabled || processing}
                        highlight={!!highlight[chainItemIndex]}
                        inline={inline}
                        options={chainItem.availableAttributes || []}
                        value={chainItem.attributeId}
                        onChange={newAttributeId => change(chainItemIndex, newAttributeId)} />
                </ChainItemWrapper>
            ]
        };
    }, {
        idPrefix: 'attribute-chain-item',
        result: []
    }).result, [value?.chain, size, loading, disabled, highlight, inline, maxDepth, processing, change]);

    return <ChainsWrapper
        className={className}
        inline={inline}
    >{loading ? <Autocomplete loading size={size} highlight={highlight} /> : renderedChains}</ChainsWrapper>;
}