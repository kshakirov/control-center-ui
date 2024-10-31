import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    Button
} from '@mui/material';

import {
    grey
} from '@mui/material/colors';

const Content = styled(Stack)(({
    theme
}) => ({
    position: 'sticky',
    bottom: theme.spacing(2),
    zIndex: 10,
    marginTop: theme.spacing(3),
    '&::before': {
        content: '""',
        position: 'absolute',
        background: 'white',
        borderTop: `1px solid ${grey[300]}`,
        borderRadius: `0 0 ${theme.spacing(0.5)} ${theme.spacing(0.5)}`,
        top: theme.spacing(-2),
        bottom: theme.spacing(-2),
        left: theme.spacing(-2),
        right: theme.spacing(-2)
    }
}));

export default function Actions({
    loading = false,
    disabled = false,
    canSave = false,
    onSave,
    onClose
}) {
    return <Content
        direction="row"
        spacing={1}
    >
        {onSave && <Button
            variant="contained"
            size="small"
            disabled={!canSave || loading || disabled}
            onClick={onSave}
        >Save</Button>}
        {onClose && <Button
            variant="outlined"
            size="small"
            disabled={disabled}
            onClick={onClose}
        >Close</Button>}
    </Content>;
}