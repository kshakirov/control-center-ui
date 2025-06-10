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

import TransformationSchemaView from '../../../views/syncModule/transformationSchema/TransformationSchema';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Transformation schemas',
    url: '/transformation-schemas'
};

export default function NewTransformationSchema() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [initialTransformationSchema] = useState({});
    const [entityTypes, setEntityTypes] = useState([]);
    const [entityTypeAttributes, setEntityTypeAttributes] = useState([]);
    const [targetEntityTypeAttributes, setTargetEntityTypeAttributes] = useState([]);
    const [converters, setConverters] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get('/sync-module/transformation-schemas/new')
            .then(({
                data
            }) => {
                setEntityTypes(data?.entityTypes || []);
                setEntityTypeAttributes(data?.entityTypeAttributes || []);
                setTargetEntityTypeAttributes(data?.targetEntityTypeAttributes || []);
                setConverters(data?.converters || []);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/sync-module/transformation-schemas', data)
            .then(({
                data
            }) => navigate({
                pathname: `/transformation-schemas/${data?.transformationSchema?.id || ''}`
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/transformation-schemas'
    }), [navigate]);

    const entityTypeAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]),[]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New transformation schema');

    return <>
        <TransformationSchemaView
            parent={PARENT}
            title="New transformation schema"
            menu={MENU}
            loading={loading}
            autofillSlug
            transformationSchema={initialTransformationSchema}
            entityTypes={entityTypes}
            entityTypeAttributes={entityTypeAttributes}
            targetEntityTypeAttributes={targetEntityTypeAttributes}
            converters={converters}
            onSave={save}
            onClose={close}
            entityTypeAttributesResolver={entityTypeAttributesResolver} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
