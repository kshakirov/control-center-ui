import {
    useCallback,
    useMemo
} from 'react';

import AttributeChains, {
    UNLIMITED_MAX_DEPTH
} from '../../../common/attributeChain/AttributeChains';

import attributeChainUtils from '../../../common/utils/attributeChain';

export {
    UNLIMITED_MAX_DEPTH
};

export default function Attributes({
    loading = false,
    disabled = false,
    maxDepth = UNLIMITED_MAX_DEPTH,
    attributeSet = {},
    availableAttributes = [],
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onChange = () => {}
}) {
    const attributeChains = useMemo(() => attributeSet.attributeChains || [], [attributeSet.attributeChains]);

    const changeAttributeChains = useCallback((attributeChains = []) => onChange({
        attributeChains: attributeChains
    }), [onChange]);

    return <AttributeChains
        loading={loading}
        disabled={disabled}
        maxDepth={maxDepth}
        attributeChains={attributeChains}
        availableAttributes={availableAttributes}
        attributesResolver={attributeChainAttributesResolver}
        onChange={changeAttributeChains} />;
}