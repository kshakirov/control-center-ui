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

import ExternalSystemView from '../../../views/syncModule/externalSystem/ExternalSystem';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'External systems',
    url: '/external-systems'
};

export default function NewExternalSystemjs() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [initialExternalSystem] = useState({});
    const [entityTypes, setEntityTypes] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get('/sync-module/external-systems/new')
            .then(({
                data
            }) => setEntityTypes(data?.entityTypes || []))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/sync-module/external-systems', data)
            .then(({
                data
            }) => navigate({
                pathname: `/external-systems/${data?.externalSystem?.id || ''}`,
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/external-systems'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New external system');

    return <>
        <ExternalSystemView
            parent={PARENT}
            title="New external system"
            menu={MENU}
            loading={loading}
            autofillSlug
            externalSystem={initialExternalSystem}
            entityTypes={entityTypes}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
