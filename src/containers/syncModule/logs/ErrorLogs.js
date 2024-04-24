import {
    Container
} from '@mui/material';

import MENUS from '../menus';

import AppBar from '../../.././PimsAppBar.js';
import LogsView from '../../../views/syncModule/logs/Logs';

const BREADCRUMBS = [{
    key: 'error-logs',
    title: 'Error logs'
}];

export default function ErrorLogs() {
    return <>
        <AppBar menus={MENUS} />
        <Container maxWidth="xl">
            <LogsView
                url="/sync-module/error-logs"
                breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
};