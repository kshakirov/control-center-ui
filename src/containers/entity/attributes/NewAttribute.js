import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    useSearchParams,
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import AttributeView from '../../../views/entity/attribute/Attribute';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function NewAttribute() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [entityTypeId] = useState(() => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : undefined);
    const [initialAttribute] = useState(() => entityTypeId ? {
        entityTypeIds: [entityTypeId]
    } : {});

    const [loading, setLoading] = useState(true)
    const [messageData, setMessageData] = useState(undefined);
    const [validators, setValidators] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [vbrEntityTypes, setVBREntityTypes] = useState({});
    
    const parentUrl = useMemo(() => entityTypeId ? `/attributes?entityTypeId=${entityTypeId}` : '/attributes', [entityTypeId]);

    const parent = useMemo(() => ({
        title: 'Attributes',
        url: parentUrl
    }), [parentUrl]);

    useEffect(() => {
        setLoading(true);
        axios.get('/attributes/new')
            .then(res => {
                setValidators(res.data?.validators || []);
                setEntityTypes(res.data?.entityTypes || []);
                setVBREntityTypes(res.data?.vbrEntityTypes || {});
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/attributes', data)
            .then(({
                data
            }) => navigate({
                pathname: `/attributes/${data?.attribute?.id || ''}`,
                search: entityTypeId ? `entityTypeId=${entityTypeId}` : ''
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate, entityTypeId]);

    const close = useCallback(() => navigate(parentUrl), [navigate, parentUrl]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New attribute');

    return <>
        <AttributeView
            parent={parent}
            title="New attribute"
            menu={MENU}
            loading={loading}
            autofillSlug
            attribute={initialAttribute}
            validators={validators}
            entityTypes={entityTypes}
            vbrEntityTypes={vbrEntityTypes}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
