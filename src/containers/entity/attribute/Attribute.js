import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    useParams,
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

export default function Attribute() {
    const {
        id
    } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [attribute, setAttribute] = useState(() => ({
        id: id
    }));
    const [validators, setValidators] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [vbrEntityTypes, setVBREntityTypes] = useState({});

    const parentUrl = useMemo(
        () => searchParams.has('entityTypeId') ? `/attributes?entityTypeId=${parseInt(searchParams.get('entityTypeId'))}` : '/attributes',
        [searchParams]);

    const parent = useMemo(() => ({
        title: 'Attributes',
        url: parentUrl
    }), [parentUrl]);
    
    useEffect(() => {
        setLoading(true);
        axios.get(`/attributes/${id}`)
            .then(({
                data
            }) => {
                setAttribute(data?.attribute || {
                    id: id
                });
                setValidators(data?.validators || []);
                setEntityTypes(data?.entityTypes || []);
                setVBREntityTypes(data?.vbrEntityTypes || {});
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/attributes', data)
            .then(({
                data
            }) => {
                data?.attribute && setAttribute(data.attribute);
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

    const close = useCallback(() => navigate(parentUrl), [navigate, parentUrl]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `AT - ${attribute.name || attribute.id}`, [attribute.name, attribute.id]);

    return <>
        <AttributeView
            parent={parent}
            title={attribute.name || attribute.id}
            menu={MENU}
            loading={loading}
            attribute={attribute}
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
