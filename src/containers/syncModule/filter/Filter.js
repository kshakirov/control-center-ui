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

import {
    SYNC as MENU
} from '../../../navigation/menus';

import FilterView from '../../../views/syncModule/filter/Filter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Filters',
    url: '/filters'
};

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

    useDocumentTitle(() => `FL - ${filter.name || filter.id}`, [filter.name, filter.id]);

    return <>
        <FilterView
            parent={PARENT}
            title={filter.name || filter.id}
            menu={MENU}
            loading={loading}
            filter={filter}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
