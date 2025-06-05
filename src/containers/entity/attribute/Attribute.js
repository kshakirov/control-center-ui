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

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import AttributeView from '../../../views/entity/attribute/Attribute';

import useDocumentTitle from '../../hooks/useDocumentTitle';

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
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/attributes', data)
            .then(({
                data
            }) => data?.attribute && setAttribute(data.attribute))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate(parentUrl), [navigate, parentUrl]);

    const closeError = useCallback(() => setError(undefined), []);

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
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
