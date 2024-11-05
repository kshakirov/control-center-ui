import {
    IconButton,
    Tooltip
} from '@mui/material';

import {
    styled
} from '@mui/material/styles';

import InfoIcon from '@mui/icons-material/Info';

const IconWrapper = styled('span')(({
    top = false
}) => ({
    ...(top ? {
        alignSelf: 'start'
    } : {})
}));

export default function AuditButton({
    top = false,
    disabled = false
}) {
    return <Tooltip title="Audit">
        <IconWrapper top={top}>
            <IconButton
                size="small"
                disabled={disabled}
            >
                <InfoIcon fontSize="small" />
            </IconButton>
        </IconWrapper>
    </Tooltip>;
}