import {
    useState,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import EntityTypeView from '../../../views/entity/type/EntityType';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Entity types',
    url: '/entity-types'
};

export default function NewEntityType() {
    const navigate = useNavigate();

    const [messageData, setMessageData] = useState(undefined);
    const [initialEntityType] = useState({});

    const save = useCallback(data => {
        return axios.post('/entity-types', data)
            .then(({
                data
            }) => navigate({
                pathname: `/entity-types/${data?.id || ''}`
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/entity-types'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New entity type');

    return <>
        <EntityTypeView
            parent={PARENT}
            title="New entity type"
            menu={MENU}
            autofillSlug
            entityType={initialEntityType}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
