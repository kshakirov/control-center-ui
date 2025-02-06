import {
    useCallback
} from 'react';

import {
    Alert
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

    return severity !== SEVERITY.NONE ? <Alert severity={severity} onClose={closeMessage}>{text}</Alert> : <></>;
}