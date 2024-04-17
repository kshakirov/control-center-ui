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

import SingleSelect from '../../../../common/SingleSelect';

import TestArgRowValue from './TestArgRowValue';

import testUtils from '../../utils/test';

const NumberWrapper = styled('div')(() => ({
    textAlign: 'left',
    minWidth: '40px',
    maxWidth: '40px'
}));

const TypeWrapper = styled('div')(() => ({
    minWidth: '140px',
    maxWidth: '140px'
}));

const EmptyElement = styled('div')(() => ({
    flex: 1
}));

const TYPES_AS_MENU_ITEMS = Object.values(testUtils.TYPES);

export default function TestArgRow({
    loading = false,
    disabled = false,
    number = 0,
    testArgRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack spacing={1}>
        <Stack direction="row" alignItems="center" spacing={1}>
            <DragIndicatorIcon />
            <NumberWrapper>
                <Typography variant="h6">#{number}</Typography>
            </NumberWrapper>
            <TypeWrapper>
                <SingleSelect
                    loading={loading}
                    disabled={disabled}
                    menuItems={TYPES_AS_MENU_ITEMS}
                    value={testArgRow.typeId}
                    onChange={newTypeId => onUpdate({
                        ...testArgRow,
                        typeId: newTypeId
                    })} />
            </TypeWrapper>
            {testArgRow.typeId !== testUtils.TYPES.JSON.id ? <TestArgRowValue
                loading={loading}
                disabled={disabled}
                typeId={testArgRow.typeId}
                value={testArgRow.value}
                onChange={newValue => onUpdate({
                    ...testArgRow,
                    value: newValue
                })} /> : <EmptyElement />}
            <IconButton
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(testArgRow.id)}>
                <DeleteIcon />
            </IconButton>
        </Stack>
        {testArgRow.typeId === testUtils.TYPES.JSON.id && (<TestArgRowValue
            loading={loading}
            disabled={disabled}
            typeId={testArgRow.typeId}
            value={testArgRow.value}
            onChange={newValue => onUpdate({
                ...testArgRow,
                value: newValue
            })} />)}
    </Stack>;
}