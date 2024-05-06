import {
    forwardRef
} from "react";

import {
    Stack,
    IconButton,
    Tooltip
} from '@mui/material';

import {
    yellow
} from '@mui/material/colors';

import {
    Link
} from 'react-router-dom';

import {
    Help as HelpIcon,
    CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} {...props} role={undefined} />);

export default function OperationStatusValue({
    children = {
        requiredApproval: false,
        completed: false
    }
}) {
    const operationId = children?.operationId;

    return <Stack direction="row">
        {children?.requiredApproval && <Tooltip title="Review unapproved updates">
            <IconButton
                component={linkComponentRenderer(operationId ? `/unapproved-updates/${operationId}` : '/unapproved-updates')}
            >
                <HelpIcon sx={{
                    color: yellow[800]
                }} />
            </IconButton>
        </Tooltip>}
        {children?.completed && <Tooltip title="Go to audit log">
            <IconButton
                component={linkComponentRenderer(operationId ? `/audit-logs?operationid=${operationId}` : '/audit-logs')}
            >
                <CheckCircleIcon color="success" />
            </IconButton>
        </Tooltip>}
    </Stack>;
}