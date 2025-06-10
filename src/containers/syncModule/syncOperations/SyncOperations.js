import {
    useState,
    useEffect,
    useCallback
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import SyncOperationsView from '../../../views/syncModule/syncOperations/SyncOperations';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function SyncOperations() {
    const [syncOperationsLoading, setSyncOperationsLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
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
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setSyncOperationsLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Sync operations');

    return <>
        <SyncOperationsView
            menu={MENU}
            loading={syncOperationsLoading}
            syncOperations={syncOperations}
            pipes={pipes}
            entityTypes={entityTypes}
            directions={directions} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}