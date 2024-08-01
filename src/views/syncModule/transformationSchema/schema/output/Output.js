import {
    useMemo
} from 'react';

import Point from '../point/Point';

import directionUtils from '../../utils/direction';
import outputUtils from '../../utils/output';

export default function Output({
    loading = false,
    disabled = false,
    direction = directionUtils.TYPES.IMPORT.id,
    output = {},
    entityTypes = [],
    availableAttributes = [],
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const pointTypePredicator = useMemo(() => outputUtils.createPointTypePredicator(direction), [direction]);

    return <Point
        loading={loading}
        disabled={disabled}
        label="Output"
        direction={direction}
        value={output}
        entityTypes={entityTypes}
        availableAttributes={availableAttributes}
        onChange={onChange}
        attributesResolver={attributesResolver}
        typePredicator={pointTypePredicator} />;
};