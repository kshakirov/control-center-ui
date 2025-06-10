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

import PipesView from '../../../views/syncModule/pipes/Pipes';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function Pipes() {
    const [pipesLoading, setPipesLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [pipes, setPipes] = useState([]);
    const [sourceSystems, setSourceSystems] = useState([]);
    const [targetSystems, setTargetSystems] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setPipesLoading(true);
        axios.get('/sync-module/pipes')
            .then(res => {
                setPipes(res.data?.pipes || []);
                setSourceSystems(res.data?.sourceSystems || []);
                setTargetSystems(res.data?.targetSystems || []);
                setDirections(res.data?.directions || []);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setPipesLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Pipes');

    return <>
        <PipesView
            menu={MENU}
            loading={pipesLoading}
            pipes={pipes}
            sourceSystems={sourceSystems}
            targetSystems={targetSystems}
            directions={directions} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}