import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams,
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

export default function Attribute() {
    const {
        id
    } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [attribute, setAttribute] = useState(() => ({
        id: id
    }));
    const [validators, setValidators] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [vbrEntityTypes, setVBREntityTypes] = useState({});
    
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
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'attributes',
            title: 'Attributes',
            url: 'attributes'
        }, {
            key: 'attribute',
            title: attribute.name || attribute.id
        }];
    }, [attribute]);

    const save = useCallback(data => {
        return axios.post('/attributes', data)
            .then(({
                data
            }) => data?.attribute && setAttribute(data.attribute))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/attributes',
        search: searchParams.has('entityTypeId') ? `entityTypeId=${parseInt(searchParams.get('entityTypeId'))}` : ''
    }), [searchParams, navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <AttributeView
            breadcrumbs={breadcrumbs}
            loading={loading}
            attribute={attribute}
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
