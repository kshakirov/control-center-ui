import {
    Stack,
    FormHelperText
} from '@mui/material';

import CheckBox from '../../../../../common/CheckBox';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

export default function CheckboxField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);

    return <Stack direction="row" alignItems="center" spacing={0}>
        <CheckBox
            size="small"
            fullWidth={false}
            label={item.name}
            loading={loading}
            disabled={item.readOnly || disabled}
            defaultValue={value || false}
            onChange={changeValue} />
        {onLoadAudits && <AuditButton
            disabled={loading || disabled}
            item={item}
            onLoadAudits={onLoadAudits} />}
        {item.error && <FormHelperText error>{item.error}</FormHelperText>}
    </Stack>
}