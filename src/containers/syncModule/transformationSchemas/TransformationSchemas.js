import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import TransformationSchemasView from '../../../views/syncModule/transformationSchemas/TransformationSchemas';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import useFavoriteContext from '../../hooks/useFavoriteContext';

const FAVORITE_DATA = {
    viewId: 'sync-module/transformation-schemas',
    name: 'Transformation schemas',
    routeId: 'transformation-schemas'
};

export default function TransformationSchemas() {
    const [transformationSchemasLoading, setTransformationSchemasLoading] = useState(true);
    const [transformationSchemas, setTransformationSchemas] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    const favoriteContext = useFavoriteContext(FAVORITE_DATA);

    useEffect(() => {
        setTransformationSchemasLoading(true);
        axios.get('/sync-module/transformation-schemas')
            .then(res => {
                setTransformationSchemas(res.data?.schemas || []);
                setEntityTypes(res.data?.entityTypes || []);
                setDirections(res.data?.directions || []);
            })
            .catch(e => console.log(e))
            .finally(() => setTransformationSchemasLoading(false));
    }, []);

    useDocumentTitle('Transformation schemas');

    return <TransformationSchemasView
        menu={MENU}
        favoriteContext={favoriteContext}
        loading={transformationSchemasLoading}
        transformationSchemas={transformationSchemas}
        entityTypes={entityTypes}
        directions={directions} />;
}