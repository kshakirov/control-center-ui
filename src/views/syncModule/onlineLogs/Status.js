import {
    Stack
} from '@mui/material';

import HourglassFullIcon from '@mui/icons-material/HourglassFull';
import PendingIcon from '@mui/icons-material/Pending';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import StopCircleIcon from '@mui/icons-material/StopCircle';

export default function Status({
    children = 'processing'
}) {
    return <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        useFlexGap
    >
        {(children === 'started' || children === 'buffering') && <HourglassFullIcon fontSize="small" color="action" />}
        {children === 'processing' && <PendingIcon fontSize="small" color="info" />}
        {children === 'finished' && <CheckCircleIcon fontSize="small" color="success" />}
        {children === 'paused' && <PauseCircleIcon fontSize="small" color="warning" />}
        {children === 'stopped' && <StopCircleIcon fontSize="small" color="error" />}
        <span>{children}</span>
    </Stack>;
}