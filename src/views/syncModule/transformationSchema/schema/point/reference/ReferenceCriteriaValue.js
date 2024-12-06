import {
    useCallback
} from 'react';

import FormControlInput from '../../../../../common/FormControlInput';
import AttributeChain from '../../../../../common/attributeChain/AttributeChain';

import attributeChainUtils from '../../../../../common/utils/attributeChain';

import referenceUtils from '../../../utils/reference';

export default function ReferenceCriteriaValue({
    disabled = false,
    operator = referenceUtils.CRITERIA_OPERATORS.JSON_PATH.id,
    value = undefined,
    validationState = undefined,
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const changeSimple = useCallback(newValue => onChange && onChange(newValue), [onChange]);
    
    const changeAttribute = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributesResolver, chain, index, newAttributeId)
            .then(newValue => onChange && onChange(newValue))
            .catch(error => console.log(error));
    }, [attributesResolver, onChange]);

    if (operator === referenceUtils.CRITERIA_OPERATORS.JSON_PATH.id || operator === referenceUtils.CRITERIA_OPERATORS.VALUE.id) {
        return <FormControlInput
            disabled={disabled}
            error={!!validationState}
            helper={validationState}
            value={value}
            onChange={changeSimple} />;
    } else if (operator === referenceUtils.CRITERIA_OPERATORS.ATTRIBUTE.id) {
        return <AttributeChain
            disabled={disabled}
            value={value}
            onChange={changeAttribute} />
    }

    return <></>;
}