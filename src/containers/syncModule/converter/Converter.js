import {
    useState,
    useEffect,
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

import ConverterView from '../../../views/syncModule/converter/Converter';

const PARENT = {
    title: 'Converters',
    url: '/converters'
};

export default function Converter() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [converter, setConverter] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/converters/${id}`)
            .then(({
                data
            }) => {
                setConverter(data?.converter || {
                    id: id
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/sync-module/converters', data)
            .then(({
                data
            }) => data?.converter && setConverter(data.converter))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/converters'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <ConverterView
            parent={PARENT}
            title={converter.name || converter.id}
            menu={MENUS.SYNC}
            loading={loading}
            converter={converter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
