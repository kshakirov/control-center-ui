import {
    useState,
    useCallback,
    forwardRef
} from "react";

import {
    Alert,
    Stack,
    Snackbar,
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
    CheckCircle as CheckCircleIcon,
    PlayCircleFilledWhite as PlayCircleFilledWhiteIcon
} from '@mui/icons-material';

import axios from 'axios';

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} {...props} role={undefined} />);

export default function OperationStatusValue({
    children = {
        requiredApproval: false,
        completed: false,
        operationId: null,
        syncOperationId: null
    }
}) {
    const operationId = children?.operationId;
    const syncOperationId = children?.syncOperationId;

    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);

    const reRun = useCallback(() => {
        setProcessing(true);

        axios.post('/scheduler/operations/run', {
            'operationData': {
                'id': syncOperationId,
                'replayedOperationId': operationId
            }
        }).then(({
            data
        }) => setMessage(data?.message || 'Success'))
        .catch(error => setError(error.response?.data?.error || error.message))
        .finally(() => setProcessing(false));
    }, [operationId, syncOperationId]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <Stack direction="row">
            {children?.requiredApproval && <Tooltip title="Review unapproved updates">
                <IconButton
                    size="small"
                    component={linkComponentRenderer(operationId ? `/unapproved-updates/${operationId}` : '/unapproved-updates')}
                >
                    <HelpIcon fontSize="inherit" sx={{
                        color: yellow[800]
                    }} />
                </IconButton>
            </Tooltip>}
            {children?.completed && <>
                <Tooltip title="Go to audit log">
                    <IconButton
                        size="small"
                        component={linkComponentRenderer(operationId ? `/audit-logs?operationid=${operationId}` : '/audit-logs')}
                    >
                        <CheckCircleIcon fontSize="inherit" color="success" />
                    </IconButton>
                </Tooltip>
                {(!!operationId && !!syncOperationId) && <Tooltip title="Replay">
                    <IconButton
                        size="small"
                        disabled={processing}
                        onClick={reRun}
                    >
                        <PlayCircleFilledWhiteIcon fontSize="inherit" color="primary" />
                    </IconButton>
                </Tooltip>}
            </>}
        </Stack>
        
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}