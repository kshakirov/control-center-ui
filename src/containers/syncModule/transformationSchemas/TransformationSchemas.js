import {
    useState,
    useCallback,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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
    const [messageData, setMessageData] = useState(undefined);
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
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setTransformationSchemasLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Transformation schemas');

    return <>
        <TransformationSchemasView
            menu={MENU}
            favoriteContext={favoriteContext}
            loading={transformationSchemasLoading}
            transformationSchemas={transformationSchemas}
            entityTypes={entityTypes}
            directions={directions} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}