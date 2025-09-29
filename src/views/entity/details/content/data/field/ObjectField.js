import {
     useEffect, useState
} from 'react';


import FormControlInput from '../../../../../common/FormControlInput';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

const toRealValue = (value) => {
    try {
        return JSON.parse(value || '{}');
    } catch (e) {
        return null;
    }
};

const toRawValue = (value) => {
    if (value && typeof value === 'object') {
        return JSON.stringify(value);
    }
    return '';
};

export default function ObjectField({
    loading = false, disabled = false, item = {}, onLoadAudits, onChange
}) {

    const [realValue, changeRealValue] = useValue(item, onChange, toRealValue);

    const [rawValue, changeRawValue] = useState(toRawValue(realValue));

    useEffect(() => {
        const isValid = toRealValue(rawValue) !== null;

        if (!isValid) {
            item.error = 'Invalid JSON';
            return;
        }
        item.error = null;

        changeRealValue(rawValue);
    }, [rawValue, changeRealValue, item]);

    useEffect(() => {
        changeRawValue(toRawValue(realValue));
    }, [realValue, changeRawValue]);

    return <FormControlInput
        id={item.path}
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
                onLoadAudits={onLoadAudits}/>
        }}
        value={rawValue != null ? rawValue : ''}
        onChange={changeRawValue}/>;
}