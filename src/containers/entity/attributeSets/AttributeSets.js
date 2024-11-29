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

import AttributeSetsView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributeSets/AttributeSets.js';

export default function AttributeSets() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributeSetsLoading, setAttributeSetsLoading] = useState(true);
    const [attributeSets, setAttributeSets] = useState([]);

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
        setAttributeSetsLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributeSets/entity-type/${entityTypeId}` : '/attributeSets')
            .then(res => setAttributeSets(res.data))
            .catch(e => console.log(e))
            .finally(() => setAttributeSetsLoading(false));
    }, [entityTypeId]);

    return <AttributeSetsView
        menu={MENUS.ENTITY}
        entityTypesLoading={entityTypesLoading}
        attributeSetsLoading={attributeSetsLoading}
        entityTypes={entityTypes}
        attributeSets={attributeSets}
        entityTypeId={entityTypeId}
        onEntityTypeIdChange={onEntityTypeIdChange} />;
}