import {
    useState
} from "react";

import {
    useSearchParams
} from 'react-router-dom';

import {
    Container,
} from '@mui/material';

import MENUS from '../../../navigation/menus';

import AppBar from '../../.././PimsAppBar.js';
import LogsView from '../../../views/syncModule/logs/Logs';

const BREADCRUMBS = [{
    key: 'operation-logs',
    title: 'Operation logs'
}];

export default function OperationLogs() {
    const [searchParams] = useSearchParams();
    const [logsSearchParams] = useState(() => Array.from(searchParams.entries()).map(([key, value]) => ({
        key,
        value
    })));

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <Container maxWidth={false}>
            <LogsView
                url="/sync-module/operation-logs"
                searchParams={logsSearchParams}
                breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
};