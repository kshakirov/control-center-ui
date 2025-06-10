import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useParams,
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

export default function Pipe() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [pipe, setPipe] = useState(() => ({
        id: id
    }));
    const [systems, setSystems] = useState([]);
    const [directions, setDirections] = useState([]);
    const [topologies, setTopologies] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/pipes/${id}`)
            .then(({
                data
            }) => {
                setPipe(data?.pipe || {
                    id: id
                });
                setSystems(data?.externalSystems || []);
                setDirections(data?.directions || []);
                setTopologies(data?.topologies || []);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/sync-module/pipes', data)
            .then(({
                data
            }) => {
                data?.pipe && setPipe(data.pipe);
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Successfully saved'
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/pipes'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `PP - ${pipe.name || pipe.id}`, [pipe.name, pipe.id]);

    return <>
        <PipeView
            parent={PARENT}
            title={pipe.name || pipe.id}
            menu={MENU}
            loading={loading}
            pipe={pipe}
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
