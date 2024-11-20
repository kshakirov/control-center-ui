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
import FilterView from '../../../views/syncModule/filter/Filter';

export default function Filter() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [filter, setFilter] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/filters/${id}`)
            .then(({
                data
            }) => {
                setFilter(data?.filter || {
                    id: id
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'filters',
            title: 'Filters',
            url: 'filters'
        }, {
            key: 'filter',
            title: filter.name || filter.id
        }];
    }, [filter]);

    const save = useCallback(data => {
        return axios.post('/sync-module/filters', data)
            .then(({
                data
            }) => data?.filter && setFilter(data.filter))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/filters'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.SYNC.children} />
        <FilterView
            breadcrumbs={breadcrumbs}
            loading={loading}
            filter={filter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
