import {
    Stack
} from '@mui/material';

import Autocomplete from '../../../../../common/Autocomplete';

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
    onLoadAudits,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);

    return <Stack alignItems="center" direction="row" spacing={0.5}>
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
        {onLoadAudits && <AuditButton
            disabled={loading || disabled}
            item={item}
            onLoadAudits={onLoadAudits} />}
    </Stack>
}