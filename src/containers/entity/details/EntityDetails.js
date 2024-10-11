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

import {
    Alert,
    Snackbar
} from '@mui/material';

import MENUS from '../menus';

import AppBar from '../../.././PimsAppBar';
import EntityDetailsView from '../../../views/entity/details/EntityDetails';

import catalogUtils from '../catalog/utils/catalog';

export default function EntityDetails() {
    const {
        entityTypeId,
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

    const loadData = useCallback((entityTypeId, id, attributeSetId) => {
        setLoading(true);
        axios.post(`/entity/entity-type/${entityTypeId}/entities/${id}`, {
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
        loadData(entityTypeId, id);
    }, [loadData, entityTypeId, id]);

    const breadcrumbs = useMemo(() => {
        return [{
            key: 'entities',
            title: 'Entities',
            url: entityTypeId >= 0 ? `entities?entityTypeId=${entityTypeId}` : 'entities'
        }, {
            key: 'entity',
            title: entity.id
        }];
    }, [entityTypeId, entity]);

    const changeCurrentAttributeSetId = useCallback(
        attributeSetId => loadData(entityTypeId, id, attributeSetId), [loadData, entityTypeId, id]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS} />
        <EntityDetailsView
            breadcrumbs={breadcrumbs}
            loading={loading}
            entity={entity}
            attributeSets={attributeSets}
            currentAttributeSetId={currentAttributeSetId}
            onCurrentAttributeSetIdChange={changeCurrentAttributeSetId}
            onLoadEntities={catalogUtils.loadData} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}