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
import PipesView from '../../../views/syncModule/pipes/Pipes';

const BREADCRUMBS = [{
    key: 'pipes',
    title: 'Pipes'
}];

export default function Pipes() {
    const [pipesLoading, setPipesLoading] = useState(true);
    const [pipes, setPipes] = useState([]);
    const [sourceSystems, setSourceSystems] = useState([]);
    const [targetSystems, setTargetSystems] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setPipesLoading(true);
        axios.get('/sync-module/pipes')
            .then(res => {
                setPipes(res.data?.pipes || []);
                setSourceSystems(res.data?.sourceSystems || []);
                setTargetSystems(res.data?.targetSystems || []);
                setDirections(res.data?.directions || []);
            })
            .catch(e => console.log(e))
            .finally(() => setPipesLoading(false));
    }, []);

    return <>
        <AppBar menu={MENUS.SYNC} />
        <Container maxWidth={false}>
            <PipesView
                breadcrumbs={BREADCRUMBS}
                loading={pipesLoading}
                pipes={pipes}
                sourceSystems={sourceSystems}
                targetSystems={targetSystems}
                directions={directions} />
        </Container>
    </>;
}