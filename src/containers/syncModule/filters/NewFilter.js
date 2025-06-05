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

import FilterView from '../../../views/syncModule/filter/Filter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Filters',
    url: '/filters'
};

export default function NewFilter() {
    const navigate = useNavigate();

    const [error, setError] = useState(undefined);
    const [initialFilter] = useState({});

    const save = useCallback(data => {
        return axios.post('/sync-module/filters', data)
            .then(({
                data
            }) => navigate({
                pathname: `/filters/${data?.filter?.id || ''}`,
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/filters'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle('New filter');

    return <>
        <FilterView
            parent={PARENT}
            title="New filter"
            menu={MENU}
            autofillSlug
            filter={initialFilter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
