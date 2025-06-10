import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import SyncOperationView from '../../../views/syncModule/syncOperation/SyncOperation';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Sync operations',
    url: '/sync-operations'
};

export default function NewSyncOperation() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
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
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/operations/new', data)
            .then(({
                data
            }) => navigate({
                pathname: `/sync-operations/${data?.operation?.id || ''}`
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/sync-operations'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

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
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
