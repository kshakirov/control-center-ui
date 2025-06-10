import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import PipeView from '../../../views/syncModule/pipe/Pipe';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Pipes',
    url: '/pipes'
};

export default function NewPipe() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [initialPipe] = useState({});
    const [systems, setSystems] = useState([]);
    const [directions, setDirections] = useState([]);
    const [topologies, setTopologies] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get('/sync-module/pipes/new')
            .then(({
                data
            }) => {
                setSystems(data?.externalSystems || []);
                setDirections(data?.directions || []);
                setTopologies(data?.topologies || []);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, []);

    const save = useCallback(data => {
        return axios.post('/sync-module/pipes', data)
            .then(({
                data
            }) => navigate({
                pathname: `/pipes/${data?.pipe?.id || ''}`,
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/pipes'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New pipe');

    return <>
        <PipeView
            parent={PARENT}
            title="New pipe"
            menu={MENU}
            loading={loading}
            autofillSlug
            pipe={initialPipe}
            systems={systems}
            directions={directions}
            topologies={topologies}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
