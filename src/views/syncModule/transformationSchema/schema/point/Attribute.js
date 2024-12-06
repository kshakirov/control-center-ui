import {
    useCallback
} from 'react';

import AttributeChain from '../../../../common/attributeChain/AttributeChain';

import attributeChainUtils from '../../../../common/utils/attributeChain';

export default function Attribute({
    loading = false,
    disabled = false,
    value = {},
    searchState = {},
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const change = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributesResolver, chain, index, newAttributeId)
            .then(updatedChain => onChange && onChange(updatedChain))
            .catch(error => console.log(error));
    }, [attributesResolver, onChange]);

    return <AttributeChain
        loading={loading}
        disabled={disabled}
        highlight={searchState}
        value={value}
        onChange={change} />;
}