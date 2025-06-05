import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useParams,
} from 'react-router-dom';

import {
    Container,
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import AppBar from '../../../views/common/appBar/AppBar';
import UnapprovedUpdatesView from '../../../views/syncModule/unapprovedUpdates/UnapprovedUpdates';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const BREADCRUMBS = [{
    key: 'unapprovedUpdates',
    title: 'Unapproved updates'
}];

export default function UnapprovedUpdates() {
    const {
        id
    } = useParams();

    const [loading, setLoading] = useState(true);
    const [auditLoading, setAuditLoading] = useState(false);
    
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);

    const [unapprovedUpdates, setUnapprovedUpdates] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);

        // 1 and noauth to avoid auth
        axios.post(`/operations/1/pending_updates/${id}/noauth`, {})
            .then(({
                data
            }) => {
                setUnapprovedUpdates(data || {
                    id: id
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const fetchAudits = useCallback(query => {
        setAuditLoading(true);

        // 1 and noauth to avoid auth
        axios.post(`/operations/1/pending_updates/${unapprovedUpdates.id}/noauth`, query)
            .then(({
                data
            }) => {
                setUnapprovedUpdates(data || {
                    id: unapprovedUpdates.id
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setAuditLoading(false));
    }, [unapprovedUpdates.id]);

    const process = useCallback((action, id) => {
        return axios.post(`/operations/${unapprovedUpdates.stats?.operationId}/pending_updates/${unapprovedUpdates.id}/${action}`, {
            id: id
        })
            .then(({
                data
            }) => {
                if (id) {
                    setUnapprovedUpdates(unapprovedUpdates => ({
                        ...unapprovedUpdates,
                        audit: {
                            ...unapprovedUpdates.audit || {},
                            data: {
                                ...unapprovedUpdates.audit?.data || {},
                                content: unapprovedUpdates.audit?.data?.content?.map(item => {
                                    if (item.id === id) {
                                        item.processed = true;
                                    }

                                    return item;
                                }) || []
                            }
                        }
                    }));
                }

                setMessage(data?.message || 'Success');
            })
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [unapprovedUpdates.id, unapprovedUpdates.stats?.operationId]);

    const approve = useCallback(id => process('approve', id), [process]);
    const decline = useCallback(id => process('reject', id), [process]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(
        () => `UU - ${unapprovedUpdates.stats?.operationName || unapprovedUpdates.id}`, [unapprovedUpdates.stats?.operationName, unapprovedUpdates.id]);

    return <>
        <AppBar menu={MENU} />
        <Container maxWidth={false}>
            <UnapprovedUpdatesView
                breadcrumbs={BREADCRUMBS}
                loading={loading}
                auditLoading={auditLoading}
                unapprovedUpdates={unapprovedUpdates}
                onQueryChange={fetchAudits}
                onApprove={approve}
                onDecline={decline} />
        </Container>
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
