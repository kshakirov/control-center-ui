import {
    useCallback
} from 'react';

import CommonProperties from '../../../../common/property/Properties';

export default function Properties({
    loading = false,
    disabled = false,
    attribute = {},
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
        properties={attribute.customProperties || []}
        onChange={changeProperties} />;
}