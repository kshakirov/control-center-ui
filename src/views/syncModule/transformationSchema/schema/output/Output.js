import {
    useMemo
} from 'react';

import Point from '../point/Point';

import attributeChainUtils from '../../../../common/utils/attributeChain';

import directionUtils from '../../utils/direction';
import outputUtils from '../../utils/output';

export default function Output({
    loading = false,
    disabled = false,
    direction = directionUtils.TYPES.IMPORT.id,
    output = {},
    entityTypes = [],
    entityTypeId = -1,
    availableAttributes = [],
    searchState = {},
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const pointTypePredicator = useMemo(() => outputUtils.createPointTypePredicator(direction), [direction]);

    return <Point
        loading={loading}
        disabled={disabled}
        label="Output"
        direction={direction}
        value={output}
        entityTypes={entityTypes}
        entityTypeId={entityTypeId}
        availableAttributes={availableAttributes}
        searchState={searchState}
        onChange={onChange}
        attributesResolver={attributesResolver}
        typePredicator={pointTypePredicator} />;
};