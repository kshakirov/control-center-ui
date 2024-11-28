import {
    Container
} from '@mui/material';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import FiltersView from '../../../views/syncModule/filters/Filters';

const BREADCRUMBS = [{
    key: 'filters',
    title: 'Filters'
}];

export default function Filters() {
    return <>
        <AppBar menu={MENUS.SYNC} />
        <Container maxWidth={false}>
            <FiltersView breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
}