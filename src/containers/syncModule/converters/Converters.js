import {
    Container
} from '@mui/material';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import ConvertersView from '../../../views/syncModule/converters/Converters.js';

const BREADCRUMBS = [{
    key: 'converters',
    title: 'Converters'
}];

export default function Converters() {
    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <Container>
            <ConvertersView breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
}