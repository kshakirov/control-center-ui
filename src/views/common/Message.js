import {
    useCallback
} from 'react';

import {
    Alert,
    Snackbar
} from '@mui/material';

const SEVERITY = {
    NONE: 'none',
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info',
    SUCCESS: 'success'
};

export {
    SEVERITY
};

export default function Message({
    severity = SEVERITY.NONE,
    text,
    onClose
}) {
    const closeMessage = useCallback(() => onClose && onClose(), [onClose]);

    if (severity === SEVERITY.NONE) {
        return <></>;
    }

    return <Snackbar open autoHideDuration={6000} onClose={closeMessage}>
        <Alert severity={severity} variant="filled" onClose={closeMessage}>{text}</Alert>
    </Snackbar>;
};