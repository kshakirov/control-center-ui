import {
    Stack,
    IconButton,
    Typography
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    styled
} from '@mui/material/styles';

import FormControlInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';
import TypeValue from '../../../../common/type/TypeValue';

import testUtils from '../../utils/test';

const NumberWrapper = styled('div')(() => ({
    alignSelf: 'center',
    textAlign: 'left',
    minWidth: '40px',
    maxWidth: '40px'
}));

const TYPES = [
    testUtils.TYPES.NONE,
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
    }, testUtils.TYPES.STRING),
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
    }, testUtils.TYPES.NUMBER),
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
    }, testUtils.TYPES.BOOLEAN),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <FormControlInput
            multiline
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange} />
    }, testUtils.TYPES.JSON),
    testUtils.TYPES.EMPTY_STRING,
    testUtils.TYPES.NULL
];

const ALIGN_SELF_CENTER_SX = {
    alignSelf: 'center'
};

export default function TestArgRow({
    loading = false,
    disabled = false,
    number = 0,
    testArgRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" spacing={1}>
        <DragIndicatorIcon fontSize="small" sx={ALIGN_SELF_CENTER_SX} />
        <NumberWrapper>
            <Typography variant="h6">#{number}</Typography>
        </NumberWrapper>
        <TypeValue
            direction="row"
            fullWidth
            loading={loading}
            disabled={disabled}
            types={TYPES}
            value={testArgRow}
            onChange={onUpdate} />
        <IconButton
            sx={ALIGN_SELF_CENTER_SX}
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(testArgRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}