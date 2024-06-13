import {
    useState,
    useEffect
} from 'react';

import useWebSocket, {
    ReadyState
} from 'react-use-websocket';

import {
    Container,
} from '@mui/material';

import config from '../../../config/config';

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar';
import OnlineLogsView from '../../../views/syncModule/onlineLogs/OnlineLogs';

const BREADCRUMBS = [{
    key: 'onlineLogs',
    title: 'Online logs'
}];

const processNewLog = (
    logs = [],
    newLog = undefined
) => {
    if (!newLog) {
        return logs;
    }

    return [
        newLog,
        ...logs.filter(log => log.id !== newLog.id)
    ];
};

export default function OnlineLogs() {
    const [logs, setLogs] = useState([]);

    const {
        lastMessage,
        readyState
    } = useWebSocket(config.backendWSPath);
    
    useEffect(() => {
        if (lastMessage !== null) {
            setLogs(oldLogs => processNewLog(oldLogs, JSON.parse(lastMessage.data)));
        }
    }, [lastMessage]);

    return <>
        <AppBar menus={MENUS} />
        <Container maxWidth={false}>
            <OnlineLogsView
                loading={readyState === ReadyState.CONNECTING}
                breadcrumbs={BREADCRUMBS}
                logs={logs} />
        </Container>
    </>;
};
