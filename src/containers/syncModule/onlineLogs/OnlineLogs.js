import {
    useState,
    useEffect,
    useCallback,
    useDeferredValue
} from 'react';

import useWebSocket, {
    ReadyState
} from 'react-use-websocket';

import {
    Alert,
    Snackbar
} from '@mui/material';

import config from '../../../config/config';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import OnlineLogsView, {
    MODE
} from '../../../views/syncModule/onlineLogs/OnlineLogs';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import logsUtils from './utils/logs';

export default function OnlineLogs() {
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);

    const [mode, setMode] = useState(MODE.OPERATIONS);
    const [logs, setLogs] = useState(logsUtils.DEFAULT);
    const deferredLogs = useDeferredValue(logs);

    const {
        lastMessage,
        readyState
    } = useWebSocket(config.resolveBackendWSPath());
    
    useEffect(() => {
        if (lastMessage !== null) {
            setLogs(oldLogs => logsUtils.process(oldLogs, JSON.parse(lastMessage.data)));
        }
    }, [lastMessage]);

    const refresh = useCallback(() => setLogs(oldLogs => logsUtils.refresh(mode, oldLogs)), [mode]);

    const process = useCallback((action, log) => logsUtils
        .processAction(mode, action, log)
        .then(data => setMessage(data?.message || 'Success'))
        .catch(e => setError(e.response?.data?.error || e.message)), [mode]);

    const resume = useCallback(log => process('resume', log), [process]);
    const pause = useCallback(log => process('pause', log), [process]);
    const stop = useCallback(log => process('stop', log), [process]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle('Online logs');

    return <>
        <OnlineLogsView
            menu={MENU}
            loading={readyState === ReadyState.CONNECTING}
            mode={mode}
            onModeChange={setMode}
            logs={mode === MODE.OPERATIONS ? deferredLogs.operations : deferredLogs.lists}
            onRefresh={refresh}
            onResume={resume}
            onPause={pause}
            onStop={stop} />
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
