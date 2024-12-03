import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    styled
} from '@mui/material/styles';

import FormControlInput from '../../../common/FormControlInput';
import CheckBox from '../../../common/CheckBox';
import TypeValue from '../../../common/type/TypeValue';

import propertyUtils from '../utils/property';

const NameWrapper = styled('div')(() => ({
    minWidth: '200px',
    maxWidth: '200px'
}));

const TYPES = [
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <FormControlInput
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange} />
    }, propertyUtils.TYPES.AUTO),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <FormControlInput
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange} />
    }, propertyUtils.TYPES.STRING),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <FormControlInput
            type="number"
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange} />
    }, propertyUtils.TYPES.NUMBER),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <CheckBox
            loading={loading}
            disabled={disabled}
            defaultValue={value || false}
            onChange={onChange} />
    }, propertyUtils.TYPES.BOOLEAN)
];

const ALIGN_SELF_CENTER_SX = {
    alignSelf: 'center'
};

export default function CustomAttributeRow({
    loading = false,
    disabled = false,
    propertyRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" spacing={1}>
        <DragIndicatorIcon sx={ALIGN_SELF_CENTER_SX} fontSize="small" />
        <NameWrapper>
            <FormControlInput
                loading={loading}
                disabled={disabled}
                value={propertyRow.name || ''}
                onChange={newName => onUpdate({
                    ...propertyRow,
                    name: newName
                })} />
        </NameWrapper>
        <TypeValue
            direction="row"
            fullWidth
            loading={loading}
            disabled={disabled}
            types={TYPES}
            value={propertyRow}
            onChange={onUpdate} />
        <IconButton
            sx={ALIGN_SELF_CENTER_SX}
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(propertyRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}