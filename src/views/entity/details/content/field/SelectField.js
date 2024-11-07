import Autocomplete from '../../../../common/Autocomplete';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

const slotProps = {
    clearIndicator: {
        color: 'error'
    }
};

export default function SelectField({
    loading = false,
    disabled = false,
    item = {},
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);

    return <Autocomplete
        id={item.path}
        size="small"
        label={item.name}
        clearable
        loading={loading}
        disabled={item.readOnly || disabled}
        helper={item.error}
        error={!!item.error}
        adornment={{
            end: <AuditButton
                disabled={loading || disabled} />
        }}
        slotProps={slotProps}
        options={item.options || []}
        value={value || null}
        onChange={changeValue} />
}