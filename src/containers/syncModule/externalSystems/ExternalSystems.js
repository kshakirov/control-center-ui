import {
    useState,
    useCallback,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import ExternalSystemsView from '../../../views/syncModule/externalSystems/ExternalSystems';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function ExternalSystems() {
    const [externalSystemsLoading, setExternalSystemsLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [externalSystems, setExternalSystems] = useState([]);

    useEffect(() => {
        setExternalSystemsLoading(true);
        axios.get('/sync-module/external-systems')
            .then(res => setExternalSystems(res.data?.externalSystems || []))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setExternalSystemsLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('External systems');

    return <>
        <ExternalSystemsView
            menu={MENU}
            loading={externalSystemsLoading}
            externalSystems={externalSystems} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}