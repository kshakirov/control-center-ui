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

export default function TransformationSchema() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [transformationSchema, setTransformationSchema] = useState(() => ({
        id: id
    }));
    const [entityTypes, setEntityTypes] = useState([]);
    const [entityTypeAttributes, setEntityTypeAttributes] = useState([]);
    const [targetEntityTypeAttributes, setTargetEntityTypeAttributes] = useState([]);
    const [converters, setConverters] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/transformation-schemas/${id}`)
            .then(({
                data
            }) => {
                setTransformationSchema(data?.transformationSchema || {
                    id: id
                });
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
    }, [id]);

    const save = useCallback((data, rawData) => {
        return axios.post('/sync-module/transformation-schemas', data)
            .then(({
                data: responseData
            }) => {
                responseData?.transformationSchema && setTransformationSchema({
                    ...(rawData || {}),
                    ...responseData.transformationSchema
                });
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Successfully saved'
                });
            })
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }));
    }, []);

    const copy = useCallback(data => {
        return axios.post('/sync-module/transformation-schemas', data)
            .then(({
                data: responseData
            }) => navigate({
                pathname: `/transformation-schemas/${responseData?.transformationSchema?.id || ''}`
            }))
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/transformation-schemas'
    }), [navigate]);

    const entityTypeAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]), []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `TS - ${transformationSchema.name || transformationSchema.id}`, [transformationSchema.name, transformationSchema.id]);

    return <>
        <TransformationSchemaView
            parent={PARENT}
            title={transformationSchema.name || transformationSchema.id}
            menu={MENU}
            loading={loading}
            transformationSchema={transformationSchema}
            entityTypes={entityTypes}
            entityTypeAttributes={entityTypeAttributes}
            targetEntityTypeAttributes={targetEntityTypeAttributes}
            converters={converters}
            onSave={save}
            onCopy={copy}
            onClose={close}
            entityTypeAttributesResolver={entityTypeAttributesResolver} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
