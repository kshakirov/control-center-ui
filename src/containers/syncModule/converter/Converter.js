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

import AppBar from '../../../PimsAppBar';
import ConverterView from '../../../views/syncModule/converter/Converter';

const MENUS = [{
    name: 'Converters',
    url: 'converters'
}, {
    name: 'Operation Logs',
    url: 'operation-logs'
}, {
    name: 'Audits',
    url: 'audits'
}];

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

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'converters',
            title: 'Converters',
            url: 'converters'
        }, {
            key: 'converter',
            title: converter.name || converter.id
        }];
    }, [converter]);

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
        <AppBar menus={MENUS} />
        <ConverterView
            breadcrumbs={breadcrumbs}
            loading={loading}
            converter={converter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
