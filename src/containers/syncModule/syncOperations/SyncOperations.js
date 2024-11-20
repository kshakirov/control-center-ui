import {
    Container
} from '@mui/material';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import SyncOperationsView from '../../../views/syncModule/syncOperations/SyncOperations';

const BREADCRUMBS = [{
    key: 'syncOperations',
    title: 'Sync operations'
}];

export default function SyncOperations() {
    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <Container>
            <SyncOperationsView breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
}