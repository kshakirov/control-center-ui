import {
    useState,
    useEffect,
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

import SyncOperationView from '../../../views/syncModule/syncOperation/SyncOperation';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Sync operations',
    url: '/sync-operations'
};

export default function NewSyncOperation() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [initialSyncOperation] = useState({});
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [attributes, setAttributes] = useState([]);
    const [schemas, setSchemas] = useState([]);
    const [filters, setFilters] = useState([]);
    const [operations, setOperations] = useState([]);
    const [fileValidators, setFileValidators] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/operations/new`)
            .then(({
                data
            }) => {
                setPipes(data?.pipes || []);
                setEntityTypes(data?.entityTypes || []);
                setAttributes(data?.attributes || []);
                setSchemas(data?.schemas || []);
                setFilters(data?.filters || []);
                setOperations(data?.operations || []);
                setFileValidators(data?.fileValidators || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/operations/new', data)
            .then(({
                data
            }) => navigate({
                pathname: `/sync-operations/${data?.operation?.id || ''}`
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/sync-operations'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle('New sync operation');

    return <>
        <SyncOperationView
            parent={PARENT}
            title="New sync operation"
            menu={MENU}
            loading={loading}
            autofillSlug
            syncOperation={initialSyncOperation}
            pipes={pipes}
            entityTypes={entityTypes}
            attributes={attributes}
            schemas={schemas}
            filters={filters}
            operations={operations}
            fileValidators={fileValidators}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
