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

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar';
import ExternalSystemView from '../../../views/syncModule/externalSystem/ExternalSystem';

export default function ExternalSystem() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [externalSystem, setExternalSystem] = useState(() => ({
        id: id
    }));
    const [entityTypes, setEntityTypes] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/external-systems/${id}`)
            .then(({
                data
            }) => {
                setExternalSystem(data?.externalSystem || {
                    id: id
                });
                setEntityTypes(data?.entityTypes || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'externalSystems',
            title: 'External systems',
            url: 'external-systems'
        }, {
            key: 'externalSystem',
            title: externalSystem.name || externalSystem.id
        }];
    }, [externalSystem]);

    const save = useCallback(data => {
        console.log(data, 'SAVE');
        
        return 'OK';
        /* return axios.post('/sync-module/external-systems', data)
            .then(({
                data
            }) => data?.pipe && setExternalSystem(data.externalSystem))
            .catch(e => setError(e.response?.data?.error || e.message)); */
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/external-systems'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <ExternalSystemView
            breadcrumbs={breadcrumbs}
            loading={loading}
            externalSystem={externalSystem}
            entityTypes={entityTypes}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
