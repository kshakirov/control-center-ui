import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import EntityTypesView from '../../../views/entity/types/EntityTypes';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import useFavoriteContext from '../../hooks/useFavoriteContext';

const FAVORITE_DATA = {
    viewId: 'entity/entity-types',
    name: 'Entity types',
    routeId: 'entity-types'
};

export default function EntityTypes() {
    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const favoriteContext = useFavoriteContext(FAVORITE_DATA);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types')
            .then(res => setEntityTypes(res.data || []))
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useDocumentTitle('Entity types');

    return <EntityTypesView
        menu={MENU}
        favoriteContext={favoriteContext}
        loading={entityTypesLoading}
        entityTypes={entityTypes} />;
}