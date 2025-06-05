import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import SyncOperationsView from '../../../views/syncModule/syncOperations/SyncOperations';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function SyncOperations() {
    const [syncOperationsLoading, setSyncOperationsLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [syncOperations, setSyncOperations] = useState([]);
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setSyncOperationsLoading(true);
        axios.get('/operations')
            .then(res => {
                setSyncOperations(res.data?.operations || []);
                setDirections(res.data?.directions || []);
                setEntityTypes(res.data?.entityTypes || []);
                setPipes(res.data?.pipes || []);
            })
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setSyncOperationsLoading(false));
    }, []);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle('Sync operations');

    return <>
        <SyncOperationsView
            menu={MENU}
            loading={syncOperationsLoading}
            syncOperations={syncOperations}
            pipes={pipes}
            entityTypes={entityTypes}
            directions={directions} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}