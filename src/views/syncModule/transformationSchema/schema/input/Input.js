import {
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton
} from '@mui/material';

import {
    Delete as DeleteIcon,
    DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';

import Point from '../point/Point';
import Default from '../default/Default';

const Wrapper = styled(Stack)(() => ({
    '& > *': {
        flex: 1
    } 
}));

export default function Input({
    loading = false,
    disabled = false,
    input = {},
    onUpdate = () => {},
    onRemove = () => {}
}) {
    const changeValue = useCallback(changedValue => onUpdate && onUpdate({
        ...input,
        value: changedValue
    }), [input, onUpdate]);

    const changeDefault = useCallback(changedDefault => onUpdate && onUpdate({
        ...input,
        default: changedDefault
    }), [input, onUpdate]);

    return <Stack direction="row" spacing={1} flex={1}>
        <Stack spacing={1} alignItems="center">
            <DragIndicatorIcon />
            <IconButton
                color="error"
                disabled={loading || disabled}
                onClick={() => onRemove(input.id)}
            >
                <DeleteIcon />
            </IconButton>
        </Stack>
        <Wrapper direction="row" spacing={1} flex={1}>
            <Point
                loading={loading}
                disabled={disabled}
                label="Input"
                value={input.value}
                onChange={changeValue} />
            <Default
                loading={loading}
                disabled={disabled}
                defaultValue={input.default}
                onChange={changeDefault} />
        </Wrapper>
    </Stack>;
};