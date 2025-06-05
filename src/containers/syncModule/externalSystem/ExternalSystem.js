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

import ExternalSystemView from '../../../views/syncModule/externalSystem/ExternalSystem';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'External systems',
    url: '/external-systems'
};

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

    const save = useCallback(data => {
        return axios.post('/sync-module/external-systems', data)
            .then(({
                data
            }) => data?.externalSystem && setExternalSystem(data.externalSystem))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/external-systems'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(() => `ES - ${externalSystem.name || externalSystem.id}`, [externalSystem.name, externalSystem.id]);

    return <>
        <ExternalSystemView
            parent={PARENT}
            title={externalSystem.name || externalSystem.id}
            menu={MENU}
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
