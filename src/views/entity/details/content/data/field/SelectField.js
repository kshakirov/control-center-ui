import Autocomplete from '../../../../../common/Autocomplete';

// import AuditTooltip from './common/audit/AuditTooltip';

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
    // onLoadAudits,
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
        slotProps={slotProps}
        options={item.options || []}
        value={value || null}
        onChange={changeValue} />

    /* return <AuditTooltip
        disabled={loading || disabled}
        item={item}
        onLoadAudits={onLoadAudits}
    >
        <Autocomplete
            id={item.path}
            size="small"
            label={item.name}
            clearable
            loading={loading}
            disabled={item.readOnly || disabled}
            helper={item.error}
            error={!!item.error}
            slotProps={slotProps}
            options={item.options || []}
            value={value || null}
            onChange={changeValue} />
    </AuditTooltip> */
}