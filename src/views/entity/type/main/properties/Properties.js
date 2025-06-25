import {
    useCallback
} from 'react';

import CommonProperties from '../../../../common/property/Properties';

export default function Properties({
    loading = false,
    disabled = false,
    entityType = {},
    onChange = () => {}
}) {
    const changeProperties = useCallback((
        customProperties = []
    ) => onChange({
        customProperties
    }), [onChange]);

    return <CommonProperties
        nameWidth="150px"
        loading={loading}
        disabled={disabled}
        properties={entityType.customProperties || []}
        onChange={changeProperties} />;
}