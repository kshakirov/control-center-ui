import {
    Stack,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    styled
} from '@mui/material/styles';

import SingleSelect from '../../../../common/SingleSelect';
import FormControlInput from '../../../../common/FormControlInput';

import ArgumentRowValue from './ArgumentRowValue';

import argumentUtils from '../../utils/argument';

const NameWrapper = styled('div')(() => ({
    minWidth: '200px',
    maxWidth: '200px'
}));

const TypeWrapper = styled('div')(() => ({
    minWidth: '140px',
    maxWidth: '140px'
}));

const EmptyElement = styled('div')(() => ({
    flex: 1
}));

const TYPES_AS_MENU_ITEMS = Object.values(argumentUtils.TYPES);

export default function ArgumentRow({
    loading = false,
    disabled = false,
    argumentRow = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    return <Stack spacing={1}>
        <Stack direction="row" alignItems="center" spacing={1}>
            <DragIndicatorIcon />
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
            <TypeWrapper>
                <SingleSelect
                    loading={loading}
                    disabled={disabled}
                    menuItems={TYPES_AS_MENU_ITEMS}
                    value={argumentRow.typeId}
                    onChange={newTypeId => onUpdate({
                        ...argumentRow,
                        typeId: newTypeId
                    })} />
            </TypeWrapper>
            {argumentRow.typeId !== argumentUtils.TYPES.JSON.id ? <ArgumentRowValue
                loading={loading}
                disabled={disabled}
                typeId={argumentRow.typeId}
                value={argumentRow.value}
                onChange={newValue => onUpdate({
                    ...argumentRow,
                    value: newValue
                })} /> : <EmptyElement />}
            <IconButton
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(argumentRow.id)}>
                <DeleteIcon />
            </IconButton>
        </Stack>
        {argumentRow.typeId === argumentUtils.TYPES.JSON.id && (<ArgumentRowValue
            loading={loading}
            disabled={disabled}
            typeId={argumentRow.typeId}
            value={argumentRow.value}
            onChange={newValue => onUpdate({
                ...argumentRow,
                value: newValue
            })} />)}
    </Stack>;
}