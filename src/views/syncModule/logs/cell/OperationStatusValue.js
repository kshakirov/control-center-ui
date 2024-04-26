import {
    forwardRef
} from "react";

import {
    Stack,
    IconButton
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import {
    Warning as WarningIcon,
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
        {children?.requiredApproval && <IconButton
            component={linkComponentRenderer(operationId ? `/unapproved-updates/${operationId}` : '/unapproved-updates')}
        >
            <WarningIcon color="warning" />
        </IconButton>}
        {children?.completed && <IconButton
            component={linkComponentRenderer(operationId ? `/audit-logs?operationid=${operationId}` : '/audit-logs')}
        >
            <CheckCircleIcon color="success" />
        </IconButton>}
    </Stack>;
}