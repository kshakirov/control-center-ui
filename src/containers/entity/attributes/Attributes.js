import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    useSearchParams
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import AttributesView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributes/Attributes';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import useFavoriteContext from '../../hooks/useFavoriteContext';

const createFavoriteContextData = (
    entityTypes = [],
    entityTypeId = -1
) => {
    if (entityTypeId !== ALL_ENTITY_TYPE.id) {
        const entityType = entityTypes.find(entityType => entityType.id === entityTypeId);

        return {
            viewId: `entity/attributes/entity-type-${entityTypeId}`,
            name: `Attributes (${entityType?.name || entityTypeId})`,
            routeId: 'attributes',
            routeSearchParameters: {
                entityTypeId
            }
        };
    }

    return {
        viewId: 'entity/attributes',
        name: 'Attributes',
        routeId: 'attributes'
    };
};

export default function Attributes() {
    const [searchParams, setSearchParams] = useSearchParams();
    
    const [message, setMessage] = useState(undefined);
    const [error, setError] = useState(undefined);

    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributesLoading, setAttributesLoading] = useState(true);
    const [attributes, setAttributes] = useState([]);

    const [defaultEntityTypeId] = useState(
        () => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : ALL_ENTITY_TYPE.id);
    const [entityTypeId, setEntityTypeId] = useState(
        () => defaultEntityTypeId && !isNaN(defaultEntityTypeId) ? defaultEntityTypeId : ALL_ENTITY_TYPE.id);

    const favoriteContextData = useMemo(() => createFavoriteContextData(entityTypes, entityTypeId), [entityTypes, entityTypeId]);
    const favoriteContext = useFavoriteContext(favoriteContextData);

    const onEntityTypeIdChange = useCallback(newEntityTypeId => {
        setEntityTypeId(newEntityTypeId);
        setSearchParams(localSearchParams => {
            if (newEntityTypeId === ALL_ENTITY_TYPE.id) {
                localSearchParams.delete('entityTypeId');
            } else {
                localSearchParams.set('entityTypeId', newEntityTypeId);
            }
    
            return localSearchParams;
        }, {
            replace: true
        });
    }, [setSearchParams]);

    const updateAttributeEnums = useCallback(attributeEnums => axios
        .post('/attributes/enums', attributeEnums)
        .then(({
            data
        }) => {
            setMessage(data?.message);
            return data;
        })
        .catch(error => {
            setError(error.response?.data?.error || error.message);
            throw error;
        }), []);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types/shorten')
            .then(res => setEntityTypes(res.data))
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributesLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributes/entity-type/${entityTypeId}` : '/attributes')
            .then(res => setAttributes(res.data))
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setAttributesLoading(false));
    }, [entityTypeId]);

    const closeMessage = useCallback(() => setMessage(undefined), []);
    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(() => {
        if (entityTypeId === ALL_ENTITY_TYPE.id) {
            return 'All attributes';
        }

        const entityType = entityTypes.find(entityType => entityType.id === entityTypeId);

        return `${entityType?.name || entityType?.id || entityTypeId} attributes`;
    }, [entityTypes, entityTypeId]);

    return <>
        <AttributesView
            menu={MENU}
            favoriteContext={favoriteContext}
            entityTypesLoading={entityTypesLoading}
            attributesLoading={attributesLoading}
            entityTypes={entityTypes}
            attributes={attributes}
            entityTypeId={entityTypeId}
            onEntityTypeIdChange={onEntityTypeIdChange}
            onUpdateAttributeEnums={updateAttributeEnums} />
        <Snackbar open={!!message} autoHideDuration={6000} onClose={closeMessage}>
            <Alert severity="info" variant="filled" onClose={closeMessage}>{message}</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}