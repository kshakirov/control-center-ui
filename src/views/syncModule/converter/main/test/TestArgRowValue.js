import {
    styled
} from '@mui/material/styles';

import FormControInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';

import testUtils from '../../utils/test';

const EmptyElement = styled('div')(() => ({
    flex: 1
}));

export default function TestArgRowValue({
    loading = false,
    disabled = false,
    typeId = testUtils.TYPES.NONE.id,
    value = '',
    onChange = () => {}
}) {
    if (typeId === testUtils.TYPES.STRING.id) {
        return <FormControInput
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === testUtils.TYPES.NUMBER.id) {
        return <FormControInput
            type="number"
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === testUtils.TYPES.BOOLEAN.id) {
        return <CheckBox
            loading={loading}
            disabled={disabled}
            defaultValue={value || false}
            onChange={newValue => onChange(newValue)} />;
    } else if (typeId === testUtils.TYPES.JSON.id) {
        return <FormControInput
            multiline
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={newValue => onChange(newValue)} />;
    }

    return <EmptyElement />;
}