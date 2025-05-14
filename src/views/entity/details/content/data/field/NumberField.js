import {
    useCallback
} from 'react';

import dataUtils from '../../../../../common/utils/data';

import FormControlInput from '../../../../../common/FormControlInput';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

export default function NumberField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onChange
}) {
    const valueTransformer = useCallback(value => dataUtils.convert(
        item.floating ? dataUtils.CONVERT_TYPES.DECIMAL : dataUtils.CONVERT_TYPES.NUMBER, value, null), [item.floating]);

    const [value, changeValue] = useValue(item, onChange, valueTransformer);

    return <FormControlInput
        id={item.path}
        type="number"
        size="small"
        label={item.name}
        loading={loading}
        disabled={item.readOnly || disabled}
        helper={item.error}
        error={!!item.error}
        adornment={{
            end: onLoadAudits && <AuditButton
                disabled={loading || disabled}
                item={item}
                onLoadAudits={onLoadAudits} />
        }}
        value={value != null ? value : ''}
        onChange={changeValue} />
}