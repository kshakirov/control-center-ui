import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import PipesView from '../../../views/syncModule/pipes/Pipes';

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

    return <PipesView
        menu={MENUS.SYNC}
        loading={pipesLoading}
        pipes={pipes}
        sourceSystems={sourceSystems}
        targetSystems={targetSystems}
        directions={directions} />;
}