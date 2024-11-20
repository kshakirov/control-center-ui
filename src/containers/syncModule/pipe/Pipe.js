import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams,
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

export default function Pipe() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [pipe, setPipe] = useState(() => ({
        id: id
    }));
    const [systems, setSystems] = useState([]);
    const [directions, setDirections] = useState([]);
    const [topologies, setTopologies] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/pipes/${id}`)
            .then(({
                data
            }) => {
                setPipe(data?.pipe || {
                    id: id
                });
                setSystems(data?.externalSystems || []);
                setDirections(data?.directions || []);
                setTopologies(data?.topologies || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'pipes',
            title: 'Pipes',
            url: 'pipes'
        }, {
            key: 'pipe',
            title: pipe.name || pipe.id
        }];
    }, [pipe]);

    const save = useCallback(data => {
        return axios.post('/sync-module/pipes', data)
            .then(({
                data
            }) => data?.pipe && setPipe(data.pipe))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/pipes'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <PipeView
            breadcrumbs={breadcrumbs}
            loading={loading}
            pipe={pipe}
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
