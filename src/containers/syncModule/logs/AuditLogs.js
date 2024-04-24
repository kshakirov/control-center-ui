import {
    Container,
} from '@mui/material';

import MENUS from '../menus';

import AppBar from '../../.././PimsAppBar.js';
import LogsView from '../../../views/syncModule/logs/Logs';

const BREADCRUMBS = [{
    key: 'audit-logs',
    title: 'Audits'
}];

export default function AuditLogs() {
    return <>
        <AppBar menus={MENUS} />
        <Container maxWidth="xl">
            <LogsView 
                url="/sync-module/audits"
                breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
};