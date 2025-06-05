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

import AttributeSetsView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributeSets/AttributeSets.js';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import useFavoriteContext from '../../hooks/useFavoriteContext';

const createFavoriteContextData = (
    entityTypes = [],
    entityTypeId = -1
) => {
    if (entityTypeId !== ALL_ENTITY_TYPE.id) {
        const entityType = entityTypes.find(entityType => entityType.id === entityTypeId);

        return {
            viewId: `entity/attribute-sets/entity-type-${entityTypeId}`,
            name: `Attribute Sets (${entityType?.name || entityTypeId})`,
            routeId: 'attribute-sets',
            routeSearchParameters: {
                entityTypeId
            }
        };
    }

    return {
        viewId: 'entity/attribute-sets',
        name: 'Attribute Sets',
        routeId: 'attribute-sets'
    };
};

export default function AttributeSets() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [error, setError] = useState(undefined);

    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributeSetsLoading, setAttributeSetsLoading] = useState(true);
    const [attributeSets, setAttributeSets] = useState([]);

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

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types/shorten')
            .then(res => setEntityTypes(res.data))
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributeSetsLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributeSets/entity-type/${entityTypeId}` : '/attributeSets')
            .then(res => setAttributeSets(res.data))
            .catch(error => setError(error.response?.data?.error || error.message))
            .finally(() => setAttributeSetsLoading(false));
    }, [entityTypeId]);

    const closeError = useCallback(() => setError(undefined), []);

    useDocumentTitle(() => {
        if (entityTypeId === ALL_ENTITY_TYPE.id) {
            return 'All attribute sets';
        }

        const entityType = entityTypes.find(entityType => entityType.id === entityTypeId);

        return `${entityType?.name || entityType?.id || entityTypeId} attribute sets`;
    }, [entityTypes, entityTypeId]);

    return <>
        <AttributeSetsView
            menu={MENU}
            favoriteContext={favoriteContext}
            entityTypesLoading={entityTypesLoading}
            attributeSetsLoading={attributeSetsLoading}
            entityTypes={entityTypes}
            attributeSets={attributeSets}
            entityTypeId={entityTypeId}
            onEntityTypeIdChange={onEntityTypeIdChange} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}