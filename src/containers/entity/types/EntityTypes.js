import {
    useState,
    useCallback,
    useEffect
} from 'react';

import axios from 'axios';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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
    const [messageData, setMessageData] = useState(undefined);
    const [entityTypes, setEntityTypes] = useState([]);

    const favoriteContext = useFavoriteContext(FAVORITE_DATA);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types')
            .then(res => setEntityTypes(res.data || []))
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setEntityTypesLoading(false));
    }, []);
    
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Entity types');

    return <>
        <EntityTypesView
            menu={MENU}
            favoriteContext={favoriteContext}
            loading={entityTypesLoading}
            entityTypes={entityTypes} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}