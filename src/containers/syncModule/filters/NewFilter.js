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
import FilterView from '../../../views/syncModule/filter/Filter';

const BREADCRUMBS = [{
    key: 'filters',
    title: 'Filters',
    url: 'filters'
}, {
    key: 'filter',
    title: 'New'
}];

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

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <FilterView
            breadcrumbs={BREADCRUMBS}
            filter={initialFilter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
