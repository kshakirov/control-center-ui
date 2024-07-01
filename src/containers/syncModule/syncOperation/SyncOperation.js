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
import SyncOperationView from '../../../views/syncModule/syncOperation/SyncOperation';

export default function SyncOperation() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);
    const [syncOperation, setSyncOperation] = useState(() => ({
        id: id
    }));
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [schemas, setSchemas] = useState([]);
    const [filters, setFilters] = useState([]);
    const [operations, setOperations] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/operations/${id}`)
            .then(({
                data
            }) => {
                setSyncOperation(data?.operation || {
                    id: id
                });
                setPipes(data?.pipes || []);
                setEntityTypes(data?.entityTypes || []);
                setSchemas(data?.schemas || []);
                setFilters(data?.filters || []);
                setOperations(data?.operations || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'syncOperations',
            title: 'Sync operations',
            url: 'sync-operations'
        }, {
            key: 'syncOperation',
            title: syncOperation.name || syncOperation.id
        }];
    }, [syncOperation]);

    const save = useCallback(data => {
        return axios.post('/operations', data)
            .then(({
                data
            }) => data?.operation && setSyncOperation(data.operation))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const run = useCallback(data => {
        return axios.post('/operations/run', data)
            .then(({
                data
            }) => setMessage(data?.message || 'Success'))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/sync-operations'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <SyncOperationView
            breadcrumbs={breadcrumbs}
            loading={loading}
            syncOperation={syncOperation}
            pipes={pipes}
            entityTypes={entityTypes}
            schemas={schemas}
            filters={filters}
            operations={operations}
            onSave={save}
            onRun={run}
            onClose={close} />
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
