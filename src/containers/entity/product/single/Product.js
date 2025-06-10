import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams
} from 'react-router-dom';

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../../views/common/Message';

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
    const [messageData, setMessageData] = useState(undefined);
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
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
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

    const closeMessage = useCallback(() => setMessageData(undefined), []);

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
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}