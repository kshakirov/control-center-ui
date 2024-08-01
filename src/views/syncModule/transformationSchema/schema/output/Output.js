import Point from '../point/Point';

import directionUtils from '../../utils/direction';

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
    return <Point
        loading={loading}
        disabled={disabled}
        entityTypesAvailable={direction === directionUtils.TYPES.IMPORT.id || direction === directionUtils.TYPES.INTERNAL.id}
        label="Output"
        direction={direction}
        value={output}
        entityTypes={entityTypes}
        availableAttributes={availableAttributes}
        onChange={onChange}
        attributesResolver={attributesResolver} />;
};