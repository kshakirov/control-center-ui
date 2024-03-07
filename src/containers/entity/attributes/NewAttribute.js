import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useSearchParams,
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import AppBar from '../../../PimsAppBar.js';
import AttributeView from '../../../views/entity/attribute/Attribute';

const MENUS = [{
    name: 'Attributes',
    url: 'attributes'
}, {
    name: 'Attribute Sets',
    url: 'attribute-sets'
}];

const BREADCRUMBS = [{
    key: 'attributes',
    title: 'Attributes',
    url: 'attributes'
}, {
    key: 'attributeNew',
    title: 'New'
}];

export default function NewAttribute() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [entityTypeId] = useState(() => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : undefined);
    const [initialAttribute] = useState(() => entityTypeId ? {
        entityTypeIds: [entityTypeId]
    } : {});

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(undefined);
    const [validators, setValidators] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [vbrEntityTypes, setVBREntityTypes] = useState({});

    useEffect(() => {
        setLoading(true);
        axios.get('/attributes/new')
            .then(res => {
                setValidators(res.data?.validators || []);
                setEntityTypes(res.data?.entityTypes || []);
                setVBREntityTypes(res.data?.vbrEntityTypes || {});
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, []);

    const navigateTo = useCallback(path => navigate({
        pathname: path,
        search: entityTypeId ? `entityTypeId=${entityTypeId}` : ''
    }), [navigate, entityTypeId]);

    const save = useCallback(data => {
        return axios.post('/attributes', data)
            .then(({
                data
            }) => navigateTo(`/attributes/${data?.attribute?.id || ''}`))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigateTo]);

    const close = useCallback(() => navigateTo('/attributes'), [navigateTo]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <AttributeView
            breadcrumbs={BREADCRUMBS}
            loading={loading}
            attribute={initialAttribute}
            validators={validators}
            entityTypes={entityTypes}
            vbrEntityTypes={vbrEntityTypes}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
