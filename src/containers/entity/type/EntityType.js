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

import AppBar from '../../../PimsAppBar.js';
import EntityTypeView from '../../../views/entity/type/EntityType';

export default function EntityType() {
    const {
        id
    } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [entityType, setEntityType] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);
        axios.get(`/entity-types/${id}`)
            .then(({
                data
            }) => setEntityType(data || {
                id: id
            }))
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'entityTypes',
            title: 'Entity types',
            url: 'entity-types'
        }, {
            key: 'entityType',
            title: entityType.name || entityType.id
        }];
    }, [entityType]);

    const save = useCallback(data => {
        return axios.post('/entity-types', data)
            .then(({
                data
            }) => data && setEntityType(data))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/entity-types'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.ENTITY.children} />
        <EntityTypeView
            breadcrumbs={breadcrumbs}
            loading={loading}
            entityType={entityType}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
