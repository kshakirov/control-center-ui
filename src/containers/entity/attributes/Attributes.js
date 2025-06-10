import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    useSearchParams
} from 'react-router-dom';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

    const [messageData, setMessageData] = useState(undefined);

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
            setMessageData({
                severity: MESSAGE_SEVERITY.INFO,
                text: data?.message
            });
            return data;
        })
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), []);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types/shorten')
            .then(res => setEntityTypes(res.data))
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributesLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributes/entity-type/${entityTypeId}` : '/attributes')
            .then(res => setAttributes(res.data))
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setAttributesLoading(false));
    }, [entityTypeId]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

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
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}