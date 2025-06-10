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

import FilterView from '../../../views/syncModule/filter/Filter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Filters',
    url: '/filters'
};

export default function Filter() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [filter, setFilter] = useState(() => ({
        id: id
    }));
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/filters/${id}`)
            .then(({
                data
            }) => {
                setFilter(data?.filter || {
                    id: id
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback(data => {
        return axios.post('/sync-module/filters', data)
            .then(({
                data
            }) => {
                data?.filter && setFilter(data.filter);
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
        pathname: '/filters'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `FL - ${filter.name || filter.id}`, [filter.name, filter.id]);

    return <>
        <FilterView
            parent={PARENT}
            title={filter.name || filter.id}
            menu={MENU}
            loading={loading}
            filter={filter}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
