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

import {
    SYNC as MENU
} from '../../../navigation/menus';

import ConverterView from '../../../views/syncModule/converter/Converter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Converters',
    url: '/converters'
};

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

    useDocumentTitle('New converter');

    return <>
        <ConverterView
            parent={PARENT}
            title="New converter"
            menu={MENU}
            autofillSlug
            converter={initialConverter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
