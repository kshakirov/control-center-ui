import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    styled
} from '@mui/material/styles';

import FormControlInput from '../FormControlInput';
import CheckBox from '../CheckBox';
import TypeValue from '../type/TypeValue';

import propertyUtils from '../utils/property';

const DEFAULT_NAME_WIDTH = '200px';

const NameWrapper = styled('div')(({
    width = DEFAULT_NAME_WIDTH
}) => ({
    minWidth: width,
    maxWidth: width
}));

const TYPES = [
    propertyUtils.TYPES.NONE,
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
    }, propertyUtils.TYPES.BOOLEAN),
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
    }, propertyUtils.TYPES.JSON),
    propertyUtils.TYPES.EMPTY_STRING,
    propertyUtils.TYPES.NULL
];

const ALIGN_SELF_CENTER_SX = {
    alignSelf: 'center'
};

export {
    DEFAULT_NAME_WIDTH
};

export default function PropertyRow({
    nameWidth = DEFAULT_NAME_WIDTH,
    loading = false,
    disabled = false,
    propertyRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack direction="row" /* alignItems="center" */ spacing={1}>
        <DragIndicatorIcon sx={ALIGN_SELF_CENTER_SX} fontSize="small" />
        <NameWrapper
            width={nameWidth}
        >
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