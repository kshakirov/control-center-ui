import {
    useCallback
} from 'react';

import AttributeChain from '../../../../common/attributeChain/AttributeChain';

import attributeUtils from '../../utils/attribute';

export default function Attribute({
    loading = false,
    disabled = false,
    value = {},
    searchState = {},
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const change = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeUtils.updateChain(attributesResolver, chain, index, newAttributeId)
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