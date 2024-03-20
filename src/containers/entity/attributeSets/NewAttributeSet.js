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

import AppBar from '../../../PimsAppBar';
import AttributeSetView from '../../../views/entity/attributeSet/AttributeSet';

const MENUS = [{
    name: 'Attributes',
    url: 'attributes'
}, {
    name: 'Attribute Sets',
    url: 'attribute-sets'
}];

const BREADCRUMBS = [{
    key: 'attributeSets',
    title: 'Attribute Sets',
    url: 'attribute-sets'
}, {
    key: 'attributeSetNew',
    title: 'New'
}];

export default function NewAttributeSet() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [entityTypeId] = useState(() => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : undefined);
    const [initialAttributeSet] = useState(() => entityTypeId ? {
        entityTypeIds: [entityTypeId]
    } : {});

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [attributes, setAttributes] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filters, setFilters] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/attributeSets/new/entity-type/${entityTypeId}`)
            .then(({
                data
            }) => {
                setAttributes(data?.attributes || []);
                setTabs(data?.tabs || []);
                setFilters(data?.filters || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [entityTypeId]);

    const navigateTo = useCallback(path => navigate({
        pathname: path,
        search: entityTypeId ? `entityTypeId=${entityTypeId}` : ''
    }), [navigate, entityTypeId]);

    const save = useCallback(newAttributeSet => {
        return axios.post('/attributeSets', newAttributeSet)
            .then(({
                data
            }) => navigateTo(`/attribute-sets/${data?.attributeSet?.id || ''}`))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigateTo]);

    const close = useCallback(() => navigateTo('/attribute-sets'), [navigateTo]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <AttributeSetView
            breadcrumbs={BREADCRUMBS}
            loading={loading}
            attributeSet={initialAttributeSet}
            attributes={attributes}
            tabs={tabs}
            filters={filters}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
