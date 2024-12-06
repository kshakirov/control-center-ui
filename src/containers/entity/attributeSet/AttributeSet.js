import {
    useState,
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

import MENUS from '../../../navigation/menus';

import AttributeSetView from '../../../views/entity/attributeSet/AttributeSet';

const PARENT = {
    title: 'Attribute Sets',
    url: '/attribute-sets'
};

export default function AttributeSet() {
    const {
        id
    } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [attributeSet, setAttributeSet] = useState(() => ({
        id: id
    }));
    const [attributes, setAttributes] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filters, setFilters] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/attributeSets/${id}`)
            .then(({
                data
            }) => {
                setAttributeSet(data?.attributeSet || {
                    id: id
                });
                setAttributes(data?.attributes || []);
                setTabs(data?.tabs || []);
                setFilters(data?.filters || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const attributeChainAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]), []);

    const save = useCallback((newAttributeSet, newRawAttributeSet) => {
        return axios.post('/attributeSets', newAttributeSet)
            .then(({
                data: responseData
            }) => {
                responseData?.attributeSet && setAttributeSet({
                    ...newRawAttributeSet,
                    ...responseData.attributeSet
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/attribute-sets',
        search: searchParams.has('entityTypeId') ? `entityTypeId=${parseInt(searchParams.get('entityTypeId'))}` : ''
    }), [searchParams, navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AttributeSetView
            parent={PARENT}
            title={attributeSet.name || attributeSet.id}
            menu={MENUS.ENTITY}
            loading={loading}
            attributeSet={attributeSet}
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
