import {
    styled
} from '@mui/material/styles';

import FormControInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';

import argumentUtils from '../../utils/argument';

const EmptyElement = styled('div')(() => ({
    flex: 1
}));

export default function ArgumentRowValue({
    loading = false,
    disabled = false,
    typeId = argumentUtils.TYPES.NONE.id,
    value = '',
    onChange = () => {}
}) {
    if (typeId === argumentUtils.TYPES.STRING.id) {
        return <FormControInput
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === argumentUtils.TYPES.NUMBER.id) {
        return <FormControInput
            type="number"
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === argumentUtils.TYPES.BOOLEAN.id) {
        return <CheckBox
            loading={loading}
            disabled={disabled}
            defaultValue={value || false}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === argumentUtils.TYPES.JSON.id) {
        return <FormControInput
            multiline
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    }

    return <EmptyElement />;
}