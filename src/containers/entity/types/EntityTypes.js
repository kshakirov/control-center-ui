import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import EntityTypesView from '../../../views/entity/types/EntityTypes';

export default function EntityTypes() {
    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types')
            .then(res => setEntityTypes(res.data || []))
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    return <EntityTypesView
        menu={MENUS.ENTITY}
        loading={entityTypesLoading}
        entityTypes={entityTypes} />;
}