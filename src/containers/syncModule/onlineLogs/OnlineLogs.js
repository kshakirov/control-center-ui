import {
    useState,
    useEffect,
    useCallback,
    useDeferredValue
} from 'react';

import useWebSocket, {
    ReadyState
} from 'react-use-websocket';

import config from '../../../config/config';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import OnlineLogsView, {
    MODE
} from '../../../views/syncModule/onlineLogs/OnlineLogs';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import logsUtils from './utils/logs';

export default function OnlineLogs() {
    const [messageData, setMessageData] = useState(undefined);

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
        .then(data => setMessageData({
            severity: MESSAGE_SEVERITY.INFO,
            text: data?.message || 'Success'
        }))
        .catch(e => setMessageData({
            severity: MESSAGE_SEVERITY.ERROR,
            text: e.response?.data?.error || e.message
        })), [mode]);

    const resume = useCallback(log => process('resume', log), [process]);
    const pause = useCallback(log => process('pause', log), [process]);
    const stop = useCallback(log => process('stop', log), [process]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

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
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
