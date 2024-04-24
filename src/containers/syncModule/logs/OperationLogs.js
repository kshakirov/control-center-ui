import {
    Container,
} from '@mui/material';

import MENUS from '../menus';

import AppBar from '../../.././PimsAppBar.js';
import LogsView from '../../../views/syncModule/logs/Logs';

const BREADCRUMBS = [{
    key: 'operation-logs',
    title: 'Operation logs'
}];

export default function OperationLogs() {
    return <>
        <AppBar menus={MENUS} />
        <Container maxWidth="xl">
            <LogsView
                url="/sync-module/operation-logs"
                breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
};