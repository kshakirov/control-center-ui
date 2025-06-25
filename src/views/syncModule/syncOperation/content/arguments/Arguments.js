import {
    useCallback
} from 'react';

import Properties from '../../../../common/property/Properties';

export default function Arguments({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {}
}) {
    const changeArguments = useCallback((
        customArgs = []
    ) => onChange({
        customArgs
    }), [onChange]);

    return <Properties
        droppableId="arguments"
        emptyMessage="The list of arguments is empty. Use the button above to add new argument"
        createText="Argument"
        loading={loading}
        disabled={disabled}
        properties={syncOperation.customArgs || []}
        onChange={changeArguments} />;
}