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
    Container,
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import config from '../../../config/config';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar';
import OnlineLogsView from '../../../views/syncModule/onlineLogs/OnlineLogs';

const BREADCRUMBS = [{
    key: 'onlineLogs',
    title: 'Online logs'
}];

const processLogs = (
    logs = [],
    newData = undefined
) => {
    if (!newData) {
        return logs;
    }

    if (Array.isArray(newData)) {
        return newData;
    }

    return [
        ...logs.filter(log => log.id !== newData.id),
        newData
    ];
};

export default function OnlineLogs() {
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);

    const [logs, setLogs] = useState([]);
    const deferredLogs = useDeferredValue(logs);

    const {
        lastMessage,
        readyState
    } = useWebSocket(config.resolveBackendWSPath());
    
    useEffect(() => {
        if (lastMessage !== null) {
            setLogs(oldLogs => processLogs(oldLogs, JSON.parse(lastMessage.data)));
        }
    }, [lastMessage]);

    const refresh = useCallback(() => setLogs([]), []);

    const process = useCallback((action, log) => {
        return axios.post(`/operations/${action}`, {
            pid: log.id,
            operationId: log.operationId
        })
            .then(({
                data
            }) => setMessage(data?.message || 'Success'))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const resume = useCallback(log => process('resume', log), [process]);
    const pause = useCallback(log => process('pause', log), [process]);
    const stop = useCallback(log => process('stop', log), [process]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <Container maxWidth={false}>
            <OnlineLogsView
                loading={readyState === ReadyState.CONNECTING}
                breadcrumbs={BREADCRUMBS}
                logs={deferredLogs}
                onRefresh={refresh}
                onResume={resume}
                onPause={pause}
                onStop={stop} />
        </Container>
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
