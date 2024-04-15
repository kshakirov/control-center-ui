import {
    Container
} from '@mui/material';

import AppBar from '../../../PimsAppBar.js';
import ConvertersView from '../../../views/syncModule/converters/Converters.js';

const MENUS = [{
    name: 'Converters',
    url: 'converters'
}, {
    name: 'Operation Logs',
    url: 'operation-logs'
}, {
    name: 'Audits',
    url: 'audits'
}];

const BREADCRUMBS = [{
    key: 'converters',
    title: 'Converters'
}];

export default function Converters() {
    return <>
        <AppBar menus={MENUS} />
        <Container>
            <ConvertersView breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
}