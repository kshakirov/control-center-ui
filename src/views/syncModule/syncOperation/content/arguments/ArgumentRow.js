import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    styled
} from '@mui/material/styles';

import FormControlInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';
import TypeValue from '../../../../common/type/TypeValue';

import argumentUtils from '../../utils/argument';

const NameWrapper = styled('div')(() => ({
    minWidth: '200px',
    maxWidth: '200px'
}));

const TYPES = [
    argumentUtils.TYPES.NONE,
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
    }, argumentUtils.TYPES.STRING),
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
    }, argumentUtils.TYPES.NUMBER),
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
    }, argumentUtils.TYPES.BOOLEAN),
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
    }, argumentUtils.TYPES.JSON),
    argumentUtils.TYPES.EMPTY_STRING,
    argumentUtils.TYPES.NULL
];

const ALIGN_SELF_CENTER_SX = {
    alignSelf: 'center'
};

export default function ArgumentRow({
    loading = false,
    disabled = false,
    argumentRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" /*alignItems="center"*/ spacing={1}>
        <DragIndicatorIcon sx={ALIGN_SELF_CENTER_SX} fontSize="small" />
        <NameWrapper>
            <FormControlInput
                loading={loading}
                disabled={disabled}
                value={argumentRow.name}
                onChange={newName => onUpdate({
                    ...argumentRow,
                    name: newName
                })} />
        </NameWrapper>
        <TypeValue
            direction="row"
            fullWidth
            loading={loading}
            disabled={disabled}
            types={TYPES}
            value={argumentRow}
            onChange={onUpdate} />
        <IconButton
            sx={ALIGN_SELF_CENTER_SX}
            size="small"
            color="error"
            disabled={loading || disabled}
            onClick={() => onRemove(argumentRow.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}