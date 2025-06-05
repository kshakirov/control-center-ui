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

import AttributeSetView from '../../../views/entity/attributeSet/AttributeSet';

import useDocumentTitle from '../../hooks/useDocumentTitle';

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
    const [entityType, setEntityType] = useState(undefined);
    const [attributes, setAttributes] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filters, setFilters] = useState([]);
    const [users, setUsers] = useState([]);
    const [userRoles, setUserRoles] = useState([]);

    const parentUrl = useMemo(
        () => searchParams.has('entityTypeId') ? `/attribute-sets?entityTypeId=${parseInt(searchParams.get('entityTypeId'))}` : '/attribute-sets',
        [searchParams]);

    const parent = useMemo(() => ({
        title: 'Attribute Sets',
        url: parentUrl
    }), [parentUrl]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/attributeSets/${id}`)
            .then(({
                data
            }) => {
                setAttributeSet(data?.attributeSet || {
                    id: id
                });
                setEntityType(data?.entityType);
                setAttributes(data?.attributes || []);
                setTabs(data?.tabs || []);
                setFilters(data?.filters || []);
                setUsers(data?.users || []);
                setUserRoles(data?.roles || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, [id]);

    const attributeChainAttributesResolver = useCallback(
        entityTypeId => entityTypeId >= 0 ? axios.get(`/attributes/entity-type/${entityTypeId}`).then(({
            data
        }) => data) : Promise.resolve([]), []);

    const save = useCallback((attributeSet, rawAttributeSet) => {
        return axios.put(`/attributeSets/${attributeSet.id}`, attributeSet)
            .then(({
                data: responseData
            }) => {
                responseData?.attributeSet && setAttributeSet({
                    ...rawAttributeSet,
                    ...responseData.attributeSet
                });
            })
            .catch(e => setError(e.response?.data?.error || e.message));
    }, []);

    const close = useCallback(() => navigate(parentUrl), [navigate, parentUrl]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(() => `AS - ${attributeSet.name || attributeSet.id}`, [attributeSet.name, attributeSet.id]);

    return <>
        <AttributeSetView
            parent={parent}
            title={attributeSet.name || attributeSet.id}
            menu={MENU}
            loading={loading}
            attributeSet={attributeSet}
            entityType={entityType}
            attributes={attributes}
            tabs={tabs}
            filters={filters}
            users={users}
            userRoles={userRoles}
            attributeChainAttributesResolver={attributeChainAttributesResolver}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
