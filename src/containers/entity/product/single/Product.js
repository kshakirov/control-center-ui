import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import AppBar from '../../../../views/common/appBar/AppBar';
import ProductView from '../../../../views/entity/product/single/Product';

import useDocumentTitle from '../../../hooks/useDocumentTitle';

import {
    PRODUCT as MENU
} from '../../../../navigation/menus';

export default function Product() {
    const {
        id
    } = useParams();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(undefined);
    const [entity, setEntity] = useState(() => ({
        id: id
    }));
    const [attributeSets, setAttributeSets] = useState([]);

    const currentAttributeSetId = useMemo(
        () => attributeSets.find(attributeSet => attributeSet.selected)?.id, [attributeSets]);

    const loadData = useCallback((id, attributeSetId) => {
        setLoading(true);
        axios.post(`/entity/products/v2/${id}`, {
            attributeSetId
        })
            .then(({
                data
            }) => {
                setEntity(data?.entity || {
                    id: id
                });
                setAttributeSets(data?.attributeSets || []);
            })
            .catch(e => setError(e.response?.data?.error || e.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadData(id);
    }, [id, loadData]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'products',
            title: 'Products',
            url: 'products'
        }, {
            key: 'product',
            title: entity.name || entity.id
        }];
    }, [entity]);

    const changeCurrentAttributeSetId = useCallback(
        attributeSetId => loadData(id, attributeSetId), [id, loadData]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(() => `Product #${id}`, [id]);

    return <>
        <AppBar menu={MENU} />
        <ProductView
            breadcrumbs={breadcrumbs}
            loading={loading}
            entity={entity}
            attributeSets={attributeSets}
            currentAttributeSetId={currentAttributeSetId}
            onCurrentAttributeSetIdChange={changeCurrentAttributeSetId} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}