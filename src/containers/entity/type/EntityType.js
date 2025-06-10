import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useParams,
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

export default function EntityType() {
    const {
        id
    } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [entityType, setEntityType] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);
        axios.get(`/entity-types/${id}`)
            .then(({
                data
            }) => setEntityType(data || {
                id: id
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/entity-types', data)
            .then(({
                data
            }) => {
                data && setEntityType(data);
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Successfully saved'
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/entity-types'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `ET - ${entityType.name || entityType.id}`, [entityType.name, entityType.id]);

    return <>
        <EntityTypeView
            parent={PARENT}
            title={entityType.name || entityType.id}
            menu={MENU}
            loading={loading}
            entityType={entityType}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
