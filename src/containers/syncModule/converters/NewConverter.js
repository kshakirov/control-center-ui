import {
    useState,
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
import ConverterView from '../../../views/syncModule/converter/Converter';

const BREADCRUMBS = [{
    key: 'converters',
    title: 'Converters',
    url: 'converters'
}, {
    key: 'converter',
    title: 'New'
}];

export default function NewConverter() {
    const navigate = useNavigate();

    const [error, setError] = useState(undefined);
    const [initialConverter] = useState({});

    const save = useCallback(data => {
        return axios.post('/sync-module/converters', data)
            .then(({
                data
            }) => navigate({
                pathname: `/converters/${data?.converter?.id || ''}`,
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/converters'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <ConverterView
            breadcrumbs={BREADCRUMBS}
            converter={initialConverter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
