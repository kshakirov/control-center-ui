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

import {
    SYNC as MENU
} from '../../../navigation/menus';

import PipeView from '../../../views/syncModule/pipe/Pipe';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Pipes',
    url: '/pipes'
};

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

    useDocumentTitle('New pipe');

    return <>
        <PipeView
            parent={PARENT}
            title="New pipe"
            menu={MENU}
            loading={loading}
            autofillSlug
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
