import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar';
import PipeView from '../../../views/syncModule/pipe/Pipe';

const BREADCRUMBS = [{
    key: 'pipes',
    title: 'Pipes',
    url: 'pipes'
}, {
    key: 'pipe',
    title: 'New'
}];

export default function NewPipe() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [initialPipe] = useState({});
    const [systems, setSystems] = useState([]);
    const [directions, setDirections] = useState([]);
    const [topologies, setTopologies] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get('/sync-module/pipes/new')
            .then(({
                data
            }) => {
                setSystems(data?.externalSystems || []);
                setDirections(data?.directions || []);
                setTopologies(data?.topologies || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/sync-module/pipes', data)
            .then(({
                data
            }) => navigate({
                pathname: `/pipes/${data?.pipe?.id || ''}`,
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/pipes'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <PipeView
            breadcrumbs={BREADCRUMBS}
            loading={loading}
            pipe={initialPipe}
            systems={systems}
            directions={directions}
            topologies={topologies}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
