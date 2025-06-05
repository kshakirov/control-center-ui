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

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import AttributeSetView from '../../../views/entity/attributeSet/AttributeSet';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function NewAttributeSet() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [entityTypeId] = useState(() => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : undefined);
    const [initialAttributeSet] = useState(() => entityTypeId ? {
        entityTypeIds: [entityTypeId]
    } : {});

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [entityType, setEntityType] = useState(undefined);
    const [attributes, setAttributes] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filters, setFilters] = useState([]);

    const parentUrl = useMemo(() => entityTypeId ? `/attribute-sets?entityTypeId=${entityTypeId}` : '/attribute-sets', [entityTypeId]);

    const parent = useMemo(() => ({
        title: 'Attribute Sets',
        url: parentUrl
    }), [parentUrl]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/attributeSets/entity-type/${entityTypeId}/new`)
            .then(({
                data
            }) => {
                setEntityType(data?.entityType);
                setAttributes(data?.attributes || []);
                setTabs(data?.tabs || []);
                setFilters(data?.filters || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [entityTypeId]);

    const attributeChainAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]), []);

    const save = useCallback(newAttributeSet => {
        return axios.post('/attributeSets/new', newAttributeSet)
            .then(({
                data
            }) => navigate({
                pathname: `/attribute-sets/${data?.attributeSet?.id || ''}`,
                search: entityTypeId ? `entityTypeId=${entityTypeId}` : ''
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate, entityTypeId]);

    const close = useCallback(() => navigate(parentUrl), [navigate, parentUrl]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle('New attribute set');

    return <>
        <AttributeSetView
            parent={parent}
            title="New attribute set"
            menu={MENU}
            loading={loading}
            autofillSlug
            attributeSet={initialAttributeSet}
            entityType={entityType}
            attributes={attributes}
            tabs={tabs}
            filters={filters}
            attributeChainAttributesResolver={attributeChainAttributesResolver}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
