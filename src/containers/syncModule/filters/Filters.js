import {
    Container
} from '@mui/material';

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar.js';
import FiltersView from '../../../views/syncModule/filters/Filters';

const BREADCRUMBS = [{
    key: 'filters',
    title: 'Filters'
}];

export default function Filters() {
    return <>
        <AppBar menus={MENUS} />
        <Container>
            <FiltersView breadcrumbs={BREADCRUMBS} />
        </Container>
    </>;
}