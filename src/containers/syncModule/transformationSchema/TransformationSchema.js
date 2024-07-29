import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams,
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar';
import TransformationSchemaView from '../../../views/syncModule/transformationSchema/TransformationSchema';

export default function TransformationSchema() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);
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
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'transformationSchemas',
            title: 'Transformation schemas',
            url: 'transformation-schemas'
        }, {
            key: 'transformationSchema',
            title: transformationSchema.name || transformationSchema.id
        }];
    }, [transformationSchema]);

    const save = useCallback((data, rawData) => {
        return 'OK';

        /*return axios.post('/sync-module/transformation-schemas', data)
            .then(({
                data: responseData
            }) => responseData?.transformationSchema && setTransformationSchema({
                ...(rawData || {}),
                ...responseData.transformationSchema
            }))
            .catch(error => {
                setError(error.response?.data?.error || error.message);
                throw error;
            });*/
    }, []);

    const copy = useCallback(() => {
        return 'TODO';
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/transformation-schemas'
    }), [navigate]);

    const entityTypeAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]),[]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <TransformationSchemaView
            breadcrumbs={breadcrumbs}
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
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
