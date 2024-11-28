import {
    useState,
    useEffect
} from 'react';

import {
    Container
} from '@mui/material';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import ExternalSystemsView from '../../../views/syncModule/externalSystems/ExternalSystems';

const BREADCRUMBS = [{
    key: 'externalSystems',
    title: 'External systems'
}];

export default function ExternalSystems() {
    const [externalSystemsLoading, setExternalSystemsLoading] = useState(true);
    const [externalSystems, setExternalSystems] = useState([]);

    useEffect(() => {
        setExternalSystemsLoading(true);
        axios.get('/sync-module/external-systems')
            .then(res => setExternalSystems(res.data?.externalSystems || []))
            .catch(e => console.log(e))
            .finally(() => setExternalSystemsLoading(false));
    }, []);

    return <>
        <AppBar menu={MENUS.SYNC} />
        <Container maxWidth={false}>
            <ExternalSystemsView
                breadcrumbs={BREADCRUMBS}
                loading={externalSystemsLoading}
                externalSystems={externalSystems} />
        </Container>
    </>;
}