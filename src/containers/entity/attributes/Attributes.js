import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useSearchParams
} from 'react-router-dom';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AttributesView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributes/Attributes';

export default function Attributes() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributesLoading, setAttributesLoading] = useState(true);
    const [attributes, setAttributes] = useState([]);

    const [defaultEntityTypeId] = useState(
        () => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : ALL_ENTITY_TYPE.id);
    const [entityTypeId, setEntityTypeId] = useState(
        () => defaultEntityTypeId && !isNaN(defaultEntityTypeId) ? defaultEntityTypeId : ALL_ENTITY_TYPE.id);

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
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributesLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributes/entity-type/${entityTypeId}` : '/attributes')
            .then(res => setAttributes(res.data))
            .catch(e => console.log(e))
            .finally(() => setAttributesLoading(false));
    }, [entityTypeId]);

    return <AttributesView
        menu={MENUS.ENTITY}
        entityTypesLoading={entityTypesLoading}
        attributesLoading={attributesLoading}
        entityTypes={entityTypes}
        attributes={attributes}
        entityTypeId={entityTypeId}
        onEntityTypeIdChange={onEntityTypeIdChange} />;
}