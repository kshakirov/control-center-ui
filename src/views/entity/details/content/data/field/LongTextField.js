import FormControlInput from '../../../../../common/FormControlInput';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

export default function LongTextField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);

    return <FormControlInput
        id={item.path}
        size="small"
        multiline
        label={item.name}
        loading={loading}
        disabled={item.readOnly || disabled}
        helper={item.error}
        error={!!item.error}
        adornment={{
            end: onLoadAudits && <AuditButton
                top
                disabled={loading || disabled}
                item={item}
                onLoadAudits={onLoadAudits} />
        }}
        value={value || ''}
        onChange={changeValue} />
}