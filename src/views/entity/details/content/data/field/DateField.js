import {
    useMemo
} from 'react';

import {
    Stack
} from '@mui/material';

import DateTimePicker, {
    TYPES as DTP_TYPES
} from '../../../../../common/DateTimePicker';

import AuditButton from './common/audit/AuditButton';

import dateUtils from '../../../../../common/utils/date';

import useValue from './hooks/useValue';

const toRealValue = value => {
    const valueOf = dateUtils.valueOf(value);
    return valueOf > 0 ? valueOf / 1000 : null;
};

export default function DateField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onChange
}) {
    const [realValue, changeValue] = useValue(item, onChange, toRealValue);

    const value = useMemo(() => realValue ? dateUtils.parse(realValue * 1000) : null, [realValue]);

    return <Stack alignItems="center" direction="row" spacing={0.5}>
        <DateTimePicker
            id={item.path}
            type={DTP_TYPES.DATE}
            size="small"
            label={item.name}
            loading={loading}
            disabled={item.readOnly || disabled}
            helper={item.error}
            error={!!item.error}
            value={value}
            onChange={changeValue} />
        {onLoadAudits && <AuditButton
            disabled={loading || disabled}
            item={item}
            onLoadAudits={onLoadAudits} />}
    </Stack>;
}